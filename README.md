# Human Studio Community

**English** · [Tiếng Việt](README.vi.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md)

Edit and animate a rigged 3D character in a desktop or mobile browser. Start with a built-in character, fit a face from a portrait, or add a basic skeleton to your own GLB. These are **three separate tools**, each with its own export options.

[Open the editor](https://buicongnguyen.github.io/human-studio-community/) · [Face Fit](https://buicongnguyen.github.io/human-studio-community/fit.html) · [Auto Rig Lite](https://buicongnguyen.github.io/human-studio-community/rig.html) · [Explore the park](https://buicongnguyen.github.io/human-studio-community/explore.html)

## Try the editor

On the opening screen, select **Play song** to see A06 sing *Good Morning, Little Village*. Drag to orbit and pinch or scroll to zoom. Change the editor language with the globe beside the theme button.

1. **Character → Body:** choose a character, hairstyle and outfit, then adjust proportions. [Compare A06 and A08](https://buicongnguyen.github.io/human-studio-community/#pair) using the same expression track.
2. **Face:** move the timeline, adjust a smile or blink and select **Set keyframe**. Eye contact follows the camera in the preview only.
3. **Motion → Dances:** choose one of [six recorded dances](https://buicongnguyen.github.io/human-studio-community/#club), then select a song to keep dancing while singing. The demo has timed lyrics and lip movements. Local audio without timing data uses an estimate.
4. **Scene → Save:** choose a backdrop and lighting, then select an output below. Wait for changes to finish loading before saving.

**Sports outfit:** all five women, such as [F01](https://buicongnguyen.github.io/human-studio-community/#f01), can wear **Tank top & shorts**, with shoes or barefoot. **Body → Support → Sports bra fit** gives a rounder, steadier shape. Hair and chest follow the movement on screen; saved models contain the skeleton motion only.

**Robot bodies:** open [A06](https://buicongnguyen.github.io/human-studio-community/?body=android#a06) or [M01](https://buicongnguyen.github.io/human-studio-community/?body=android#m01). **Body → Body mode → Android** keeps the human head, hair and expressions on the same 112-joint skeleton, including 30 finger joints. Switch back to **Human** to restore the outfit. Human is the default.

The same menu offers [White Clay](https://buicongnguyen.github.io/human-studio-community/?body=white-clay#a06), a smooth mannequin that follows the body sliders. It changes the mesh, unlike the Clay surface preview.

## Fit a face from a photo, a video or the camera

[Face Fit](https://buicongnguyen.github.io/human-studio-community/fit.html) opens a separate A06 workspace. Choose a single, evenly lit front portrait (JPEG, PNG or WebP, up to 12 MB and 24 megapixels). You can also paste a picture (Ctrl+V or **Paste**), drop a file on the page, or paste a link to a picture. Links work only when the website allows it; copying the picture itself works on more sites. Or choose a short **Video**, or use the **Camera**: up to five good front views are found and joined. Select **Fit face & hair**, then adjust **Appearance**. The tool deforms the existing mesh and estimates hair and colors. Depth and hidden features are inferred, not scanned. **Use in Studio** puts the face on A06 in the editor. You can also export the fitted character at rest from that page.

The first fit downloads detection models from Google. The photo, video or camera picture stays in the browser tab, and nothing is recorded. A picture link is opened directly from its own website, which sees a normal visit. Use images you have permission to use. Exported textures may reflect the portrait even though the source image is not embedded.

### Compare the results

Each thumbnail shows **Basic fit on the left** and **Face Fit on the right**. Select one for five views of the same head. All 12 use A06 and one portrait each, with no manual adjustments. [Web gallery](https://buicongnguyen.github.io/human-studio-community/fit-examples.html) · [Full sheets and method](docs/face-fit/README.md)

| 07 · Bob | 08 · Swept back | 11 · Long · cropped |
|:--:|:--:|:--:|
| [![07 · Basic fit / Face Fit](docs/face-fit/pair-07.webp)](docs/face-fit/sheet-07.webp) | [![08 · Basic fit / Face Fit](docs/face-fit/pair-08.webp)](docs/face-fit/sheet-08.webp) | [![11 · Basic fit / Face Fit](docs/face-fit/pair-11.webp)](docs/face-fit/sheet-11.webp) |

<details>
<summary>Show the other nine comparisons</summary>

| 01 · Bob | 02 · Bob | 03 · Shoulder length |
|:--:|:--:|:--:|
| [![01 · Basic fit / Face Fit](docs/face-fit/pair-01.webp)](docs/face-fit/sheet-01.webp) | [![02 · Basic fit / Face Fit](docs/face-fit/pair-02.webp)](docs/face-fit/sheet-02.webp) | [![03 · Basic fit / Face Fit](docs/face-fit/pair-03.webp)](docs/face-fit/sheet-03.webp) |

| 04 · Swept back | 05 · Swept back | 06 · Long · cropped |
|:--:|:--:|:--:|
| [![04 · Basic fit / Face Fit](docs/face-fit/pair-04.webp)](docs/face-fit/sheet-04.webp) | [![05 · Basic fit / Face Fit](docs/face-fit/pair-05.webp)](docs/face-fit/sheet-05.webp) | [![06 · Basic fit / Face Fit](docs/face-fit/pair-06.webp)](docs/face-fit/sheet-06.webp) |

| 09 · Shoulder length | 10 · Shoulder length | 12 · Shoulder length |
|:--:|:--:|:--:|
| [![09 · Basic fit / Face Fit](docs/face-fit/pair-09.webp)](docs/face-fit/sheet-09.webp) | [![10 · Basic fit / Face Fit](docs/face-fit/pair-10.webp)](docs/face-fit/sheet-10.webp) | [![12 · Basic fit / Face Fit](docs/face-fit/pair-12.webp)](docs/face-fit/sheet-12.webp) |

</details>

## Rig a static GLB

In [Auto Rig Lite](https://buicongnguyen.github.io/human-studio-community/rig.html), select **Try sample character** or open a trusted, self-contained GLB (up to 24 MB). Use a forward-facing humanoid (+Z, Y up) in a symmetric A or T pose, feet apart and arms clear of the torso. Preview the test motion before downloading. This experimental tool estimates **21 body bones** without face or finger controls. It does not create the editor's 112-joint rig or convert to VRM.

## Choose an output

In the editor, select **one built-in character** and a built-in action. Leave comparison mode before exporting.

| Goal | Choose in Save | What you get |
|---|---|---|
| Continue editing | Save project | A `.studio.json` settings file, not a model. **Copy link** shares a starting view without edits. |
| Open in a 3D tool | Still / Moving character · GLB | A rigged character, optionally with one dance, one fighting move or four seconds of built-in motion and expression keys. No audio or custom clips. |
| Use in a game | Game fighter · GLB | One rigged character with 18 fighting moves, each as its own named clip. |
| Use an avatar | Avatar · VRM | VRM 1.0 in T-pose, 54 humanoid mappings and nine expression presets. |
| Capture the performance | Record video | Up to 90 seconds with the playing song, in WebM or MP4 depending on browser support. |

## Run locally

Use Node.js 22+, npm and a browser with WebGL 2. From the repository root:

```sh
npm ci --ignore-scripts
npm test
npm run build
npm start
```

Open [localhost](http://127.0.0.1:4173/). For controls, supported imports, file formats and limitations, see the [technical reference](docs/reference.md). If live 3D is unavailable, the [prerecorded reel](https://buicongnguyen.github.io/human-studio-community/reel.html) is for viewing only.

## License and support

Community code: [MPL 2.0](LICENSE). Models, exports and music have separate terms. The public presets are available for personal evaluation and testing; exporting does not grant additional commercial or redistribution rights. See [assets](ASSET_LICENSE.md), [exports](EXPORT_LICENSE.md), [music](MUSIC_LICENSE.md), [motion credits](web/motion-credits.txt) and [third-party notices](THIRD_PARTY_NOTICES.md).

[Report a problem](https://github.com/buicongnguyen/human-studio-community/issues/new) with your browser, device and steps to reproduce it. Please omit private photos and recordings.

Original code © 2026 **Bui Cong Nguyen** · [SolluxLabs.com](https://solluxlabs.com/) · [Star on GitHub](https://github.com/buicongnguyen/human-studio-community) · [Optional support via PayPal](https://paypal.me/buicongnguyen80)
