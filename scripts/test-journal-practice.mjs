import assert from 'node:assert/strict';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

// ---------- 전산회계 1·2급 분개 연습: 템플릿·채점 ----------
const j=loadAnalyticsTs('lib/practical/journal-tasks.ts');
let seed=11; const rand=()=>{seed=(seed*1103515245+12345)%2147483648; return seed/2147483648;};
const names=new Set(Array.from(j.JOURNAL_ACCOUNTS,a=>a.name));
assert.equal(names.size,j.JOURNAL_ACCOUNTS.length,'계정 이름 중복 없음');
const cats=new Set(Array.from(j.JOURNAL_CATEGORIES,c=>c.id));
const ids=new Set();
const swap=s=>s==='차변'?'대변':'차변';
const shuffle=list=>{const a=Array.from(list);for(let i=a.length-1;i>0;i--){const k=Math.floor(rand()*(i+1));[a[i],a[k]]=[a[k],a[i]];}return a;};

for(const task of j.JOURNAL_TASKS){
  assert.ok(!ids.has(task.id),`${task.id}: id 중복`); ids.add(task.id);
  assert.ok(cats.has(task.category),`${task.id}: 분야`);
  assert.ok(task.grades.length>0&&task.grades.every(g=>g==='1급'||g==='2급'),`${task.id}: 급수`);
  if(task.grades.includes('2급')) assert.ok(task.grades.includes('1급'),`${task.id}: 1급은 2급 내용을 포함`);
  assert.ok(task.ref.length>2,`${task.id}: 근거 단원`);
  for(let i=0;i<200;i++){
    const q=j.buildJournalQuestion(task,rand);
    assert.ok(q.text.length>15&&!/undefined|NaN/.test(q.text),`${task.id}: 거래 문장 "${q.text}"`);
    assert.ok(q.lines.some(l=>l.side==='차변')&&q.lines.some(l=>l.side==='대변'),`${task.id}: 차변·대변 모두 있음`);
    let dr=0,cr=0;
    const keys=new Set();
    for(const l of q.lines){
      assert.ok(Number.isSafeInteger(l.amount)&&l.amount>0,`${task.id}: 양의 정수 금액 ${l.amount}`);
      assert.equal(l.amount%1000,0,`${task.id}: 1,000원 단위 ${l.amount}`);
      assert.ok(names.has(l.account),`${task.id}: 목록에 있는 계정 ${l.account}`);
      assert.ok(l.why.length>5,`${task.id}: ${l.account} 설명`);
      const key=`${l.side}:${l.account}`; assert.ok(!keys.has(key),`${task.id}: 같은 쪽·계정은 합쳐짐`); keys.add(key);
      assert.ok(!q.lines.some(o=>o.account===l.account&&o.side!==l.side),`${task.id}: 한 계정이 양쪽에 오지 않음`);
      if(l.side==='차변') dr+=l.amount; else cr+=l.amount;
    }
    assert.equal(dr,cr,`${task.id}: 대차 일치 ${dr}≠${cr} "${q.text}"`);

    const model=Array.from(q.lines,l=>({side:l.side,account:l.account,amount:l.amount}));
    // 모범 분개 그대로 → 정답, 순서를 섞어도 정답
    assert.equal(j.gradeJournal(q,model).correct,true,`${task.id}: 모범 분개 정답`);
    const shuffled=shuffle(model);
    const r1=j.gradeJournal(q,shuffled);
    assert.equal(r1.correct,true,`${task.id}: 줄 순서 무관`); assert.equal(r1.balanced,true);
    // 한 줄을 둘로 쪼개 입력해도 같은 쪽·같은 계정은 합쳐서 정답
    const big=model.find(l=>l.amount>=2000);
    if(big){const half=Math.floor(big.amount/2000)*1000; const split=model.flatMap(l=>l===big?[{...l,amount:half},{...l,amount:l.amount-half}]:[l]); assert.equal(j.gradeJournal(q,shuffle(split)).correct,true,`${task.id}: 같은 계정 줄 합산`);}
    // 차변·대변을 통째로 바꾸면 오답, 바뀐 계정마다 "side"
    const swapped=model.map(l=>({...l,side:swap(l.side)}));
    const r2=j.gradeJournal(q,swapped);
    assert.equal(r2.correct,false,`${task.id}: 차대 반대는 오답`);
    assert.ok(r2.feedback.every(f=>f.status==='side'),`${task.id}: 반대쪽 표시`);
    // 한 줄 금액만 틀리면 오답, 그 줄만 "amount"
    const k=Math.floor(rand()*model.length);
    const wrong=model.map((l,i)=>i===k?{...l,amount:l.amount+10000}:l);
    const r3=j.gradeJournal(q,wrong);
    assert.equal(r3.correct,false,`${task.id}: 금액 오류는 오답`);
    assert.deepEqual(Array.from(r3.feedback,f=>f.status).sort(),Array.from(model,(_,i)=>i===k?'amount':'ok').sort(),`${task.id}: 금액 틀린 줄만 표시`);
    assert.equal(r3.balanced,false);
    // 한 줄 빼면 missing, 엉뚱한 줄을 더하면 extra
    if(model.length>2){const r4=j.gradeJournal(q,model.filter((_,i)=>i!==k)); assert.equal(r4.correct,false); assert.equal(r4.feedback.filter(f=>f.status==='missing').length,1,`${task.id}: 빠진 줄`);}
    const r5=j.gradeJournal(q,[...model,{side:'차변',account:'잡비없는계정',amount:1000}]);
    assert.equal(r5.correct,false); assert.ok(r5.feedback.some(f=>f.status==='extra'&&f.known===false),`${task.id}: 목록에 없는 계정은 extra`);
  }
}

// 동의어: 원고가 같은 뜻으로 쓰는 이름만
assert.equal(j.canonicalAccount('매출'),'상품매출');
assert.equal(j.canonicalAccount(' 매출원가 '),'상품매출원가');
assert.equal(j.canonicalAccount('외상 매출금'),'외상매출금');
assert.equal(j.canonicalAccount('차입금'),null,'단기·장기 구분 없는 이름은 받지 않음');
const sell=j.buildJournalQuestion(j.JOURNAL_TASKS.find(t=>t.id==='sell-credit'),rand);
assert.equal(j.gradeJournal(sell,sell.lines.map(l=>({...l,account:l.account==='상품매출'?'매출':l.account}))).correct,true,'매출=상품매출');
assert.equal(j.parseAmount('1,200,000원'),1200000); assert.equal(j.parseAmount(''),null);
assert.equal(j.formatWon(1234567),'1,234,567');

// 급수별 구성: 2급 템플릿은 1급에도, 부가가치세·유가증권·주식은 1급만
const count=(g,c)=>j.tasksFor(g,c).length;
assert.ok(count('2급')>=30&&count('1급')>count('2급'),'급수별 템플릿 수');
assert.equal(count('2급','vat'),0,'2급에 부가가치세 없음');
assert.ok(count('1급','vat')>=3);
for(const g of ['2급','1급']) for(const c of j.JOURNAL_CATEGORIES) if(c.grades.includes(g)) assert.ok(count(g,c.id)>0,`${g} ${c.label}`);
let prev; for(let i=0;i<300;i++){const q=j.makeJournalQuestion('2급','all',rand,prev); assert.notEqual(q.taskId,prev,'직전 거래 피하기'); assert.ok(j.tasksFor('2급').some(t=>t.id===q.taskId)); prev=q.taskId;}
for(let i=0;i<50;i++) assert.equal(j.makeJournalQuestion('1급','vat',rand).category,'vat');

const summary=Array.from(j.JOURNAL_CATEGORIES,c=>`${c.label} ${count('2급',c.id)}/${count('1급',c.id)}`).join(', ');
console.log(`Journal practice PASS: 템플릿 ${j.JOURNAL_TASKS.length}개 × 200회 (2급 ${count('2급')} · 1급 ${count('1급')}; 2급/1급 ${summary})`);
