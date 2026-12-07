import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const m=loadAnalyticsTs('lib/practical/measure.ts');
const near=(a,b,eps=1e-6)=>Math.abs(a-b)<=eps;
const num=s=>Number(String(s).replace(/[^0-9.+−-]/g,'').replace('−','-'));

for(const {kind} of m.MEASURE_KINDS){
  for(let seed=1;seed<=400;seed++){
    const p=m.makeProblem(kind,seed);
    assert.equal(p.kind,kind);
    assert.ok(Number.isFinite(p.answer)&&p.answer>0,`${kind}#${seed}: 정답`);
    assert.equal(p.answer,m.round3(p.answer),`${kind}#${seed}: 정답은 소수 셋째 자리`);
    assert.deepEqual(JSON.parse(JSON.stringify(m.makeProblem(kind,seed))),JSON.parse(JSON.stringify(p)),'같은 seed는 같은 문제');
    assert.ok(p.explanation.includes(m.fmt3(p.answer)),`${kind}#${seed}: 해설에 정답`);
    assert.doesNotMatch(p.prompt+p.explanation,/기출/);
    // 정답을 규칙대로 쓰면 실전에서도 정답, 자릿수를 줄이면 실전에서 0점
    assert.equal(m.checkAnswer(p,m.fmt3(p.answer),'식 = 값',true).score,1);
    if(p.view){
      const v=p.view;
      if(v.type==='vernier'){
        const spec=m.vernierSpec(v.least); const k=m.vernierCoincidence(v.reading,v.least);
        assert.ok(k>=0&&k<spec.divisions,`${kind}#${seed}: 일치 번호`);
        // 부척 k번 눈금이 주척 정수 눈금과 겹친다 (그림과 정답이 같은 근거)
        const x=v.reading+k*spec.pitch; assert.ok(near(x,Math.round(x),1e-6),`${kind}#${seed}: 부척 ${k}번이 주척과 일치`);
        assert.ok(near(Math.floor(v.reading+1e-9)+k*v.least,v.reading,1e-9));
        // 다른 부척 눈금은 주척과 최소 읽음만큼 어긋난다
        for(let i=0;i<=spec.divisions;i++){ if(i===k||(i===spec.divisions&&k===0)) continue; const xi=v.reading+i*spec.pitch; assert.ok(Math.abs(xi-Math.round(xi))>=v.least-1e-6,`${kind}#${seed}: ${i}번 눈금도 일치하면 안 됩니다`); }
      }
      if(v.type==='micrometer'){
        const q=m.microParts(v.reading);
        assert.ok(near(q.sleeve*2,Math.round(q.sleeve*2)),'슬리브는 0.5 mm 단위');
        assert.ok(q.thimble>=0&&q.thimble<50,'심블 0~49.x');
        assert.ok(near(q.sleeve+q.thimbleWhole*0.01+q.vernier*0.001,v.reading,1e-9),`${kind}#${seed}: 슬리브+심블+부척`);
        if(v.least===0.01) assert.equal(q.vernier,0,'0.01형 값은 심블 눈금에 정확히 맞는다');
        // 부척 k번 선과 심블 선이 겹친다: j = t + 0.9k 가 정수
        const j=q.thimble+0.9*q.vernier; assert.ok(near(j,Math.round(j),1e-6),`${kind}#${seed}: 부척 일치`);
      }
      if(v.type==='dial'){ const q=m.dialParts(v.reading); assert.ok(near(q.turns+q.divisions*0.01,v.reading,1e-9)); assert.ok(q.divisions>=0&&q.divisions<100); }
      assert.equal(p.needsWork,false,'눈금 읽기는 계산 과정 칸 없음');
    } else {
      assert.equal(p.needsWork,true,'계산 문항은 계산 과정 필수');
      assert.equal(m.checkAnswer(p,m.fmt3(p.answer),'',true).score,0,'실전: 계산 과정이 없으면 0점');
      assert.equal(m.checkAnswer(p,m.fmt3(p.answer),'',false).score,1,'연습: 값이 맞으면 인정하고 안내');
      const g=Object.fromEntries(p.given.map(x=>[x.label,x.value]));
      if(kind==='center'){ const d1=num(g['구멍 1 지름 d₁']),d2=num(g['구멍 2 지름 d₂']); const L=g['바깥쪽 끝 사이 거리 L'],l=g['안쪽 끝 사이 거리 ℓ']; const c=L!==undefined?num(L)-(d1+d2)/2:num(l)+(d1+d2)/2; assert.ok(near(m.round3(c),p.answer,0.0015),`center#${seed}`); }
      if(kind==='geometric'){ const vals=p.given.map(x=>num(x.value)); assert.ok(near(Math.max(...vals)-Math.min(...vals),p.answer,1e-6),`geometric#${seed}`); }
      if(kind==='cylinder'){ assert.ok(near(num(g['링게이지 기준값'])+num(g['다이얼 지시(부호 포함)']),p.answer,1e-6),`cylinder#${seed}`); }
      if(kind==='dovetail'){ const M=num(g['측정값 M']),d=num(g['롤러 지름 d']),a=num(g['더브테일 각도 α']); const b=M-(d/2)*(1+1/Math.tan(a/2*Math.PI/180)); assert.ok(near(m.round3(b),p.answer,0.0015),`dovetail#${seed}`); }
    }
  }
}
// 기록 규칙
const vp=m.makeProblem('vernier05',3);
const short=m.fmt3(vp.answer).replace(/0+$/,'').replace(/\.$/,'.0');
if(short!==m.fmt3(vp.answer)){ assert.equal(m.checkAnswer(vp,short,'',true).score,0,'실전: 소수 셋째 자리 미만은 0점'); assert.equal(m.checkAnswer(vp,short,'',false).score,1); }
assert.equal(m.checkAnswer(vp,`${m.fmt3(vp.answer)} mm`,'',true).score,1,'단위 mm를 붙여도 인정');
assert.equal(m.checkAnswer(vp,'',' ',false).valueOk,false);
assert.equal(m.fmt3(12.3455),'12.346','넷째 자리 반올림'); assert.equal(m.fmt3(7.7299999),'7.730');

// 화면·연결
const page=read('app/cbt/[certSlug]/practical/measure/page.tsx');
assert.match(page,/robots: \{ index: false, follow: false \}/);
const tab=read('components/practical/measure-practical-tab.tsx');
assert.match(tab,/from "@\/lib\/practical\/measure-meta"/,'실기 탭은 작은 목록 파일만 불러옵니다');
assert.doesNotMatch(tab,/measure-practice"|lib\/practical\/measure"/,'실기 탭은 연습 화면 코드를 불러오지 않습니다 (CBT 페이지 번들)');
for(const file of ['components/practical/measure-practice.tsx','components/practical/measure-practical-tab.tsx']){ for(const line of read(file).split(/\r?\n/).filter(l=>/localStorage/.test(l))) assert.match(line,/try \{/,`${file}: localStorage 접근은 try 안에서`); }
assert.doesNotMatch(read('components/practical/measure-practice.tsx'),/useState<[^>]*>\(\s*\(\)\s*=>\s*makeProblem|Math\.random\(\)[^;]*\)\s*;?\s*\n\s*const \[/,'무작위 문제는 화면에서만 만듭니다');
const guides=loadAnalyticsTs('lib/practical-guides.ts',{URLSearchParams});
const g=guides.findPracticalGuide('정밀측정기능사');
assert.equal(g.simulator,'precision-measure'); assert.equal(g.timeLimitSeconds,14400);
console.log(`Precision measure PASS: ${m.MEASURE_KINDS.length}종 × 400문제 눈금·계산·기록 규칙`);
