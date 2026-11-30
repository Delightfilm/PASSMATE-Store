import assert from 'node:assert/strict';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const course=loadAnalyticsTs('lib/practical/forklift-course.ts');
const sim=loadAnalyticsTs('lib/practical/forklift-sim.ts');
const guides=loadAnalyticsTs('lib/practical-guides.ts');
const {COURSE:C,D,DRUM,STD_PALLET,REVERSE_LINE_Y,VEHICLE:V,courseSdf,regionOf}=course;
const {createSim,stepSim,giveSignal,NO_INPUT,forkLowest}=sim;
const run=(s,input,seconds)=>{for(let t=0;t<seconds;t+=1/60)stepSim(s,input,1/60);return s;};
const until=(s,input,cond,limit=30)=>{let t=0;while(!cond(s)&&t<limit&&!s.ended){stepSim(s,input,1/60);t+=1/60;}assert.ok(t<limit,'조건에 도달하지 못했습니다');return s;};
const codes=s=>Array.from(s.faults,f=>f.code);
// 레버 d(전진 1·후진 -1)와 가속 페달. fine: 가속 없이 공회전 크리프로 천천히
const drive=(d,extra={})=>({...NO_INPUT,lever:d,accel:extra.fine?0:0.25,...extra});
const BRAKE={...NO_INPUT,brake:1};

// 1. 도면 치수: 전체 23.4D, 원 R9.4D·R7.2D, 원 중심은 주차선에서 9D
assert.equal(+(C.unloadLineY/D).toFixed(3),23.4);
assert.equal(+((C.cy+C.rOuter-C.baseH)/D).toFixed(3),18.8);
assert.ok(courseSdf({x:5,y:1.44})>0,'기준 사각형 안');
assert.ok(courseSdf({x:C.cx,y:C.baseH})>1,'아래 접선부는 열려 있어야 합니다');
assert.ok(courseSdf({x:C.cx,y:C.cy+C.rOuter})>1,'위 접선부는 열려 있어야 합니다');
assert.ok(courseSdf({x:C.cx+4,y:C.cy+4})<0,'안쪽 녹지(섬)는 코스 밖');
assert.ok(courseSdf({x:C.cx,y:C.unloadLineY+0.1})<0,'하차선 너머는 코스 밖');
assert.equal(regionOf({x:C.cx+5,y:C.cy}),'roadE');
assert.equal(regionOf({x:C.cx,y:C.cy}),'center');
assert.ok(REVERSE_LINE_Y>C.cy+7*D&&REVERSE_LINE_Y<C.cy+C.rInner);

// 2. 대기 상태: 신호 전에는 움직이지 않고, 주차구역의 포크 접지는 실격이 아님
let s=createSim('practice');
run(s,drive(1),2);
assert.equal(s.phase,'ready');assert.equal(s.v,0);assert.deepEqual(codes(s),[]);

// 3. 뒷바퀴 조향: 전진 중 오른쪽 핸들 → 오른쪽(시계 방향)으로 돈다
s=createSim('practice','pickup');
run(s,{...NO_INPUT,steer:1},0.5);const psi0=s.psi;run(s,drive(1,{accel:0.4}),1.5);
assert.ok(s.psi<psi0,'오른쪽 핸들이면 heading이 줄어야 합니다');

// 4. 출발 신호 후 1분 안에 출발하지 못함
s=createSim('practice');giveSignal(s);run(s,NO_INPUT,61);
assert.ok(codes(s).includes('start-late'));

// 5. 포크를 바닥에 끌며 출발선까지
s=createSim('practice');giveSignal(s);until(s,drive(1),x=>x.phase==='pickup');
assert.ok(codes(s).includes('fork-drag-start'));

// 6. 정상 출발: 포크를 올리고 출발 → 시계 시작
s=createSim('practice');giveSignal(s);until(s,{...NO_INPUT,lift:1},x=>x.h>=0.25);until(s,drive(1),x=>x.phase==='pickup');
assert.deepEqual(codes(s),[]);assert.ok(s.clockStart!==null);

// 7. 드럼통 상차: 구멍 높이 맞추고 끝까지 넣은 뒤 들기
function pickup(stopX){
  const p=createSim('practice','pickup');
  until(p,{...NO_INPUT,lift:1},x=>x.h>=0.93);
  until(p,drive(1,{fine:true}),x=>x.x>=stopX);
  until(p,BRAKE,x=>Math.abs(x.v)<1e-3);
  until(p,{...NO_INPUT,lift:1},x=>x.pallet.where==='carried',5);
  return p;
}
s=pickup(13.72);
assert.equal(s.pallet.where,'carried');assert.equal(s.phase,'forward');
assert.ok(s.carryGap<0.2,`삽입 부족 ${s.carryGap}`);assert.deepEqual(codes(s),[]);
// 실은 채로 들어 올리면 드럼통 위에서 떨어진다
run(s,{...NO_INPUT,lift:1},0.5);assert.ok(s.pallet.bottom>DRUM.top+0.05);

// 8. 덜 넣고 들기 → 20cm 초과 덜 삽입
s=pickup(13.0);assert.ok(codes(s).includes('shallow-insert'));

// 9. 포크가 낮은 채로 드럼통으로 → 드럼통 터치
s=createSim('practice','pickup');until(s,drive(1,{fine:true}),x=>x.faults.length>0||x.x>14.2,20);
assert.ok(codes(s).includes('drum-touch'),codes(s).join());

// 10. 주행구간에서 포크 50cm 초과
s=createSim('practice','forward');Object.assign(s,{x:C.cx+4,y:C.cy,psi:0,h:0.6});stepSim(s,NO_INPUT,0.05);
assert.ok(codes(s).includes('fork-high'));

// 11. 전진 코스에서 서쪽 통로 → 코스 위반
s=createSim('practice','forward');Object.assign(s,{x:C.cx-3,y:C.cy,psi:Math.PI,h:0.25});stepSim(s,NO_INPUT,0.05);
assert.ok(codes(s).includes('wrong-course'));

// 12. 바퀴가 코스선을 밟음
s=createSim('practice','pickup');Object.assign(s,{y:C.baseH-0.55});stepSim(s,NO_INPUT,0.05);
assert.ok(codes(s).includes('line-touch'));

// 13. 표준 파렛트 하차 → 후진선 터치 → 재상차
function unloadAt(offsetY){
  const p=createSim('practice','unload');
  const target=STD_PALLET.y-offsetY;
  const axleY=target-V.a-p.carryGap-0.55;
  Object.assign(p,{x:C.cx,y:axleY,psi:Math.PI/2,v:0});stepSim(p,NO_INPUT,0.01);
  until(p,{...NO_INPUT,lift:-1},x=>x.pallet.where!=='carried',10);
  return p;
}
s=unloadAt(0.12);
assert.equal(s.pallet.where,'std');assert.equal(s.phase,'touch');assert.deepEqual(codes(s),[]);
const t2=unloadAt(0.3);assert.ok(codes(t2).includes('place-offset'));

// 후진선: 포크 끝만 닿으면 통과, 평평하게 내리면 실격
function atLine(tilt){
  const p=createSim('practice','unload');p.pallet={where:'std',x:STD_PALLET.x,y:STD_PALLET.y,angle:Math.PI/2,bottom:STD_PALLET.top};p.phase='touch';
  Object.assign(p,{x:C.cx,y:REVERSE_LINE_Y-V.a-V.forkLen,psi:Math.PI/2,h:0.3,tilt});
  until(p,{...NO_INPUT,lift:-1},x=>forkLowest(x)<0.003,5);run(p,NO_INPUT,0.1);return p;
}
s=atLine(V.tiltForward);assert.equal(s.touched,true);assert.equal(s.phase,'repick');assert.deepEqual(codes(s),[]);
s=atLine(0);assert.ok(codes(s).includes('reverse-line-miss'));

// 14. 실전 모드는 첫 실격에서 끝난다
s=createSim('exam','pickup');Object.assign(s,{y:C.baseH-0.55});stepSim(s,NO_INPUT,0.05);
assert.equal(s.ended,true);assert.equal(s.faults.length,1);

// 15. 4분 초과 (처음부터 모드만)
s=createSim('practice');giveSignal(s);until(s,{...NO_INPUT,lift:1},x=>x.h>=0.25);until(s,drive(1),x=>x.phase==='pickup');
s.clockStart=s.t-239.9;run(s,NO_INPUT,0.3);assert.ok(codes(s).includes('time-over'));

// 16. 실격 코드는 공개문제 실격 기준 id와 일치하고, 화면에서 판정하지 않는 2개만 빠진다
const ruleIds=Array.from(guides.findPracticalGuide('지게차운전기능사').disqualifications.flatMap(g=>Array.from(g.rules,r=>r.id)));
const simCodes=['time-over','start-late','fork-drag-start','wrong-course','line-touch','fork-ground','reverse-line-miss','fork-high','drop','drum-fall','drum-touch','leave-empty','place-offset','push-offset','push-standard','shallow-insert'];
for(const code of simCodes)assert.ok(ruleIds.includes(code),code);
assert.deepEqual(ruleIds.filter(id=>!simCodes.includes(id)).sort(),[...sim.NOT_SIMULATED].sort());
console.log('Forklift sim PASS: 도면 치수, 뒷바퀴 조향, 상차·덜삽입·드럼 터치, 포크 높이, 코스선·코스 위반, 하차 편차, 후진선, 시간 규정, 실격 16/18 판정');

// 17. 참고 경로는 차체 반폭 이상 코스 안쪽을 지난다
for(const route of [course.ROUTE_FORWARD,course.ROUTE_REVERSE])for(const p of route)assert.ok(courseSdf(p)>=0.55,`경로점이 코스선에 너무 가깝습니다 ${JSON.stringify(p)} ${courseSdf(p)}`);
// 18. 그리는 코스선은 판정 경계와 같은 자리다
for(const line of course.courseOutline())for(let i=1;i<line.length;i++){const a=line[i-1],b=line[i],m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};assert.ok(Math.abs(courseSdf(m))<0.03,`선 위치 불일치 ${JSON.stringify(m)} ${courseSdf(m)}`);}

// 19. 코스를 실제로 실격 없이 돌 수 있다: 단순 경로 추종 운전(앞축 pure pursuit, 미세 조작 속도)으로 전진·후진 코스 완주
function dense(r){const o=[];for(let k=1;k<r.length;k++){const a=r[k-1],b=r[k],n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/0.3));for(let j=0;j<n;j++)o.push({x:a.x+(b.x-a.x)*j/n,y:a.y+(b.y-a.y)*j/n});}o.push(r[r.length-1]);return o;}
function drivePath(p,route0,dir,stop,limit=120){const route=dense(route0);let i=0,t=0;
  while(t<limit&&!stop(p)){while(i<route.length-1&&Math.hypot(route[i].x-p.x,route[i].y-p.y)<1.4)i++;
    const g=route[i],head=dir>0?p.psi:p.psi+Math.PI,dx=g.x-p.x,dy=g.y-p.y,ang=Math.atan2(dy,dx)-head,a=Math.atan2(Math.sin(ang),Math.cos(ang));
    const want=Math.atan(-(2*Math.sin(a)/Math.max(0.5,Math.hypot(dx,dy)))*V.wheelbase*dir);
    const sp=Math.abs(p.v);stepSim(p,{...NO_INPUT,lever:dir,accel:Math.max(0,Math.min(0.5,0.1+(0.75-sp)*1.2)),brake:sp>0.95?0.5:0,steer:Math.abs(want-p.steer)<0.03?0:Math.sign(want-p.steer),lift:p.h<0.24?1:p.h>0.27?-1:0,fine:true},1/30);t+=1/30;}
  return t;}
let tf;s=createSim('practice','forward');tf=drivePath(s,course.ROUTE_FORWARD,1,x=>x.phase==='unload');
assert.equal(s.phase,'unload');assert.deepEqual(codes(s),[],`전진 코스 실격 ${codes(s)}`);
let tr;s=createSim('practice','reverse');tr=drivePath(s,course.ROUTE_REVERSE,-1,x=>x.phase==='place');
assert.equal(s.phase,'place');assert.deepEqual(codes(s),[],`후진 코스 실격 ${codes(s)}`);
assert.ok(tf+tr<150,`주행만 ${Math.round(tf+tr)}초: 4분 안에 작업 시간이 남아야 합니다`);

// 20. 동력 계통: 페달·레버 → 회전수 → 토크컨버터 → 속도, 회전수 → 유압
const pt=loadAnalyticsTs('lib/practical/forklift-powertrain.ts');
const {ENGINE}=pt;
const box=()=>{const p=createSim('practice','forward');Object.assign(p,{x:C.cx+2,y:C.cy,psi:0,h:0.25,v:0});return p;};
// 공회전 크리프: 레버 F만 넣어도 천천히 움직인다
let e=box();run(e,{...NO_INPUT,lever:1},8);
assert.ok(e.v>0.2&&e.v<0.8,`크리프 속도 ${e.v}`);assert.ok(e.rpm<900,`공회전 ${e.rpm}`);
// 중립: 가속해도 움직이지 않고 회전수만 오른다
e=box();run(e,{...NO_INPUT,lever:0,accel:1},2);
assert.equal(e.v,0);assert.ok(e.rpm>2400,`중립 최고 회전수 ${e.rpm}`);
// 최고 속도는 회전수가 정한다 (풀 가속 약 3m/s)
e=box();run(e,{...NO_INPUT,lever:1,accel:1},6);assert.ok(e.v>2.5&&e.v<3.3,`최고 속도 ${e.v}`);
const half=box();run(half,{...NO_INPUT,lever:1,accel:0.3},8);assert.ok(half.v<e.v*0.75&&half.v>0.5,`반 가속 ${half.v}`);
// 실속(브레이크 밟고 풀 가속): 회전수가 부하로 처진다
e=box();run(e,{...NO_INPUT,lever:1,accel:1,brake:1},3);assert.equal(e.v,0);assert.ok(e.rpm<2350&&e.rpm>1800,`실속 회전수 ${e.rpm}`);
// 인칭 페달 끝까지: 구동이 끊기고 브레이크 → 차는 서 있고, 가속하면 포크가 빨리 오른다
const idleLift=box();run(idleLift,{...NO_INPUT,lever:1,brake:1,lift:1},1.5);
const revLift=box();run(revLift,{...NO_INPUT,lever:1,inching:1,accel:1,lift:1},1.5);
assert.equal(revLift.v,0,'인칭 끝까지 밟으면 움직이지 않습니다');
assert.ok((revLift.h-0.25)>2.2*(idleLift.h-0.25),`가속 리프트 ${(revLift.h-0.25).toFixed(2)} vs 공회전 ${(idleLift.h-0.25).toFixed(2)}`);
// 인칭 반쯤: 구동력이 줄어든다
const full=box();run(full,{...NO_INPUT,lever:1,accel:0.6},1.2);
const slip=box();run(slip,{...NO_INPUT,lever:1,accel:0.6,inching:0.35},1.2);
assert.ok(slip.v<full.v*0.7,`인칭 반 ${slip.v} vs ${full.v}`);
// 브레이크: 2m/s에서 끝까지 밟으면 0.6m 안에 선다
e=box();e.v=2;const x0=e.x;until(e,BRAKE,x=>x.v===0,3);assert.ok(e.x-x0<0.6,`제동 거리 ${e.x-x0}`);
// 셔틀: 전진 중 레버 R + 가속 → 감속 후 후진
e=box();e.v=1.5;e.rpm=1500;run(e,{...NO_INPUT,lever:-1,accel:0.5},4);assert.ok(e.v<0,`셔틀 ${e.v}`);
// 내릴 때는 자중: 회전수와 무관
const lowIdle=box();lowIdle.h=1;run(lowIdle,{...NO_INPUT,lift:-1},1);
const lowRev=box();lowRev.h=1;run(lowRev,{...NO_INPUT,lift:-1,accel:1},1);
assert.ok(Math.abs(lowIdle.h-lowRev.h)<0.01,'하강 속도는 회전수와 무관');
assert.ok(ENGINE.idle<ENGINE.max);
// 물리: 출발 가속은 타이어 마찰 한계를 넘지 않는다 (0.7 × 앞축 하중)
e=box();run(e,{...NO_INPUT,lever:1,accel:1},0.6);const v1=e.v;run(e,{...NO_INPUT,lever:1,accel:1},0.1);
assert.ok((e.v-v1)/0.1<=pt.DRIVE.grip*pt.DRIVE.driveAxleShare*9.81+0.05,`가속도 ${(e.v-v1)/0.1}`);
// 핸들(목표 각도) → 파워 스티어링이 뒷바퀴를 일정 속도로 돌린다: 순간 이동하지 않고, 회전수가 높으면 빠르다
const sIdle=box();run(sIdle,{...NO_INPUT,steerTarget:1.2},0.3);
const sRev=box();run(sRev,{...NO_INPUT,lever:0,accel:1},1.5);run(sRev,{...NO_INPUT,lever:0,accel:1,steerTarget:1.2},0.3);
assert.ok(sIdle.steer>0.2&&sIdle.steer<1.2,`핸들 공회전 ${sIdle.steer}`);assert.ok(sRev.steer>sIdle.steer,'회전수가 높으면 조향이 빠르다');
run(sIdle,{...NO_INPUT,steerTarget:0.5},3);assert.ok(Math.abs(sIdle.steer-0.5)<1e-6,'목표 각도에 멈춘다');
assert.equal(sim.STEERING_RATIO>8&&sim.STEERING_RATIO<14,true);
console.log('Forklift powertrain PASS: 크리프·중립·최고속도·실속 회전수·인칭(클러치/브레이크)·가속 리프트·제동·셔틀·자중 하강·타이어 마찰 한계·파워 스티어링');
console.log(`Forklift course drawing PASS · 경로 추종 완주 전진 ${tf.toFixed(0)}초 · 후진 ${tr.toFixed(0)}초 실격 0`);
