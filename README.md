# Human Studio Community

[Open the playground](https://buicongnguyen.github.io/human-studio-community/) · [Support and feedback](https://buicongnguyen.github.io/human-studio-community/support.html)

A browser playground for editing and sharing short expressions across two stylized 3D characters. No webcam, login, model weights or uploads. This is the motion editor preview, **not** a photo-to-person reconstruction tool.

![Pip waving in the expression editor](examples/pip.png)
![Sol listening in the expression editor](examples/sol.png)

## Try it

1. Select **Say hello** and play. Pause or move the timeline. Drag the portrait to rotate it.
2. Adjust a slider, choose **Set keyframe**, then switch from Pip to Sol. The same performance drives both faces.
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

The two cartoon busts are constructed by code from geometric primitives. The example gestures are authored keyframes, not motion-capture recordings. No scanned assets, source photos, video-derived characters, motion libraries or proprietary reconstruction components are included. No face recognition, rig import or full-body animation is promised here.

This is a public preview. No general reuse license has been granted for the original code or artwork. Third-party components retain their own licenses: [Three.js](https://github.com/mrdoob/three.js/blob/dev/LICENSE) and [esbuild](https://github.com/evanw/esbuild/blob/master/LICENSE.md). Please keep personal images and recordings out of issues.
