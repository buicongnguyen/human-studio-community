# Human Studio Community · Technical reference

[Back to the quick start](../README.md) · [Open the editor](https://buicongnguyen.github.io/human-studio-community/)

## Characters and controls

[Open A06](https://buicongnguyen.github.io/human-studio-community/) · [Open A08](https://buicongnguyen.github.io/human-studio-community/#a08) · [Compare both](https://buicongnguyen.github.io/human-studio-community/#pair) · [R14 reel](https://buicongnguyen.github.io/human-studio-community/reel.html)

A06 and A08 Community are new fictional characters, not the fitted research meshes or the character shown in the R14 video. They use [MakeHuman CC0 system assets](https://www.makehumancommunity.org/about/license.html). Each has 112 joints and 30 facial targets. The site loads a lighter model on phones and requests A08 when needed. No file selection, login or camera required.

Drag horizontally or vertically to orbit, use the wheel or pinch to zoom, and right-drag or use two fingers to pan. Use the separate reel for the old fixed-angle render. The optional R26 importer still works with recognized local files.

Face, skeleton and body controls are procedural previews. They are not calibrated expression capture, solved cloth or the six Mixamo performances. Each public body has its own profile. Pose, body and gaze settings are not saved to motion JSON. Share links omit local files and edits.

Open [F01](https://buicongnguyen.github.io/human-studio-community/#f01) for the blonde preset with long hair or a ponytail, and a lavender tee or jersey 21. Use #women-blonde to compare with A06.

[Compare A06 and A08](https://buicongnguyen.github.io/human-studio-community/playground.html#compare) uses one expression track and camera rotation. Recover last loads the latest locally edited track if storage is available. Save an expression file for independent copies. Copy link copies a public preset link, never the edits. Use Full view to hide panels, Escape to restore them.

### Male characters

Open [M01](https://buicongnguyen.github.io/human-studio-community/#m01), [M02](https://buicongnguyen.github.io/human-studio-community/#m02) or [M03 (Blond)](https://buicongnguyen.github.io/human-studio-community/#m03). Compare with #men (M01 and M02) or #men-blond (M03 and M01). All three characters have their own adult male base, face, body adjustments and motion packs. All support crop or slicked-back hair, casual or sport outfits, Explore, singing, project saves and character export. Model files are fetched on selection.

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
- White Clay is made from the CC0 MakeHuman base mesh. The Android figures are adapted from Body-chan and Body-kun by vinchau (CC0). The combined character is not CC0, see [ASSET_LICENSE.md](../ASSET_LICENSE.md).

The .android files are gzip streams: a JSON header line with joints, parts and ranges, then 16-bit positions, 16-bit triangles and 8-bit joints, weights and blends for each of three materials. To make them again, run `tools/android/bake.py` in Blender 5.2 with the original .blend file. The script opens it read-only and checks its hash. It sizes the panels from the character's White Clay body, by one set of rules for both. Only the places of the seams, and the hip balls that fit the sockets of the two original designs, are listed per character.

The .clay files are gzip streams too: a JSON header line, then positions, triangles, joints, weights and the offsets of every body slider. `node tools/clay/bake.mjs <human-studio folder> web` makes them from the private character generator. Everything runs in the browser from static files: no server, no AI service.

## Make your first character

The main editor has six steps: **Character**, **Body**, **Face**, **Motion**, **Scene**, **Save**. **Next** at the end of each step opens the following one, and you can jump to any step at any time.

1. In Character, pick a human by picture, then choose a hairstyle, an outfit and colors. Each outfit includes the matching body coverage. Build sliders carry over, but contours can vary. Reset wardrobe restores the original meshes and colors. Explore and exports use these choices too.
2. In Body, choose a body type and fine-tune it. In Motion, preview an action or a dance. Opening Face moves the camera close to the face, and leaving it returns to your earlier view. Under Face, Eye contact defaults to on. It fades between 24° and 35° from the head, including in Explore. Switch it off in the editor to use manual gaze. Camera following is a preview effect, not baked into exports. A movement of your own stays when the person or the clothes change.
3. Save → Save project creates a small .studio.json file. Share it directly; Copy link shares only a public starting view. Save → Open project checks the file before asking to replace your active timeline and the selected character’s settings.
4. Projects contain public preset ID, body sliders, wardrobe, tints, portrait proportions, eye contact, gaze, action, time, feeling and expression keys. They omit photos, audio, local models, lighting and camera. A movement of your own is named with a fingerprint of its file, and is only inside when you tick it. Use the same editor version for best results.

## Tank top, support and natural movement

- **Outfit → Tank top & shorts** is available on all five women (A06, A08, S06, S08 and F01), in the full and the lite models. **Footwear** then offers shoes or barefoot. Skin that the fabric covers is left out, and the legs are matched to the color of the arms.
- **Body → Support** offers Natural or Sports bra fit. It changes the shape and lowers the movement of the chest. Body types keep the setting. Men, White Clay and Android have no such control.
- **Motion** has fighting moves, flips and jumps, sword moves and moves for two people. A move for two opens the second person by itself; **Partner** chooses who that is, from all eight adults. **Hand signs** are fifteen signs of the hands, and in everyday moves the fingers are never quite still. Hugs, kisses, holding hands, a slow dance and other close moves are computed, not recorded: the distance, the hands and the heads are solved for the two bodies on screen, and the taller person takes the part of the taller one. They exist only for the adults of the Studio, not for the children of Family Story. **In the hand** puts a knife, sword or spear into the right hand for any move for one person; it is saved in projects and in moving GLB files. Where two people touch, the palms meet and turn to each other, the fingers close, and a hand rests on a shoulder, on bodies of any size. With Compare turned off, each person can be saved alone with their own half of a move for two.
- **Motion → Strike effects** draws the air of punches, kicks and sword cuts: a pale streak, and a gust where the strike ends. In a fight for two, the gust reaches the face of the other person: the eyes close, the cheeks shake, the head gives way and long hair flies back. It plays while the move runs, is part of recorded videos, and is not part of GLB or VRM files. Choose Off for a plain picture; it starts as Off when your system asks for reduced motion.
- Long hair, the ponytail and the chest follow the movement of the body in the editor and in Explore. A larger size moves further and more slowly. **Motion → Hair and chest bounce** sets it to Off, Natural, Extra or Super. Without a choice it is Extra, and off when your system asks for reduced motion. Family Story starts with Natural. It is not part of exported files or of the skeleton.
- In everyday moves (idle, walk, run, skip, talk, wave, sing and sit) the arms open just enough to keep the hands out of the hips and clothes, and this follows the body sliders. Dances, fighting moves and your own movements do the same. Moving exports include the opened arms.
- Sitting lays the tank over the lap in the editor and in Explore. A moving GLB of the sitting pose keeps the standing cut of the clothes.
- **Face → Feeling** holds one of eight feelings on the face of a grown-up: calm, smile, laugh, surprise, sad, angry, disgust and a wink. It stays over the time bar, a song or a dance, until the same button is pressed again. **How strong** makes it smaller or larger. It is saved with the project, and is part of moving GLB files. The sliders under **Keyframes of the time bar** set the face for one moment, and moving one ends the feeling. Closed eyes show an even lid: the Studio paints the lid in the skin picture anew, from the skin above it (src/lids.js). The feelings, the mouth in speech and the living eyes belong to **Natural movement**: with that switch off, faces stay as they were and the older list **Expression** is back in their place. Children stay as they were. Their movements come from [GNM Head v4](https://github.com/google/GNM) by Google ([licence](../web/GNM-LICENSE.txt)), in one file of 100 KB that loads after the first grown-up is on screen. On computers the teeth and gums come from GNM too, in a second file of 38 KB; without it the character keeps its own teeth.
- **Face → Skin color, Eye color, Lip color and Cheek color** offer ready-made natural colors. Select the crossed-out square to go back to the original. The skin color covers the whole body, and keeps shading, nails and palms. The eye color changes the iris only.
- **Face → Face shape** has 33 sliders for the face, cheeks, chin, eyes, nose, mouth and ears, and six whole shapes to start from: Soft, Oval, Heart, Defined, Round and Strong. **Undo** and **Redo** go back and forward through the changes of this visit. Their limits stay within ordinary adult proportions, a few millimeters each way. They are not a measurement. Matching a new photo replaces them. While Face is open, ten **circles on the face** set the most used values: drag one along its arrows. Both halves of the face change together. A soft glow shows the part that a circle or slider changes. Dragging beside the circles turns the character as before, and **Circles**, next to Picture, switches them off. They are not part of pictures, videos or exports.
- Face colors and shape are saved with the character and in project files, and appear in Explore, GLB and VRM. **Reset wardrobe** leaves them alone. Under White Clay and Android they apply to the head only.
- When you match a face to a photo, the skin tone is compared with the character’s own skin first, so a photo of the same tone leaves the color as it was.

## Design your own outfit

- **Character → Design your own** starts from one of eight ideas. Choose trousers or a skirt, a pattern of nine with two colors, and where it goes. Four sliders set the sleeves, the top length, the looseness and the trouser or skirt length.
- The shortest sleeve and the shortest trouser are short, not missing. With a skirt the top is tucked in.
- **Under the clothes** every grown-up has a complete body with a smooth, plain form like a shop figure, always in plain dark underwear. A look into a sleeve, a collar or a trouser leg shows skin, and so does a GLB or VRM file whose clothes are hidden in another program. It appears a moment after the character opens. White Clay, Android, the children and Family Story do not use it.
- **Save my outfit** keeps up to twelve outfits in this browser. Every character can wear them. Project files, GLB and VRM contain the worn one.
- **Highlights** adds strands or colored tips to the hair. **Hair swing** sets how freely it moves; 50 is normal.
- Milk white, Rosy white and Ivory are the lightest skin tones. They also smooth spots and small shadows of the skin.

## Costumes

- **Character → Costume** has nineteen designs, sixteen for all eight characters and three for the women. Among them are Superhero, Santa, Pirate, Knight, Astronaut, Karate fighter, Flame fighter, Street brawler and Arena commando. Choose the worn one again to take it off. For women, Santa is a velvet dress with a bow, and there is Bunny: a black playsuit with ears, collar and cuffs. Family Story always uses the warm Santa coat and has no Bunny.
- Grown-ups wear real garments with folds, seams and their own textures; the children of Family Story wear drawn ones. **Bunny** has a **Costume color** row: Black, Pink ears or All pink.
- **Ribbon dancer**, for the women, has a long scarf and ribbons that fly in every motion, in Sky blue, Cherry blossom or Starry night. On screen they drift, follow the arms and go around the body. In a **VRM** the loose ends are spring bones, so they fly in programs that support them. A **moving GLB** has the flight in it: each loose end is a chain of joints (`Ribbon_…`) that is saved with the motion. A still GLB holds the resting shape.
- **Karate fighter, Fantasy swordsman and Star mage**, for all adults, and **Kung fu fighter**, for the women, are our own designs in the manner of fighting and fantasy games. Headband, belt, sash and scarf fly like the ribbons. The children of Family Story do not wear them.
- **More outfits** lists the [outfit library](https://buicongnguyen.github.io/human-studio-outfits/), a site of its own. An outfit is downloaded when you pick it, 0.3 to 2.1 MB, and then stays in this browser. A link such as `?outfit=qipao#a06` opens the editor with one on. If a saved outfit cannot load, the character opens in other clothes and says so.
- A costume follows the body sliders and every motion. Capes and tails swing on screen; a saved file holds the skeleton motion only, so the skirt of the Santa dress lies down on a seated lap on screen but not in a saved file. GLB, moving GLB and VRM contain the costume with its own textures.
- The choice is saved with the character and in project files, and appears in Explore. Top and bottom colors are switched off meanwhile. White Clay and Android wear no costume.
- In a fast run, feet can show through the front of the long kimono.
- To add an outfit, write one entry in `tools/costume/outfits.json`: its garments from the inside to the outside, with their author, license and source. `tools/costume/outfits.py` makes the file, and refuses a garment unless its page and the file itself both name CC0 or CC-BY. It needs the MakeHuman base mesh and the garments, which are not in this repository. `tools/costume/library.mjs` writes the list and the credits.
- The sneakers of MakeHuman were painted from photographs of real shoes. After making characters, children or outfits anew, run `python tools/shoes/plain.py web` (needs numpy, scipy, opencv and Pillow). It takes the marks of real makers off the pictures, changes nothing the second time, and stops at a picture that nobody has looked at. `tools/shoes/plain.json` lists the places and the checksums. `test/community.test.mjs` and `test/male.test.mjs` keep the checksum of each whole character file; renew them only when nothing but the picture has changed. `python tools/costume/pockets.py web/outfits` does the same for the sewn arc on the back pockets of one pair of jeans.

## Hair and glasses

- **Character → Hairstyle** offers waves, curls, bobs, a braid, an afro and short cuts besides the character’s own hair. Women and men have different lists. The hair stays clear of the eyes. **Hair color** offers fifteen ready-made colors, with several blondes, and any other color.
- **Glasses** come in six shapes, with eight frame colors. They follow the face shape.
- Hair and glasses are saved with the character and in project files, and are included in GLB and VRM.

## Detail

**Scene → Detail** sets the level for the eight adults on this device. It is not stored in a project. Automatic uses Light on small or touch screens and on computers that report 4 GB of memory or less. It tests performance on the others, and changes to Light when the 3D picture stops twice within a few minutes. Detailed offers separate controls for hair, brows and lashes, skin, nails, hanging clothes, soft body movement and hair movement. The person appears before the detail finishes loading. A few haircuts keep their original look. Kimonos and long coats can hang; not all costumes simulate cloth. Children keep their original models.

**Detail in the file** controls the extra detail included in a saved model. The editor shows an estimate of the additional size. On supported heads, the detailed natural face includes teeth and gums adapted from GNM Head v4. Light heads keep the lightweight teeth.

**Natural proportions** links body measurements. **New natural body** proposes a variation. Undo restores the previous build. **Show original** ends on leaving Body and never changes the build in a file.

## Keeping edits

- Undo in Body changes the build. In Face the keyboard shortcut follows the last face-shape or keyframe edit. Text fields use the browser's Undo.
- Recover last can restore a previous timeline even after the first edit following a reload. Save an expression file to keep a permanent copy.
- Tapped lyrics are saved locally by audio fingerprint, not uploaded or included in a project. Choose the same audio again without a lyrics file to restore them. Use Save lyrics before clearing site data or switching devices.
- Copy link names both characters in a custom pair, for example `#pair-a06-m01`. Local edits are not shared. Back from the photo page returns to the selected person; applying a photo still targets A06.

## Family Story

[Family Story](https://buicongnguyen.github.io/human-studio-community/story.html) is a separate page with a room and two to four people: any of the eight adults of the Studio, and children of 4, 7 or 11 years, girl or boy. **Add a person** and × change who is there; everybody looks at the one who speaks.

- Write one to eight lines and choose who says each one and with what feeling. The gestures and the camera follow the speaker. The mouth follows the written words, in the eight languages of the Studio: lips close for m, b and p, touch the teeth for f and v, and round for o and u. With your own recording, its loudness tells when the words are said and how wide the jaw opens, so write the words you say. For Chinese the reading order of the browser gives the sound of each character; a character with several readings gets one of them.
- Each line can use the voice of your device, a recording from the microphone or a sound file. Browsers do not let a page record the voice of the device, so **Save video** contains recordings and sound files, not the device voice. The sound stays in the browser.
- **Camera** follows the speaker, or shows the whole room, everybody or one person. Drag the film to look around, scroll or pinch to zoom; that becomes **My own view** and stays for the whole film and in the saved video. With the keyboard: arrow keys, plus and minus.
- The story is kept in this browser. Recordings and sound files are not kept after a reload.
- The children are always dressed and have no body controls. Their sizes come from published surveys, see [ASSET_LICENSE.md](../ASSET_LICENSE.md).

## Portrait fitting

**[Face Fit · Photo to 3D](https://buicongnguyen.github.io/human-studio-community/fit.html)**: Character or Face → Face from a photo opens a separate A06 workspace. **Use in Studio** puts the fitted face, hair and colors on A06 in the editor, where clothes, body, colors, motion, Explore, projects and exports work on it. Face from a photo opens it again for changes. The fit is saved on this device as measurements, colors and faint skin detail, without the photo. A project file holds the same data. Reset face fit removes it. Choose a front-facing JPEG, PNG or WebP of one person (up to 60 MB; a very large picture is made smaller), then **Fit face & hair**. Start with open eyes, closed lips and even lighting. Use Contours to inspect measurements, or choose Same hair to isolate geometry. Face shape controls deformation from the A06 base. Extra crown adds 0–6 mm to the upper hair surface (default 2 mm). Open **Appearance** to adjust Color, Detail and Makeup. Select a region, then edit the swatch or choose **Pick from photo** and tap the original. Reset one region with **Reset color**, or **Restore automatic** for the whole palette. Uncheck **Use portrait materials** to compare with the earlier tint on the same fitted shape. Camera and expression buttons affect preview only; GLB (A-pose or T-pose) and VRM export the fitted, styled A06 at rest, not changes in the main editor.

**Video** opens a clip with the decoder of the browser, so formats differ: MP4 (H.264) works almost everywhere. 3 to 10 seconds are enough, and only the first minute is used. **Camera** shows the live picture with a hint such as “Look straight at the camera” and stops by itself. Both look for sharp, well-lit front views with open eyes and a closed mouth, and keep up to five of one person. The fit uses the middle value of each face point and color, so one poor view has little effect. These two buttons take front views only, so depth stays an estimate; the row below them takes the sides as well. The clip is read on this device; nothing is recorded or uploaded. A link to a video site cannot be used.

**Front and sides** give a truer nose and chin than one photo. Use one photo from the front, one with the head turned about 45° to your left and one to your right. **3 photos** takes them in any order and finds the angle of each. **Turn on video** and **Turn by camera** find the three views while the head turns slowly. The sides must show the same person with the same face, without a smile. Selfies are often saved mirrored; **Flip** turns one back. After the fit the 3D face lies over each photo. Drag a point to its place in the photo, then choose **Fit again with the moved points**; the face follows a part of the way, since the photos count too.

**Usual depth** is there after a fit with one photo. One photo does not show how far nose and chin come forward, so the fit adds a part of what is usual for people. Without the tick nothing is added. The usual depth comes from [GNM Head v4](https://github.com/google/GNM) by Google ([licence](../web/GNM-LICENSE.txt)).

**Paste, drop and picture links** bring in the same photos and clips. Press Ctrl+V, use **Paste**, or drop a file anywhere on the page. A link must be the address of the picture (JPEG, PNG, WebP or another format the browser shows), not of the page around it, and its website must let other pages read it. Many do, some do not; there is no server here to go around that. Copying the picture itself needs no such permission. A copied picture may be up to 60 MB, because the browser hands it over as PNG. The page asks before it replaces a face that is not saved.

This is an estimate, not a scan. The back of the head, cropped or hidden hair and, with one photo, the depth are inferred. The error compares eight frontal proportions in units of pupil spacing at full strength, using the same detector and fixed hair for both models. It does not measure identity. If segmentation is unavailable the original hairstyle is used. First fit fetches pinned models from Google. Photos stay in memory in this tab. Clear removes the current input and fit. Use images you have permission to use; [export terms](../EXPORT_LICENSE.md) apply.

**Material transfer** uses A06's UVs, not a scan or a full photo wrap. It estimates regional color and fine brightness variations, keeps the eye whites and pupils separate, and reuses the same skin map on the neck and body. Makeup is off by default. The baked maps are in the exports; the source image is not. The result can still reflect the original lighting. Treat the exports as portrait-derived data. [Repeat the local comparison](../test/review/README.md).

**Free photo preview**: Face → Match face shape. Mark the two pupil centers, both cheek edges and chin in a frontal, neutral portrait. This estimates lower face width and length on the selected preset, not a scanned likeness. Only two bounded adjustments persist in browser storage and projects. Reset face fit removes both. Use photos you have permission to use.

The [gallery examples](face-fit/README.md) include regional skin and lip colors, iris and brow color, and hair highlights. They use **Color 100%**, **Detail 70%** and **Makeup 0%**. To try it, choose a portrait and select **Fit face & hair**, then open **Appearance**. Switch to **Same hair** to compare just the face shape. Side views and hidden hair are estimates from a single image.

## Auto Rig Lite (experimental)

The generated skeleton has 21 body bones. Open Character → Rig your model. Try the static F01 sample, or choose one trusted, unrigged Y-up, +Z-facing humanoid GLB in a symmetric A or T pose, with separated legs. The local worker estimates a skeleton from cross-sections and assigns four bone weights per vertex by distance to bone segments. Inspect the skeleton and motion, then download a GLB with or without the test animation. No upload or AI weights.

This is approximate body skinning, not the built-in character rig or a VRM converter. No facial or finger controls. Loose garments, long hair and overlapping limbs can deform incorrectly. Requires a self-contained triangle mesh, no extensions, shape keys, animation, sparse data or rig. Limits: 24 MB, 80k vertices on coarse pointers or 180k otherwise.

## Export and record

Select a single built-in character. Wait for any body or outfit change to finish before exporting. Save → Avatar · VRM exports a T-pose avatar with 112 rig joints, 54 humanoid mappings and twelve expression presets (blinks, happy, sad, relaxed, surprised and five vowels), thirteen with **Natural movement**, which adds angry. Standard glTF materials are used, without MToon. Loose ribbons of a costume are written as spring bones (VRMC_springBone); hair and other clothes are not. Camera tracking stays in the preview. Under **Starting pose**, choose A-pose or T-pose for both GLB files; the choice follows the pose on screen (Motion → A-pose or T-pose). Save → Still character · GLB exports the fitted rest model, with the surface and the skeleton both in the chosen pose. Moving character · GLB adds one dance, one fighting move or four seconds of another built-in action and expression keys. Game fighter · GLB holds all 25 fighting moves, each as its own named clip that starts and ends on the same spot. With a T-pose start, the moving file turns only the joints and keeps the A-pose surface data, so the motion looks the same; Blender may therefore show its rest pose as an A-pose. Phones use the lightweight model. No imported rigs, custom clips, scenery, audio or singing tracks are embedded. Outputs: see [terms](../EXPORT_LICENSE.md).

Record video, in the bottom bar and in Save, captures live playback for up to 90 seconds (up to 1280 × 720, browser-dependent WebM or MP4). It records the song when one is playing. On the opening screen it starts the song for you. Stop & save downloads the recording. No microphone is requested.

## Character tools

- Save → Save build / Load build: transfer proportions across the public human presets. Cross-family imports ask before discarding unsupported controls. Loading replaces the active build and can be undone. JSON contains slider values only, not geometry, clothes or animations. A saved Original preview exports the default shape.
- Face → Expression: choose a look, adjust sliders, then Set keyframe. The preview preserves head turn, tilt and arm motion. Hello and Listen replace the animation track.
- The buttons above the character choose the camera. Portrait and Waist & hips frame the current pose, including seated and comparison views. Left and right 45° show full-body three-quarter views.

## Sing along

On the opening screen, **Play song** starts **Good Morning, Little Village** just before the first sung word. Audio loads only on request. Use the globe beside the theme button to change the editor language. The browser remembers your choice; the original song and lyrics stay in English.

[Open Sing along](https://buicongnguyen.github.io/human-studio-community/#sing) or choose Motion on a public human. Select **Good Morning, Little Village** there to hear the full 55-second song including its intro, with highlighted lyrics. The words give the shapes of the mouth, and the voice opens the jaw. Short melody generates a short original vowel melody locally. Your song file plays a local audio file. The mouth listens for open, wide, round and hissing sounds, which is an estimate: instruments can also trigger it, and m, b and p are often missed. The sound plays 60 ms late so that the lips are in time. **Your own song with its words:** select the song and its lyrics together. A `.lyrics.json` or `.lrc` file already has times, and the lips follow the words. Plain text (`.txt`, `.md`, or pasted with **Lyrics**) has none: tap once when each line starts, then **Save lyrics** keeps the times. Section names such as [Verse], and what stands above the first of them, are not sung. For the opening of the jaw select song.mouth.json as well: fps, scale, open and optional pucker arrays as used in the village game. Neither file is uploaded. End song returns to the expression timeline; song animation is not recorded in keyframes.

The mouth code is our own. Its ideas come from published research: separate control of jaw and lips ([JALI](https://www.dgp.toronto.edu/~elf/JALISIG16.pdf)), long vowels and short consonants in singing ([VOCAL](https://www.dgp.toronto.edu/projects/vocal/vocal_sig_no_vskip.pdf)), and neighbouring sounds that share the mouth (Cohen and Massaro, 1993).

## Body profiles and motion packs

Open Body on any public human. New profiles start with Balanced. On A06 and A08, choose Athletic, Long legs, Petite, Lean, Curved, Fuller, Broad shoulders or Long torso for a different starting point. These are artistic presets, not body measurements. Reset returns to Balanced. Select the Original body type to keep the unmodified model; Show original is a temporary comparison. On A06 and A08, bust volume A–G changes only the bust slider. These are relative morph levels, not garment sizes. C is the original volume and D matches Balanced. Use Torso → Bust volume for intermediate values. Height scales the whole figure. The other 31 controls interpolate precomputed positive and negative displacements from Avatar Studio's shape, garment and joint solver. Percentages mean slider travel, not percentage changes in circumference. Each profile is saved separately in browser storage. Original temporarily bypasses edits. Undo is per editing session. Private R26 imports keep their original shape.

The .body files are gzip streams: JSON header and newline, then signed little-endian 16-bit deltas (0.05 mm units). Each control has two blocks in negative/positive order. Each block holds all part positions in GLB order then the 112 joint translations. This approximation is not a full nonlinear re-fit or cloth simulation. Large combined edits can clip. The reference meshes and GLBs stay unchanged.

The .moves files contain gzip JSON skeletal tracks fitted to each rig. See [motion credits and terms](../web/motion-credits.txt) for the Ohio State Open Motion Project (CC BY 3.0) and Quaternius (CC0). The dances and fighting moves share one file, actions.moves (Carnegie Mellon University and Ohio State recordings), which fits every character. Singing gestures and wave are procedural additions, not recordings of those actions. Studio fits cycles to its four-second expression timeline. Walk and Run are computed for each body in `src/gait.js` (adapted from [Gait Motion Lab](https://github.com/na-bey/gait-motion-lab), [MIT](../web/GAIT-LICENSE.txt)): the soles stay on the floor and standing feet do not slide. Explore uses travel distance for walk/run, blends actions and adjusts root height against the level park. Select Sit on bench to move to the nearest seat. Explore is silent.

Motion → My movements reads BVH, GLB, glTF, VRMA and FBX files with one person, up to 60 MB (20 MB on phones) and the first two minutes. People are found by the joint names of many programs, or by their shape when the names say nothing. T-pose, A-pose or hanging arms at rest, metres, centimetres or inches, the way up, the direction of the skeleton at rest and the speed of the pictures do not matter; fingers and toes may be missing. The movement is turned into turns and directions of a neutral body (`src/own/`, format `hs-move/1`) and then goes the way of the recorded moves: steps by leg length, feet that stand still, shoes on the floor, hands clear of clothes. The floor of a file is where the body touches it, also when somebody lies down, crawls or stands on the head, and a floor that slowly drifts is followed. There are no bars or ropes: somebody who hangs in the file has the toes at the floor. Each file has one card; a file with several movements has a list on it. An opened project shows its own begin and end on the card, and the part that was chosen before comes back with the next movement. **Once** shows a movement one time and rests in its last picture. During a song it comes again, with a calm way back to its first picture in between. Files are read in a worker on the visitor's device and kept in its browser (IndexedDB `human-studio-movements`); nothing is uploaded. Limits against damaged files: 6000 joints, the first 60 movements of a file, 30 million numbers, only finite numbers, 90 seconds of reading. Meshes, pictures, morphs and compressed animation data are not read. Movements are for one adult of the Studio; they are not sent to Explore or the Family Story.

## Willow Park

[Explore](https://buicongnguyen.github.io/human-studio-community/explore.html) · [Side by side](https://buicongnguyen.github.io/human-studio-community/#studio-pair)

The two Studio editions are new fictional presets, independently parameterized with CC0 MakeHuman library assets. The white Stadium kit uses original runtime canvas lettering. Neither the research meshes, fitted face and iris maps nor any private motion clips are bundled. The R14 reel remains a separate promotional render. Community models remain selectable and unchanged.

Use WASD or arrows and Shift, or drag the left stick and toggle Run. Drag the scene to look around. Reset returns to the crossing approach. Choose a new walker without losing your location. Explore loads public presets only, not local files. The park uses the same computed walk and run as the Studio.

## Dances and fighting moves

[Try a dance](https://buicongnguyen.github.io/human-studio-community/#club) → Play. Under Motion → Dances choose one of six recorded dances, then optionally start a song; the dance continues at its own tempo, not matched to the beat. Under Fighting there are 25 martial arts moves, followed by four flips and jumps, three sword moves and twelve moves for two people. All were recorded from real people, then trimmed, smoothed and looped. While they play, a foot that carries weight is held on its spot, whatever the body shape. Short moves repeat, so that the expression timeline keeps at least four seconds. `node tools/moves/make.mjs` rebuilds the file from the recordings, which are not in this repository; the recipe is in tools/moves/recipe.json.

## Try the expression editor

1. Open Face, select **Hello** under Examples and play. Pause or move the timeline. Drag the portrait to rotate it.
2. Adjust a slider, choose **Set keyframe** (slider releases also save keys), then switch from A06 to A08. The same performance drives both faces.
3. Under Expression file, **Save** downloads JSON, not a picture or a 3D model. **Open** works locally. Switching presets or resetting replaces your edits, so save first.

## Local setup

Use Node.js 22 or newer, npm, and a browser with WebGL 2, WeakRef and FinalizationRegistry for Three.js r188. If the browser cannot start the renderer, the site opens the pre-rendered reel. From the repository root:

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

The separate R14 reel includes only finished promotional images and a video from Human Studio. The render uses a modified [Google GNM](https://github.com/google/GNM) head ([notices](../web/GNM-LICENSE.txt)), MakeHuman body base and Adobe Mixamo motion. No reference footage, research model files, fitted maps or raw animation tracks are included. Permission to display the renders does not grant permission to reuse them.

Community software is licensed under the [Mozilla Public License 2.0](../LICENSE). Pro and research code are private and not included. This software license does not cover the separate model and media assets. See [assets](../ASSET_LICENSE.md), [exports](../EXPORT_LICENSE.md), [music](../MUSIC_LICENSE.md) and [third-party notices](../THIRD_PARTY_NOTICES.md). Third-party components retain their own licenses: [Three.js](https://github.com/mrdoob/three.js/blob/dev/LICENSE) and [esbuild](https://github.com/evanw/esbuild/blob/master/LICENSE.md). Please keep personal images and recordings out of issues.
