import assert from 'node:assert/strict';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

// 모의시험: 실제 시험지처럼 과목별 문항 수를 맞춰 뽑는다
const m=loadAnalyticsTs('lib/mock-exam.ts');
const same=(a,b,msg)=>assert.equal(JSON.stringify(a),JSON.stringify(b),msg);
let seed=11; const rand=()=>{seed=(seed*1103515245+12345)%2147483648; return seed/2147483648;};

// 3과목 × 20문항 시험지 6회차 (최근 회차가 앞)
const exams=[], pool=[];
for(let e=0;e<6;e++){
  const id=`ex${e}`; exams.push({id,year:2016-e,round:'1회',questionCount:60,durationMinutes:60,passScore:60});
  for(let n=1;n<=60;n++) pool.push({id:`${id}-${n}`,examId:id,subjectId:n<=20?'s1':n<=40?'s2':'s3',no:n});
}
const plan=m.planMockExam(pool,exams);
assert.equal(plan.reference.id,'ex0','가장 최근 시험지를 기준으로'); assert.equal(plan.papers,6);
assert.equal(plan.total,60); assert.equal(plan.durationMinutes,60); assert.equal(plan.passScore,60);
same(plan.quotas.map(q=>[q.subjectId,q.count]),[['s1',20],['s2',20],['s3',20]],'과목별 20문항, 시험지 과목 순서');
for(let i=0;i<200;i++){
  const ids=m.drawMockExam(pool,plan,rand);
  assert.equal(ids.length,60); assert.equal(new Set(ids).size,60,'중복 없음');
  const subj=ids.map(id=>pool.find(q=>q.id===id).subjectId);
  same([subj.slice(0,20),subj.slice(20,40),subj.slice(40)].map(a=>new Set(a).size===1?a[0]:'mixed'),['s1','s2','s3'],'과목 순서대로 이어짐');
}

// 98·100문항 회차가 섞여도 과목마다 가장 흔한 수 (같으면 큰 값)
const ex5=[],p5=[];
for(let e=0;e<6;e++){const id=`k${e}`;const short=e<3;ex5.push({id,year:2022-e,round:'1회',questionCount:short?98:100,durationMinutes:short?98:150,passScore:60});let n=0;for(let s=1;s<=5;s++)for(let k=0;k<(short&&s===4?18:20);k++)p5.push({id:`${id}-${++n}`,examId:id,subjectId:`t${s}`,no:n});}
const plan5=m.planMockExam(p5,ex5);
same(plan5.quotas.map(q=>q.count),[20,20,20,20,20]); assert.equal(plan5.total,100); assert.equal(plan5.durationMinutes,150,'같은 문항 수 회차의 시간');

// 과목 구성이 다른 시험지(예: 40/20) → 그 비율대로
const exams2=[{id:'a',year:2020,round:'1회',questionCount:60,durationMinutes:90,passScore:70}];
const pool2=[];
for(let n=1;n<=60;n++) pool2.push({id:`a-${n}`,examId:'a',subjectId:n<=40?'x':'y',no:n});
for(let n=1;n<=100;n++) pool2.push({id:`b-${n}`,examId:'b',subjectId:n%2?'x':'y',no:n});
const plan2=m.planMockExam(pool2,exams2);
same(plan2.quotas.map(q=>[q.subjectId,q.count]),[['x',40],['y',20]]);
assert.equal(plan2.durationMinutes,90,'기준 시험지 시간'); assert.equal(plan2.passScore,70,'기준 시험지 합격선');

// 과목 하나가 가장 최근 회차에만 있으면, 더 흔한 구성(최근 12회차 기준)을 따른다
const pool3=pool.filter(q=>q.subjectId!=='s3'||q.examId==='ex0');
const plan3=m.planMockExam(pool3,exams);
same(plan3.quotas.filter(q=>q.count>0).map(q=>[q.subjectId,q.count]),[['s1',20],['s2',20]]);
assert.equal(plan3.total,40);

// 시험지 정보가 없으면 60문항을 과목별로 고르게
const plan4=m.planMockExam(pool,[]);
assert.equal(plan4.reference,null); assert.equal(plan4.total,60);
same(plan4.quotas.map(q=>q.count),[20,20,20]);

// 최근 회차가 일부만 수록되어 있으면 온전한 회차를 기준으로
const partial=pool.filter(q=>q.examId!=='ex0'||q.no<=45);
assert.equal(m.planMockExam(partial,exams).papers,6,'최근 회차들을 함께 본다');
same(m.planMockExam(partial,exams).quotas.map(q=>q.count),[20,20,20]);

// 너무 작은 회차는 기준으로 쓰지 않는다
const tiny=[{id:'t',year:2025,round:'1회',questionCount:5,durationMinutes:10,passScore:60},...exams];
const tinyPool=[...pool,...[1,2,3,4,5].map(n=>({id:`t-${n}`,examId:'t',subjectId:'s1',no:n}))];
assert.equal(m.planMockExam(tinyPool,tiny).reference.id,'ex0');

// 고른 섞기: 첫 자리에 각 원소가 비슷하게 온다
const counts=[0,0,0,0];
for(let i=0;i<8000;i++) counts[m.shuffleFair([0,1,2,3],rand)[0]]++;
for(const c of counts) assert.ok(c>1700&&c<2300,`치우치지 않음 ${counts}`);

console.log('Mock exam PASS: 최근 시험지 과목 구성(20/20/20, 40/20), 시간·합격선, 가장 흔한 구성, 기준 없음, 작은 회차 제외, 고른 섞기');
