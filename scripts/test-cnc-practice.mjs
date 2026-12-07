import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const cnc=loadAnalyticsTs('lib/practical/cnc.ts');
const {CNC_TASKS,gradeCncNumber,LATHE_START,MILL_START}=loadAnalyticsTs('lib/practical/cnc-tasks.ts');
const plain=x=>JSON.parse(JSON.stringify(x));
const close=(a,b,msg,eps=1e-6)=>assert.ok(Math.abs(a-b)<=eps,`${msg}: ${a} ≠ ${b}`);
const errors=sim=>sim.notes.filter(n=>n.level==='error');
const last=sim=>sim.moves[sim.moves.length-1];
const lathe=src=>cnc.simulateCnc(src,'lathe',LATHE_START);
const mill=src=>cnc.simulateCnc(src,'mill',MILL_START);
/** 원호의 회전 방향: 시작→중간점의 외적이 음수면 시계(그림 평면 u 오른쪽·v 위쪽) */
const turn=p=>{const m=cnc.primPoint(p,0.5);return Math.sign((p.a.u-p.c.u)*(m.v-p.c.v)-(p.a.v-p.c.v)*(m.u-p.c.u));};

// ---------- 선반: 지름값 → 반지름, 직선 끝점, 증분 ----------
{
  const s=lathe('G18 G21 G7 G90 G95\nG00 X0 Z2\nG01 Z0 F0.1\nX20\nZ-15');
  assert.equal(errors(s).length,0);
  assert.deepEqual(plain(s.moves[0].prim.b),{u:2,v:0},'G00 X0 Z2');
  assert.deepEqual(plain(s.moves[2].prim.b),{u:0,v:10},'X20(지름) → 반지름 10');
  assert.deepEqual(plain(last(s).prim.b),{u:-15,v:10},'모달 G01로 Z-15');
  assert.equal(s.moves[2].feed,0.1); assert.equal(s.blocks.at(-1).feedMode,'G95','이송 모드 추적');
  assert.equal(s.blocks.at(-1).pos.x,20,'블록 위치는 지름값으로 보여 준다');
  const inc=lathe('G91 G01 X-4 Z-5 F0.1');
  assert.deepEqual(plain(last(inc).prim.b),{u:5,v:28},'증분 X-4는 지름 4 = 반지름 2 감소');
  const rad=lathe('G8 G01 X10 Z0 F0.1');
  assert.deepEqual(plain(last(rad).prim.b),{u:0,v:10},'G8 반지름 모드');
}
// ---------- 선반: R과 I·K, G02/G03 방향(Z 오른쪽·X 위쪽에서 G02 시계) ----------
{
  const pre='G01 X24 Z0 F0.1\n';
  const r=lathe(pre+'G03 X30 Z-3 R3'), ik=lathe(pre+'G03 X30 Z-3 I0 K-3');
  assert.equal(errors(r).length+errors(ik).length,0);
  close(last(r).prim.c.u,-3,'R 중심 Z'); close(last(r).prim.c.v,12,'R 중심 반지름');
  close(last(ik).prim.c.u,-3,'I·K 중심 Z'); close(last(ik).prim.c.v,12,'I·K 중심 반지름');
  close(last(r).prim.sweep,Math.PI/2,'90° 원호');
  assert.equal(turn(last(r).prim),1,'G03 = 반시계');
  const cw=lathe(pre+'G02 X30 Z-3 R3');
  assert.equal(turn(last(cw).prim),-1,'G02 = 시계');
  close(last(cw).prim.c.u,0,'G02 중심 Z'); close(last(cw).prim.c.v,15,'G02 중심 반지름');
  const iRadius=lathe('G01 X20 Z0 F0.1\nG02 X30 Z-5 I5 K0');
  assert.equal(errors(iRadius).length,0,'I는 지름 모드에서도 반지름값');
  close(last(iRadius).prim.c.v,15,'I5 → 중심 반지름 15');
  const iDiameter=lathe('G01 X20 Z0 F0.1\nG02 X30 Z-5 I10 K0');
  assert.equal(errors(iDiameter).length,1,'I를 지름값으로 쓰면 반지름이 맞지 않음');
  assert.match(errors(iDiameter)[0].text,/^2번째 줄: 시작점과 끝점이 같은 원/);
  assert.match(errors(lathe('G01 X20 Z0 F0.1\nG02 X40 Z-20 R3'))[0].text,/R3이 너무 작아/);
  assert.match(errors(lathe('G01 X20 Z0 F0.1\nG02 X30 Z-5 R-5'))[0].text,/음수 R/);
}
// ---------- 밀링: 증분, 원호 방향, 한 바퀴 원 ----------
{
  const inc=mill('G00 X20 Y10\nG91 G01 X5 Y-2 F100');
  assert.deepEqual(plain(last(inc).prim.b),{u:25,v:8},'원고 ju 1-15 증분 예');
  assert.equal(last(inc).feed,100);
  const cw=mill('G00 X0 Y0\nG02 X10 Y10 R10 F100');
  assert.equal(turn(last(cw).prim),-1,'밀링 G02 = 시계(+Z에서 봄)');
  close(last(cw).prim.c.u,10,'G02 중심 X'); close(last(cw).prim.c.v,0,'G02 중심 Y');
  const ccw=mill('G00 X0 Y0\nG03 X10 Y10 I0 J10 F100');
  assert.equal(turn(last(ccw).prim),1,'밀링 G03 = 반시계 (원고 예: A(0,0)→B(10,10), 중심(0,10))');
  close(cnc.primLength(last(ccw).prim),5*Math.PI,'원호 길이 5π',1e-9);
  const full=mill('G00 X50 Y35\nG03 X50 Y35 I-15 J0 F100');
  close(last(full).prim.sweep,2*Math.PI,'I·J 한 바퀴');
  assert.match(errors(mill('G00 X50 Y35\nG03 X50 Y35 R15 F100'))[0].text,/한 바퀴/);
  const abs=mill('G00 X0 Y0\nG90.1 G02 X10 Y10 I10 J0 F100');
  close(last(abs).prim.c.u,10,'G90.1 중심 절대');
  const inch=mill('G20 G00 X1 Y1');
  assert.deepEqual(plain(last(inch).prim.b),{u:25.4,v:25.4},'G20 인치 → mm');
}
// ---------- 밀링 드릴 사이클(원고 ju 1-41): G98/G99 복귀 ----------
{
  const z=(src)=>mill(src).blocks.at(-1).pos.z;
  assert.equal(z('G00 X10 Y10 Z10\nG98 G81 X10 Y10 R2 Z-8 F100'),10,'G98: 초기 Z10 > R2 → 10');
  assert.equal(z('G00 X10 Y10 Z10\nG99 G81 X10 Y10 R2 Z-8 F100'),2,'G99: R2');
  assert.equal(z('G00 X10 Y10 Z1\nG98 G81 X10 Y10 R2 Z-8 F100'),2,'G98: 초기 Z1 < R2 → R');
  const s=mill('G00 X10 Y10 Z10\nG98 G81 X10 Y10 R2 Z-8 F100\nX30\nG80');
  assert.equal(s.holes.length,2,'사이클은 X만 바뀐 다음 줄에도 이어진다');
  const feed=s.moves.filter(m=>!m.rapid)[0]; assert.equal(feed.z0-feed.z1,10,'R면부터 이송 10 mm');
  assert.match(errors(mill('G00 Z10\nG98 G83 X10 Y10 R2 Z-8 F100'))[0].text,/G83에는 0보다 큰 Q/);
  assert.match(errors(mill('G00 Z10\nG81 X10 Y10 R2 Z-8 F100'))[0].text,/G98 또는 G99/);
}
// ---------- 지원하지 않는 코드는 줄 번호 경고, 멈추지 않음 ----------
{
  const s=lathe('G28 U0 W0\nG50 S2000\nG71 P10 Q20\nG76 P1\nG98 G01 X10\nM98 P100\nG01 X(abc\n???\nG01 G00 X5\nN10 G01 X20 Z0 F0.1\nG40\nG41 X22\nT0101\nM30\nG01 X99');
  const text=s.notes.map(n=>n.text).join('\n');
  for(const no of [1,2,3,4,5,6,8,9]) assert.ok(s.notes.some(n=>n.line===no),`${no}번째 줄 안내`);
  assert.match(text,/2번째 줄: G50 코드는/); assert.match(text,/G71 사이클은 이 연습에서 경로로 펼치지 않아요/); assert.match(text,/선반의 G98/);
  assert.match(text,/9번째 줄: 같은 묶음\(이동\)/); assert.match(text,/프로그램 끝/);
  assert.deepEqual(plain(last(s).prim.b),{u:0,v:11},'지원 코드는 계속 실행, M30 뒤 줄은 무시');
  assert.ok(s.ended);
  for(const junk of ['','(((','G','X','%\n%','G02 X10','G03 I5','F-1 G01 X1','G01 X1e5 Z1','N','G0.5 X1']) assert.doesNotThrow(()=>{lathe(junk);mill(junk);},junk);
}
// ---------- 과제: 모범 → 정답, 변형 → 오답 ----------
const mutateWord=(line,letter,delta)=>line.replace(new RegExp(`(^|\\s)${letter}([+-]?\\d+(?:\\.\\d*)?)`),(m,sp,v)=>`${sp}${letter}${cnc.fmtNum(Number(v)+delta)}`);
let mutations=0,checked=0;
for(const machine of ['lathe','mill']){
  const tasks=CNC_TASKS[machine];
  assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length,'과제 id 중복 없음');
  assert.deepEqual(plain(tasks.map(t=>t.no)),plain(tasks.map((_,i)=>i+1)),`${machine}: 번호 1부터`);
  for(const t of tasks){
    assert.equal(t.machine,machine);
    assert.ok(t.title&&t.requirements.length&&t.hints.length&&t.explain,`${t.id}: 글`);
    const grade=src=>cnc.gradeCncPath(cnc.simulateCnc(src,machine,t.start),t.target);
    const ok=grade(t.model);
    assert.ok(ok.ok,`${t.id}: 모범 프로그램이 정답이어야 함\n${ok.issues.map(i=>i.text).join('\n')}`);
    assert.ok(!grade(t.skeleton).ok,`${t.id}: 빈 틀은 오답`);
    const lines=t.model.split('\n');
    const letters=machine==='lathe'?['X','Z']:['X','Y'];
    let own=0;
    t.contourLines.forEach((no,k)=>{
      const isLast=k===t.contourLines.length-1;
      // 드릴 사이클 줄의 R은 R면 높이라 경로 모양이 아니다 → 구멍 위치·깊이(X·Y·Z)만 바꿔 본다
      const drill=Boolean(t.target.holes);
      for(const letter of drill?['X','Y','Z']:[...(isLast?[]:letters),'I','J','K','R']){
        const changed=mutateWord(lines[no-1],letter,1);
        if(changed===lines[no-1]) continue;
        const copy=lines.slice(); copy[no-1]=changed;
        const g=grade(copy.join('\n'));
        assert.ok(!g.ok,`${t.id}: ${no}번째 줄 ${letter}+1 변형은 오답이어야 함 → ${changed}`);
        own++;
      }
    });
    for(const no of t.arcLines){
      const copy=lines.slice(); copy[no-1]=copy[no-1].includes('G02')?copy[no-1].replace('G02','G03'):copy[no-1].replace('G03','G02');
      const g=grade(copy.join('\n'));
      assert.ok(!g.ok,`${t.id}: ${no}번째 줄 G02↔G03 변형은 오답이어야 함`);
      own++;
    }
    assert.ok(own>0,`${t.id}: 변형 시험이 하나 이상`);
    mutations+=own; checked++;
    if(t.kind==='program') assert.ok(t.skeleton.includes('여기에'),`${t.id}: 편집기 틀`);
    if(t.kind==='find'){
      const bad=cnc.simulateCnc(t.shown,machine,t.start);
      assert.equal(errors(bad).length,0,`${t.id}: 틀린 프로그램도 문법은 맞음`);
      const g=cnc.gradeCncPath(bad,t.target);
      assert.ok(!g.ok,`${t.id}: 보여 준 프로그램은 오답 경로`);
      assert.ok(t.choices.includes(t.answer)&&t.choices.length>=5,`${t.id}: 보기`);
      const diff=t.shown.split('\n').filter((l,i)=>l!==t.model.split('\n')[i]);
      assert.equal(diff.length,1,`${t.id}: 한 줄만 다름`); assert.ok(diff[0].startsWith(t.answer+' '),`${t.id}: 정답 줄`);
    }
    if(t.kind==='calc'){
      assert.equal(gradeCncNumber(t,t.value),true,`${t.id}: 정답`);
      assert.equal(gradeCncNumber(t,cnc.readNumberAnswer(`X${t.value}`)),true,`${t.id}: X 붙여도 정답`);
      assert.equal(gradeCncNumber(t,t.value+1),false,`${t.id}: 1 틀리면 오답`);
      assert.equal(gradeCncNumber(t,cnc.readNumberAnswer('')),null);
      assert.ok(new RegExp(`[XZ]${t.value}(\\D|$)|R${t.value}|Z${t.value}`).test(t.model)||t.machine==='mill',`${t.id}: 정답 값이 모범 프로그램 좌표에 있음`);
    }
  }
}
assert.equal(CNC_TASKS.lathe.length,12); assert.equal(CNC_TASKS.mill.length,11);
// 원고 ju 1-41 계산과 과제 값이 맞는지
{
  const t=CNC_TASKS.mill.find(t=>t.id==='mill-calc-return'); const s=cnc.simulateCnc(t.model,'mill',t.start);
  const cycleBlock=s.blocks.find(b=>/G81/.test(b.text)); assert.equal(cycleBlock.pos.z,t.value,'G98 복귀 Z = 과제 값');
  const f=CNC_TASKS.mill.find(t=>t.id==='mill-calc-feed'); const m=cnc.simulateCnc(f.model,'mill',f.start).moves.find(m=>!m.rapid);
  assert.equal(m.z0-m.z1,f.value,'R면부터 이송 거리 = 과제 값');
}
// ---------- G00이 소재로 들어가면 오답 ----------
{
  const t=CNC_TASKS.lathe[0];
  const g=cnc.gradeCncPath(lathe(t.model.replace('G00 X0 Z2','G00 X0 Z-5')),t.target);
  assert.ok(g.issues.some(i=>i.kind==='rapid'),'선반 G00 소재 진입');
  const m=CNC_TASKS.mill[0];
  const gm=cnc.gradeCncPath(mill(m.model.replace('G00 Z5','G00 Z5\nG00 X35 Y35 Z-2')),m.target);
  assert.ok(gm.issues.some(i=>i.kind==='rapid'),'밀링 G00 보스 진입');
  const deep=cnc.gradeCncPath(mill(m.model.replace('G01 Z-3 F80','G01 Z-3.5 F80')),m.target);
  assert.ok(deep.issues.some(i=>i.kind==='gouge'),'바닥보다 깊이 들어가면 과절삭');
  const cwLoop=m.model.split('\n');
  assert.ok(cnc.gradeCncPath(mill(cwLoop.join('\n')),m.target).ok);
}
// ---------- 화면 계약 ----------
const lib=read('lib/practical/cnc.ts');
assert.doesNotMatch(lib,/\beval\s*\(|new Function/,'해석기는 eval을 쓰지 않는다');
for(const unit of ['jt 1-3','jt 1-15','ju 1-15','jt 1-17','ju 1-16','ju 1-41','jt 1-42','jt 1-19','jt 1-8']) assert.ok(lib.includes(unit),`근거 단원 ${unit}`);
const ui=read('components/practical/cnc-practice.tsx');
assert.match(ui,/^"use client";/);
assert.match(ui,/export function CncPractice\(\{ slug, backHref, machine \}/);
assert.match(ui,/try \{ window\.localStorage/,'통계 저장은 try/catch');
for(const cls of ['wsim','esim-bar','wsim-item','wsim-explain','ptab-segments']) assert.ok(ui.includes(cls),`클래스 ${cls}`);
const css=read('app/practical-cnc.css');
assert.match(css,/@media \(max-width: 640px\)/);
console.log(`CNC practice PASS: 해석·시뮬레이션 단위 시험, 과제 ${checked}개(선반 ${CNC_TASKS.lathe.length} · 머시닝센터 ${CNC_TASKS.mill.length}) 모범 정답, 변형 ${mutations}개 오답`);
