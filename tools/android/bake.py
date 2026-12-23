# Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at https://mozilla.org/MPL/2.0/.
"""Fits the Body-chan and Body-kun figure shells to the Studio skeleton, offline.

blender --background --factory-startup --disable-autoexec --python-exit-code 1 \
  --python tools/android/bake.py -- --blend bodychan-bodykun.blend --web web --manifest private-dir [--only c06]

Reads the donor file and the character GLB files. Writes <id>.android and <id>-lite.android next to
the characters, and one manifest per file in the private folder. The donor skeleton, scripts and
weights never reach the browser: every hard piece gets exactly one Studio joint and every sleeve
blends between neighbouring Studio joints.
"""
import argparse, gzip, hashlib, json, math, os, sys
import bpy, bmesh
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shell import *

DONOR_SHA = '3ff15737528f32255544bf1c7689a084ecfc22c5ade5bc446bfc6bf2c185cdbe'
FORMAT = 'hs-android/1'
rad = math.radians

# Where the seams of each donor design run, in metres, and `hip`: the ball that fills the round
# socket its pelvis already has. These differ because the two donors do. Sizes that follow the
# character are in PROPORTION, the same for everyone.
STYLE = {
 'c06': dict(collection='BodyChan', rig='rig', chest='Torso', abdomen='Tummy', pelvis='Hips', skip=('Head', 'Neck'),
  hip=.060, raglan=((.088, 1.425), (.150, 1.262)), waist=1.100, neck=dict(front=1.434, back=1.452, base=1.388)),
 'm01': dict(collection='BodyKun', rig='body_kun_rig', chest='bust', abdomen='core', pelvis='trunk', skip=('head', 'neck'),
  hip=.049, raglan=((.105, 1.545), (.190, 1.350)), waist=1.185, neck=dict(front=1.532, back=1.556, base=1.482)),
}
# How the shells follow the smooth body of the same character (<id>.clay). The same for everyone.
# plate: how far plates stand off the skin. Balls and sleeves are shares of what the body measures there.
PROPORTION = dict(plate=.0025, yoke=1.00, arm_top=.040, shoulder=.27, elbow=.90, wrist=.97, knee=.77, ankle=.80, ankle_lite=.70, socket=1.02, arm_socket=.94, slope=.022, elbow_open=50, sleeve=.006, toe=1.25, toe_lift=.343, neck_clear=.0058, neck_skirt=.012)
LODS = {'': dict(plate=.80, foot=.75, hand=.55, ball=.30, knuckle=.26, seg=24, trunk=36, small=9, rings=9),
        '-lite': dict(plate=.26, foot=.22, hand=.24, ball=.12, knuckle=.09, seg=12, trunk=20, small=5, rings=7)}


GIRTH = .2  # The donors are modelled about five times life size. limb_form() does the rest.


def even(a):
    """One gentle pass along a table, so that no plate gets a dent from one measured height."""
    a = np.asarray(a, float); b = np.concatenate([a[:1], a, a[-1:]]); return b[:-2] * .25 + b[1:-1] * .5 + b[2:] * .25


def trunk_form(pieces, skin, donor_y, hip, shoulder, arm):
    """Heights, and at each: width scale, depth scale and depth offset that put the trunk plates on the body."""
    p = np.concatenate([i['p'] for i in pieces]); o = np.cumsum([0] + [len(i['p']) for i in pieces])
    f = np.concatenate([triangles(i['f']) + a for i, a in zip(pieces, o)])
    X = np.array([1., 0, 0]); ys = np.linspace(hip - .04, shoulder + .02, 15); rows = []; stand = PROPORTION['plate'] * 2
    # Between the legs there is no trunk, and above the armpit the arms begin: keep the last clean width.
    low, high = hip + .075, shoulder - .115
    for y in ys:
        c = np.array([0, y, 0]); h = min(max(y, low), high)
        body, plate = section(*skin, np.array([0, h, 0]), UP, X, FWD), section(p, f, np.array([0, donor_y(h), 0]), UP, X, FWD)
        w = (body[1] - body[0] + stand) / (plate[1] - plate[0])
        slab = lambda half: lambda s: np.abs(s[:, :, 0]).max(1) < half
        body, plate = section(*skin, c, UP, X, FWD, slab(.075)), section(p, f, np.array([0, donor_y(y), 0]), UP, X, FWD, slab(.075 / .2))
        d = (body[3] - body[2] + stand) / (plate[3] - plate[2]) if body is not None and plate is not None else rows[-1][1]
        rows.append([w, d, (body[2] + body[3] - d * (plate[2] + plate[3])) / 2 if body is not None and plate is not None else rows[-1][2]])
    # The top of the chest carries the collar, so it does not get shallower than the chest below it.
    chest = [r for y, r in zip(ys, rows) if y < shoulder - .06][-1]
    for y, r in zip(ys, rows):
        if y > shoulder - .06 and r[1] < chest[1]: r[1:] = chest[1:]
    # The shoulder plates end at the same share of the way to the arm joint on everyone.
    top = np.abs(p[np.abs(p[:, 1] - donor_y(shoulder - .02)) < .02 / .2, 0]).max()
    wide = PROPORTION['yoke'] * arm / top
    for y, r in zip(ys, rows): r[0] += (wide - r[0]) * smooth((y - high) / (shoulder - .02 - high))
    print('YOKE', round(wide, 3)); print('TRUNK', [[round(float(v), 3) for v in (y, *r)] for y, r in zip(ys, rows)])
    return ys, np.stack([even(even(c)) for c in np.array(rows).T], 1)


def limb_form(p, f, skin, a, b, inside, name, top=None):
    """Thickness and shift, both ways across a limb, that put a plate on the body."""
    axis = unit(b - a); t = basis(axis, inside); at = np.array([.36, .50, .66, .80]); size, shift = [], []
    for k in at:
        c = a + (b - a) * k
        body, plate = section(*skin, c, axis, t[:, 0], t[:, 2], one=True), section(p, f, c, axis, t[:, 0], t[:, 2], one=True)
        s = (body[1::2] - body[::2] + PROPORTION['plate'] * 2) / (plate[1::2] - plate[::2])
        size.append(s); shift.append(((body[1::2] + body[::2]) - s * (plate[1::2] + plate[::2])) / 2)
    print('LIMB', name, np.round(size, 2).tolist(), np.round(shift, 3).tolist())
    size, shift = (np.stack([even(c) for c in np.array(v).T], 1) for v in (size, shift))
    # At the joints a shell keeps the size and place that its designer gave it around the ball.
    # Arms do so over a longer way, because they fold against the chest and the forearm.
    arm = 'Arm' in name; n = 2 if arm else 1; first, last = ([.02, .13], [.90, .98]) if arm else ([.02], [.98])
    own, on = np.full((n, 2), PROPORTION['arm_socket' if arm else 'socket']), np.zeros((n, 2))
    sizes, shifts = np.concatenate([own, size, own]), np.concatenate([on, shift, on])
    # A thigh starts as wide as the pelvis became, and not further out than the socket in it.
    if top: sizes[0] = np.minimum(sizes[0], top[0]); shifts[0] = [top[1] @ t[:, 0], top[1] @ t[:, 2]]
    return np.r_[first, at, last], sizes, shifts


def joint_sizes(studio, lod):
    """Ball radii from the body at each joint."""
    J, P, skin, out = studio['joints'], PROPORTION, studio['clay'], {}
    for name, a, m, b in (('Elbow', 'Arm', 'ForeArm', 'Hand'), ('Wrist', 'ForeArm', 'Hand', None), ('Knee', 'UpLeg', 'Leg', 'Foot'), ('Ankle', 'Leg', 'Foot', None)):
        a, m = J['Left' + a], J['Left' + m]; u = unit(m - a); axis = u if b is None else unit(u + unit(J['Left' + b] - m)); side = across(FWD, axis)
        if b is None: m = m - u * .008
        s = section(*skin, m, axis, np.cross(axis, side), side, one=True); w, d = (s[1] - s[0]) / 2, (s[3] - s[2]) / 2
        out[name] = (w if name == 'Ankle' else (w + d) / 2) * P['ankle_lite' if lod and name == 'Ankle' else name.lower()]
    out['Shoulder'] = J['LeftArm'][0] * P['shoulder']
    print('BALLS', {k: round(float(v), 4) for k, v in out.items()})
    return out


def fit(cid, lod, studio, donor):
    """Every donor island, placed on its Studio segment. No cuts yet."""
    cfg, q, J = STYLE[cid], LODS[lod], studio['joints']
    bones, islands, _ = donor
    head = lambda n: bones[n][0]
    named, shell, info = {}, {}, {}
    for i in islands:
        side, cls, kind, r, c = name_island(i)
        if (side, cls, kind) in named: raise SystemExit(f'Two donor islands for {side}{kind}')
        named[side, cls, kind] = (i, r, c)

    def add(name, side, owner, p, i, ratio, small=False):
        pc = Piece(name, side, owner, p, i['f'], dict(object=i['object'], island=i['island'], vertices=len(i['p']), faces=len(i['f'])), small=small)
        pc.reduce(ratio); pc.orient(); shell[name] = pc
        return pc
    # Trunk: one smooth map from donor height to Studio height, width and depth.
    dh, ds, sh, ss = head('thigh.L')[1], head('upper_arm.L')[1], J['LeftUpLeg'][1], J['LeftArm'][1]
    k = (ss - sh) / (ds - dh); skin = studio['clay']; X = np.array([1., 0, 0])
    pieces = [named['', 'plate', cfg[n]][0] for n in ('chest', 'abdomen', 'pelvis')]
    ys, size = trunk_form(pieces, skin, lambda y: dh + (y - sh) / k, sh, ss, J['LeftArm'][0])

    wide = float(np.interp(sh, ys, size[:, 0]))

    def trunk(p):
        y = sh + (p[:, 1] - dh) * k
        w, d, o = (np.interp(y, ys, size[:, c]) for c in range(3))
        # The donor's shoulders are square. People's slope down to the joint.
        drop, (y0, y1) = PROPORTION['slope'], (ss - .035, ss + .060)
        side = np.clip((np.abs(p[:, 0] * w) - .055) / (J['LeftArm'][0] - .055), 0, 1.25)
        y = y - drop * side * np.clip((y - y0) / (y1 - y0), 0, 1)
        return np.stack([p[:, 0] * w, y, p[:, 2] * d + o], 1)
    for name, kind, owner in (('Chest', cfg['chest'], 'Spine2'), ('Abdomen', cfg['abdomen'], 'Spine1'), ('Pelvis', cfg['pelvis'], 'Hips')):
        i = named['', 'plate', kind][0]; add(name, '', owner, trunk(i['p']), i, q['plate'])
    body, col = studio['meshes']['mesh_body'], {n: c for c, n in enumerate(studio['names'])}
    held = lambda *names: (body['w'] * np.isin(body['j'], [col[n] for n in names if n in col])).sum(1) > .5
    for side, x in (('Left', 1), ('Right', -1)):
        l, S = '.' + side[0], (lambda n: J[side + n])
        donor_of = lambda kind: named[side, 'plate', kind][0]
        up, fore = unit(S('ForeArm') - S('Arm')), unit(S('Hand') - S('ForeArm'))
        # The elbow opens forward on the donor and toward the bend on Studio. Knees bend backward.
        for kind, a, b, ta, tb, inside in (
                ('UpperArm', 'upper_arm', 'forearm', 'Arm', 'ForeArm', fore), ('ForeArm', 'forearm', 'hand', 'ForeArm', 'Hand', -up),
                ('Thigh', 'thigh', 'shin', 'UpLeg', 'Leg', FWD), ('Shin', 'shin', 'foot', 'Leg', 'Foot', FWD)):
            i = donor_of(kind); place = (i['p'], head(a + l), head(b + l), FWD, S(ta), S(tb), inside, GIRTH)
            top = (wide / GIRTH, np.array([x * min(0, head('thigh.L')[0] * wide - J['LeftUpLeg'][0]), 0, 0])) if kind == 'Thigh' else None
            form = limb_form(limb(*place), triangles(i['f']), skin, S(ta), S(tb), inside, side + kind, top)
            add(side + kind, side, side + ta, limb(*place, form), i, q['plate'])
        # Feet stay flat: turn only around the vertical and keep the sole on the floor.
        i, a, b = donor_of('Foot'), head('foot' + l), head('toe' + l)
        flat = lambda v: np.array([v[0], 0, v[2]])
        f, t = basis(flat(b - a), UP), basis(flat(S('ToeBase') - S('Foot')), UP)
        along = np.linalg.norm(flat(S('ToeBase') - S('Foot'))) / np.linalg.norm(flat(b - a))
        sole = i['p'][:, 1].min()
        d = (i['p'] - a) @ f; d[:, 0] = 0
        p = S('Foot') + d * along @ t.T; p[:, 1] = (i['p'][:, 1] - sole) * S('Foot')[1] / (a[1] - sole)
        # No recorded step bends the toes, so a flat, rigid toe would dig in at push-off. Curve its
        # tip up from the toe joint, like the shoe, and keep the ball of the foot flat.
        ahead = unit(flat(S('ToeBase') - S('Foot'))); z = (p - S('ToeBase')) @ ahead; bare = skin[0][(skin[0][:, 0] * x > 0) & (skin[0][:, 1] < .05)]
        toe = ((bare - S('ToeBase')) @ ahead).max() * PROPORTION['toe']; size, lift = toe / z.max(), toe * PROPORTION['toe_lift']
        p += np.outer(np.where(z > 0, z * (size - 1), 0), ahead)
        t = np.clip(z / z.max(), 0, 1); roof = p[t > .6, 1].max(); rise = lift * t ** 1.3
        p[:, 1] += rise * (1 - .3 * np.clip(p[:, 1] / roof, 0, 1))
        add(side + 'Foot', side, side + 'Foot', p, i, q['foot'])
        # Fewer triangles can lift the lowest points. Put the sole back on the floor.
        bm = shell[side + 'Foot'].bm; gap = min(v.co.y for v in bm.verts)
        for v in bm.verts: v.co.y -= gap * max(0, 1 - (v.co.y - gap) / .04)
        # Palm: exact at the wrist and at the outer knuckles, so that the fingers meet their sockets.
        i = donor_of('Palm'); o, u, v = head('hand' + l), head('f_index.01' + l), head('f_pinky.01' + l)
        m = lambda o, u, v, n: np.stack([u - o, v - o, unit(np.cross(u - o, v - o)) * n], 1)
        A = m(S('Hand'), S('HandIndex1'), S('HandPinky1'), GIRTH * .95) @ np.linalg.inv(m(o, u, v, 1))
        add(side + 'Palm', side, side + 'Hand', S('Hand') + (i['p'] - o) @ A.T, i, q['hand'], True)
        for finger in FINGERS:
            stem = 'thumb.0' if finger == 'Thumb' else f'f_{finger.lower()}.0'
            last = S(f'Hand{finger}3'); axis = unit(last - S(f'Hand{finger}2'))
            tip = last + axis * ((body['p'][held(f'{side}Hand{finger}3')] - last) @ axis).max()
            hinge = (head('f_pinky.01' + l) - head('f_index.01' + l), S('HandPinky1') - S('HandIndex1')) if finger != 'Thumb' else \
                    (head('f_middle.01' + l) - head('hand' + l), S('HandMiddle1') - S('Hand'))
            for n in (1, 2, 3):
                owner = f'{side}Hand{finger}{n}'
                a, b = bones[f'{stem}{n}{l}']; ta = J[owner]; tb = tip if n == 3 else J[f'{side}Hand{finger}{n + 1}']
                spread = lambda p, at, ax: float(np.median(np.linalg.norm((p - at) - np.outer((p - at) @ ax, ax), axis=1)))
                r = spread(body['p'][held(owner, owner + 'Joint')], ta, unit(tb - ta))
                info[owner] = dict(a=ta, b=tb, r=r, hinge=hinge[1])
                if finger == 'Thumb' and n == 1: continue  # Cut out of the palm later.
                i = donor_of(f'{finger}{n}')
                add(f'{side}{finger}{n}', side, owner, limb(i['p'], a, b, hinge[0], ta, tb, hinge[1], r / spread(i['p'], a, unit(b - a))), i, q['hand'], True)
    return named, shell, info


def assemble(cid, lod, studio, donor):
    cfg, q, J, M = STYLE[cid], LODS[lod], studio['joints'], studio['meshes']
    named, shell, info = fit(cid, lod, studio, donor)
    sizes = joint_sizes(studio, lod) | dict(Hip=cfg['hip'])
    flesh = BVHTree.FromPolygons([Vector(v) for v in studio['clay'][0]], studio['clay'][1].tolist())
    parts, sleeves = [], []
    X = np.array([1., 0, 0]); seg, small = q['seg'], q['small']

    def ball(name, side, kind, owner, at, r, group, pivot):
        """The donor's own ball, centred exactly on a Studio pivot. It never moves against its owner."""
        i, own, c = named[side, 'ball', kind]
        pc = Piece(name, side, owner, at + (i['p'] - c) * r / own, i['f'], dict(object=i['object'], island=i['island'], vertices=len(i['p']), faces=len(i['f'])), group)
        pc.reduce(q['knuckle'] if kind.startswith('Knuckle') else q['ball'] * (1 if len(i['p']) > 200 else 2)); pc.orient()
        for f in pc.bm.faces: f.material_index = JOINT
        pc.cls = 'ball'; pc.joint = pivot; parts.append(pc)

    # Trunk: chest with two raglan shoulder plates, two abdominal plates, pelvis.
    chest, abdomen, pelvis = shell['Chest'], shell['Abdomen'], shell['Pelvis']
    whole = tree_of(chest); (x1, y1), (x2, y2) = cfg['raglan']
    yokes = {}
    for side, x in (('Left', 1), ('Right', -1)):
        n = unit(np.array([y1 - y2, x2 - x1, 0]) * [x, 1, 0]); at = np.array([x * (x1 + x2) / 2, (y1 + y2) / 2, 0])
        yoke = chest.copy(side + 'Yoke', side + 'Shoulder', side, 'chest'); yoke.cut(at + n * .001, -n, 0); yokes[side] = (yoke, at, n)
    for yoke, at, n in yokes.values(): chest.cut(at - n * .001, n, 0)
    upper = abdomen.copy('UpperAbdomen', 'Spine1'); lower = abdomen; lower.name, lower.owner = 'LowerAbdomen', 'Spine'
    seam = np.array([0, cfg['waist'], 0]); upper.cut(seam + UP * .002, -UP); lower.cut(seam - UP * .002, UP)
    # Every upper plate slides into the one below its seam, or the other way round. None of them meet edge to edge.
    for pc, y in ((lower, cfg['waist']), (lower, lower.points()[:, 1].min()), (chest, chest.points()[:, 1].min())): pc.taper(y, .045, .0050)
    chest.group = pelvis.group = upper.group = lower.group = None
    chest.group, upper.group, lower.group, pelvis.group = 'chest', 'waist', 'waist', 'pelvis'
    parts += [chest, upper, lower, pelvis] + [y[0] for y in yokes.values()]

    # Bellows inside the trunk, one between each pair of neighbouring plates.
    def bellows(name, bones, groups, a, b, y, reach, zc):
        c = np.array([0, y, zc]); n = q['trunk']
        ra, rb = (np.min([contour(tree_of(p), c + UP * r * k, UP, X, n, .0045) for k in (.55, .7, .85, 1)], 0) for p, r in ((a, -reach[0]), (b, reach[1])))
        sleeves.append(sleeve(name, '', bones, groups, c, -UP, UP, X, (ra, np.minimum(ra, rb) - .001, rb), reach, q['rings'], .0025, pivot=J[bones[1]]))
    low = lambda p: p.points()[:, 1].min(); top = lambda p: p.points()[:, 1].max()
    zc = lambda y: float(np.mean([v[2] for v in np.concatenate([p.points() for p in (chest, upper, lower, pelvis)]) if abs(v[1] - y) < .03]))
    y = (top(pelvis) + low(lower)) / 2; bellows('PelvisBellows', ('Hips', 'Spine'), ('pelvis', 'waist'), pelvis, lower, y, (.045, .040), zc(y))
    y = cfg['waist']; bellows('WaistBellows', ('Spine', 'Spine1'), ('waist', 'waist'), lower, upper, y, (.035, .035), zc(y))
    y = (top(upper) + low(chest)) / 2; bellows('ChestBellows', ('Spine1', 'Spine2'), ('waist', 'chest'), upper, chest, y, (.035, .045), zc(y))

    for side, x in (('Left', 1), ('Right', -1)):
        S = lambda n: J[side + n]
        yoke, at, n = yokes[side]
        b = lambda *names: tuple(side + n for n in names)
        # Shoulder yoke seam: a short liner so that the seam stays closed when the clavicle moves.
        c = at + [0, 0, float(yoke.points()[:, 2].mean())]
        off, ring = mouth(whole, c, n, n, FWD, 0, seg, .005, .004, .12); c = c + off
        ring = np.minimum(ring, np.min([contour(whole, c + n * k, n, FWD, seg, .005, .004, .12) for k in (-.012, -.006, .004, .008)], 0))
        sleeves.append(sleeve(side + 'YokeLiner', side, ('Spine2', side + 'Shoulder'), ('chest', 'chest'), c, -n, n, FWD, (ring, ring, ring), (.012, .008), 5, 0, pivot=S('Shoulder')))
        # Arm
        up, fore, palm = unit(S('ForeArm') - S('Arm')), unit(S('Hand') - S('ForeArm')), unit(S('HandMiddle1') - S('Hand'))
        arm, fa, hand = shell[side + 'UpperArm'], shell[side + 'ForeArm'], shell[side + 'Palm']
        for pc in (arm, fa): pc.group = pc.name
        hand.group = side + 'Hand'
        # Room for a raised arm: the outer top edge of the arm plate stays clear of the shoulder plate.
        out = across(UP, up); arm.relief(S('Arm'), up, -out, .17, .52); arm.cut(S('Arm') + up * PROPORTION['arm_top'], unit(-up + out * .40))
        e = S('ForeArm'); T = math.tan(rad(PROPORTION['elbow_open']))
        # The elbow ball stays inside the plate that ends around it.
        inner = np.percentile(contour(tree_of(arm, fa), e, up, unit(np.cross(up, fore)), seg), 20) - .002
        for pc, back, inside in ((arm, -up, across(fore, up)), (fa, fore, across(-up, fore))):
            pc.relief(e, back, inside, .095, .42)
            pc.cut(e + back * .004, unit(inside * T - back))
        r = sizes
        ball(side + 'ShoulderBall', side, 'Shoulder', side + 'Shoulder', S('Arm'), r['Shoulder'], 'chest', side + 'Arm')
        ball(side + 'ElbowBall', side, 'Elbow', side + 'Arm', e, min(r['Elbow'], inner), arm.name, side + 'ForeArm')
        ball(side + 'WristBall', side, 'Wrist', side + 'ForeArm', S('Hand'), r['Wrist'], fa.name, side + 'Hand')
        def joint(name, bones, groups, first, second, c, u, d, h, mid, reach, bend=0., ribs=.0016, shrink=.0035, most=.2, least=.35, fill=False):
            (oa, ra), (ob, rb) = mouth(tree_of(first), c, u, -u, h, reach[0], seg, shrink, mid * least, most), mouth(tree_of(second), c, d, d, h, reach[1], seg, shrink, mid * least, most)
            full = np.full(seg, mid)
            if fill: full = np.clip(contour(flesh, c, d - u, h, seg, PROPORTION['sleeve'], limit=.11), mid, mid * 1.35)
            sleeves.append(tuck(sleeve(name, side, bones, groups, c, u, d, h, (ra, full, rb), reach, q['rings'], ribs, bend, shift=(oa, ob)), tree_of(first, second), shrink + .0015))
        inward = unit(np.array([-x, .12, 0]))
        joint(side + 'ShoulderCuff', b('Shoulder', 'Arm'), ('chest', arm.name), yoke, arm, S('Arm'), inward, up, np.array([0, 0, x]), r['Shoulder'] * .95, (.030, .088), rad(20), most=r['Shoulder'] * 1.0)
        joint(side + 'ElbowCuff', b('Arm', 'ForeArm'), (arm.name, fa.name), arm, fa, e, -up, fore, unit(np.cross(up, fore)), r['Elbow'] * .94, (.055, .055), rad(22), fill=True)
        joint(side + 'WristCuff', b('ForeArm', 'Hand'), (fa.name, hand.group), fa, hand, S('Hand'), -fore, palm, unit(np.cross(fore, palm)), r['Wrist'] * .94, (.030, .026), 0, .001)
        parts += [yoke] if yoke not in parts else []; parts += [arm, fa, hand]
        # Thumb metacarpal: its own plate, cut out of the palm between the thumb and the index.
        t1, t2 = S('HandThumb1'), S('HandThumb2'); d = unit(t2 - t1); nrm = unit(np.cross(S('HandIndex1') - S('Hand'), S('HandPinky1') - S('Hand')))
        away = unit(across(t2 - S('HandIndex1'), nrm)); mid = (t2 + S('HandIndex1')) / 2 * .35 + t2 * .65
        thumb = hand.split(side + 'Thumb1', side + 'HandThumb1', ((t1 + d * .002, d), (mid, away))); thumb.small = True
        thumb.group = hand.group; parts.append(thumb)
        for finger in FINGERS:
            for k in (1, 2, 3):
                owner = f'{side}Hand{finger}{k}'; i = info[owner]
                before = info[f'{side}Hand{finger}{k - 1}'] if k > 1 else None
                holder = f'{side}Hand{finger}{k - 1}' if k > 1 else side + 'Hand'
                g = lambda k: hand.group if finger == 'Thumb' and k == 1 else f'{side}{finger}{k}'
                pc = thumb if finger == 'Thumb' and k == 1 else shell[f'{side}{finger}{k}']
                if pc is not thumb: pc.group = g(k); parts.append(pc)
                knuckle = 'Knuckle' + finger + str(max(k, 2) if finger == 'Thumb' else k)
                ball(f'{side}{finger}{k}Ball', side, knuckle, holder, i['a'], i['r'] * .92, g(k - 1) if k > 1 else hand.group, owner)
                u = -unit(i['a'] - (before['a'] if before else S('Hand'))); d = unit(i['b'] - i['a']); h = across(i['hinge'], d)
                if np.cross(d, h).dot(nrm) * x > 0: h = -h
                ln = np.linalg.norm(i['b'] - i['a']); lp = np.linalg.norm(i['a'] - before['a']) if before else .02
                sleeves.append(sleeve(f'{side}{finger}{k}Seal', side, (holder, owner), (g(k - 1) if k > 1 else hand.group, g(k)), i['a'], u, d, h,
                                      [np.full(small, i['r'] * v) for v in (.62, .80, .62)], (min(.009, lp * .42), min(.009, ln * .42)), 5, 0, rad(20)))
        # Leg
        thigh, shin = unit(S('Leg') - S('UpLeg')), unit(S('Foot') - S('Leg'))
        th, sn, foot = shell[side + 'Thigh'], shell[side + 'Shin'], shell[side + 'Foot']
        for pc in (th, sn, foot): pc.group = pc.name
        kn = S('Leg'); T = math.tan(rad(50))
        for pc, back in ((th, -thigh), (sn, shin)):
            inside = across(-FWD, back); pc.relief(kn, back, inside, .13, .26); pc.cut(kn + back * .004, unit(inside * T - back))
        toe = foot.copy(side + 'Toe', side + 'ToeBase', group=foot.group); tb = S('ToeBase'); fd = unit((tb - S('Foot')) * [1, 0, 1])
        foot.cut(tb - fd * .0015, unit(fd + UP * .30), .0016, .003); toe.cut(tb + fd * .0015, unit(-fd + UP * .30), .0016, .003)
        # The heel comes up behind the shin at toe-off.
        sn.cut(S('Foot') - shin * .026, unit(shin - fd * .75), .0016, .003)
        hip, ankle = room(S('UpLeg'), r['Hip'], X * x, th), room(S('Foot'), r['Ankle'], -fd, sn, foot)
        print('ROOM', side, 'hip', round(r['Hip'], 4), round(hip, 4), 'ankle', round(r['Ankle'], 4), round(ankle, 4))
        ball(side + 'HipBall', side, 'Knee', 'Hips', S('UpLeg'), hip, 'pelvis', side + 'UpLeg')
        ball(side + 'KneeBall', side, 'Knee', side + 'UpLeg', kn, r['Knee'], th.name, side + 'Leg')
        ball(side + 'AnkleBall', side, 'Knee', side + 'Leg', S('Foot'), ankle, sn.name, side + 'Foot')
        joint(side + 'HipCuff', ('Hips', side + 'UpLeg'), ('pelvis', th.name), pelvis, th, S('UpLeg'), UP, thigh, X, r['Hip'] * .96, (.045, .090), rad(-22), most=r['Hip'] * 1.02, shrink=.006)
        joint(side + 'KneeCuff', b('UpLeg', 'Leg'), (th.name, sn.name), th, sn, kn, -thigh, shin, X, r['Knee'] * .95, (.075, .075), rad(42), shrink=.005, fill=True)
        down = unit(UP * -1 + fd * .30)
        joint(side + 'AnkleCuff', b('Leg', 'Foot'), (sn.name, foot.name), sn, foot, S('Foot'), -shin, down, X, r['Ankle'] * .96, (.072, .036), 0, shrink=.004, fill=True)
        side_axis = np.cross(UP, fd); mid = np.array([tb[0], 0, tb[2]])
        mid[1] = (np.array([v for v in foot.points() if abs((v - tb).dot(fd)) < .02])[:, 1]).max() * .46
        # The toe plate gets thin and open between the toes, so the seal ends before that, under the plate.
        a, c = (np.min([contour(tree_of(p), mid + fd * v, fd, side_axis, seg, .0028, .003) for v in w], 0) for p, w in ((foot, (-.014,)), (toe, (.007, .011))))
        sleeves.append(tuck(sleeve(side + 'ToeSeal', side, b('Foot', 'ToeBase'), (foot.name, foot.name), mid, -fd, fd, side_axis, (a, np.minimum(a, c), c), (.020, .011), 5, 0, pivot=tb), tree_of(foot, toe), .002))
        parts += [th, sn, foot, toe]
    collar(cfg, q, J, M, studio, parts, sleeves)
    return parts, sleeves


FLARE = .5


def collar(cfg, q, J, M, studio, parts, sleeves):
    """A rigid ring on the chest and a flexible boot that follows the neck skin it covers."""
    n, seg = cfg['neck'], q['trunk']
    v, f, w = [], [], []
    for name in ('mesh_head', 'mesh_body'):
        m = M[name]; near = (np.abs(m['p'][:, 0]) < .085) & (m['p'][:, 1] < J['Head'][1] + .03) & (m['p'][:, 1] > n['base'] - .06)
        o = len(v); v += [Vector(p) for p in m['p']]; f += [tuple(int(i) + o for i in t) for t in m['f'] if near[t].all()]
        w += [{studio['names'][a]: b for a, b in zip(j, k) if b > 0} for j, k in zip(m['j'], m['w'])]
    from mathutils.kdtree import KDTree
    skin = BVHTree.FromPolygons(v, f); used = sorted({i for t in f for i in t})
    tree = KDTree(len(used)); [tree.insert(v[i], i) for i in used]; tree.balance()
    axis = lambda y: np.array([0, y, np.interp(y, [J['Neck'][1], J['Head'][1]], [J['Neck'][2], J['Head'][2]]) + .010])
    angle = 2 * math.pi * np.arange(seg) / seg
    line = lambda front, back: front + (back - front) * (1 - np.cos(angle)) / 2
    top, base = line(n['front'], n['back']), line(n['base'], n['base'] + .044)

    def ring(y, extra):
        """Points around the neck at a height per direction, `extra` outside the skin."""
        out = []
        for a, h in zip(angle, y):
            c = axis(h); d = np.array([math.sin(a), 0, math.cos(a)]); hit = skin.ray_cast(Vector(c + d * .3), Vector(-d), .3)
            out.append(.3 - hit[3] if hit[0] is not None else np.nan)
        r = np.array(out); ok = ~np.isnan(r); r = np.interp(np.arange(seg), np.arange(seg)[ok], r[ok], period=seg)
        for _ in range(3): r = np.maximum(r, np.convolve(np.r_[r[-1], r, r[0]], [.25, .5, .25], 'valid'))
        return np.array([axis(h) + np.array([math.sin(a), 0, math.cos(a)]) * (k + extra) for a, h, k in zip(angle, y, r)])
    # The chest gets a flat, tilted deck around the neck. A gorget sits on it, the boot comes out of it.
    across_ = np.stack([np.sin(angle), 0 * angle, np.cos(angle)], 1)

    def rounded(r, keep, above):
        """Only the lowest harmonics, raised until no sample falls below."""
        f = np.fft.rfft(r); f[keep + 1:] = 0; out = np.fft.irfft(f, len(r)); return out + max(0, (r - out).max()) * above
    c = np.array([axis(h) for h in base])
    throat = rounded(np.linalg.norm((ring(base + .002, PROPORTION['neck_clear'] + .005) - c)[:, [0, 2]], axis=1), 2, 1)
    inner = c + across_ * throat[:, None]
    slope, foot = np.polyfit(inner[:, 2], inner[:, 1], 1); deck = lambda p: p[:, 2] * slope + foot
    inner[:, 1] = deck(inner); normal = unit(np.array([0, 1, -slope])); at = np.array([0, foot, 0])
    trunk = [p for p in parts if p.name == 'Chest' or p.name.endswith('Yoke')]
    for p in trunk: p.cut(at, normal, 0, cap=CERAMIC)
    for s in sleeves:
        if s.name.endswith('YokeLiner'):
            for r in s.rings: r -= np.outer(np.maximum((r - at) @ normal + .004, 0), normal)
    shell = tree_of(*trunk); outer = c + across_ * (throat + PROPORTION['neck_skirt'])[:, None]; outer[:, 1] = deck(outer)
    # Where the chest drops away, the skirt goes down to it, a little outward, like the slope of a neck.
    down = unit_rows(across_ * FLARE - UP); hit = [shell.ray_cast(Vector(o - d * .02), Vector(d), .10) for o, d in zip(outer, down)]
    # Never further than the chest lies straight below, so that a collar that already sits flush stays flush.
    below = [shell.ray_cast(Vector(o + UP * .2), Vector(-UP), .5) for o in outer]
    below = np.array([max(0, o[1] - h[0][1]) if h[0] is not None else 0. for o, h in zip(outer, below)])
    fall = np.array([min(max(0, h[3] - .02) if h[0] is not None else 1, k * 1.2) for h, k in zip(hit, below)])
    fall = np.clip(rounded(fall, 4, 1), 0, .040)
    low = outer + down * fall[:, None]
    # The lower edge lies on the chest instead of standing in the air in front of it.
    gap = [shell.ray_cast(Vector(o), Vector(-d), .05) for o, d in zip(low, across_)]
    gap = np.array([h[3] if h[0] is not None and h[1].dot(Vector(d)) > 0 else 0. for h, d in zip(gap, across_)])
    low = low - across_ * np.clip(rounded(gap, 4, 0), 0, .020)[:, None]
    mix = lambda t, lift: inner + (outer - inner) * t + normal * lift
    prof = [low - UP * .003 - across_ * .002, low + UP * .0015, mix(.86, .0062), mix(.52, .0084), mix(.40, .0088), mix(.12, .0086), mix(0, .0066), inner - normal * .012]
    pts, faces, mats = prof, [], []
    for i in range(len(prof)):
        j = (i + 1) % len(prof)
        for a in range(seg):
            b = (a + 1) % seg; faces.append((i * seg + a, i * seg + b, j * seg + b, j * seg + a)); mats.append(ACCENT if i == 3 else JOINT if i > 5 else CERAMIC)
    steps = 7 if q['rings'] > 8 else 5
    rings = [inner - normal * .010 - across_ * .001, inner - across_ * .001]
    for i in range(1, steps):
        s = i / (steps - 1); rings.append(ring(inner[:, 1] + (top - inner[:, 1]) * s, PROPORTION['neck_clear'] + .0035 * (1 - s) + (.0016 if i % 2 == 0 else 0)))
    rings.append(ring(top + .0006, -.0012))  # The last ring turns in to the skin.
    skins = []
    for i, r in enumerate(rings):
        level = 0 if i < 2 else min(1, (i - 1) / 2)
        for p in r:
            got = {}
            for _, k, d in tree.find_n(Vector(p), 4):
                for bone, x in w[k].items():
                    bone = bone if bone in ('Spine2', 'Neck', 'Head') else 'Spine2'
                    got[bone] = got.get(bone, 0) + x / (d + 1e-4)
            total = sum(got.values()); got = {k: x / total * level for k, x in got.items()}; got['Spine2'] = got.get('Spine2', 0) + 1 - level
            skins.append(got)
    g = Gasket('NeckBoot', '', ('Spine2', 'Neck', 'Head'), ('neck', 'neck'), rings, [0 if i < 2 else min(1, (i - 1) / 2) for i in range(len(rings))], J['Neck'], skins)
    sleeves.append(g)
    pc = Piece('Collar', '', 'Spine2', np.concatenate(pts), faces, dict(made='collar'), 'neck')
    pc.bm.faces.ensure_lookup_table()
    for face, m in zip(pc.bm.faces, mats): face.material_index = m
    pc.orient(); parts.append(pc)


unit_rows = lambda v: v / np.linalg.norm(v, axis=1, keepdims=True)


# ---------- writing ----------------------------------------------------------------------------
def flatten(pc):
    """Triangles per material. Corners are split at hard edges, so plain vertex normals look machined."""
    bm = pc.bm
    bmesh.ops.dissolve_degenerate(bm, dist=1e-5, edges=bm.edges)
    bmesh.ops.triangulate(bm, faces=bm.faces)  # Last, because dissolving can leave larger faces.
    # The groove along the spine is part of the form, not an edge between two faces.
    limit = lambda e: rad(80 if max(abs(v.co.x) for v in e.verts) < .0015 else 38)
    hard = [e for e in bm.edges if len(e.link_faces) == 2 and (e.link_faces[0].material_index != e.link_faces[1].material_index or e.calc_face_angle(0) > limit(e))]
    bmesh.ops.split_edges(bm, edges=hard)
    out = {}
    for f in bm.faces:
        if len(f.verts) != 3: raise SystemExit(f'{pc.name}: a face is not a triangle')
        if f.calc_area() < 1e-10: continue
        v, idx, seen = out.setdefault(f.material_index, ([], [], {}))
        for c in f.verts:
            if c not in seen: seen[c] = len(v); v.append(tuple(c.co))
            idx.append(seen[c])
    return {m: (np.array(v), np.array(i)) for m, (v, i, _) in out.items()}


def finish(cid, lod, studio, donor, out, manifest):
    parts, sleeves = assemble(cid, lod, studio, donor)
    joints, groups, table = [], [], []
    index = lambda pool, x: pool.index(x) if x in pool else (pool.append(x), len(pool) - 1)[1]
    data = {m: dict(p=[], j=[], w=[], b=[], i=[], n=0) for m in range(3)}

    def emit(m, pos, js, ws, blend, idx):
        d = data[m]; start, tri = d['n'], sum(map(len, d['i']))
        d['p'].append(pos); d['j'].append(js); d['w'].append(ws); d['b'].append(blend); d['i'].append(idx + start); d['n'] += len(pos)
        return [m, start, len(pos), tri, len(idx)]
    for pc in parts:
        js = np.zeros((1, 4), int); js[0, 0] = index(joints, pc.owner); g = index(groups, pc.group)
        ranges = []
        for m, (pos, idx) in sorted(flatten(pc).items()):
            n = len(pos); ranges.append(emit(m, pos, np.repeat(js, n, 0), np.tile([255, 0, 0, 0], (n, 1)), np.zeros(n, int), idx))
        table.append(dict(name=pc.name, side=pc.side, kind=getattr(pc, 'cls', 'plate'), joints=[pc.owner], groups=[g, g], ranges=ranges, source=pc.source,
                          **({'pivot': pc.joint} if hasattr(pc, 'joint') else {})))
    for s in sleeves:
        seg = len(s.rings[0]); pos = np.concatenate(s.rings); js, ws, blend, idx = [], [], [], []
        for i, r in enumerate(s.rings):
            for k in range(seg):
                blend.append(round(s.weights[i] * 255))
                pairs = sorted((s.skin[i * seg + k] if s.skin else {s.bones[0]: 1 - s.weights[i], s.bones[1]: s.weights[i]}).items(), key=lambda x: -x[1])[:4]
                w = [round(x * 255) for _, x in pairs]; w[0] += 255 - sum(w)
                pairs = [(b, x) for (b, _), x in zip(pairs, w) if x > 0]
                js.append([index(joints, b) for b, _ in pairs] + [0] * (4 - len(pairs))); ws.append([x for _, x in pairs] + [0] * (4 - len(pairs)))
        for i in range(len(s.rings) - 1):
            for k in range(seg):
                a, b = i * seg + k, i * seg + (k + 1) % seg; idx += [a, b, b + seg, a, b + seg, a + seg]
        idx = np.array(idx)
        # Outward: away from the middle of the sleeve.
        t = pos[idx.reshape(-1, 3)]; c = np.repeat([r.mean(0) for r in s.rings[:-1]], seg * 2, 0)
        if (np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]) * (t.mean(1) - c)).sum() < 0: idx = idx.reshape(-1, 3)[:, ::-1].ravel()
        table.append(dict(name=s.name, side=s.side, kind='sleeve', joints=list(s.bones), groups=[index(groups, g) for g in s.groups],
                          rings=[len(s.rings), seg], ranges=[emit(JOINT, pos, np.array(js), np.array(ws), np.array(blend), idx)], source=dict(made='sleeve')))
    blobs, counts = [], []
    for m in range(3):
        d = data[m]; pos = np.concatenate(d['p']); idx = np.concatenate(d['i'])
        if len(pos) > 65535 or not np.isfinite(pos).all(): raise SystemExit('Bad geometry')
        counts.append([len(pos), len(idx)])
        blobs += [np.round(pos * 16000).astype('<i2').tobytes(), idx.astype('<u2').tobytes()]
        blobs += [np.concatenate(d[k]).astype('u1').tobytes() for k in 'jwb']
    public = [{k: v for k, v in t.items() if k != 'source'} for t in table]
    header = dict(format=FORMAT, id=cid, lod=lod, bones=len(studio['names']), joints=joints, groups=groups, unit=1 / 16000, materials=MATERIALS, neck=dict(front=round(STYLE[cid]['neck']['front'] - .008, 4), back=round(STYLE[cid]['neck']['back'] - .008, 4), reach=.080), counts=counts, parts=public)
    raw = json.dumps(header, separators=(',', ':')).encode() + b'\n'
    raw = raw + b''.join(blobs)
    path = os.path.join(out, f'{cid}{lod}.android')
    with open(path, 'wb') as fh: fh.write(gzip.compress(raw, 9, mtime=0))
    tri = {k: sum(r[4] for t in table if t['kind'] == k for r in t['ranges']) // 3 for k in ('plate', 'ball', 'sleeve')}
    cfg = STYLE[cid]; bones, islands, excluded = donor
    json.dump(dict(donor=DONOR_SHA, collection=cfg['collection'], armature=cfg['rig'], excluded=excluded, donorTriangles=sum(len(f) - 2 for i in islands for f in i['f']),
                   donorMeshes=len({i['object'] for i in islands}), donorDeformBones=len(bones), studio=studio['sha'], basis='(x, y, z) -> (x, z, -y), once', triangles=tri,
                   sidecar=dict(bytes=os.path.getsize(path), sha=hashlib.sha256(open(path, 'rb').read()).hexdigest()), **{**header, 'parts': table}),
              open(os.path.join(manifest, f'{cid}{lod}.json'), 'w'), indent=1)
    print('BAKED', cid + lod, 'plates', sum(t['kind'] == 'plate' for t in table), 'balls', sum(t['kind'] == 'ball' for t in table), 'sleeves', sum(t['kind'] == 'sleeve' for t in table),
          'triangles', tri, 'total', sum(tri.values()), 'vertices', [c[0] for c in counts], 'drivers', len(joints), 'bytes', os.path.getsize(path))


def main():
    ap = argparse.ArgumentParser()
    for name in ('blend', 'web', 'manifest'): ap.add_argument('--' + name, required=True)
    ap.add_argument('--only'); ap.add_argument('--out')
    a = ap.parse_args(sys.argv[sys.argv.index('--') + 1:])
    digest = lambda: hashlib.sha256(open(a.blend, 'rb').read()).hexdigest()
    if digest() != DONOR_SHA: raise SystemExit('Unexpected donor file')
    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(a.blend), load_ui=False, use_scripts=False)
    os.makedirs(a.manifest, exist_ok=True)
    for cid in STYLE:
        if a.only and a.only != cid: continue
        donor = read_donor(STYLE[cid])
        for lod in LODS: finish(cid, lod, read_glb(os.path.join(a.web, cid + lod + '.glb')) | dict(clay=read_clay(os.path.join(a.web, cid + '.clay'))), donor, a.out or a.web, a.manifest)
    if digest() != DONOR_SHA: raise SystemExit('The donor file changed')


if __name__ == '__main__': main()
