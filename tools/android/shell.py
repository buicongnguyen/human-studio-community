# Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at https://mozilla.org/MPL/2.0/.
"""Geometry helpers for bake.py: reading both rigs, closed rigid pieces and flexible sleeves."""
import gzip, hashlib, json, math, struct
import bpy, bmesh
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

CERAMIC, JOINT, ACCENT = 0, 1, 2
MATERIALS = ['ceramic', 'joint', 'accent']
FINGERS = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky']
UP = np.array([0., 1, 0])
FWD = np.array([0., 0, 1])


# ---------- reading -------------------------------------------------------------------------
def read_glb(path):
    b = open(path, 'rb').read()
    n = struct.unpack('<I', b[12:16])[0]
    j, blob = json.loads(b[20:20 + n]), b[28 + n:]

    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]
        c = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}[a['type']]
        t = {5126: 'f4', 5125: 'u4', 5123: 'u2', 5121: 'u1'}[a['componentType']]
        o = v.get('byteOffset', 0) + a.get('byteOffset', 0); s = v.get('byteStride')
        if s:
            return np.stack([np.frombuffer(blob, t, c, o + k * s) for k in range(a['count'])])
        return np.frombuffer(blob, t, c * a['count'], o).reshape(-1, c)
    skin = j['skins'][0]
    names = [j['nodes'][i]['name'] for i in skin['joints']]
    inverse = acc(skin['inverseBindMatrices']).reshape(-1, 4, 4).astype(float)
    joints = {n: np.linalg.inv(m.T)[:3, 3] for n, m in zip(names, inverse)}
    meshes = {}
    for node in j['nodes']:
        if 'mesh' not in node: continue
        p = j['meshes'][node['mesh']]['primitives'][0]; a = p['attributes']
        w = acc(a['WEIGHTS_0']).astype(float); w /= w.sum(1, keepdims=True)
        meshes[node['name']] = dict(p=acc(a['POSITION']).astype(float), j=acc(a['JOINTS_0']).astype(int), w=w, f=acc(p['indices']).reshape(-1, 3).astype(int))
    return dict(names=names, joints=joints, meshes=meshes, sha=hashlib.sha256(b).hexdigest())


def read_clay(path):
    """The smooth body of the same character: positions and triangles, without the turned-in collar."""
    raw = gzip.decompress(open(path, 'rb').read()); end = raw.index(b'\n'); h = json.loads(raw[:end])
    p = np.frombuffer(raw, '<i2', h['points'] * 3, end + 1).reshape(-1, 3) * h['unit']
    f = np.frombuffer(raw, '<u2', h['corners'], end + 1 + p.size * 2).reshape(-1, 3).astype(int)
    return p, f[:len(f) - h['rim'] * 2]


def triangles(faces):
    return np.array([(q[0], q[i], q[i + 1]) for q in faces for i in range(1, len(q) - 1)])


def section(p, f, at, axis, u, v, keep=None, one=False):
    """Where a plane cuts a surface: first and last place along u and along v, seen from `at`.
    Only the piece around the middle counts, so an arm beside the trunk does not widen it.
    one: only the closed outline that lies nearest around `at`, for a limb next to the trunk."""
    d = (p - at) @ axis; t = d[f]; cut = []
    for a, b in ((0, 1), (1, 2), (2, 0)):
        hit = t[:, a] * t[:, b] < 0; k = t[hit, a] / (t[hit, a] - t[hit, b]); cut.append((hit, p[f[hit, a]] + (p[f[hit, b]] - p[f[hit, a]]) * k[:, None]))
    ends = np.full((len(f), 2, 3), np.nan); have = np.zeros(len(f), int)
    for hit, q in cut:
        i = np.flatnonzero(hit); ends[i, have[i]] = q; have[i] += 1
    s = ends[have == 2] - at; s = np.stack([s @ u, s @ v], 2)
    if one:
        key = [[tuple(np.round(e * 1e5).astype(int)) for e in q] for q in s]; root = {}

        def find(a):
            while root.setdefault(a, a) != a: a = root[a]
            return a
        for a, b in key: root[find(a)] = find(b)
        loops = {}
        for q, (a, _) in zip(s, key): loops.setdefault(find(a), []).append(q)
        s = np.array(min((np.array(q) for q in loops.values() if len(q) > 5), key=lambda q: np.linalg.norm(q.reshape(-1, 2).min(0) + q.reshape(-1, 2).max(0)))); s = s.reshape(-1, 2)
        return np.array([s[:, 0].min(), s[:, 0].max(), s[:, 1].min(), s[:, 1].max()])
    if keep: s = s[keep(s)]
    if not len(s): return None
    lo, hi = s[:, :, 0].min(1), s[:, :, 0].max(1); a, b = np.inf, -np.inf
    i = np.argmin(np.where((lo <= 0) & (hi >= 0), 0, np.minimum(abs(lo), abs(hi)))); a, b = lo[i], hi[i]
    for _ in range(len(s)):
        near = (lo <= b + .002) & (hi >= a - .002); x, y = lo[near].min(), hi[near].max()
        if x == a and y == b: break
        a, b = x, y
    w = s[near, :, 1]
    return np.array([a, b, w.min(), w.max()])


def to_studio(co):
    """Blender Z up, facing -Y  ->  Studio Y up, facing +Z. Applied exactly once, here."""
    return np.array([co[0], co[2], -co[1]], float)


def read_donor(cfg):
    rig = bpy.data.objects[cfg['rig']]
    bones = {b.name[4:]: (to_studio(rig.matrix_world @ b.head_local), to_studio(rig.matrix_world @ b.tail_local))
             for b in rig.data.bones if b.use_deform and b.name.startswith('DEF-')}
    islands, excluded = [], []
    for o in bpy.data.collections[cfg['collection']].all_objects:
        if o.type != 'MESH': continue
        targets = [m.object.name for m in o.modifiers if m.type == 'ARMATURE' and m.object]
        if targets != [cfg['rig']]: raise SystemExit(f'{o.name}: unexpected armature {targets}')
        if o.name in cfg['skip']:
            excluded.append(o.name); continue
        me = o.data; n = len(me.vertices); parent = list(range(n))

        def find(a):
            while parent[a] != a:
                parent[a] = parent[parent[a]]; a = parent[a]
            return a
        for e in me.edges:
            a, b = find(e.vertices[0]), find(e.vertices[1])
            if a != b: parent[max(a, b)] = min(a, b)
        groups = {}
        for v in range(n): groups.setdefault(find(v), []).append(v)
        faces = {}
        for p in me.polygons: faces.setdefault(find(p.vertices[0]), []).append(tuple(p.vertices))
        for k, (root, ids) in enumerate(sorted(groups.items())):
            at = {v: i for i, v in enumerate(ids)}
            # The rest mesh, never the saved pose: modifiers are not evaluated.
            pts = np.array([to_studio(o.matrix_world @ me.vertices[v].co) for v in ids])
            weight = {}
            for v in ids:
                g = [x for x in me.vertices[v].groups if x.weight > 0]; s = sum(x.weight for x in g) or 1
                for x in g:
                    name = o.vertex_groups[x.group].name[4:]; weight[name] = weight.get(name, 0) + x.weight / s / len(ids)
            islands.append(dict(object=o.name, island=k, p=pts, f=[tuple(at[v] for v in f) for f in faces[root]],
                                weight=dict(sorted(weight.items(), key=lambda x: -x[1])),
                                vweight=[{o.vertex_groups[x.group].name[4:]: x.weight for x in me.vertices[v].groups if x.weight > 0} for v in ids]))
    return bones, islands, excluded


def name_island(i):
    """What a donor island is, from where it sits and which donor bones hold it."""
    p = i['p']; c = (p.min(0) + p.max(0)) / 2; r = np.linalg.norm(p - c, axis=1)
    ball = r.std() / r.mean() < .04
    side = 'Left' if c[0] > 0 else 'Right'
    keys = [k for k, w in i['weight'].items() if w > .2]
    base = sorted({k[:-6] if k.endswith('.L.001') or k.endswith('.R.001') else k[:-2] if k[-2:] in ('.L', '.R') else k for k in keys})
    sides = {k.replace('.001', '')[-1] for k in keys if k.replace('.001', '')[-2:] in ('.L', '.R')}
    if len(sides) == 1 and sides != {side[0]}: raise SystemExit(f'{i["object"]}: left and right are mixed')
    title = {'f_index': 'Index', 'f_middle': 'Middle', 'f_ring': 'Ring', 'f_pinky': 'Pinky', 'thumb': 'Thumb'}
    fingers = sorted((title[b[:-3]], int(b[-1])) for b in base if b[:-3] in title)
    if ball:
        if fingers: kind = 'Knuckle' + fingers[-1][0] + str(fingers[-1][1])
        elif base == ['upper_arm']: kind = 'Shoulder'
        elif base == ['forearm']: kind = 'Elbow'
        elif base == ['hand']: kind = 'Wrist'
        else: kind = 'Knee'
        return side, 'ball', kind, float(r.mean()), c
    if len(fingers) == 1 and i['object'] not in ('Hands', 'hands'):
        return side, 'plate', fingers[0][0] + str(fingers[0][1]), None, c
    for key, kind in (('upper_arm', 'UpperArm'), ('forearm', 'ForeArm'), ('thigh', 'Thigh'), ('foot', 'Foot')):
        if key in base: return side, 'plate', kind, None, c
    if 'shin' in base: return side, 'plate', 'Shin', None, c
    if i['object'].lower() == 'hands': return side, 'plate', 'Palm', None, c
    return '', 'plate', i['object'], None, c


# ---------- fitting -------------------------------------------------------------------------
unit = lambda v: v / np.linalg.norm(v)


def across(v, axis):
    return unit(v - axis * v.dot(axis))


def basis(axis, side):
    y = unit(axis); x = across(side, y)
    return np.stack([x, y, np.cross(x, y)], 1)


def limb(p, a, b, side, ta, tb, tside, girth, form=None):
    """Donor segment a-b onto Studio segment ta-tb. Only the length may differ from the girth scale.
    form: places along the segment, then thickness and shift across it, both ways, at each of them."""
    f, t = basis(b - a, side), basis(tb - ta, tside); long = np.linalg.norm(tb - ta)
    q = (p - a) @ f * [girth, long / np.linalg.norm(b - a), girth]
    if form is not None:
        at, size, shift = form; x = q[:, 1] / long
        for k, c in enumerate((0, 2)): q[:, c] = q[:, c] * np.interp(x, at, size[:, k]) + np.interp(x, at, shift[:, k])
    return ta + q @ t.T


class Piece:
    """One closed rigid shell in Studio bind space."""

    def __init__(self, name, side, owner, p, f, source, group=None, small=False):
        self.name, self.side, self.owner, self.source, self.group, self.small = name, side, owner, source, group or owner, small
        self.bm = bmesh.new()
        vs = [self.bm.verts.new(Vector(v)) for v in p]
        for q in f:
            try: self.bm.faces.new([vs[i] for i in q])
            except ValueError: pass
        self.bm.normal_update()

    def copy(self, name, owner, side=None, group=None):
        o = Piece.__new__(Piece)
        o.name, o.side, o.owner, o.source, o.small = name, side or self.side, owner, self.source, self.small
        o.group = group or owner; o.bm = self.bm.copy(); return o

    def orient(self):
        """Close open donor edges with recessed dark faces, face outward."""
        edges = [e for e in self.bm.edges if len(e.link_faces) == 1]
        if edges:
            made = bmesh.ops.holes_fill(self.bm, edges=edges, sides=0)['faces']
            for face in made: face.material_index = JOINT
        bmesh.ops.recalc_face_normals(self.bm, faces=self.bm.faces)
        if self.bm.calc_volume(signed=True) < 0: bmesh.ops.reverse_faces(self.bm, faces=self.bm.faces)

    def reduce(self, ratio):
        if ratio >= .999: return
        me = bpy.data.meshes.new('t'); bmesh.ops.triangulate(self.bm, faces=self.bm.faces); self.bm.to_mesh(me)
        for m in MATERIALS: me.materials.append(None)
        o = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(o)
        d = o.modifiers.new('d', 'DECIMATE'); d.ratio = ratio
        ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); out = bpy.data.meshes.new_from_object(ev)
        self.bm.free(); self.bm = bmesh.new(); self.bm.from_mesh(out)
        bpy.data.objects.remove(o); bpy.data.meshes.remove(me); bpy.data.meshes.remove(out)

    def cut(self, at, away, lip=.0022, depth=.004, cap=JOINT):
        """Remove everything on the `away` side of a plane and close the end with a recessed face."""
        geom = self.bm.verts[:] + self.bm.edges[:] + self.bm.faces[:]
        got = bmesh.ops.bisect_plane(self.bm, geom=geom, dist=1e-6, plane_co=Vector(at), plane_no=Vector(away), clear_outer=True)['geom_cut']
        edges = [e for e in got if isinstance(e, bmesh.types.BMEdge) and e.is_valid and len(e.link_faces) == 1]
        if len(edges) < 3: return 0
        made = [g for g in bmesh.ops.triangle_fill(self.bm, edges=edges, use_beauty=True, use_dissolve=False)['geom'] if isinstance(g, bmesh.types.BMFace)]
        if not made: raise SystemExit(f'{self.name}: the cut could not be closed')
        n = Vector(away)
        flip = [face for face in made if face.normal.dot(n) < 0]
        if flip: bmesh.ops.reverse_faces(self.bm, faces=flip)
        if lip:
            # A ceramic rim with visible thickness, then a dark recess that the gasket enters.
            # In a sharp corner an even rim would cross itself, so there the points move in less.
            for face in made: face.material_index = CERAMIC
            loop = {v for face in made for v in face.verts if any(len([k for k in e.link_faces if k in set(made)]) == 1 for e in v.link_edges)}
            start = {tuple(v.co) for v in loop}
            rim = bmesh.ops.inset_region(self.bm, faces=made, thickness=lip, use_even_offset=False, use_boundary=True)['faces']
            for step in range(14):
                self.bm.normal_update(); bad = [face for face in rim if face.calc_area() > 1e-11 and face.normal.dot(n) < .3]
                if not bad: break
                for face in bad:
                    outer = [v for v in face.verts if tuple(v.co) in start]
                    for v in face.verts:
                        if outer and tuple(v.co) not in start: v.co = v.co.lerp(min(outer, key=lambda o: (o.co - v.co).length).co, .45 if step < 12 else 1)
            # A second, tiny outline (a dent in the plate that the plane just touches) gets no rim of its own.
            loose, groups = set(rim), []
            while loose:
                group = [loose.pop()]
                for face in group:
                    for e in face.edges:
                        for g in e.link_faces:
                            if g in loose: loose.discard(g); group.append(g)
                groups.append(group)
            most = max(sum(f.calc_area() for f in g) for g in groups)
            for g in groups:
                if sum(f.calc_area() for f in g) < most * .35:
                    for f in g: f.material_index = cap
            # Nor does the bottom of a narrow dent: only a dark line would show between its two sides.
            hull = bmesh.new(); [hull.verts.new(c) for c in start]; bmesh.ops.convex_hull(hull, input=hull.verts[:])
            sides = [(e.verts[0].co.copy(), e.verts[1].co.copy()) for e in hull.edges if e.is_boundary or len(e.link_faces) < 2 or e.calc_face_angle(0) > 3]; hull.free()
            def inside(c):
                return min(((a + (b - a) * min(1, max(0, (c - a).dot(b - a) / (b - a).length_squared))) - c).length for a, b in sides) if sides else 0
            for f in rim:
                if inside(f.calc_center_median()) > .008: f.material_index = cap
            made_set = set(made); solid = [f for f in self.bm.faces if f not in made_set]; self.bm.verts.index_update()
            outer = BVHTree.FromPolygons([v.co.copy() for v in self.bm.verts], [[v.index for v in f.verts] for f in solid])
            wall = bmesh.ops.inset_region(self.bm, faces=made, thickness=0, depth=-depth, use_even_offset=False, use_boundary=True)['faces']
            for face in made + wall: face.material_index = cap
            # Where the plate runs almost along the cut, the recess is less deep, so that it stays inside the plate.
            down = -n.normalized()
            for v in {v for face in made for v in face.verts}:
                top = v.co - down * depth; hit = outer.ray_cast(top + down * 1e-5, down, depth * 2)
                if hit[0] is not None: v.co = top + down * min(depth, hit[3] * .5)
        else:
            for face in made: face.material_index = cap
        self.bm.normal_update()
        return len(made)

    def relief(self, pivot, back, inside, length, amount):
        """Slim the bending side toward a hinge, so that two plates can fold without meeting."""
        for v in self.bm.verts:
            d = np.array(v.co) - pivot; u, t = d.dot(back), d.dot(inside)
            if t > 0: v.co -= Vector(inside * t * t / (t + .012) * amount * smooth(1 - u / length))  # Without a crease.
        self.bm.normal_update()

    def taper(self, y, length, amount):
        """Draw the end at height y inward, so that it slides inside the next plate when the trunk bends."""
        c = np.array([0, 0, self.points()[:, 2].mean()])
        for v in self.bm.verts:
            w = smooth(1 - abs(v.co.y - y) / length); d = np.array([v.co.x, 0, v.co.z]) - c; r = np.linalg.norm(d)
            if w and r > .02: v.co -= Vector(d / r * amount * w)
        self.bm.normal_update()

    def split(self, name, owner, planes, fill=JOINT):
        """Move the faces inside every half space into a piece of their own, and close both."""
        for at, n in planes:
            geom = self.bm.verts[:] + self.bm.edges[:] + self.bm.faces[:]
            bmesh.ops.bisect_plane(self.bm, geom=geom, dist=1e-6, plane_co=Vector(at), plane_no=Vector(n))
        test = lambda f: all((np.array(f.calc_center_median()) - at).dot(n) > 0 for at, n in planes)
        other = self.copy(name, owner)
        for bm, keep in ((self.bm, False), (other.bm, True)):
            bm.faces.ensure_lookup_table()
            gone = [f for f in bm.faces if test(f) != keep]
            bmesh.ops.delete(bm, geom=gone, context='FACES')
            edges = [e for e in bm.edges if len(e.link_faces) == 1]
            before = {f: f.normal.copy() for f in bm.faces}
            for f in bmesh.ops.holes_fill(bm, edges=edges, sides=0)['faces']: f.material_index = fill
            # An outline that touches itself is no single face. It is closed with triangles instead.
            edges = [e for e in bm.edges if len(e.link_faces) == 1]
            if edges:
                for f in bmesh.ops.triangle_fill(bm, edges=edges, use_beauty=True, use_dissolve=False)['geom']:
                    if isinstance(f, bmesh.types.BMFace): f.material_index = fill
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            # The faces that were there already know which side is out. A small cut piece need not.
            if sum(f.normal.dot(n) * f.calc_area() for f, n in before.items()) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        return other

    def band(self, at, axis, width, material, sink=0.):
        """Inlay a stripe: two parallel cuts, then recolour what lies between them."""
        axis = unit(np.array(axis, float)); at = np.array(at, float)
        for s in (-.5, .5):
            geom = self.bm.verts[:] + self.bm.edges[:] + self.bm.faces[:]
            bmesh.ops.bisect_plane(self.bm, geom=geom, dist=1e-6, plane_co=Vector(at + axis * width * s), plane_no=Vector(axis))
        faces = [f for f in self.bm.faces if f.material_index == CERAMIC and abs((np.array(f.calc_center_median()) - at).dot(axis)) < width * .5 - 1e-6]
        for f in faces: f.material_index = material
        return len(faces)

    def points(self):
        return np.array([v.co for v in self.bm.verts])


# ---------- gaskets -------------------------------------------------------------------------
class Gasket:
    """A flexible sleeve between two neighbouring joints. Rings run from the first plate to the second."""

    def __init__(self, name, side, bones, groups, rings, weights, pivot, skin=None):
        self.name, self.side, self.bones, self.groups, self.pivot = name, side, bones, groups, pivot
        self.rings, self.weights = rings, weights
        self.skin = skin  # Only for a documented compound joint: per vertex {joint: weight}.


def smooth(x):
    x = min(1., max(0., x)); return x * x * (3 - 2 * x)


def turn(axis, angle):
    x, y, z = axis; c, s = math.cos(angle), math.sin(angle); k = 1 - c
    return np.array([[c + x * x * k, x * y * k - z * s, x * z * k + y * s], [y * x * k + z * s, c + y * y * k, y * z * k - x * s], [z * x * k - y * s, z * y * k + x * s, c + z * z * k]])


def sleeve(name, side, bones, groups, centre, up, down, hinge, radii, reach, rings, ribs=0., bend=0., pivot=None, flat=.22, shift=None):
    """A sleeve from the plate at `up` to the plate at `down`, as seen from its centre.
    It is shaped in the middle of its travel, `bend` past the rest pose, and the skinning is then
    undone to get the rest shape. radii: outlines at the first end, the middle and the last end.
    shift: where the middle of each plate mouth lies beside the joint axis."""
    pivot = centre if pivot is None else pivot
    q = turn(hinge, bend); mid = q @ down
    la, lb = reach; ra, rm, rb = (np.asarray(r, float) for r in radii); seg = len(ra)
    oa, ob = (np.zeros(3), np.zeros(3)) if shift is None else (shift[0], q @ shift[1])
    ctrl = [centre + up * la + oa, centre + up * la * .36 + oa * .4, centre + mid * lb * .36 + ob * .4, centre + mid * lb + ob]
    out, weights = [], []
    for i in range(rings):
        s = i / (rings - 1); t = 1 - s
        c = ctrl[0] * t ** 3 + ctrl[1] * 3 * t * t * s + ctrl[2] * 3 * t * s * s + ctrl[3] * s ** 3
        d = unit((ctrl[1] - ctrl[0]) * t * t + (ctrl[2] - ctrl[1]) * 2 * t * s + (ctrl[3] - ctrl[2]) * s * s)
        x = across(hinge, d); y = np.cross(d, x)
        r = ra + (rm - ra) * smooth(s * 2) if s < .5 else rm + (rb - rm) * smooth(s * 2 - 1)
        if ribs and 0 < i < rings - 1 and i % 2: r = r - ribs  # Bellows. The ends stay plain.
        w = smooth((s - flat) / (1 - 2 * flat))
        back = np.linalg.inv((1 - w) * np.eye(3) + w * q)
        a = 2 * math.pi * np.arange(seg) / seg
        ring = c + (np.outer(np.cos(a), x) + np.outer(np.sin(a), y)) * r[:, None]
        out.append(pivot + (ring - pivot) @ back.T); weights.append(w)
    return Gasket(name, side, bones, groups, out, weights, pivot)


def tuck(gasket, tree, gap):
    """Pull a sleeve in wherever a plate lies closer to its middle than the sleeve does."""
    rings = np.asarray(gasket.rings, float); c = rings.mean(1, keepdims=True); d = rings - c; r = np.linalg.norm(d, axis=2); f = np.ones(r.shape)
    for k, i in np.ndindex(*r.shape):
        # A plate is a closed solid. The ray may first enter it through its open end; the side where it leaves counts.
        n = Vector(d[k, i] / r[k, i]); far = 0.
        for _ in range(6):
            hit = tree.ray_cast(Vector(c[k, 0]) + n * far, n, r[k, i] + gap - far)
            if hit[0] is None: break
            far += hit[3]
            if hit[1].dot(n) > 0: f[k, i] = max((far - gap) / r[k, i], .5); break
            far += 1e-5
            if far >= r[k, i] + gap: break
    for _ in range(3):  # Spread the correction around and along the sleeve, so that it does not pinch.
        f = np.minimum(f, (np.roll(f, 1, 1) + f * 2 + np.roll(f, -1, 1)) / 4)
        f[1:-1] = np.minimum(f[1:-1], (f[:-2] + f[1:-1] * 2 + f[2:]) / 4)
    gasket.rings = list(c + d * f[:, :, None])
    return gasket


def room(centre, r, way, *pieces):
    """The largest ball up to r that stays under the outside of the plates around it, on the side `way` that shows.
    Where a ray leaves through a cut face the ball may show: that is the opening of the joint."""
    tree, mats, n = tree_of(*pieces), [f.material_index for p in pieces for f in p.bm.faces], 600; least = r
    for k in range(n):
        z = 1 - (2 * k + 1) / n; a = k * 2.399963; d = Vector((math.cos(a) * math.sqrt(1 - z * z), z, math.sin(a) * math.sqrt(1 - z * z))); far = 0.
        if np.dot(d, way) < .5: continue
        while far < r:
            hit = tree.ray_cast(Vector(centre) + d * far, d, r + .0015 - far)
            if hit[0] is None: break
            far += hit[3]
            if hit[1].dot(d) > .5 and mats[hit[2]] == CERAMIC: least = min(least, far - .0015)
            far += 1e-5
    return least


def mouth(tree, centre, toward, axis, hinge, reach, seg, shrink, least=0., most=1.):
    """Where a sleeve can sit inside a plate: offset from the joint axis and an outline that stays
    inside the plate all the way from its rim to the hidden end of the sleeve."""
    shift = np.zeros(3); x = across(hinge, unit(axis)); y = np.cross(unit(axis), x)
    a = 2 * math.pi * np.arange(seg) / seg; ring = np.outer(np.cos(a), x) + np.outer(np.sin(a), y)
    for _ in range(4):
        r = contour(tree, centre + toward * reach + shift, axis, hinge, seg)
        shift = shift + (ring * r[:, None]).mean(0)
    r = contour(tree, centre + toward * reach + shift, axis, hinge, seg)
    for k in (.88, .76): r = np.minimum(r, contour(tree, centre + toward * reach * k + shift * (.4 + .6 * k), axis, hinge, seg))
    return shift, np.clip(r - shrink, least, most)


def contour(tree, centre, axis, hinge, seg, shrink=0., least=0., most=1., limit=.45):
    """Outline of a shell around a centre, by casting rays inward from outside. Same angles as sleeve()."""
    x = across(hinge, unit(axis)); y = np.cross(unit(axis), x); r = np.full(seg, np.nan)
    for k in range(seg):
        a = 2 * math.pi * k / seg; d = x * math.cos(a) + y * math.sin(a)
        hit = tree.ray_cast(Vector(centre + d * limit), Vector(-d), limit)
        if hit[0] is not None: r[k] = limit - hit[3]
    ok = ~np.isnan(r)
    if not ok.any(): raise SystemExit(f'No outline at {centre}')
    r = np.interp(np.arange(seg), np.arange(seg)[ok], r[ok], period=seg)
    for _ in range(2): r = np.minimum(r, np.convolve(np.r_[r[-1], r, r[0]], [.25, .5, .25], 'valid'))
    return np.clip(r - shrink, least, most)


def tree_of(*pieces):
    v, f = [], []
    for p in pieces:
        p.bm.verts.index_update(); o = len(v)
        v += [x.co.copy() for x in p.bm.verts]; f += [[x.index + o for x in face.verts] for face in p.bm.faces]
    return BVHTree.FromPolygons(v, f)
