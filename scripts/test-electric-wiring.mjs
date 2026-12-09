import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const exists=file=>fs.existsSync(new URL(`../${file}`,import.meta.url));
const parts=loadAnalyticsTs('lib/practical/electric-parts.ts');
const {ELECTRIC_TASKS,findElectricTask}=loadAnalyticsTs('lib/practical/electric-tasks.ts');
const sim=loadAnalyticsTs('lib/practical/electric-sim.ts');
const {answerNets,answerWires,allRefs,checkWiring,runScenario,createState,applyAction,tick,meter,externalRef,ELECTRIC_RULES}=sim;
const okOrder=task=>Object.fromEntries(Array.from(task.outerTbs,o=>[o.id,Array.from(o.labels)]));
const ids=report=>Array.from(report.findings,f=>f.rule);

// 1. 기구 핀: 공개문제 내부 결선도와 같은 배치 (12P 위 1~6·아래 7~12, 8P 위 6·5·4·3·아래 7·8·1·2)
const {DEVICE_TYPES,WIRE_KINDS}=parts;
assert.deepEqual(Array.from(DEVICE_TYPES.mc12.pins,p=>p.id),['1','2','3','4','5','6','7','8','9','10','11','12']);
assert.deepEqual(Array.from(DEVICE_TYPES.relay8.pins,p=>p.id),['6','5','4','3','7','8','1','2']);
const el=(type,a,b)=>DEVICE_TYPES[type].elements.find(e=>e.a===a&&e.b===b);
assert.equal(el('mc12','6','12').role,'coil');
assert.equal(el('mc12','4','10').no,true); assert.equal(el('mc12','5','11').no,false);
assert.equal(el('eocr12','10','4').no,false,'EOCR 95-96 b접점'); assert.equal(el('eocr12','11','5').no,true,'EOCR 97-98 a접점');
assert.ok(el('eocr12','10','11'),'EOCR 95·97 내부 연결');
assert.equal(el('timer8','8','6').by,'delay'); assert.equal(el('timer8','1','3').by,'coil');
assert.equal(el('relay8','1','4').no,false); assert.equal(el('relay8','8','6').no,true);
assert.equal(el('fls8','5','6').role,'power'); assert.equal(el('fls8','4','3').no,true);
// 전선 규격: 주회로 2.5 L1 갈·L2 흑·L3 회, 보조 1.5 황, PE 녹황 2.5
assert.deepEqual(Array.from(WIRE_KINDS,k=>`${k.id}:${k.label}:${k.size}`),['L1:갈색:2.5 mm²','L2:흑색:2.5 mm²','L3:회색:2.5 mm²','PE:녹색-황색:2.5 mm²','AUX:황색:1.5 mm²']);

// 2. 과제 데이터: 모든 단자 주소가 실제로 있고, 정답 결선은 단자당 2가닥 이하로 만들 수 있다
assert.equal(ELECTRIC_TASKS.length,3);
assert.equal(new Set(Array.from(ELECTRIC_TASKS,t=>t.id)).size,3);
assert.equal(findElectricTask('nope').id,ELECTRIC_TASKS[0].id);
for(const task of ELECTRIC_TASKS){
  const refs=new Set(allRefs(task));
  const nets=answerNets(task);
  for(const net of nets) for(const ref of net.refs) assert.ok(refs.has(ref),`${task.id}: 없는 단자 ${ref}`);
  const seen=new Set(); for(const net of nets) for(const ref of net.refs){ assert.ok(!seen.has(ref),`${task.id}: ${ref}가 두 묶음에 있음`); seen.add(ref); }
  // 퓨즈 1차는 주회로 색, 2차는 보조회로 색 (유의사항 13)
  const cls=ref=>nets.find(n=>n.refs.includes(ref))?.cls;
  assert.equal(cls('F.1'),'L1'); assert.equal(cls('F.3'),'L3'); assert.equal(cls('F.2'),'AUX'); assert.equal(cls('F.4'),'AUX');
  assert.equal(cls(externalRef(task,'SRC','PE')),'PE');
  for(const ext of task.externals.filter(e=>e.kind==='motor')) assert.equal(cls(externalRef(task,ext.id,'PE')),'PE',`${task.id}: ${ext.id} PE`);
  for(const ext of task.externals) assert.ok(task.tbs.some(tb=>tb.links.some(l=>l?.dev===ext.id)),`${task.id}: ${ext.id}가 단자대에 없음`);

  // 3. 정답 결선은 실격 0, 동작 시험 전부 통과
  const wires=answerWires(task);
  const report=checkWiring(task,wires,{fuse:true,tbOrder:okOrder(task)});
  assert.equal(report.findings.length,0,`${task.id}: ${JSON.stringify(report.findings)}`);
  assert.equal(report.netsDone,report.netsTotal);
  assert.ok(report.steps.length===task.scenario.length&&report.steps.every(s=>s.ok),`${task.id} 동작 시험`);

  // 4. 흔한 실수: 자기유지 a접점 전선 하나 빠짐 → 결선 누락 + 동작 상이
  const holdNet=nets.find(n=>n.refs.includes('MC1.10'));
  const cut=wires.filter(w=>!(w.a==='MC1.10'||w.b==='MC1.10'));
  const r1=checkWiring(task,cut,{fuse:true,tbOrder:okOrder(task)});
  assert.ok(ids(r1).includes('diagram'),`${task.id}: 자기유지 누락 판정`);
  assert.ok(holdNet);

  // 5. 색 틀림: L1 주회로에 황색, PE에 황색
  const recolor=wires.map(w=>w.a===externalRef(task,'SRC','L1')?{...w,kind:'AUX'}:w.a===externalRef(task,'SRC','PE')?{...w,kind:'AUX'}:w);
  const r2=checkWiring(task,recolor,{fuse:true,tbOrder:okOrder(task)});
  assert.ok(ids(r2).includes('wire-spec')); assert.ok(ids(r2).includes('pe'));

  // 6. PE 미결선
  const noPe=wires.filter(w=>w.kind!=='PE');
  assert.ok(ids(checkWiring(task,noPe,{fuse:true,tbOrder:okOrder(task)})).includes('pe'));

  // 7. 단자대 순서 틀림
  const order=okOrder(task); order.TB1=['L2','L1','L3','PE'];
  assert.ok(ids(checkWiring(task,wires,{fuse:true,tbOrder:order})).includes('tb-order'));

  // 8. 한 단자 3가닥
  const r0=task.nodes.R0[0];
  const extra=[...wires,{id:'x1',a:r0,b:'EOCR.11',kind:'AUX'},{id:'x2',a:r0,b:'EOCR.10',kind:'AUX'}];
  assert.ok(ids(checkWiring(task,extra,{fuse:true,tbOrder:okOrder(task)})).includes('three-wires'));

  // 9. 퓨즈 없음 → 경고, 전원 미공급
  const noFuse=checkWiring(task,wires,{fuse:false,tbOrder:okOrder(task)});
  assert.equal(noFuse.warnings.length,1);
}

// 9-1. 제도: 수험자가 단자대 번호를 다르게 매겨도(뒤에서부터 TB6→TB5) 그 배정대로 결선하면 실격 0
const {exampleAssignment,leadsToAssign,assignmentComplete,applyTbAssignment,withDisplayTbs,pinQuiz,pinCorrect}=sim;
for(const task of ELECTRIC_TASKS){
  const leads=leadsToAssign(task);
  assert.equal(leads.length,Object.keys(exampleAssignment(task)).length);
  const slots=[...Array.from({length:20},(_,i)=>`TB6.${20-i}`),...Array.from({length:20},(_,i)=>`TB5.${20-i}`)];
  const mine=Object.fromEntries(Array.from(leads,(l,i)=>[l.key,slots[i]]));
  assert.ok(assignmentComplete(task,mine));
  assert.ok(!assignmentComplete(task,{...mine,[leads[0].key]:mine[leads[1].key]}),'같은 단자를 두 리드에 줄 수 없음');
  const partial=withDisplayTbs(task,{[leads[0].key]:'TB6.20'});
  assert.equal(partial.tbs.find(t=>t.id==='TB6').links[19].dev,leads[0].dev);
  const work=applyTbAssignment(task,mine);
  assert.equal(externalRef(work,'SRC','L1'),mine['SRC.L1']);
  const r=checkWiring(work,answerWires(work),{fuse:true,tbOrder:okOrder(task)});
  assert.equal(r.findings.length,0,`${task.id} 다른 배정: ${JSON.stringify(r.findings)}`);
  assert.ok(r.steps.every(s=>s.ok));
  // 예시 배정 그대로 쓴 결선을 다른 배정에 대면 틀림 → 배정과 결선이 이어져 있음
  assert.ok(checkWiring(work,answerWires(task),{fuse:true,tbOrder:okOrder(task)}).findings.length>0);
  // 핀 번호 문제: 제어판 기구 기호만, 정답 순서는 바뀌어도 정답
  const quiz=pinQuiz(task);
  assert.ok(quiz.length>=6&&quiz.every(q=>!q.el.a.startsWith('TB')));
  const q=quiz[0]; const [a,b]=[q.el.a.split('.')[1],q.el.b.split('.')[1]];
  assert.ok(pinCorrect(q.el,[a,b])&&pinCorrect(q.el,[b,a])&&!pinCorrect(q.el,[a,a])&&!pinCorrect(q.el,undefined));
}

// 10. 기동·정지 과제: 손으로 따라가는 동작과 단락·역상
const task=findElectricTask('self-hold');
const wires=answerWires(task);
let s=createState(); let snap=applyAction(task,wires,s,{mccb:true});
assert.equal(snap.loads.GL,true); assert.equal(snap.motors.M1,'stop');
snap=applyAction(task,wires,s,{press:'PB1'}); assert.equal(snap.motors.M1,'run');
snap=applyAction(task,wires,s,{release:'PB1'}); assert.equal(snap.motors.M1,'run','자기유지');
// L1·L2 단락 결선 → 차단기 트립
const short=[...wires,{id:'s',a:'MCCB.2',b:'MCCB.4',kind:'L1'}];
s=createState(); snap=applyAction(task,short,s,{mccb:true});
assert.match(snap.fault||'',/단락/); assert.equal(s.mccb,false);
// U·V를 바꿔 이으면 역회전 → 동작 시험 실패
const swapped=wires.map(w=>w.b==='TB6.1'?{...w,b:'TB6.2'}:w.b==='TB6.2'?{...w,b:'TB6.1'}:w);
s=createState(); applyAction(task,swapped,s,{mccb:true}); snap=applyAction(task,swapped,s,{press:'PB1'});
assert.equal(snap.motors.M1,'reverse');
// 회로시험기: 전원 없이 PB0 정지 회로 도통, PB0를 누르면 단선
s=createState();
assert.equal(meter(task,wires,s,'EOCR.4','MC1.4').result,'short');
s.pressed.PB0=true; assert.equal(meter(task,wires,s,'EOCR.4','MC1.4').result,'open');
s=createState(); assert.equal(meter(task,wires,s,'MC1.6','MC1.12').result,'load','코일 저항');
s.manual.MC1=true; assert.equal(meter(task,wires,s,'MC1.1','MC1.7').result,'short','접촉기를 손으로 누르면 주접점 도통');

// 11. 순차 과제: 타이머 3초, 플리커 번갈아
const seq=findElectricTask('sequential'); const sw=answerWires(seq);
s=createState(); applyAction(seq,sw,s,{mccb:true}); applyAction(seq,sw,s,{press:'PB1'}); snap=applyAction(seq,sw,s,{release:'PB1'});
assert.equal(snap.motors.M2,'stop');
for(let t=0;t<2.9;t+=0.1) snap=tick(seq,sw,s,0.1); assert.equal(snap.motors.M2,'stop','설정 시간 전');
for(let t=0;t<0.3;t+=0.1) snap=tick(seq,sw,s,0.1); assert.equal(snap.motors.M2,'run','설정 시간 뒤');
snap=applyAction(seq,sw,s,{overload:true});
const pairs=[]; for(let t=0;t<2;t+=0.1){ snap=tick(seq,sw,s,0.1); pairs.push([!!snap.loads.YL,!!snap.loads.BZ]); }
assert.ok(pairs.every(([y,b])=>y!==b),'YL과 BZ는 번갈아 동작');

// 12. 자동·수동: 전극 하나 빠지면 수위를 감지하지 못함
const am=findElectricTask('auto-manual'); const aw=answerWires(am);
const noE1=aw.filter(w=>!(w.a==='FLS.7'||w.b==='FLS.7'));
s=createState(); applyAction(am,noE1,s,{mccb:true}); applyAction(am,noE1,s,{ss:'A'}); snap=applyAction(am,noE1,s,{level:true});
assert.equal(snap.motors.M1,'stop');
s=createState(); applyAction(am,aw,s,{mccb:true}); applyAction(am,aw,s,{ss:'A'}); snap=applyAction(am,aw,s,{level:true});
assert.equal(snap.motors.M1,'run');

// 13. 실격 기준 15가지: id가 guide 데이터와 같고 자동 판정 6가지
assert.equal(ELECTRIC_RULES.length,15);
const guides=loadAnalyticsTs('lib/practical-guides.ts',{URLSearchParams});
const electric=guides.findPracticalGuide('전기기능사');
assert.ok(electric,'전기기능사 실기 안내');
assert.equal(electric.simulator,'electric-wiring');
assert.deepEqual(Array.from(electric.disqualifications.flatMap(g=>Array.from(g.rules,r=>r.id)).filter(id=>ELECTRIC_RULES.some(r=>r.id===id))).sort(),Array.from(ELECTRIC_RULES,r=>r.id).sort());
assert.equal(ELECTRIC_RULES.filter(r=>r.auto).length,6);

// 14. 화면: 연습 화면 noindex, 실기 탭 연결, 저장소 접근은 try로 감쌈, three.js 안 씀
const page='app/cbt/[certSlug]/practical/wiring/page.tsx';
for(const file of [page,'components/practical/electric-wiring.tsx','components/practical/electric-board.tsx','components/practical/electric-ladder.tsx','components/practical/electric-practical-tab.tsx','app/practical-electric.css']) assert.ok(exists(file),`파일 누락: ${file}`);
assert.match(read(page),/robots: \{ index: false, follow: false \}/);
assert.match(read('components/practical/practical-tab.tsx'),/electric-wiring/);
assert.match(read('app/layout.tsx'),/import "\.\/practical-electric\.css";/);
for(const file of ['components/practical/electric-wiring.tsx','components/practical/electric-practical-tab.tsx']){
  const src=read(file);
  assert.equal((src.match(/localStorage/g)||[]).length,(src.match(/try \{/g)||[]).length,`${file}: localStorage 접근마다 try`);
  assert.doesNotMatch(src,/from "three/);
}
assert.doesNotMatch(read('lib/practical/electric-tasks.ts')+JSON.stringify(electric),/수험자 유의사항|국가기술자격 실기시험문제/,'공개문제 원문 표기를 그대로 옮기지 않음');
// 실제 진행(후기 대조): 제도 단계, 단자대 배정 전 결선 막기, 제어판 목표 시계, 제출 뒤 감독위원 동작 검사
const ui=read('components/practical/electric-wiring.tsx');
assert.match(ui,/1\. 단자대 번호 매기기/); assert.match(ui,/3\. 시퀀스도에 핀 번호 적기/);
assert.match(ui,/ref\.startsWith\("TB"\) && !assigned/,'단자대 번호를 다 매기기 전에는 단자대에 결선하지 않음');
assert.match(ui,/const PANEL_TARGET = 5400;/,'실전 시계는 제어판 목표 1:30 (4:30은 배관 포함 전체 시간)');
assert.match(ui,/감독위원 동작 검사/); assert.match(ui,/외관·치수·소켓 방향·배관은 따로 채점/);
const tab=read('components/practical/electric-practical-tab.tsx');
assert.match(tab,/const EXAM_RUN/); assert.match(tab,/응시자 후기 10건 공통 · 비공식/);
console.log(`Electric wiring PASS: 과제 ${ELECTRIC_TASKS.length}개, 정답 결선 실격 0·동작 시험 통과, 실격 기준 15가지 중 자동 ${ELECTRIC_RULES.filter(r=>r.auto).length}가지`);
