# Human Studio Community

[A06 in motion](https://buicongnguyen.github.io/human-studio-community/) · [Expression editor](https://buicongnguyen.github.io/human-studio-community/playground.html) · [Support and feedback](https://buicongnguyen.github.io/human-studio-community/support.html)

![A06 character study in three views](web/a06-card.jpg)

Drag A06 to turn through 48 angles. Play the 12-second silent reel or select a motion to loop it. The R14 showcase displays finished renders, not a downloadable rig, live simulation or photo-to-person reconstruction tool.

In the separate playground, edit and share expressions on Pip and Sol. No webcam, login or uploads.

![Pip waving in the expression editor](examples/pip.png)
![Sol listening in the expression editor](examples/sol.png)

## R21–R26 Motion Playground

Open playground.html for the A06 rendered preview. Choose Open R26 rigs and select the locally supplied A06 and A08 GLBs together for live comparison. Use the lite editions on phones. The public project does not supply those meshes. Only recognized R26 files load; no uploads. Use the character menu for the included stylized examples.

Face, skeleton and body controls are procedural previews. They are not calibrated expression capture, solved cloth or the six Mixamo performances. The same body offsets drive both sides. Pose, body and gaze settings are not saved to motion JSON. Share links omit local files and edits.

## R15–R20 studio

[Edit Nova](https://buicongnguyen.github.io/human-studio-community/playground.html#nova) is an original procedural full-body demo built from primitives with Pip's face. Adjust chest, waist and bun, and try six locally generated motions. The jacket and belt scale with the controls. This is not cloth simulation or the R14 rig. The body settings persist locally, separate from the expression file.

[Compare Pip and Sol](https://buicongnguyen.github.io/human-studio-community/playground.html#compare) uses one expression track and camera rotation. Recover loads the latest locally edited track if storage is available. Save JSON for independent copies. Share copies a public preset link, never the edits. Use Focus to hide panels, Escape to restore them. A06 arrow buttons step frames during video or angles in turn view.

## Try the expression editor

1. Select **Say hello** and play. Pause or move the timeline. Drag the portrait to rotate it.
2. Adjust a slider, choose **Set keyframe** (slider releases also save keys), then switch from Pip to Sol. The same performance drives both faces.
3. **Save motion** downloads JSON, not a picture or a 3D model. **Load motion** works locally. Switching presets or resetting replaces your edits, so save first.

## Local setup

Use Node.js 22 or newer, npm, and a browser with WebGL 2. From this directory:

```sh
npm ci --ignore-scripts
npm test
npm run build
npm start
```

Open http://127.0.0.1:4173 or open site/index.html directly after building. The build copies the Three.js license and includes standalone [hello](https://buicongnguyen.github.io/human-studio-community/hello.json) and [listen](https://buicongnguyen.github.io/human-studio-community/listen.json) example tracks. No server or connection is needed after building for local use.

## Motion format

`hs-motion/1` is a four-second JSON clip. Each row is seconds, smile, blink, jaw, brow, turn, tilt, wave. Values after time are normalized to 0–1; 0.5 is centered for turn and tilt. Use 2–241 strictly increasing rows including 0 and 4. The UI edits at 0.01 s resolution. Interpolation uses a smooth step between keys. File limit 128 KiB. Example:

```json
{"format":"hs-motion/1","keys":[[0,0,0,0,0.3,0.5,0.5,0],[2,1,0,0.6,0.8,0.6,0.6,1],[4,0,0,0,0.3,0.5,0.5,0]]}
```

## Scope and rights

The A06 showcase includes only finished promotional images and a video from Human Studio. The render uses a modified [Google GNM](https://github.com/google/GNM) head ([notices](web/GNM-LICENSE.txt)), MakeHuman body base and Adobe Mixamo motion. No reference footage, model files, fitted maps or raw animation tracks are included. Permission to display the renders does not grant permission to reuse them.

Pip and Sol are constructed by code from geometric primitives. Their example gestures are authored keyframes, not motion-capture recordings. They are independent of A06.

This is a public preview. No general reuse license has been granted for the original code or artwork. Third-party components retain their own licenses: [Three.js](https://github.com/mrdoob/three.js/blob/dev/LICENSE) and [esbuild](https://github.com/evanw/esbuild/blob/master/LICENSE.md). Please keep personal images and recordings out of issues.
