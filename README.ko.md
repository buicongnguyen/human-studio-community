# Human Studio Community

[English](README.md) · [Tiếng Việt](README.vi.md) · [日本語](README.ja.md) · **한국어** · [简体中文](README.zh-CN.md)

PC나 모바일 브라우저에서 뼈대가 있는 3D 캐릭터를 편집하고 움직여 보세요. 기본 캐릭터 편집, 인물 사진으로 얼굴 만들기, 직접 준비한 GLB에 간단한 뼈대 추가하기는 **서로 다른 세 가지 도구**입니다. 각 도구에서 내보낼 수 있는 파일이 다릅니다.

[편집기 열기](https://buicongnguyen.github.io/human-studio-community/) · [Face Fit](https://buicongnguyen.github.io/human-studio-community/fit.html) · [Auto Rig Lite](https://buicongnguyen.github.io/human-studio-community/rig.html) · [공원 둘러보기](https://buicongnguyen.github.io/human-studio-community/explore.html)

## 기본 캐릭터로 시작하기

첫 화면에서 **노래 재생**을 누르면 A06이 *Good Morning, Little Village*를 부릅니다. 화면을 드래그해 시점을 돌리고 두 손가락이나 마우스 휠로 확대·축소하세요. 테마 버튼 옆 지구본 아이콘에서 한국어를 선택할 수 있습니다.

1. **캐릭터 → 체형**: 캐릭터와 헤어스타일, 의상을 고른 뒤 신체 비율을 조절합니다. [A06과 A08 비교](https://buicongnguyen.github.io/human-studio-community/#pair)에서 두 캐릭터에 같은 표정 애니메이션을 적용해 볼 수 있습니다.
2. **얼굴**: 타임라인에서 시점을 고르고 미소나 눈 깜박임을 조절한 다음 **키프레임 설정**을 누릅니다. 카메라를 바라보는 눈 맞춤 기능은 미리보기에만 적용됩니다.
3. **동작 → 댄스**: [12가지 안무](https://buicongnguyen.github.io/human-studio-community/#club) 중 하나를 선택한 뒤 노래를 재생하면 캐릭터가 춤추면서 노래합니다. 내장곡에는 가사와 입 모양의 타이밍 정보가 있습니다. 타이밍 파일이 없는 개인 음원은 소리로 입의 움직임을 추정합니다.
4. **장면 → 저장**: 배경과 조명을 선택한 뒤 변경 사항이 모두 적용되면 저장합니다.

**운동복**: [F01](https://buicongnguyen.github.io/human-studio-community/#f01)을 비롯한 여성 캐릭터 5명은 **민소매와 반바지**를 입을 수 있으며, 신발을 신거나 맨발로 둘 수 있습니다. **체형 → 지원 → 스포츠 브라 핏**을 고르면 가슴 모양이 둥글게 정리되고 흔들림이 줄어듭니다. 머리카락과 가슴의 움직임은 화면에서만 보이며, 저장한 모델에는 골격 동작만 들어갑니다.

**로봇 몸체**: [A06](https://buicongnguyen.github.io/human-studio-community/?body=android#a06) 또는 [M01](https://buicongnguyen.github.io/human-studio-community/?body=android#m01)에서 **체형 → 바디 모드 → 안드로이드**를 선택합니다. 머리와 머리카락, 표정은 그대로 유지되며 손가락 관절 30개를 포함한 기존 112개 관절로 움직입니다. 기본값인 **사람**으로 돌아가면 원래 의상이 복원됩니다.

같은 메뉴의 [화이트 클레이](https://buicongnguyen.github.io/human-studio-community/?body=white-clay#a06)는 체형 설정에 따라 매끄러운 마네킹 메시로 바뀝니다. 재질만 바꾸는 클레이 미리보기와 다릅니다.

## 인물 사진으로 얼굴 만들기

[Face Fit](https://buicongnguyen.github.io/human-studio-community/fit.html)은 A06을 기반으로 하는 별도의 작업 공간입니다. 한 사람의 얼굴에 빛이 고르게 비치는 정면 사진을 선택하세요. JPEG, PNG, WebP 형식을 지원하며 12 MB 이하, 2,400만 화소 이하여야 합니다. **Fit face & hair**를 누른 뒤 **Appearance**에서 색과 질감을 조절합니다.

기존 메시를 변형하고 머리 모양과 색을 추정하는 방식입니다. 사진에 가려진 부분과 깊이는 추정값이며 3D 스캔 결과가 아닙니다. 결과가 기본 편집기로 자동 전송되지 않으므로 Face Fit에서 기본 자세의 모델을 내보내세요.

처음 사용할 때 Google에서 감지 모델을 내려받습니다. 사진은 현재 브라우저 탭에서 처리합니다. 사용 권한이 있는 사진만 선택하세요. 내보낸 파일에는 원본 사진이 포함되지 않지만 텍스처에 인물의 특징이 남을 수 있습니다.

### 결과 비교

각 미리보기에서 **왼쪽은 기본 맞춤, 오른쪽은 Face Fit**입니다. 이미지를 선택하면 같은 머리를 다섯 각도에서 볼 수 있습니다. 12개 예시 모두 A06과 정면 사진 한 장씩을 사용했으며 수동 보정은 하지 않았습니다. [웹 갤러리](https://buicongnguyen.github.io/human-studio-community/fit-examples.html) · [원본 크기 비교표와 작업 방법](docs/face-fit/README.md)

| 07 · 단발 | 08 · 뒤로 넘긴 머리 | 11 · 긴 머리 · 끝부분 잘림 |
|:--:|:--:|:--:|
| [![07 · 기본 맞춤 / Face Fit](docs/face-fit/pair-07.webp)](docs/face-fit/sheet-07.webp) | [![08 · 기본 맞춤 / Face Fit](docs/face-fit/pair-08.webp)](docs/face-fit/sheet-08.webp) | [![11 · 기본 맞춤 / Face Fit](docs/face-fit/pair-11.webp)](docs/face-fit/sheet-11.webp) |

<details>
<summary>나머지 9개 예시 보기</summary>

| 01 · 단발 | 02 · 단발 | 03 · 어깨 길이 |
|:--:|:--:|:--:|
| [![01 · 기본 맞춤 / Face Fit](docs/face-fit/pair-01.webp)](docs/face-fit/sheet-01.webp) | [![02 · 기본 맞춤 / Face Fit](docs/face-fit/pair-02.webp)](docs/face-fit/sheet-02.webp) | [![03 · 기본 맞춤 / Face Fit](docs/face-fit/pair-03.webp)](docs/face-fit/sheet-03.webp) |

| 04 · 뒤로 넘긴 머리 | 05 · 뒤로 넘긴 머리 | 06 · 긴 머리 · 끝부분 잘림 |
|:--:|:--:|:--:|
| [![04 · 기본 맞춤 / Face Fit](docs/face-fit/pair-04.webp)](docs/face-fit/sheet-04.webp) | [![05 · 기본 맞춤 / Face Fit](docs/face-fit/pair-05.webp)](docs/face-fit/sheet-05.webp) | [![06 · 기본 맞춤 / Face Fit](docs/face-fit/pair-06.webp)](docs/face-fit/sheet-06.webp) |

| 09 · 어깨 길이 | 10 · 어깨 길이 | 12 · 어깨 길이 |
|:--:|:--:|:--:|
| [![09 · 기본 맞춤 / Face Fit](docs/face-fit/pair-09.webp)](docs/face-fit/sheet-09.webp) | [![10 · 기본 맞춤 / Face Fit](docs/face-fit/pair-10.webp)](docs/face-fit/sheet-10.webp) | [![12 · 기본 맞춤 / Face Fit](docs/face-fit/pair-12.webp)](docs/face-fit/sheet-12.webp) |

</details>

## 정적 GLB에 뼈대 추가하기

[Auto Rig Lite](https://buicongnguyen.github.io/human-studio-community/rig.html)에서 **Try sample character**를 선택하거나 신뢰할 수 있는 단일 GLB 파일을 엽니다. 파일은 24 MB 이하이며 필요한 리소스를 모두 포함해야 합니다. 뼈대가 없는 사람 형태의 모델을 좌우 대칭 A 또는 T 포즈로 준비하세요. 위쪽은 Y축, 정면은 +Z이며 양발을 벌리고 팔을 몸통에서 떼어야 합니다.

다운로드하기 전에 테스트 동작을 확인하세요. 이 실험 도구는 **몸통과 팔다리용 뼈 21개**를 생성하며 얼굴과 손가락 제어 기능은 없습니다. 기본 캐릭터의 112개 관절을 생성하거나 VRM으로 변환하는 기능은 지원하지 않습니다.

## 저장 형식 선택

비교 모드를 종료하고 편집기에서 **기본 캐릭터 한 명**과 내장 동작을 선택합니다.

| 목적 | 저장 메뉴 | 결과 |
|---|---|---|
| 나중에 다시 편집 | 저장(프로젝트) | `.studio.json` 설정 파일입니다. 모델 자체는 포함되지 않습니다. **링크 복사**는 편집 전의 시작 화면만 공유합니다. |
| 3D 프로그램에서 열기 | 정지 캐릭터 / 움직이는 캐릭터 · GLB | 뼈대가 있는 모델입니다. 움직이는 파일에는 안무 한 세트 또는 내장 동작 4초와 표정 키프레임이 포함됩니다. 음원과 외부 동작 파일은 제외됩니다. |
| 아바타로 사용 | 아바타 · VRM | T 포즈의 VRM 1.0으로, 휴머노이드 본 54개가 매핑되고 표정 프리셋 9개가 포함됩니다. |
| 공연 녹화 | 녹화 | 재생 중인 노래와 함께 최대 90초까지 녹화합니다. 브라우저에 따라 WebM 또는 MP4로 저장합니다. |

## 로컬 실행

Node.js 22 이상, npm, WebGL 2를 지원하는 브라우저가 필요합니다. 저장소 최상위 디렉터리에서 실행하세요.

```sh
npm ci --ignore-scripts
npm test
npm run build
npm start
```

[로컬 편집기](http://127.0.0.1:4173/)를 엽니다. 조작법, 파일 형식과 제한 사항은 [기술 문서(영어)](docs/reference.md)를 참고하세요. 실시간 3D 화면을 사용할 수 없다면 [미리 녹화된 영상](https://buicongnguyen.github.io/human-studio-community/reel.html)을 볼 수 있습니다.

## 라이선스 및 지원

Community 코드에는 [MPL 2.0](LICENSE)이 적용됩니다. 모델, 내보낸 파일과 음악에는 별도 조건이 적용됩니다. 공개 프리셋은 개인 평가와 테스트에 사용할 수 있으며, 파일을 내보내더라도 상업적 이용이나 재배포 권리가 추가로 부여되지 않습니다. [에셋](ASSET_LICENSE.md) · [내보내기](EXPORT_LICENSE.md) · [음악](MUSIC_LICENSE.md) · [동작 출처](web/motion-credits.txt) · [제3자 고지](THIRD_PARTY_NOTICES.md)

[오류를 신고](https://github.com/buicongnguyen/human-studio-community/issues/new)할 때는 기기, 브라우저와 재현 절차를 알려 주세요. 개인 사진이나 녹음·녹화 파일은 첨부하지 마세요.

원본 코드 © 2026 **Bui Cong Nguyen** · [SolluxLabs.com](https://solluxlabs.com/) · [GitHub 스타](https://github.com/buicongnguyen/human-studio-community) · [PayPal 자율 후원](https://paypal.me/buicongnguyen80)
