// 정보 원본(db/)을 읽어 화면(index.html)과 숨긴 정보 목록(HIDDEN.md)을 맞춘다.
// 사용법: node fishtory/build.mjs
// 숨긴 정보의 "값"은 index.html에 아예 넣지 않는다. 원본은 db/db.json에 남는다.
import { readFileSync, writeFileSync } from 'node:fs';

const at = (p) => new URL(p, import.meta.url);
const db = JSON.parse(readFileSync(at('db/db.json'), 'utf8'));
const fields = JSON.parse(readFileSync(at('db/fields.json'), 'utf8'));

const later = JSON.parse(readFileSync(at('db/later.json'), 'utf8'));

delete db['_설명'];
const all = { fish: db.fish.map((f) => ({ ...f })), plants: db.plants.map((x) => ({ ...x })) }; // 출처 목록용 사본
for (const x of [...all.fish, ...all.plants]) if (!x.src?.length) throw new Error(`출처(src)가 없음: ${x.name}`);
for (const f of fields) {
  const [group, key] = f.key.split('.');
  const rows = [db[group]].flat();
  if (!rows.every((r) => r && key in r)) throw new Error(`db.json에 없는 항목: ${f.key}`);
  if (!f.show) {
    if (!f.hiddenOn) throw new Error(`숨긴 날짜(hiddenOn)가 비어 있음: ${f.key}`);
    rows.forEach((r) => delete r[key]);
  }
}

const away = db.fish.filter((f) => f.hide);
db.fish = db.fish.filter((f) => !f.hide); // 숨긴 어종은 화면 파일에 넣지 않는다
for (const t of db.tanks) for (const k of t.fish) if (!db.fish.some((f) => f.id === k)) throw new Error(`${t.name}에 숨긴 어종이 있음: ${k}`);

const json = JSON.stringify({ db, fields }).replaceAll('<', '\\u003c');
const slot = /(<script type="application\/json" id="data">)[\s\S]*?(<\/script>)/;
for (const name of ['index.html']) {
  const page = readFileSync(at(name), 'utf8');
  if (!slot.test(page)) throw new Error(`${name}에서 정보 넣을 자리를 찾지 못함`);
  writeFileSync(at(name), page.replace(slot, (_, a, b) => a + json + b));
}

const cell = (s) => String(s || '-').replaceAll('|', '\\|');
const table = (head, rows) =>
  rows.length ? [head, head.map(() => '---'), ...rows].map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n') : '아직 없음';
const hidden = fields.filter((f) => !f.show);
const suggest = fields.filter((f) => f.show && f.suggest);
writeFileSync(at('HIDDEN.md'), `# 숨긴 정보 목록

이 파일은 \`node fishtory/build.mjs\`가 자동으로 만든다. 직접 고치지 말고 \`db/fields.json\`을 고친다.

원칙: 빼기로 한 정보는 **원본(\`db/db.json\`)에는 남기고, 고객 화면에서만 숨긴다.**

## 숨기기로 확정 (${hidden.length}개)

${table(['정보', '있던 화면', '숨긴 날', '이유', '원본 위치'], hidden.map((f) => [f.name, f.where, f.hiddenOn, f.reason, f.key]))}

## 숨긴 어종 (${away.length}개)

${table(['어종', '숨긴 날', '이유', '원본 위치'], away.map((f) => [f.name, f.hide.on, f.hide.reason, `fish.${f.id}`]))}

## 숨길 후보 (${suggest.length}개)

Claude의 제안이고 아직 결정되지 않았다. 지금은 화면에 보인다.

${table(['정보', '지금 보이는 화면', '제안 이유', '원본 위치'], suggest.map((f) => [f.name, f.where, f.suggest, f.key]))}

## 나중에 만들 화면

1차는 어항, 전체 관리, 상점, 도감을 만든다. 아래 화면은 지우지 않고 \`flow-v0.6.html\`의 "나중에" 묶음에 남겨 둔다.

${table(['기능', '화면'], later.map((x) => [x.name, x.screens]))}
`);
const link = (x) => x.src.map(([n, u]) => `[${n}](${u})`).join(', ');
writeFileSync(at('SOURCES.md'), `# 사육 정보 출처

이 파일은 \`node fishtory/build.mjs\`가 \`db/db.json\`으로 자동으로 만든다. 직접 고치지 않는다. 확인한 날: 2026-12-29

## 읽는 법
- 어종의 기준 자료는 **Seriously Fish**이다. 거기서 찾지 못한 종은 표에 적은 다른 자료를 썼다.
- 자료마다 값이 조금씩 다르다. 예를 들어 코리도라스 온도는 Seriously Fish가 22~26°C, Practical Fishkeeping이 15~25°C이다.
- **물의 양**: 자료가 어항 바닥 크기만 적은 경우 높이 30cm로 계산했다.
- **경도(dGH)**: 물에 녹은 미네랄의 양. 숫자가 클수록 센물이다.
- **수돗물 경도 3 dGH**: 물을 갈면 어항 경도가 이 값에 가까워진다. [서울시 수질검사(2013)](https://news.seoul.go.kr/env/?p=34482)의 칼슘 16.2~17.7, 마그네슘 3.2~3.5 mg/L로 계산했다. 지역과 시기에 따라 다르다.
- \`-\`는 자료에서 확인하지 못한 값이다. 추측으로 채우지 않았다.

## 물고기와 청소 생물

${table(['이름', '학명', '온도', 'pH', '경도 dGH', '크기', '물의 양', '무리', '질산염 한도', '출처'], all.fish.map((f) => [f.name + (f.hide ? ' (숨김)' : ''), f.sci, f.temp.join('~') + '°C', f.ph, f.gh, f.size, f.vol + 'L', f.count, f.no3 && f.no3 + ' mg/L', link(f)]))}

구피의 3마리, 플래티와 소드테일의 3마리는 "수컷 1마리에 암컷 여럿"이라는 권장을 게임용으로 옮긴 최소 수이다.

## 수초

${table(['이름', '학명', '빛', '자라는 속도', '이산화탄소', '키', '온도', 'pH', '출처'], all.plants.map((x) => [x.name, x.sci, x.light, x.speed, x.co2, x.height, x.temp && x.temp + '°C', x.ph, link(x)]))}

- 발리스네리아의 빛, 속도, 키는 Tropica의 'Tiger' 품종 값이다. 자바펀의 속도는 'Windeløv' 품종 값이다.
- 아누비아스의 온도와 pH는 Tropica 안내서에 있는 같은 종의 다른 변종(angustifolia) 값이다. Tropica는 두 변종의 키우는 조건이 같다고 적었다.
- 키는 심고 두 달 뒤의 평균(Tropica) 또는 다 자란 크기이다.

## 자료가 아니라 게임용으로 정한 값
가격, 배부름, 건강, 스트레스, 나쁜 물을 견디는 힘(3단계), 필요한 산소, 암모니아와 아질산의 주의·위험 경계, 질산염 한도가 \`-\`인 종의 기본값 25 mg/L, 수초가 한 단계 자라는 날수(빠름 4일, 보통 6일, 느림 9일), 수초의 정화량, 이끼가 끼고 줄어드는 속도, 경도의 주의 폭(안전 범위 밖 3 dGH까지), 미네랄제 1개의 효과(2 dGH). 어항의 현재 수치와 지난 6일 기록은 화면을 보기 위한 예시이다.

실제 어항에서는 암모니아와 아질산이 0이어야 한다. 게임 수치를 실제 사육에 쓰지 않는다.
`);
console.log(`완료: 보임 ${fields.length - hidden.length}개, 숨김 ${hidden.length}개, 후보 ${suggest.length}개`);
