# 피싱토리 UI/UX

낚시와 어항 게임 피싱토리의 **화면 구성과 이동 흐름**만 정리하는 폴더입니다. 게임 코드와 도트 그림은 여기에 두지 않습니다.

**1차 범위: 어항, 수질·물고기·장비 전체 관리, 꾸미기, 상점, 도감.** 돈은 무한입니다 (`db/db.json`의 `goldInfinite`). 낚시는 나중에 늘립니다. 경치는 어항 뒤 배경 그림으로 먼저 보여 줍니다.

| 파일 | 하는 일 |
|---|---|
| [index.html](index.html) | 하드모드 와이어프레임. 파일 하나만 보내도 열립니다 |
| [PERSONA.md](PERSONA.md) | 퍼소나와 주요 과업 목록 (가설) |
| [FISH_ACTIONS.md](FISH_ACTIONS.md) | 물고기 액션 정리 |
| [flow-v0.6.html](flow-v0.6.html) | 사고팔기와 옮기기까지 눌러 보는 예전 시안 (참고용) |
| [HIDDEN.md](HIDDEN.md) | 고객 화면에서 숨긴 정보와 숨길 후보 목록 (자동 생성) |
| [db/db.json](db/db.json) | 정보 원본. 숨긴 정보도 지우지 않습니다 |
| [db/later.json](db/later.json) | 나중에 만들 화면 목록 |
| [db/fields.json](db/fields.json) | 정보마다 보일지 숨길지 정하는 표 |

공유 주소 (Merge 뒤에 열림): `https://ansh925-hub.github.io/-TEST_v1/fishtory/`

특정 화면만 공유할 때는 주소 뒤에 화면 이름을 붙입니다. 예: `#tank`, `#shop`, `#water`, `#card:betta`

## 정보를 숨기는 방법
1. `db/fields.json`에서 그 정보의 `show`를 `false`로 바꾸고 `hiddenOn`(날짜)과 `reason`(이유)을 적습니다.
2. `node fishtory/build.mjs`를 실행합니다. 화면에서 사라지고 `HIDDEN.md`에 자동으로 올라갑니다.
3. 되돌릴 때는 `show`를 `true`로 바꾸고 다시 실행합니다.

숨긴 정보의 값은 `index.html`에 들어가지 않습니다. 다만 **이 저장소는 공개**라서 `db/`와 `HIDDEN.md`는 누구나 볼 수 있습니다.

## 화면 기준
- 게임 기준 크기 320×180의 1.5배인 480×270으로 그렸습니다.
- 가로로 든 휴대폰에서는 약 1.4배로 커집니다. 버튼은 32 이상(실제 약 46), 글자는 12 이상(실제 약 17)입니다.
- 물고기 정보, 가격, 희귀도는 시안용 예시이며 출시 전에 확인해야 합니다.
