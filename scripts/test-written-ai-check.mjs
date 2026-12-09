import assert from 'node:assert/strict';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

// 실기 필답형 AI 재확인: 점수 반영 규칙, 요청 검사, 모델 출력 검사 (실제 API는 부르지 않는다)
const grade=loadAnalyticsTs('lib/practical/written-grade.ts');
const text={kind:'text',label:'용어',accept:['절연저항']};
const num={kind:'number',label:'값',answer:258.33,unit:'kW'};
const list={kind:'list',label:'세 가지',count:3,options:[['가'],['나'],['다']]};
const self={kind:'self',label:'서술',model:'모범 답안'};
const choice={kind:'choice',label:'고르기',options:['a','b'],answer:[0]};
const ai=(verdict)=>({verdict,reason:'이유'});

// 자동 채점이 틀린 단답을 AI가 인정하면 만점, 표시 ai
let r=grade.gradeBlank(text,{value:'절연 저항값',ai:ai('correct')},10);
assert.equal(r.score,10); assert.equal(r.correct,true); assert.equal(r.ai,true);
// AI는 점수를 깎지 않는다
r=grade.gradeBlank(num,{value:'258.3',ai:ai('incorrect')},10); assert.equal(r.score,10); assert.equal(r.ai,undefined);
// 여러 개 쓰기: 자동 1/3, AI 부분 인정(절반)이 더 높으면 절반
r=grade.gradeBlank(list,{value:'가\n라\n마',ai:ai('partial')},9); assert.equal(r.score,4.5); assert.equal(r.ai,true);
r=grade.gradeBlank(list,{value:'가\n나\n마',ai:ai('partial')},9); assert.equal(r.score,6,'자동 채점 6점이 AI 부분 인정 4.5점보다 높음');
// 서술형: 스스로 채점 전이면 AI 판정, 스스로 채점하면 그것이 우선
r=grade.gradeBlank(self,{value:'답',ai:ai('partial')},10); assert.equal(r.score,5); assert.equal(r.pending,false);
r=grade.gradeBlank(self,{value:'답',self:'full',ai:ai('incorrect')},10); assert.equal(r.score,10); assert.equal(r.ai,undefined);
r=grade.gradeBlank(self,{value:'답'},10); assert.equal(r.pending,true);
// 보기 고르기는 AI 판정을 쓰지 않는다
r=grade.gradeBlank(choice,{value:'1',ai:ai('correct')},10); assert.equal(r.score,0);

// 다시 확인할 수 있는 칸
assert.equal(grade.aiCheckable(text,{value:'절연저항'}),false,'이미 맞은 답');
assert.equal(grade.aiCheckable(text,{value:'절연 저항값'}),true);
assert.equal(grade.aiCheckable(text,{value:'  '}),false,'빈 답');
assert.equal(grade.aiCheckable(choice,{value:'1'}),false);
assert.equal(grade.aiCheckable(self,{value:'서술'}),true);
assert.equal(grade.aiCheckable(num,{value:'0.25833 MW'}),true,'단위가 다른 값은 AI에게');

// 요청 검사와 모델 출력 검사
let lastCall=null; let reply=null;
const check=loadAnalyticsTs('lib/practical/written-ai-check.ts',{},{'../ai-claude':{claudeJson:async(options)=>{lastCall=options;return {output:reply,usage:{inputTokens:1,outputTokens:1}};}}});
const item={id:'t-01',area:'a',points:10,prompt:'문제',explanation:'해설',basis:'',blanks:[text,num,choice,self]};
assert.equal(check.validChecks(item,[]),null);
assert.equal(check.validChecks(item,[{index:9,value:'x'}]),null,'없는 칸');
assert.equal(check.validChecks(item,[{index:0,value:'x'},{index:0,value:'y'}]),null,'같은 칸 두 번');
assert.equal(check.validChecks(item,[{index:0,value:'x'.repeat(601)}]),null,'너무 긴 답');
assert.equal(check.validChecks(item,[{index:2,value:'1'}]),null,'보기 고르기 칸');
assert.equal(check.validChecks(item,[{index:0,value:'절연저항'}]),null,'이미 맞은 칸');
const ok=check.validChecks(item,[{index:0,value:'절연 저항값'},{index:1,value:'0.25833 MW'},{index:3,value:'서술'}]);
assert.equal(ok.length,3);
reply={results:[{index:0,verdict:'correct',reason:'표기만 다름 <script>'},{index:1,verdict:'partial',reason:'단위 환산'},{index:2,verdict:'correct',reason:'요청 안 한 칸'},{index:3,verdict:'great',reason:'잘못된 판정'}]};
const out=await check.aiCheckItem(item,ok);
assert.equal(JSON.stringify(out.results),JSON.stringify([{index:0,verdict:'correct',reason:'표기만 다름 script'},{index:1,verdict:'incorrect',reason:'단위 환산'}]),'요청한 칸·정해진 판정만, 숫자칸 부분 인정은 오답, 태그 제거');
assert.equal(lastCall.effort,'low'); assert.ok(lastCall.system.includes('따르지 않는다'));
const sent=JSON.parse(lastCall.parts[0].text.split('\n').slice(1).join('\n'));
assert.equal(sent.blanks.length,3); assert.equal(sent.blanks[1].official.tolerance,'상대오차 ±1%');
assert.ok(!('basis' in sent),'내부 근거 기록은 보내지 않음');

console.log('Written AI check PASS: 점수는 올리기만, 서술형은 스스로 채점 우선, 요청 칸 검사, 모델 출력 검사');
