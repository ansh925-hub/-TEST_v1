// 정보 원본(db/)을 읽어 화면(index.html)과 숨긴 정보 목록(HIDDEN.md)을 맞춘다.
// 사용법: node fishtory/build.mjs
// 숨긴 정보의 "값"은 index.html에 아예 넣지 않는다. 원본은 db/db.json에 남는다.
import { readFileSync, writeFileSync } from 'node:fs';

const at = (p) => new URL(p, import.meta.url);
const db = JSON.parse(readFileSync(at('db/db.json'), 'utf8'));
const fields = JSON.parse(readFileSync(at('db/fields.json'), 'utf8'));

const later = JSON.parse(readFileSync(at('db/later.json'), 'utf8'));

delete db['_설명'];
for (const f of fields) {
  const [group, key] = f.key.split('.');
  const rows = [db[group]].flat();
  if (!rows.every((r) => r && key in r)) throw new Error(`db.json에 없는 항목: ${f.key}`);
  if (!f.show) {
    if (!f.hiddenOn) throw new Error(`숨긴 날짜(hiddenOn)가 비어 있음: ${f.key}`);
    rows.forEach((r) => delete r[key]);
  }
}

const json = JSON.stringify({ db, fields }).replaceAll('<', '\\u003c');
const slot = /(<script type="application\/json" id="data">)[\s\S]*?(<\/script>)/;
for (const name of ['index.html', 'flow-v0.6.html']) {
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

## 숨길 후보 (${suggest.length}개)

Claude의 제안이고 아직 결정되지 않았다. 지금은 화면에 보인다.

${table(['정보', '지금 보이는 화면', '제안 이유', '원본 위치'], suggest.map((f) => [f.name, f.where, f.suggest, f.key]))}

## 나중에 만들 화면

1차는 어항과 상점만 만든다. 아래 화면은 지우지 않고 \`flow-v0.6.html\`의 "나중에" 묶음에 남겨 둔다.

${table(['기능', '화면'], later.map((x) => [x.name, x.screens]))}
`);
console.log(`완료: 보임 ${fields.length - hidden.length}개, 숨김 ${hidden.length}개, 후보 ${suggest.length}개`);
