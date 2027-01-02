# 사육 정보 출처

이 파일은 `node fishtory/build.mjs`가 `db/db.json`으로 자동으로 만든다. 직접 고치지 않는다. 확인한 날: 2026-12-29

## 읽는 법
- 어종의 기준 자료는 **Seriously Fish**이다. 거기서 찾지 못한 종은 표에 적은 다른 자료를 썼다.
- 자료마다 값이 조금씩 다르다. 예를 들어 코리도라스 온도는 Seriously Fish가 22~26°C, Practical Fishkeeping이 15~25°C이다.
- **물의 양**: 자료가 어항 바닥 크기만 적은 경우 높이 30cm로 계산했다.
- **경도(dGH)**: 물에 녹은 미네랄의 양. 숫자가 클수록 센물이다.
- **수돗물 경도 3 dGH**: 물을 갈면 어항 경도가 이 값에 가까워진다. [서울시 수질검사(2013)](https://news.seoul.go.kr/env/?p=34482)의 칼슘 16.2~17.7, 마그네슘 3.2~3.5 mg/L로 계산했다. 지역과 시기에 따라 다르다.
- `-`는 자료에서 확인하지 못한 값이다. 추측으로 채우지 않았다.

## 물고기와 청소 생물

| 이름 | 학명 | 온도 | pH | 경도 dGH | 크기 | 물의 양 | 무리 | 질산염 한도 | 출처 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 네온테트라 | Paracheirodon innesi | 21~25°C | 4.0~7.5 | 1~12 | 최대 3cm | 54L | 8마리 이상 | - | [Springer (색 변화 연구)](https://link.springer.com/chapter/10.1007/978-94-009-7296-4_10), [Seriously Fish](https://seriouslyfish.com/species/paracheirodon-innesi) |
| 구피 | Poecilia reticulata | 17~28°C | 7.0~8.5 | 8~30 | 최대 6cm | 41L | 3마리 이상 | - | [A-Z Animals](https://a-z-animals.com/animals/Guppy/), [Seriously Fish](https://seriouslyfish.com/species/poecilia-reticulata) |
| 베타 | Betta splendens | 22~30°C | 6.0~8.0 | 1~15 | 최대 7cm | 41L | 1마리 | 50 mg/L | [Animal Diversity Web](https://animaldiversity.org/site/accounts/information/Betta_splendens.html), [Seriously Fish](https://seriouslyfish.com/species/betta-splendens), [RSPCA](https://kb.rspca.org.au/knowledge-base/how-should-i-care-for-my-siamese-fighting-fish/) |
| 엔젤피시 | Pterophyllum scalare | 24~30°C | 6.0~7.4 | 0~15 | 최대 15cm | 200L | 5마리 이상 | - | [Seriously Fish](https://seriouslyfish.com/species/pterophyllum-scalare), [FishBase](https://www.fishbase.se/summary/4717) |
| 코리도라스 | Hoplisoma paleatum (옛 이름 Corydoras paleatus) | 22~26°C | 6.0~7.0 | 0~12 | 최대 7cm | 70L | 6마리 이상 | - | [Practical Fishkeeping](https://www.practicalfishkeeping.co.uk/features/why-do-corydoras-take-gulps-from-the-surface), [Seriously Fish](https://seriouslyfish.com/species/corydoras-paleatus), [Practical Fishkeeping](https://www.practicalfishkeeping.co.uk/features/5-best-corydoras-catfish-for-beginners/), [Chewy](https://www.chewy.com/education/fish/general/corydoras-catfish-care-guide) |
| 오토싱 | Otocinclus vittatus | 21~26°C | 6.0~7.5 | 4~16 | 최대 4.2cm | 40L | 6마리 이상 | 20 mg/L | [Wikipedia](https://en.wikipedia.org/wiki/Corydoras), [Aqua-Fish](https://aqua-fish.net/fish/dwarf-suckermouth), [Fishipedia](https://www.fishi-pedia.com/fishes/otocinclus-vittatus), [Fish Tank Advisor](https://fishtankadvisor.com/otocinclus-care/) |
| 체리새우 | Neocaridina davidi | 12~28°C | 6.0~8.0 | 6~25 | 최대 3cm | 20L | 6마리 이상 | 20 mg/L | [Maidenhead Aquatics](https://www.fishkeeper.co.uk/fish/freshwater/miscellaneous/cherry-shrimp), [Chewy](https://www.chewy.com/education/fish/general/cherry-shrimp-care-sheet), [Practical Fishkeeping](https://www.practicalfishkeeping.co.uk/features/frequently-asked-questions-on-neocaridina-shrimps/), [FishyHub](https://fishyhub.com/sg/blogs/blog-detail/cherry-shrimp-care-guide) |
| 얼룩말달팽이 | Neritina natalensis | 22~26°C | 7.2~8.2 | 10~25 | 최대 2.5cm | 19L | 1마리부터 | 30 mg/L | [Maidenhead Aquatics](https://www.fishkeeper.co.uk/fish/freshwater/miscellaneous/zebra-snail), [Modest Fish](https://modestfish.com/?p=4062), [Fishkeeping World](https://www.fishkeepingworld.com/nerite-snails) |
| 플래티 (숨김) | Xiphophorus maculatus | 20~26°C | 7.0~8.2 | - | 최대 5cm | 54L | 3마리 이상 | - | [Seriously Fish](https://seriouslyfish.com/species/xiphophorus-maculatus) |
| 레드 소드테일 (숨김) | Xiphophorus hellerii | 16~28°C | 7.0~8.0 | 10~25 | 최대 14cm | 108L | 3마리 이상 | - | [Seriously Fish](https://seriouslyfish.com/species/xiphophorus-hellerii) |
| 제브라다니오 (숨김) | Danio rerio | 18~25°C | 6.0~8.0 | 5~20 | 최대 5cm | 81L | 8마리 이상 | - | [Seriously Fish](https://www.seriouslyfish.com/species/danio-rerio/) |
| 셀레스티얼 펄 (숨김) | Danio margaritatus | 20~26°C | 6.5~7.5 | 5~15 | 약 2~2.5cm | 38L | 6마리 이상 | - | [Seriously Fish](https://www.seriouslyfish.com/species/celestichthys-margaritatus), [Chewy](https://www.chewy.com/education/fish/general/celestial-pearl-danio-care-sheet) |

구피의 3마리, 플래티와 소드테일의 3마리는 "수컷 1마리에 암컷 여럿"이라는 권장을 게임용으로 옮긴 최소 수이다.

## 수초

| 이름 | 학명 | 빛 | 자라는 속도 | 이산화탄소 | 키 | 온도 | pH | 출처 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 발리스네리아 | Vallisneria spiralis | 은은해도 됨 | 빠름 | 낮음 | 20~30cm 이상 | 20~28°C | 6.0~8.0 | [Tropica](https://tropica.com/en/plants/plantdetails/4503/4503), [Flowgrow](https://flowgrow.de/db/aquaticplants/vallisneria-spiralis) |
| 그린로탈라 | Rotala rotundifolia 'Green' | 보통 | 빠름 | 보통 | 20~30cm 이상 | 22~28°C | 5.0~7.0 | [Tropica](https://tropica.com/en/plants/plantdetails/22545/22545), [Bulk Reef Supply](https://fresh.bulkreefsupply.com/rotala-rotundifolia-green-live-freshwater-plant-live-plants.html) |
| 붕어마름 | Ceratophyllum demersum | 은은해도 됨 | 빠름 | 낮음 | 5~30cm 이상 | - | - | [Tropica](https://tropica.com/en/plants/plantdetails/Ceratophyllumdemersum(021APOR)/4434) |
| 자바펀 | Microsorum pteropus | 은은해도 됨 | 느림 | 낮음 | 15~30cm | 20~28°C | 5.0~8.0 | [Tropica](https://tropica.com/en/plants/plantdetails/4420/4420), [Flowgrow](https://flowgrow.de/db/aquaticplants/microsorum-pteropus), [NParks](https://www.nparks.gov.sg/florafaunaweb/flora/5/7/5736) |
| 헤어그라스 | Eleocharis acicularis | 은은해도 됨 | 보통 | 낮음 | 10~15cm 이상 | - | - | [Tropica](https://tropica.com/en/plants/plantdetails/28401/28401) |
| 아누비아스 | Anubias barteri var. nana | 은은해도 됨 | 느림 | 낮음 | 5~10cm | 20~30°C | 5.5~8.0 | [Tropica](https://tropica.com/en/plants/), [Flowgrow](https://www.flowgrow.de/db/aquaticplants/anubias-barteri-var-nana) |

- 발리스네리아의 빛, 속도, 키는 Tropica의 'Tiger' 품종 값이다. 자바펀의 속도는 'Windeløv' 품종 값이다.
- 아누비아스의 온도와 pH는 Tropica 안내서에 있는 같은 종의 다른 변종(angustifolia) 값이다. Tropica는 두 변종의 키우는 조건이 같다고 적었다.
- 키는 심고 두 달 뒤의 평균(Tropica) 또는 다 자란 크기이다.

## 자료가 아니라 게임용으로 정한 값
가격, 배부름, 건강, 스트레스, 나쁜 물을 견디는 힘(3단계), 필요한 산소, 암모니아와 아질산의 주의·위험 경계, 질산염 한도가 `-`인 종의 기본값 25 mg/L, 수초가 한 단계 자라는 날수(빠름 4일, 보통 6일, 느림 9일), 수초의 정화량, 이끼가 끼고 줄어드는 속도, 경도의 주의 폭(안전 범위 밖 3 dGH까지), 미네랄제 1개의 효과(2 dGH). 어항의 현재 수치와 지난 6일 기록은 화면을 보기 위한 예시이다.

실제 어항에서는 암모니아와 아질산이 0이어야 한다. 게임 수치를 실제 사육에 쓰지 않는다.
