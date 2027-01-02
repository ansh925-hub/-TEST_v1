# 피싱토리 화면 규칙과 벤치마킹

화면을 만들거나 고치기 전에 읽는다. 상태: 제안 (사용자 확인 전). 초안은 `next.html`, 현재 버전은 `index.html`이다.

## 만들 때 지킬 것
1. 어항이 주인공이다. 관리하러 갈 때도 어항이 보여야 한다.
2. 정보는 3단계로 나눈다. 어항 위 신호 하나 → 작은 창(문장 하나, 주 버튼 하나) → 수치 전체(자세히).
3. 한 화면에 글자 덩어리는 첫 단계 10개, 둘째 단계 10개, 상점 같은 목록은 30개를 넘기지 않는다.
4. 한 화면에서 진한 버튼은 1개다.
5. 되돌릴 수 있으면 확인 창을 띄우지 않는다.
6. 넣기 전에 묻는다: 이걸 안 보여주면 플레이어가 잘못된 선택을 하나? 아니면 자세히로 보낸다.
7. 뺀 정보는 지우지 않고 자세히나 DB에 남긴다.

## 고치기 전에 할 것
1. 비슷한 기능을 가진 서비스 게임 2개 이상을 찾아본다.
2. 화면의 버튼, 글자 덩어리, 숫자를 세어 전후를 비교한다.
3. 요청을 그대로 넣었을 때 정보가 늘어나면, 무엇을 뺄지 함께 제안한다.

## 참고한 게임 (2026-12-29, 리뷰와 스토어 글로 확인. 직접 플레이한 것은 아니다)
- Goldfish Aquarium: https://m-s-y.com/en/app/review/goldfish-aquarium/
- Tropical Fish Tank Mini Aqua: https://m-s-y.com/en/app/review/tropical-fish-tank/
- Neko Atsume: https://m-s-y.com/en/app/review/neko-atsume/
- Tap Tap Fish AbyssRium Classic: https://m-s-y.com/en/app/review/tap-tap-fish/
- Megaquarium: https://en.wikipedia.org/wiki/Megaquarium

## 초안에서 화면마다 정한 것 (제안)
- 보관함: 어항 아래 서랍 한 줄. 고르면 제목 줄이 문장과 버튼으로 바뀐다. 팔기와 궁합 전체는 자세히.
- 꾸미기: 왼쪽 띠와 전경, 중경, 후경은 그대로. 위 막대는 취소, 빼기, 완료만 두고 키 고정과 한꺼번에 하는 기능은 더보기로 모았다.
- 도감: 만나지 못한 것은 그림자. 누르면 다음 목표 하나만 보이고 수치는 자세히.
