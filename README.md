# Human Studio Community

Original code © 2026 **Bui Cong Nguyen** · [SolluxLabs.com](https://solluxlabs.com/)

[Open A06](https://buicongnguyen.github.io/human-studio-community/) · [Open A08](https://buicongnguyen.github.io/human-studio-community/#a08) · [Compare both](https://buicongnguyen.github.io/human-studio-community/#pair) · [R14 reel](https://buicongnguyen.github.io/human-studio-community/reel.html)

## Face Fit examples

[Try Face Fit in your browser](https://buicongnguyen.github.io/human-studio-community/fit.html) · [Open the web gallery](https://buicongnguyen.github.io/human-studio-community/fit-examples.html) · [Browse all 12 full-size sheets](docs/face-fit/README.md)

Each pair shows **Basic fit on the left** and **Face Fit on the right**. Select a pair to see the same 3D head from five angles. All 12 examples use the A06 preset and one front-facing portrait each, with no manual adjustments.

| Examples 01–04 | Examples 05–08 | Examples 09–12 |
|:---:|:---:|:---:|
| [![Example 01: basic fit (left) and Face Fit with portrait materials (right), bob](docs/face-fit/pair-01.webp)](docs/face-fit/sheet-01.webp)<br>[01 · Bob](docs/face-fit/sheet-01.webp) | [![Example 05: basic fit (left) and Face Fit with portrait materials (right), swept back](docs/face-fit/pair-05.webp)](docs/face-fit/sheet-05.webp)<br>[05 · Swept back](docs/face-fit/sheet-05.webp) | [![Example 09: basic fit (left) and Face Fit with portrait materials (right), shoulder length](docs/face-fit/pair-09.webp)](docs/face-fit/sheet-09.webp)<br>[09 · Shoulder length](docs/face-fit/sheet-09.webp) |
| [![Example 02: basic fit (left) and Face Fit with portrait materials (right), bob](docs/face-fit/pair-02.webp)](docs/face-fit/sheet-02.webp)<br>[02 · Bob](docs/face-fit/sheet-02.webp) | [![Example 06: basic fit (left) and Face Fit with portrait materials (right), long · cropped input](docs/face-fit/pair-06.webp)](docs/face-fit/sheet-06.webp)<br>[06 · Long · cropped input](docs/face-fit/sheet-06.webp) | [![Example 10: basic fit (left) and Face Fit with portrait materials (right), shoulder length](docs/face-fit/pair-10.webp)](docs/face-fit/sheet-10.webp)<br>[10 · Shoulder length](docs/face-fit/sheet-10.webp) |
| [![Example 03: basic fit (left) and Face Fit with portrait materials (right), shoulder length](docs/face-fit/pair-03.webp)](docs/face-fit/sheet-03.webp)<br>[03 · Shoulder length](docs/face-fit/sheet-03.webp) | [![Example 07: basic fit (left) and Face Fit with portrait materials (right), bob](docs/face-fit/pair-07.webp)](docs/face-fit/sheet-07.webp)<br>[07 · Bob](docs/face-fit/sheet-07.webp) | [![Example 11: basic fit (left) and Face Fit with portrait materials (right), long · cropped input](docs/face-fit/pair-11.webp)](docs/face-fit/sheet-11.webp)<br>[11 · Long · cropped input](docs/face-fit/sheet-11.webp) |
| [![Example 04: basic fit (left) and Face Fit with portrait materials (right), swept back](docs/face-fit/pair-04.webp)](docs/face-fit/sheet-04.webp)<br>[04 · Swept back](docs/face-fit/sheet-04.webp) | [![Example 08: basic fit (left) and Face Fit with portrait materials (right), swept back](docs/face-fit/pair-08.webp)](docs/face-fit/sheet-08.webp)<br>[08 · Swept back](docs/face-fit/sheet-08.webp) | [![Example 12: basic fit (left) and Face Fit with portrait materials (right), shoulder length](docs/face-fit/pair-12.webp)](docs/face-fit/sheet-12.webp)<br>[12 · Shoulder length](docs/face-fit/sheet-12.webp) |

The new examples include regional skin and lip colors, iris and brow color, and hair highlights. They use **Color 100%**, **Detail 70%** and **Makeup 0%**. To try it, choose a portrait and select **Fit face & hair**, then open **Appearance**. Switch to **Same hair** to compare just the face shape. Side views and hidden hair are estimates from a single image.

## Auto Rig Lite (experimental)

Open Character → Rig your model. Try the static F01 sample, or choose one trusted, unrigged Y-up, +Z-facing humanoid GLB in a symmetric A or T pose, with separated legs. The local worker estimates a skeleton from cross-sections and assigns four bone weights per vertex by distance to bone segments. Inspect the skeleton and motion, then download a GLB with or without the test animation. No upload or AI weights.

This is approximate body skinning, not the built-in character rig or a VRM converter. No facial or finger controls. Loose garments, long hair and overlapping limbs can deform incorrectly. Requires a self-contained triangle mesh, no extensions, shape keys, animation, sparse data or rig. Limits: 24 MB, 80k vertices on coarse pointers or 180k otherwise.

## Male characters

Open #m01, #m02 or #m03 (Blond). Compare with #men (M01 and M02) or #men-blond (M03 and M01). All three characters have their own adult male base, face, body adjustments and motion packs. All support crop or slicked-back hair, casual or sport outfits, Explore, singing, project saves and character export. Model files are fetched on selection.

Choose Balanced, Lean, Athletic, Runner, Broad frame, Strong, Fuller, Long legs or Original. In Torso, adjust chest muscle, back width and taper independently. Chest muscle is a separate geometry control, not a renamed bust slider.

## Body mode: Human, White Clay, Android (A06 and M01)

Choose A06 or M01, then **Body → Body mode**. The character keeps its head, hair, face, eyes, voice and every motion in all three.

- **Human**: the person with their clothes. The default. Its visitors never download the other bodies.
- **White Clay**: one smooth, matte mannequin from the neck to the fingers and toes, in the character's own proportions. All body sliders reshape it. This is not the Clay view, which only recolors what is there.
- **Android**: robot panels with ball joints and flexible sleeves.

- The panels move on the character's own 112 joints, with all 30 finger joints. Each hard panel follows one joint and stays rigid. Flexible sleeves cover the neck, shoulders, elbows, wrists, fingers, waist, hips, knees, ankles and toes.
- Body presets and sliders reshape the panels. Dimmed sliders (shoulder muscle, plus bust height and spacing on A06 or thigh girth on M01) barely affect a hard shell. Their values are kept for Human.
- Outfit, top and bottom color are switched off under White Clay and Android, and come back with Human. Hairstyle and hair color still work.
- Switching does not stop a song, a dance or your face animation. The choice is saved with the character, in project files and in Explore. GLB and VRM exports contain the visible body only.
- Links: `?body=white-clay#a06` or `?body=android#m01` open that body for one visit and save nothing. Copy link never includes the body mode.
- White Clay is made from the CC0 MakeHuman base mesh. The Android figures are adapted from Body-chan and Body-kun by vinchau (CC0). The combined character is not CC0, see [ASSET_LICENSE.md](ASSET_LICENSE.md).

The .android files are gzip streams: a JSON header line with joints, parts and ranges, then 16-bit positions, 16-bit triangles and 8-bit joints, weights and blends for each of three materials. To make them again, run `tools/android/bake.py` in Blender 5.2 with the original .blend file. The script opens it read-only and checks its hash. It sizes the panels from the character's White Clay body, by one set of rules for both. Only the places of the seams, and the hip balls that fit the sockets of the two original designs, are listed per character.

The .clay files are gzip streams too: a JSON header line, then positions, triangles, joints, weights and the offsets of every body slider. `node tools/clay/bake.mjs <human-studio folder> web` makes them from the private character generator. Everything runs in the browser from static files: no server, no AI service.

## Make your first character

The menu follows the order of the work: **Character**, **Body**, **Face**, **Motion**, **Scene**, **Save**. Every choice is a visible button. **Next** at the end of each step opens the following one, and you can jump to any step at any time.

1. In Character, pick a human by picture, then choose a hairstyle, an outfit and colors. Each outfit includes the matching body coverage. Build sliders carry over, but contours can vary. Reset wardrobe restores the original meshes and colors. Explore and exports use these choices too.
2. In Body, choose a body type and fine-tune it. In Motion, preview an action or a dance. Opening Face moves the camera close to the face, and leaving it returns to your earlier view. Under Face, Eye contact defaults to on. It fades between 24° and 35° from the head, including in Explore. Switch it off in the editor to use manual gaze. Camera following is a preview effect, not baked into exports. Switching wardrobe replaces the rig and clears a custom motion preview.
3. Save → Save project creates a small .studio.json file. Share it directly; Copy link shares only a public starting view. Save → Open project checks the file before asking to replace your active timeline and the selected character’s settings.
4. Projects contain public preset ID, body sliders, wardrobe, tints, portrait proportions, eye contact, gaze, action, time and expression keys. They omit photos, audio, imported motion, local models, lighting and camera. Use the same editor version for best results.

**[Face Fit · Photo to 3D](https://buicongnguyen.github.io/human-studio-community/fit.html)**: Character or Face → Face from a photo opens a separate A06 workspace. Choose a front-facing JPEG, PNG or WebP of one person (up to 12 MB, 24 MP), then **Fit face & hair**. Start with open eyes, closed lips and even lighting. Use Contours to inspect measurements, or choose Same hair to isolate geometry. Face shape controls deformation from the A06 base. Extra crown adds 0–6 mm to the upper hair surface (default 2 mm). Open **Appearance** to adjust Color, Detail and Makeup. Select a region, then edit the swatch or choose **Pick from photo** and tap the original. Reset one region with **Reset color**, or **Restore automatic** for the whole palette. Uncheck **Use portrait materials** to compare with the earlier tint on the same fitted shape. Camera and expression buttons affect preview only; GLB (A-pose or T-pose) and VRM export the fitted, styled A06 at rest, not changes in the main editor.

This is a single-image estimate, not a scan. Side and back views, cropped hair and depth are inferred. The error compares eight frontal proportions in units of pupil spacing at full strength, using the same detector and fixed hair for both models. It does not measure identity. If segmentation is unavailable the original hairstyle is used. First fit fetches pinned models from Google. Photos stay in memory in this tab. Clear removes the current input and fit. Use images you have permission to use; [export terms](EXPORT_LICENSE.md) apply.

**Material transfer** uses A06's UVs, not a scan or a full photo wrap. It estimates regional color and fine brightness variations, keeps the eye whites and pupils separate, and reuses the same skin map on the neck and body. Makeup is off by default. The baked maps are in the exports; the source image is not. The result can still reflect the original lighting. Treat the exports as portrait-derived data. [Repeat the local comparison](test/review/README.md).

**Free photo preview**: Face → Match face shape. Mark the two pupil centers, both cheek edges and chin in a frontal, neutral portrait. This estimates lower face width and length on the selected preset, not a scanned likeness. Only two bounded adjustments persist in browser storage and projects. Reset face fit removes both. Use photos you have permission to use.

## Export and record

Select a single public human. Save → Avatar · VRM exports a T-pose avatar with 112 rig joints, 54 humanoid mappings and nine expression presets (blinks, happy and five vowels). Standard glTF materials are used, without spring bones or MToon. Camera tracking stays in the preview. Under **Starting pose**, choose A-pose or T-pose for both GLB files; the choice follows the pose on screen (Motion → A-pose or T-pose). Save → Still character · GLB exports the fitted rest model, with the surface and the skeleton both in the chosen pose. Moving character · GLB adds one eight-bar Club routine or four seconds of another built-in action and expression keys. With a T-pose start, the moving file turns only the joints and keeps the A-pose surface data, so the motion looks the same; Blender may therefore show its rest pose as an A-pose. Phones use the lightweight model. No imported rigs, custom clips, scenery, audio or singing tracks are embedded. Outputs: see [terms](EXPORT_LICENSE.md).

Record video, in the bottom bar and in Save, captures live playback for up to 90 seconds (up to 1280 × 720, browser-dependent WebM or MP4). It records the song when one is playing. On the opening screen it starts the song for you. Stop & save downloads the recording. No microphone is requested.

## Character tools

- Save → Save build / Load build: transfer proportions across seven public humans. Cross-family imports ask before discarding unsupported controls. Loading replaces the active build and can be undone. JSON contains slider values only, not geometry, clothes or animations. A saved Original preview exports the default shape.
- Face → Expression: choose a look, adjust sliders, then Set keyframe. The preview preserves head turn, tilt and arm motion. Hello and Listen replace the animation track.
- The buttons above the character choose the camera. Portrait and Waist & hips frame the current pose, including seated and comparison views. Left and right 45° show full-body three-quarter views.

## Sing along

On the opening screen, **Play song** starts **Good Morning, Little Village** just before the first sung word. Audio loads only on request. Use the globe beside the theme button to change the editor language. The browser remembers your choice; the original song and lyrics stay in English.

[Open Sing along](https://buicongnguyen.github.io/human-studio-community/#sing) or choose Motion on a public human. Select **Good Morning, Little Village** there to hear the full 55-second song including its intro, with highlighted lyrics and vocal-driven lip rounding, stretching, cheek and brow motion. Short melody generates a short original vowel melody locally. Your song file plays a local audio file and estimates mouth activity from sound (instruments can also trigger it). For more accurate timing select both song.m4a and song.mouth.json together: fps, scale, open and optional pucker arrays as used in the village game. Neither file is uploaded. End song returns to the expression timeline; song animation is not recorded in keyframes.

## R45–R62 · Body & motion

Open Body on any public human. New profiles start with Balanced. On A06 and A08, choose Athletic, Long legs, Petite, Lean, Curved, Fuller, Broad shoulders or Long torso for a different starting point. These are artistic presets, not body measurements. Reset returns to Balanced. Select the Original body type to keep the unmodified model; Show original is a temporary comparison. On A06 and A08, bust volume A–G changes only the bust slider. These are relative morph levels, not garment sizes. C is the original volume and D matches Balanced. Use Torso → Bust volume for intermediate values. Height scales the whole figure. The other 31 controls interpolate precomputed positive and negative displacements from Avatar Studio's shape, garment and joint solver. Percentages mean slider travel, not percentage changes in circumference. Each profile is saved separately in browser storage. Original temporarily bypasses edits. Undo is per editing session. Private R26 imports keep their original shape.

The .body files are gzip streams: JSON header and newline, then signed little-endian 16-bit deltas (0.05 mm units). Each control has two blocks in negative/positive order. Each block holds all part positions in GLB order then the 112 joint translations. This approximation is not a full nonlinear re-fit or cloth simulation. Large combined edits can clip. The reference meshes and GLBs stay unchanged.

The .moves files contain gzip JSON skeletal tracks fitted to each rig. See [motion credits and terms](web/motion-credits.txt) for the Ohio State Open Motion Project (CC BY 3.0) and Quaternius (CC0). Dance, singing gestures and wave are procedural additions, not recordings of those actions. Studio fits cycles to its four-second expression timeline. Explore uses travel distance for walk/run, blends actions and adjusts root height against the level park. Select Sit on bench to move to the nearest seat. Explore is silent.

Local motion preview accepts the first compatible skeletal rotation clip in a self-contained FBX or GLB up to 60 MB. Use trusted files with Mixamo or Studio bone names. Clips that start in a T-pose are matched to the A-pose arms first. This is a rotation-only retarget, not a general importer. The file is not saved or sent to Explore.

## R37–R44 · Willow Park

[Explore](https://buicongnguyen.github.io/human-studio-community/explore.html) · [Side by side](https://buicongnguyen.github.io/human-studio-community/#studio-pair)

The two Studio editions are new fictional presets, independently parameterized with CC0 MakeHuman library assets. The white Stadium kit uses original runtime canvas lettering. Neither the research meshes, fitted face and iris maps nor any private motion clips are bundled. The R14 reel remains a separate promotional render. Community models remain selectable and unchanged.

Use WASD or arrows and Shift, or drag the left stick and toggle Run. Drag the scene to look around. Reset returns to the crossing approach. Choose a new walker without losing your location. Explore loads public presets only, not local files. R62 replaces the earlier procedural gait with retargeted locomotion.

## R27–R32 Live 3D

A06 and A08 Community are new fictional characters, not the fitted research meshes or the character shown in the R14 video. They use [MakeHuman CC0 system assets](https://www.makehumancommunity.org/about/license.html). Each has 112 joints and 30 facial targets. The site loads a lighter model on phones and requests A08 when needed. No file selection, login or camera required.

Drag horizontally or vertically to orbit, use the wheel or pinch to zoom, and right-drag or use two fingers to pan. Use the separate reel for the old fixed-angle render. The optional R26 importer still works with recognized local files.

Face, skeleton and body controls are procedural previews. They are not calibrated expression capture, solved cloth or the six Mixamo performances. Each public body now has its own profile. Pose, body and gaze settings are not saved to motion JSON. Share links omit local files and edits.

## Club

[Try Club](https://buicongnguyen.github.io/human-studio-community/#club) → Play. Under Motion → Dances choose any of 12 eight-bar routines, then optionally start a song; the dance continues with it. The choreography is generated locally at the selected routine's fixed tempo, not beat-matched to the song. Moving character · GLB stretches the expression timeline over the full routine. No private dance recordings are included.

## Character studio

Open #f01 for the blonde preset with long hair or a ponytail, and a lavender tee or jersey 21. Use #women-blonde to compare with A06.

[Compare A06 and A08](https://buicongnguyen.github.io/human-studio-community/playground.html#compare) uses one expression track and camera rotation. Recover last loads the latest locally edited track if storage is available. Save an expression file for independent copies. Copy link copies a public preset link, never the edits. Use Full view to hide panels, Escape to restore them. A06 arrow buttons step frames during video or angles in turn view.

## Try the expression editor

1. Open Face, select **Hello** under Examples and play. Pause or move the timeline. Drag the portrait to rotate it.
2. Adjust a slider, choose **Set keyframe** (slider releases also save keys), then switch from A06 to A08. The same performance drives both faces.
3. Under Expression file, **Save** downloads JSON, not a picture or a 3D model. **Open** works locally. Switching presets or resetting replaces your edits, so save first.

## Local setup

Use Node.js 22 or newer, npm, and a browser with WebGL 2, WeakRef and FinalizationRegistry for Three.js r188. If the browser cannot start the renderer, the site opens the pre-rendered reel. From this directory:

```sh
npm ci --ignore-scripts
npm test
npm run build
npm start
```

Open http://127.0.0.1:4173 after building. The build copies the Three.js license and includes standalone [hello](https://buicongnguyen.github.io/human-studio-community/hello.json) and [listen](https://buicongnguyen.github.io/human-studio-community/listen.json) example tracks. Use the local HTTP server for character and motion loading.

## Motion format

`hs-motion/1` is a four-second JSON clip. Each row is seconds, smile, blink, jaw, brow, turn, tilt, wave. Values after time are normalized to 0–1; 0.5 is centered for turn and tilt. Use 2–241 strictly increasing rows including 0 and 4. The UI edits at 0.01 s resolution. Interpolation uses a smooth step between keys. File limit 128 KiB. Example:

```json
{"format":"hs-motion/1","keys":[[0,0,0,0,0.3,0.5,0.5,0],[2,1,0,0.6,0.8,0.6,0.6,1],[4,0,0,0,0.3,0.5,0.5,0]]}
```

## Scope and rights

The A06 showcase includes only finished promotional images and a video from Human Studio. The render uses a modified [Google GNM](https://github.com/google/GNM) head ([notices](web/GNM-LICENSE.txt)), MakeHuman body base and Adobe Mixamo motion. No reference footage, research model files, fitted maps or raw animation tracks are included. Permission to display the renders does not grant permission to reuse them.



Community software is licensed under the [Mozilla Public License 2.0](LICENSE). Pro and research code are private and not included. This software license does not cover the separate model and media assets. See [assets](ASSET_LICENSE.md), [exports](EXPORT_LICENSE.md), [music](MUSIC_LICENSE.md) and [third-party notices](THIRD_PARTY_NOTICES.md). Third-party components retain their own licenses: [Three.js](https://github.com/mrdoob/three.js/blob/dev/LICENSE) and [esbuild](https://github.com/evanw/esbuild/blob/master/LICENSE.md). Please keep personal images and recordings out of issues.

## ❤️ Support this project

If Human Studio helps you, [star the repository](https://github.com/buicongnguyen/human-studio-community) or support development with an optional contribution.

[![Donate with PayPal](https://img.shields.io/badge/Donate-PayPal-blue.svg)](https://paypal.me/buicongnguyen80)
