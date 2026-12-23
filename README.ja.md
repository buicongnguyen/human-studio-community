# Human Studio Community

[English](README.md) · [Tiếng Việt](README.vi.md) · **日本語** · [한국어](README.ko.md) · [简体中文](README.zh-CN.md)

パソコンやスマートフォンのブラウザーで、ボーン付きの3Dキャラクターを編集し、動かせます。用意されたキャラクターを使う、正面写真から顔を作る、手持ちのGLBに簡易骨格を付ける、という **3つのツール** があり、書き出せる内容はそれぞれ異なります。

[エディターを開く](https://buicongnguyen.github.io/human-studio-community/) · [Face Fit](https://buicongnguyen.github.io/human-studio-community/fit.html) · [Auto Rig Lite](https://buicongnguyen.github.io/human-studio-community/rig.html) · [公園を歩く](https://buicongnguyen.github.io/human-studio-community/explore.html)

## まずはキャラクターを動かしてみる

最初の画面で **曲を再生** を押すと、A06が *Good Morning, Little Village* を歌います。ドラッグで視点を回転し、ピンチ操作やマウスホイールで拡大・縮小できます。日本語に切り替えるには、テーマ切り替えボタンの横にある地球のアイコンを選びます。

1. **キャラクター → 体型**：キャラクター、髪型、服装を選び、体のバランスを調整します。[A06とA08の比較](https://buicongnguyen.github.io/human-studio-community/#pair)では、同じ表情の変化を並べて確認できます。
2. **顔**：タイムラインを動かし、笑顔やまばたきを調整して **キーを設定** を押します。カメラに視線を向ける機能はプレビュー専用です。
3. **動き → ダンス**：[12種類のダンス](https://buicongnguyen.github.io/human-studio-community/#club)から1つ選び、曲を再生すると、踊りながら歌います。デモ曲には歌詞と口の動きのタイミングが設定されています。タイミングデータのない手持ちの曲では、音から口の動きを推定します。
4. **シーン → 保存**：背景や照明を選び、変更が反映されてから保存します。

**スポーツウェア**：[F01](https://buicongnguyen.github.io/human-studio-community/#f01)など女性キャラクター5人は **タンクトップと短パン** を選べます。靴あり、裸足のどちらにも対応します。**体型 → サポート → スポーツブラ着用風** にすると、胸の形が丸く整い、揺れも小さくなります。髪と胸の揺れは画面上の表示だけで、保存したモデルに入るのは骨格の動きのみです。

**ロボットの体**：[A06](https://buicongnguyen.github.io/human-studio-community/?body=android#a06) または [M01](https://buicongnguyen.github.io/human-studio-community/?body=android#m01) で **体型 → ボディモード → アンドロイド** を選びます。頭部、髪、表情はそのままに、指の30関節を含む112関節の骨格で動きます。既定の **人間** に戻すと、元の服装に戻ります。

同じメニューの [白いクレイ](https://buicongnguyen.github.io/human-studio-community/?body=white-clay#a06) では、体型の設定に合わせた滑らかなマネキンの形状に切り替わります。材質だけを変えるクレイ表示とは異なります。

## 写真から顔を作る

[Face Fit](https://buicongnguyen.github.io/human-studio-community/fit.html) は、A06をベースにした独立したツールです。顔全体に均等に光が当たった、1人の正面写真（JPEG、PNG、WebP、12 MB以下かつ2,400万画素以下）を選びます。**Fit face & hair** を押し、**Appearance** で色や質感を調整します。

既存のメッシュを変形し、髪型や色を推定します。写真に写っていない部分や奥行きは推定値であり、3Dスキャンではありません。結果はメインエディターには自動で反映されません。静止姿勢のモデルをFace Fitの画面から書き出してください。

初回はGoogleから検出用モデルをダウンロードします。写真はブラウザーのタブ内で処理されます。使用許可のある写真を選んでください。書き出したファイルに元の写真は含まれませんが、テクスチャには写真の特徴が残ります。

### 結果を比較する

各サムネイルは **左が基本フィット、右がFace Fit** です。画像を選ぶと同じ頭部を5方向から確認できます。全12例ともA06と正面写真1枚を使い、手動調整はしていません。[ギャラリー](https://buicongnguyen.github.io/human-studio-community/fit-examples.html) · [原寸画像と比較方法](docs/face-fit/README.md)

| 07 · ボブ | 08 · オールバック | 11 · ロング・毛先は写真外 |
|:--:|:--:|:--:|
| [![07 · 基本フィット / Face Fit](docs/face-fit/pair-07.webp)](docs/face-fit/sheet-07.webp) | [![08 · 基本フィット / Face Fit](docs/face-fit/pair-08.webp)](docs/face-fit/sheet-08.webp) | [![11 · 基本フィット / Face Fit](docs/face-fit/pair-11.webp)](docs/face-fit/sheet-11.webp) |

<details>
<summary>残りの9例を表示</summary>

| 01 · ボブ | 02 · ボブ | 03 · 肩まで |
|:--:|:--:|:--:|
| [![01 · 基本フィット / Face Fit](docs/face-fit/pair-01.webp)](docs/face-fit/sheet-01.webp) | [![02 · 基本フィット / Face Fit](docs/face-fit/pair-02.webp)](docs/face-fit/sheet-02.webp) | [![03 · 基本フィット / Face Fit](docs/face-fit/pair-03.webp)](docs/face-fit/sheet-03.webp) |

| 04 · オールバック | 05 · オールバック | 06 · ロング・毛先は写真外 |
|:--:|:--:|:--:|
| [![04 · 基本フィット / Face Fit](docs/face-fit/pair-04.webp)](docs/face-fit/sheet-04.webp) | [![05 · 基本フィット / Face Fit](docs/face-fit/pair-05.webp)](docs/face-fit/sheet-05.webp) | [![06 · 基本フィット / Face Fit](docs/face-fit/pair-06.webp)](docs/face-fit/sheet-06.webp) |

| 09 · 肩まで | 10 · 肩まで | 12 · 肩まで |
|:--:|:--:|:--:|
| [![09 · 基本フィット / Face Fit](docs/face-fit/pair-09.webp)](docs/face-fit/sheet-09.webp) | [![10 · 基本フィット / Face Fit](docs/face-fit/pair-10.webp)](docs/face-fit/sheet-10.webp) | [![12 · 基本フィット / Face Fit](docs/face-fit/pair-12.webp)](docs/face-fit/sheet-12.webp) |

</details>

## 静的なGLBに骨格を付ける

[Auto Rig Lite](https://buicongnguyen.github.io/human-studio-community/rig.html) で **Try sample character** を選ぶか、信頼できる自己完結型のGLB（24 MB以下）を開きます。骨格のない人型モデルを、Y軸が上、正面が+Zの左右対称なAポーズまたはTポーズにしてください。両足を離し、腕が胴体に触れないようにします。

ダウンロード前にテスト動作を確認できます。この試験的なツールは **体用のボーン21本** を生成します。顔や指の制御、エディターと同じ112関節の骨格の生成、VRMへの変換には対応していません。

## 保存形式を選ぶ

比較モードを終了し、エディターで **内蔵キャラクターを1体** と内蔵の動作を選びます。

| 目的 | 「保存」の項目 | 内容 |
|---|---|---|
| 編集を再開する | 保存（プロジェクト） | `.studio.json` は設定ファイルです。3Dモデルは含みません。**リンクをコピー** では編集前の画面のみ共有できます。 |
| 3Dソフトで開く | 静止キャラクター / 動くキャラクター · GLB | 骨格付きモデル。動く形式では、8小節のダンス1つまたは4秒間の内蔵動作と表情キーを保存できます。音声や読み込んだ動作は含みません。 |
| アバターを使う | アバター · VRM | TポーズのVRM 1.0。ヒューマノイドボーン54個を割り当て、9種類の表情を収録しています。 |
| 動画を撮る | 録画 | 再生中の曲を含めて最長90秒。形式はブラウザーに応じてWebMまたはMP4です。 |

## ローカルで実行する

Node.js 22以上、npm、WebGL 2対応ブラウザーが必要です。リポジトリのルートで実行します。

```sh
npm ci --ignore-scripts
npm test
npm run build
npm start
```

[ローカル版](http://127.0.0.1:4173/)を開きます。操作方法やファイルの形式、制限事項は[技術資料（英語）](docs/reference.md)を参照してください。リアルタイム3D表示が利用できない場合は、[収録済みの映像](https://buicongnguyen.github.io/human-studio-community/reel.html)を視聴できます。

## ライセンスとサポート

Communityのコードには [MPL 2.0](LICENSE) が適用されます。モデル、出力ファイル、楽曲の利用条件は別です。公開プリセットは個人での評価・テスト用です。書き出しによって商用利用や再配布の権利が追加で付与されることはありません。[素材](ASSET_LICENSE.md) · [出力](EXPORT_LICENSE.md) · [音楽](MUSIC_LICENSE.md) · [モーションのクレジット](web/motion-credits.txt) · [第三者の権利表示](THIRD_PARTY_NOTICES.md)

[不具合の報告](https://github.com/buicongnguyen/human-studio-community/issues/new)には端末、ブラウザー、再現手順を記載してください。個人の写真や録音・録画は添付しないでください。

オリジナルコード © 2026 **Bui Cong Nguyen** · [SolluxLabs.com](https://solluxlabs.com/) · [GitHubでスターを付ける](https://github.com/buicongnguyen/human-studio-community) · [PayPalで支援する（任意）](https://paypal.me/buicongnguyen80)
