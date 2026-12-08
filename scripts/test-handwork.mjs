import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const {HANDWORK}=loadAnalyticsTs('lib/practical/handwork-data.ts');
const {publicQualifications}=loadAnalyticsTs('lib/cbt-home-catalog.ts');
const {practicalGuides,findPracticalGuide,practicalGuideHref}=loadAnalyticsTs('lib/practical-guides.ts',{URLSearchParams});

// Q-Net에 공개문제 파일이 있는 종목 (외곽 reports/practical-handwork-sources-20261208/qnet-public-files.tsv와 같다)
const OPEN=new Set(['가구제작기능사','공조냉동기계기능사','공조냉동기계산업기사','금속도장기능사','남성복기능사','배관기능사','보석가공기능사','석공예기능사','선체건조기능사','에너지관리기능사','에너지관리기능장','에너지관리산업기사','여성복기능사','염색기능사','자동차보수도장기능사','자동차차체수리기능사','잠수기능사','주조기능사','축로기능사','표면처리기능사','표면처리기능장','표면처리산업기사','플라스틱창호기능사','한복기능사',
  // 공정·식별형 (외곽 reports/practical-process-sources-20261208/qnet-public-files.tsv)
  '버섯종균기능사','산림기능사','생물분류기사(동물)','생물분류기사(식물)','세탁기능사','수산양식기능사','식품가공기능사','식품산업기사','이용사','임업종묘기능사','조리산업기사(공통)','축산기능사','한식조리기능사','화훼장식기능사','미용사(일반)','미용사(피부)','미용장','조주기능사']);
const catalog=new Set(publicQualifications.map(q=>q.slug));
const slugs=new Set();

assert.ok(HANDWORK.length>=40,`손작업 종목 수 ${HANDWORK.length}`);
for(const h of HANDWORK){
  const where=h.slug;
  assert.ok(!slugs.has(h.slug),`${where}: 중복`); slugs.add(h.slug);
  assert.ok(catalog.has(h.slug),`${where}: CBT 종목 페이지가 있어야 실기 탭이 보인다`);
  assert.match(h.jmCd,/^\d{4}$/,`${where}: Q-Net 종목 코드`);
  for(const key of ['subject','method','time','pass','introduction','basis']) assert.ok(typeof h[key]==='string'&&h[key].trim().length>0,`${where}: ${key}`);
  assert.ok(Number.isInteger(h.seconds)&&h.seconds>=0,`${where}: seconds`);
  assert.ok(h.introduction.length>=20,`${where}: 소개`);
  assert.ok(Array.isArray(h.prepare)&&h.prepare.length>=1,`${where}: 시험 당일 점검`);
  const texts=[h.introduction,...h.prepare,...(h.notes??[]),...(h.tasks??[]),...h.steps.flatMap(s=>[s.title,...s.actions]),...h.rules.flatMap(r=>[r.title,...r.items])];
  for(const t of texts){ assert.ok(typeof t==='string'&&t.trim().length>0,`${where}: 빈 문장`); assert.doesNotMatch(t,/기출|\d{4}년\s*\d회/,`${where}: 기출 회차 표시 금지 — ${t}`); assert.doesNotMatch(t,/원고|저자/,`${where}: 내부 표현 — ${t}`); }
  // 작업 흐름·실격 기준은 공개문제에서만 온다
  if(OPEN.has(h.slug)) assert.ok((h.openFiles?.length??0)>0,`${where}: 공개문제 파일 이름`);
  else { assert.equal(h.openFiles,undefined,`${where}: 공개문제 없음`); assert.equal(h.drills,undefined,`${where}: 공개문제 없이 순서 연습을 만들지 않는다`); assert.equal(h.timings,undefined,`${where}: 공개문제 없이 과제 시간을 만들지 않는다`); assert.equal(h.steps.length,0,`${where}: 공개문제 없이 작업 흐름을 만들지 않는다`); assert.equal(h.rules.length,0,`${where}: 공개문제 없이 실격 기준을 만들지 않는다`); assert.equal(h.tasks,undefined,`${where}: 공개문제 없이 과제를 만들지 않는다`); }
  for(const s of h.steps) assert.ok(s.title.trim()&&Array.isArray(s.actions),`${where}: 단계`);
  for(const d of h.drills??[]){ assert.ok(d.title.trim(),`${where}: 순서 연습 제목`); assert.ok(d.steps.length>=3&&d.steps.length<=8,`${where}: ${d.title} 단계 3~8개`); assert.equal(new Set(d.steps).size,d.steps.length,`${where}: ${d.title} 같은 단계가 두 번`); for(const st of d.steps){ assert.ok(st.trim()&&st.length<=40,`${where}: ${d.title} 단계는 짧게 — ${st}`); assert.doesNotMatch(st,/기출|원고|저자/); } }
  for(const t of h.timings??[]) assert.ok(t.task.trim()&&Number.isInteger(t.minutes)&&t.minutes>0&&t.minutes<=600,`${where}: 과제 시간 ${t.task}`);
  for(const r of h.rules) assert.ok(r.title.trim()&&r.items.length>0,`${where}: 실격 묶음`);
  const g=findPracticalGuide(h.slug);
  assert.ok(g&&g.simulator==='handwork-checklist',`${where}: 실기 탭 안내`);
  assert.equal(g.sources[0].href,`https://www.q-net.or.kr/crf005.do?id=crf00503&gSite=Q&gId=&jmCd=${h.jmCd}`);
  assert.ok(practicalGuideHref(h.slug).endsWith('/practical/'));
}
assert.equal(new Set(practicalGuides.map(g=>g.slug)).size,practicalGuides.length,'실기 안내 종목 중복 없음');
// 폐지·이름이 바뀐 종목은 넣지 않는다 (Q-Net에 현재 종목이 없음)
for(const gone of ['특수용접기능사','도자기공예기능사','신발류제조기능사','바리스타-2급']) assert.ok(!slugs.has(gone),`${gone}: Q-Net 현행 종목 아님`);

const tab=read('components/practical/handwork-practical-tab.tsx');
const drillsSrc=read('components/practical/handwork-drills.tsx');
assert.ok(drillsSrc.includes('useEffect(() => { setPool(shuffled('),'섞기는 화면이 붙은 뒤에 (서버 화면과 어긋나지 않게)');
assert.ok(tab.includes('<OrderDrill drills={drills} />'));
assert.ok(tab.includes('<TaskTimer timings={hw.timings} />'));
assert.match(read('components/practical/practical-tab.tsx'),/simulator === "handwork-checklist"\) return <HandworkPracticalTab/);
assert.match(tab,/try \{ const raw = window\.localStorage\.getItem/,'저장소 읽기는 try 안에서');
assert.doesNotMatch(tab,/import[^;]*(written-data|handwork-data)/,'탭은 안내 자료만 쓴다');

console.log(`Handwork PASS: ${HANDWORK.length}종목 (공개문제 ${HANDWORK.filter(h=>h.openFiles).length}), 공개문제 없는 종목은 흐름·실격을 만들지 않음`);

// 실기 탭은 열 때만 불러온다: CBT 종목 페이지는 가벼운 slug 목록만 쓴다
const {PRACTICAL_SLUGS}=loadAnalyticsTs('lib/practical-slugs.ts');
assert.equal(JSON.stringify([...PRACTICAL_SLUGS]),JSON.stringify(practicalGuides.map(g=>g.slug)),'lib/practical-slugs.ts를 실기 안내 목록과 맞추세요');
const client=read('components/question-bank-client.tsx');
assert.doesNotMatch(client,/from "@\/lib\/practical-guides"|from "@\/components\/practical\/practical-tab"/,'CBT 종목 페이지 첫 화면에 실기 안내 자료를 싣지 않는다');
assert.match(client,/dynamic\(\(\) => import\("@\/components\/practical\/practical-tab"\)/);
console.log('Practical lazy tab PASS');
