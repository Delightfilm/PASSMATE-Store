import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');

// ---------- 배합·온도 계산 문제: 문제에 보인 숫자로 다시 풀어 정답과 맞는지 ----------
const drill=loadAnalyticsTs('lib/practical/bake-drill.ts');
const meta=loadAnalyticsTs('lib/practical/bake-meta.ts');
let seed=7; const rand=()=>{seed=(seed*1103515245+12345)%2147483648; return seed/2147483648;};
const num=s=>Number((String(s).match(/-?[\d,]+(?:\.\d+)?/)||['NaN'])[0].replace(/,/g,''));
const given=(q,label)=>num(q.given.find(g=>g.label===label)?.value);
for(const {kind} of meta.BAKE_KINDS){
  for(let i=0;i<300;i++){
    const q=drill.makeBakeQuestion(kind,rand);
    assert.ok(Number.isFinite(q.answer),`${kind}: 정답이 숫자`);
    assert.ok(q.prompt.length>10&&q.formula.length>5&&q.steps.length>0,`${kind}: 문제·공식·풀이`);
    assert.equal(drill.gradeBake(q,String(q.answer)),true,`${kind}: 정답을 쓰면 맞음`);
    assert.equal(drill.gradeBake(q,String(q.answer+Math.max(1,Math.abs(q.answer)*0.2))),false,`${kind}: 크게 틀리면 오답`);
    assert.equal(drill.gradeBake(q,''),null);
    let expect;
    if(kind==='weigh'){ const flour=given(q,'밀가루'); const pct=num(q.given[1].value); expect=flour*pct/100; }
    if(kind==='dough'){ const [w,n]=q.given[0].value.split('×').map(num); const loss=q.given.find(g=>g.label==='손실률'); const t=given(q,'총배합률'); expect=Math.round(w*n/(loss?1-num(loss.value)/100:1)*100/t); }
    if(kind==='water') expect=3*given(q,'희망 반죽온도')-given(q,'실내 온도')-given(q,'밀가루 온도')-given(q,'마찰계수');
    if(kind==='friction') expect=3*given(q,'결과 반죽온도')-given(q,'실내 온도')-given(q,'밀가루 온도')-given(q,'사용한 물 온도');
    if(kind==='ice'){ const w=given(q,'물 사용량'), tap=given(q,'수돗물 온도'), use=given(q,'사용수 온도'); assert.ok(use<tap&&use>=0); expect=Number((w*(tap-use)/(80+tap)).toFixed(1)); }
    if(kind==='gravity'){ const cup=given(q,'빈 컵'), w=given(q,'컵 + 물'), b=given(q,'컵 + 반죽'); expect=Number(((b-cup)/(w-cup)).toFixed(2)); assert.ok(expect>0.3&&expect<1); }
    assert.ok(Math.abs(expect-q.answer)<1e-6,`${kind}: 다시 푼 값 ${expect} ≠ ${q.answer}`);
  }
}

// ---------- 공개과제 표 ----------
const tasks=loadAnalyticsTs('lib/practical/bake-tasks.ts').BAKE_TASKS;
for(const field of ['제과','제빵']){
  const list=tasks.filter(t=>t.field===field);
  assert.equal(list.length,20,`${field}: 2026 공개과제 20개`);
  assert.deepEqual(Array.from(list,t=>t.no).sort((a,b)=>a-b),Array.from({length:20},(_,i)=>i+1),`${field}: 과제 번호 1~20`);
  for(const t of list){
    assert.ok(t.minutes>=90&&t.minutes<=240&&t.weighMinutes>=4&&t.weighMinutes<=15,`${t.name}: 시간`);
    assert.ok(t.points.length>=2&&t.points.every(p=>p.length>4),`${t.name}: 기억할 요구사항`);
    assert.ok(t.doughTempC===null||(t.doughTempC>=18&&t.doughTempC<=32),`${t.name}: 반죽온도`);
  }
}

// ---------- 안내·화면 계약 ----------
const guides=loadAnalyticsTs('lib/practical-guides.ts',{URLSearchParams});
for(const slug of ['제과기능사','제빵기능사']){
  const g=guides.findPracticalGuide(slug);
  assert.equal(g.simulator,'bake-process'); assert.equal(g.examType,'작업형');
  assert.equal(g.taskName,`${g.bake.field} 실무`);
  assert.ok(g.sources.some(s=>s.id==='qnet-open'&&/artlSeq=525095[45]/.test(s.href)),`${slug}: 2026 공개문제 링크`);
  assert.ok(g.disqualifications[0].rules.length>=7,`${slug}: 실격 기준`);
}
const page=read('app/cbt/[certSlug]/practical/bake/page.tsx');
assert.match(page,/robots: \{ index: false, follow: false \}/,'계산 연습 화면은 noindex');
assert.match(page,/simulator !== "bake-process"\) notFound\(\)/);
const tab=read('components/practical/bake-practical-tab.tsx');
assert.doesNotMatch(tab,/bake-drill"/,'CBT 탭 번들에 계산 문제 생성기를 넣지 않는다');
console.log(`Bake practice PASS: 계산 ${meta.BAKE_KINDS.length}종 × 300문제 재계산, 공개과제 ${tasks.length}개, 안내·화면 계약`);
