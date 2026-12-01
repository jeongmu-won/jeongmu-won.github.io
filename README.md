# jeongmu-won.github.io

원정무 연구 포트폴리오 사이트입니다. 주소: https://jeongmu-won.github.io

## 파일 구성

| 파일 | 하는 일 |
|---|---|
| `content.js` | 사이트에 보이는 글, 사진, 영상 목록. **고칠 때는 거의 이 파일만 바꿉니다.** |
| `index.html` | 화면 틀(디자인, 버튼 동작). 평소에는 건드리지 않아도 됩니다. |
| `images/` | 사진 |
| `videos/` | 영상 (mp4) |

## 글 고치기

1. GitHub에서 `content.js`를 열고 오른쪽 위 연필 아이콘을 누릅니다.
2. 작은따옴표 `'...'` 안의 글자만 바꿉니다. `ko`는 한국어, `en`은 영어 화면입니다.
3. 오른쪽 위 **Commit changes**를 누릅니다. 1분쯤 뒤 사이트에 반영됩니다.

> 저장 후 화면이 하얗게 나오면 바꾼 곳 근처에 쉼표 `,`나 따옴표 `'`가 빠진 것입니다.
> 저장소 화면에서 키보드 `.`을 누르면 브라우저 안에서 VS Code 같은 편집기가 열려 여러 파일을 한 번에 고칠 수 있습니다.

## 사진·영상 넣기

1. `images` 폴더(영상은 `videos` 폴더)에서 **Add file → Upload files**로 올립니다. 파일 이름은 영어·숫자·하이픈(-)만 쓰는 게 안전합니다.
2. `content.js`에서 해당 자리에 파일 이름을 적습니다.
   - 사진: `{ img: 'images/파일.jpg', cap: { ko: '설명', en: 'Caption' } }`
   - 영상: `{ video: 'videos/파일.mp4', poster: 'images/첫화면.jpg', cap: { ... } }`
   - `[ ]` 한 묶음이 한 줄입니다. 한 줄에 넣은 것들은 높이가 같게 나란히 놓입니다.
3. 장비 사진은 `lab → equipment`의 `photo: ''` 안에 파일 이름을 넣으면 됩니다.

## 자주 쓰는 것

- **메일 주소**: `profile → email`
- **Google Scholar, ORCID**: `profile → links`에 주소를 넣으면 버튼이 켜집니다.
- **논문·특허 추가**: `achievements → papers` / `patents`에 예시 형식대로 추가 (최신이 위로)
- **Hearth 버너 추가**: `research → ncc → sections`의 두 번째 덩어리 내용을 채우고 `show: false`를 `true`로
- **숨기기**: 어떤 연구나 덩어리에 `show: false`를 붙이면 화면에서 숨겨집니다.
- `[대괄호]` 글은 화면에서 주황색으로 표시됩니다. 아직 채울 곳 표시용입니다.
