import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const exists=file=>fs.existsSync(new URL(`../${file}`,import.meta.url));

// ---------- 채점기 ----------
const g=loadAnalyticsTs('lib/practical/written-grade.ts');
assert.equal(g.parseNumber('1,234.5 kVA'),1234.5);
assert.equal(g.parseNumber('−3.2'),-3.2);
assert.equal(g.parseNumber('2.5e3'),2500);
assert.equal(g.parseNumber('약 30'),null,'숫자로 시작하지 않으면 읽지 않는다');
const num={kind:'number',label:'답',answer:123.4,unit:'kVA'};
assert.ok(g.numberMatches(num,'123.4'));
assert.ok(g.numberMatches(num,'124.6'),'기본 허용 오차 1%');
assert.ok(!g.numberMatches(num,'125'));
assert.ok(g.numberMatches({kind:'number',label:'',answer:13,abs:0},'13'));
assert.ok(!g.numberMatches({kind:'number',label:'',answer:13,abs:0},'12.9'));
assert.ok(g.textMatches(['Y-Δ 기동'],'y - △기동'),'공백·대소문자·△/Δ 무시');
assert.ok(g.textMatches(['H₂'],'h2'),'아래 첨자 무시');
assert.ok(!g.textMatches(['수소'],''),'빈 답은 오답');
assert.ok(!g.textMatches(['1/3'],'13'),'분수 기호는 지우지 않는다');
assert.ok(g.textMatches(['1/3배'],'1/3 배'));
const list={kind:'list',label:'',count:2,options:[['질식소화','질식'],['냉각소화','냉각'],['제거소화']]};
assert.equal(g.listMatches(list,'질식\n질식소화'),1,'같은 답을 두 번 써도 한 번만 인정');
assert.equal(g.listMatches(list,'냉각, 제거소화, 질식'),2,'count를 넘지 않는다');
assert.equal(g.listMatches(list,'질식·냉각'),2,'가운뎃점으로 이어 써도 나눈다');
const item={id:'t',area:'a',points:10,prompt:'',blanks:[num,{kind:'text',label:'',accept:['A']}],explanation:'',basis:''};
assert.equal(g.gradeItem(item,[{value:'123.4'},{value:'b'}]).score,5,'칸마다 배점을 나눈다');
const self={id:'s',area:'a',points:6,prompt:'',blanks:[{kind:'self',label:'',model:'m'}],explanation:'',basis:''};
assert.equal(g.gradeItem(self,[{value:'x'}]).pending,true,'서술형은 스스로 채점 전까지 보류');
assert.equal(g.gradeItem(self,[{value:'x',self:'half'}]).score,3);
const set=g.gradeSet([item,self],{t:[{value:'123.4'},{value:'A'}],s:[{value:'',self:'none'}]});
assert.equal(set.percent,62.5); assert.equal(set.pass,true);
const spotBlank={kind:'spot',label:'',count:2,spots:[{id:'a',name:'A',x:100,y:100,r:30},{id:'b',name:'B',x:300,y:200,r:30}]};
assert.equal(JSON.stringify(g.parseMarks('100,100;oops;300,205')),JSON.stringify([{x:100,y:100},{x:300,y:205}]));
assert.equal(g.gradeBlank(spotBlank,{value:'105,95;300,210'},10).score,10,'두 곳 모두 맞힘');
assert.equal(g.gradeBlank(spotBlank,{value:'100,100;102,102'},10).score,5,'같은 곳을 두 번 표시하면 한 번만 인정');
assert.equal(g.gradeBlank(spotBlank,{value:'500,300;300,200;100,100'},10).score,5,'count를 넘는 표시는 무시');
const pw={id:'p1',area:'a',part:'written',points:100,prompt:'',blanks:[{kind:'text',label:'',accept:['A']}],explanation:'',basis:''};
const pv={id:'p2',area:'b',part:'video',points:100,prompt:'',blanks:[{kind:'text',label:'',accept:['B']}],explanation:'',basis:''};
const weightedSet={slug:'x',subject:'x',timeLimitSeconds:2,parts:[{id:'written',name:'필답형',seconds:1,points:55},{id:'video',name:'작업형',seconds:1,points:45}],items:[pw,pv]};
let pr=g.gradeParts(weightedSet,[pw,pv],{p1:[{value:'A'}],p2:[{value:'x'}]});
assert.equal(pr.weighted,true); assert.equal(pr.total,55); assert.equal(pr.pass,false);
const openSet={...weightedSet,parts:[{id:'written',name:'필답형',seconds:1},{id:'video',name:'동영상',seconds:1}]};
pr=g.gradeParts(openSet,[pw,pv],{p1:[{value:'A'}],p2:[{value:'B'}]});
assert.equal(pr.weighted,false,'배점 비공개면 합산하지 않는다'); assert.equal(pr.total,null);

const ch={kind:'choice',label:'',options:['a','b','c','d'],answer:[1]};
assert.equal(g.gradeBlank(ch,{value:'1'},10).score,10);
assert.equal(g.gradeBlank(ch,{value:'2'},10).score,0);
assert.equal(g.gradeBlank(ch,{value:'1,2'},10).score,0,'한 개 고르기에 여러 개를 고르면 오답');
const mch={kind:'choice',label:'',options:['a','b','c','d'],answer:[0,2],multi:true};
assert.equal(g.gradeBlank(mch,{value:'0,2'},10).score,10);
assert.equal(g.gradeBlank(mch,{value:'0'},10).score,5,'하나만 맞히면 절반');
assert.equal(g.gradeBlank(mch,{value:'0,1'},10).score,0,'맞힌 수 − 잘못 고른 수');
assert.equal(g.gradeBlank(mch,{value:'0,1,2'},10).score,5);
assert.equal(g.blankAnswerText(mch),'a, c');
assert.equal(JSON.stringify(g.parseChoice('')),'[]','빈 답은 아무것도 고르지 않은 것');
assert.equal(JSON.stringify(g.parseChoice('2, x,2,0')),'[2,0]');

// ---------- 문항 데이터 계약 ----------
const data=loadAnalyticsTs('lib/practical/written-data.ts');
const guides=loadAnalyticsTs('lib/practical-guides.ts',{URLSearchParams});
const writtenGuides=guides.practicalGuides.filter(x=>guides.usesWrittenSet(x));
const stageSlugs=['무대음향','무대조명','무대기계'].flatMap(f=>[1,2,3].map(n=>`${f}-${n}급`));
assert.deepEqual(Array.from(writtenGuides,x=>x.slug).sort(),['가스기능사','화약취급기능사','가스산업기사','가스기사','가스기능장','산업안전기사','산업안전산업기사','건설안전기사','건설안전산업기사','방수산업기사','위험물기능사','전기기사','전기산업기사','정보처리기사','초음파비파괴검사기능사','방사선비파괴검사기능사','자기비파괴검사기능사','침투비파괴검사기능사','제과기능사','제빵기능사','소방설비기사(기계분야)','소방설비기사(전기분야)','건축기사','토목기사','산업위생관리기사','공조냉동기계기사','전산응용기계제도기능사','전산응용토목제도기능사','자동차정비기능사',...stageSlugs].sort());
const FX=new Set(['peak','hpf','lpf','reverb','delay','pingpong','chorus','flanger','phaser','tremolo','vibrato','autopan','wah','haas','doppler','clip','hum','buzz','hiss','dropout','pop','feedback','comb','polarity','gate','woofer','driver']);
const SOURCES=new Set(['sine','pink','music','drums','pluck']);
const allIds=new Set();
// 작성 중 확인용: WRITTEN_ONLY=무대조명-3급,무대조명-2급 처럼 일부 종목만 검사한다 (요약 파일 검사도 건너뜀)
const ONLY=process.env.WRITTEN_ONLY?process.env.WRITTEN_ONLY.split(',').map(x=>x.trim()):null;
for(const guide of writtenGuides){
  if(ONLY&&!ONLY.includes(guide.slug)) continue;
  const s=data.findWrittenSet(guide.slug);
  assert.ok(s,`${guide.slug}: 문항 세트가 없습니다`);
  assert.equal(s.timeLimitSeconds,guide.timeLimitSeconds,`${guide.slug}: 실전 시간은 공식 시험 시간과 같아야 합니다`);
  assert.equal(s.subject,guide.taskName,`${guide.slug}: 실기 과목명 불일치`);
  assert.ok(s.items.length>=10,`${guide.slug}: 문항이 너무 적습니다`);
  if(guide.simulator==='bake-process'||guide.simulator==='drawing-read'||guide.simulator==='tool-practice') assert.ok(s.drill&&!s.parts,`${guide.slug}: 작업형 종목의 복습 문제는 drill 세트`);
  else assert.ok(!s.drill,`${guide.slug}: 필답형 세트는 실제 시험 시간`);
  if(s.parts){
    assert.equal(guide.examType,s.parts.length>1?'복합형':'작업형');
    assert.equal(s.parts.reduce((sum,p)=>sum+p.seconds,0),s.timeLimitSeconds,`${guide.slug}: 부분 시간 합 = 전체 시간`);
    const ids=new Set(Array.from(s.parts,p=>p.id));
    for(const item of s.items) assert.ok(ids.has(item.part),`${item.id}: 없는 부분 ${item.part}`);
    for(const part of s.parts) assert.equal(s.items.filter(i=>i.part===part.id).reduce((sum,i)=>sum+i.points,0),100,`${guide.slug} ${part.name}: 부분 배점 합은 100`);
    const pts=s.parts.map(p=>p.points); assert.ok(pts.every(x=>x===undefined)||pts.reduce((a,b)=>a+b,0)===100,`${guide.slug}: 공식 배점 합 100`);
  } else assert.equal(s.items.reduce((sum,i)=>sum+i.points,0),100,`${guide.slug}: 배점 합은 100`);
  assert.deepEqual(Array.from(guide.facts,f=>f.label),['실기 과목','시험 방식','시험 시간','합격 기준']);
  if(guide.simulator==='stage-practice'){
    assert.ok(guide.stage&&guide.slug===`${guide.stage.field}-${guide.stage.grade}급`,`${guide.slug}: 무대 종목 정보`);
    assert.ok(guide.sources.every(x=>x.href.startsWith('https://www.ntok.go.kr/staff/')),`${guide.slug}: 국립극장 자료만 근거로 씁니다`);
    assert.ok(guide.stage.criteria.length>=6,`${guide.slug}: 출제기준`);
  } else assert.match(guide.sources[0].href,/^https:\/\/www\.q-net\.or\.kr\/crf005\.do\?id=crf00503&gSite=Q&gId=&jmCd=\d{4}$/);
  for(const item of s.items){
    assert.ok(!allIds.has(item.id),`중복 id ${item.id}`); allIds.add(item.id);
    assert.ok(item.prompt.trim().length>=10,`${item.id}: 문제 본문`);
    assert.ok(item.explanation.trim().length>=10,`${item.id}: 해설`);
    assert.ok(item.basis.trim().length>0,`${item.id}: 내부 근거 기록`);
    assert.ok(item.points>0&&item.blanks.length>0,`${item.id}: 배점·답 칸`);
    assert.ok(item.blanks.filter(b=>b.kind==='spot').length<=1,`${item.id}: 위치 찾기 칸은 문항당 하나`);
    if(item.scene){
      const svg=item.scene.svg;
      assert.match(svg,/^\s*<svg[^>]*viewBox="0 0 640 400"/,`${item.id}: 장면 viewBox`);
      assert.doesNotMatch(svg,/<script|<foreignObject|<image|\son[a-z]+=|(xlink:)?href="(https?:|\/\/|data:)/i,`${item.id}: 장면에는 스크립트·외부 자료를 넣지 않습니다`);
      assert.ok(item.scene.alt.trim().length>=10,`${item.id}: 장면 대체 텍스트`);
    }
    assert.doesNotMatch(item.prompt+item.explanation,/기출|\d{4}년\s*\d회/,`${item.id}: 기출 회차를 표시하지 않습니다`);
    if(item.audio){
      assert.equal(guide.stage?.field,'무대음향',`${item.id}: 소리 문항은 무대음향 종목만`);
      assert.ok(item.audio.clips.length>=1&&item.audio.clips.length<=3,`${item.id}: 소리 1~3개`);
      for(const c of item.audio.clips){
        assert.ok(c.label.trim(),`${item.id}: 소리 이름`); assert.ok(SOURCES.has(c.source.type),`${item.id}: 원음 종류 ${c.source.type}`);
        if(c.source.type==='sine') assert.ok(c.source.freq>=20&&c.source.freq<=20000,`${item.id}: 사인파 주파수`);
        for(const f of c.fx??[]){ assert.ok(FX.has(f.type),`${item.id}: 효과 종류 ${f.type}`); if('freq' in f) assert.ok(f.freq>=20&&f.freq<=20000,`${item.id}: 효과 주파수`); if(f.type==='peak') assert.ok(Math.abs(f.gain)<=15,`${item.id}: 부스트는 15 dB 이하 (청력 보호)`); }
      }
      assert.ok(item.blanks.some(b=>b.kind==='choice'),`${item.id}: 소리 문항은 보기 고르기로 답합니다`);
    }
    for(const b of item.blanks){
      assert.ok(['number','text','list','self','spot','choice'].includes(b.kind),`${item.id}: 칸 종류`);
      if(b.kind==='choice'){
        assert.ok(b.options.length>=2&&b.options.every(o=>o.trim()),`${item.id}: 보기`);
        assert.equal(new Set(b.options).size,b.options.length,`${item.id}: 보기 중복`);
        assert.ok(b.answer.length>=1&&b.answer.every(i=>Number.isInteger(i)&&i>=0&&i<b.options.length),`${item.id}: 정답 보기 번호`);
        assert.equal(new Set(b.answer).size,b.answer.length,`${item.id}: 정답 중복`);
        if(!b.multi) assert.equal(b.answer.length,1,`${item.id}: 한 개 고르기의 정답은 하나`);
        assert.equal(g.gradeBlank(b,{value:b.answer.join(',')},10).score,10,`${item.id}: 정답 보기가 스스로 맞아야 합니다`);
      }
      if(b.kind==='number'){ assert.ok(Number.isFinite(b.answer),`${item.id}: 숫자 정답`); assert.ok((b.tolerance??0.01)<=0.02,`${item.id}: 허용 오차는 2% 이하`); assert.ok(g.numberMatches(b,String(b.answer)),`${item.id}: 정답이 스스로 맞아야 합니다`); }
      if(b.kind==='text'){ assert.ok(b.accept.length>0&&b.accept.every(a=>g.normalizeText(a).length>0),`${item.id}: 정답 표현`); assert.ok(g.textMatches(b.accept,b.accept[0])); }
      if(b.kind==='list'){ assert.ok(b.count>0&&b.options.length>=b.count,`${item.id}: 목록 정답 수`); assert.equal(g.listMatches(b,Array.from(b.options.slice(0,b.count),o=>o[0]).join('\n')),b.count,`${item.id}: 목록 정답이 스스로 맞아야 합니다`);
        const owner=new Map(); b.options.forEach((o,i)=>o.forEach(x=>{const k=g.normalizeText(x); assert.ok(!owner.has(k)||owner.get(k)===i,`${item.id}: 서로 다른 답에 같은 표현 ${x}`); owner.set(k,i); assert.doesNotMatch(x,/[,·、]/,`${item.id}: 목록 답 표현에는 구분 기호를 쓰지 않습니다 (${x})`);})); }
      if(b.kind==='self') assert.ok(b.model.trim().length>0,`${item.id}: 모범 답안`);
      if(b.kind==='spot'){
        assert.ok(item.scene,`${item.id}: 위치 찾기에는 장면이 필요합니다`);
        assert.ok(b.count>0&&b.spots.length>=b.count,`${item.id}: 위치 정답 수`);
        for(const sp of b.spots){ assert.ok(sp.r>=20&&sp.r<=60,`${item.id}: 정답 영역 반지름 ${sp.r}`); assert.ok(sp.x-sp.r>=0&&sp.x+sp.r<=640&&sp.y-sp.r>=0&&sp.y+sp.r<=400,`${item.id}: 정답 영역이 장면 밖 ${sp.id}`); assert.ok(sp.name.trim(),`${item.id}: 정답 영역 이름`); }
        for(let i=0;i<b.spots.length;i++) for(let j=i+1;j<b.spots.length;j++){ const A=b.spots[i],B=b.spots[j]; assert.ok(Math.hypot(A.x-B.x,A.y-B.y)>=A.r+B.r,`${item.id}: 정답 영역 ${A.id}·${B.id}가 겹칩니다`); }
        assert.equal(g.gradeBlank(b,{value:b.spots.slice(0,b.count).map(sp=>`${sp.x},${sp.y}`).join(';')},10).score,10,`${item.id}: 정답 위치가 스스로 맞아야 합니다`);
      }
    }
  }
}
// 화면 요약은 문항 데이터에서 계산한 값과 같아야 한다 (실기 탭이 문항 데이터 전체를 불러오지 않도록 따로 둔다)
if(process.argv.includes('--write-summary')){
  const out=Object.fromEntries(writtenGuides.map(x=>[x.slug,JSON.parse(JSON.stringify(data.writtenSummary(x.slug)))]));
  fs.writeFileSync(new URL('../lib/practical/written-summary.ts',import.meta.url),`/** 실기 탭에 보여 줄 필답형 연습 요약. 문항 데이터에서 만든다: node scripts/test-written-practice.mjs --write-summary */
import type { WrittenSummary } from "./written-data";

export const WRITTEN_SUMMARY: Record<string, WrittenSummary> = ${JSON.stringify(out,null,2)};
`);
}
const summary=loadAnalyticsTs('lib/practical/written-summary.ts');
if(!ONLY) for(const guide of writtenGuides) assert.deepEqual(JSON.parse(JSON.stringify(summary.WRITTEN_SUMMARY[guide.slug])),JSON.parse(JSON.stringify(data.writtenSummary(guide.slug))),`${guide.slug}: written-summary.ts를 다시 만드세요 (node scripts/test-written-practice.mjs --write-summary)`);

// ---------- 화면 ----------
for(const file of ['app/cbt/[certSlug]/practical/written/page.tsx','components/practical/written-practice.tsx','components/practical/written-practical-tab.tsx','app/practical-written.css','components/practical/stage-practical-tab.tsx','components/practical/listen-practice.tsx','components/practical/audio-clips.tsx','app/cbt/[certSlug]/practical/listen/page.tsx']) assert.ok(exists(file),`누락: ${file}`);
assert.match(read('app/cbt/[certSlug]/practical/listen/page.tsx'),/robots: \{ index: false, follow: false \}/,'청음 훈련 화면은 검색 제외');
for(const file of ['components/practical/stage-practical-tab.tsx']){ const src=read(file); assert.doesNotMatch(src,/written-data|stage-audio|listen-drill/,`${file}: CBT 페이지 번들에 문항·소리 합성 코드를 넣지 않습니다`); }
assert.doesNotMatch(read('components/practical/audio-clips.tsx'),/^import (?!type ).*stage-audio";$/m,'소리 합성 코드는 재생할 때 불러옵니다 (type import만 허용)');
const page=read('app/cbt/[certSlug]/practical/written/page.tsx');
assert.match(page,/robots: \{ index: false, follow: false \}/,'연습 화면은 검색 제외');
assert.match(page,/basis: ""/,'내부 근거 기록은 화면으로 보내지 않습니다');
assert.match(read('app/layout.tsx'),/import "\.\/practical-written\.css";/);
const tab=read('components/practical/written-practical-tab.tsx');
assert.doesNotMatch(tab,/import\(?["']@\/lib\/practical\/written-data["']\)?|from "@\/lib\/practical\/written-data"/,'실기 탭은 문항 데이터를 불러오지 않습니다 (CBT 페이지 번들)');
assert.doesNotMatch(read('components/practical/practical-tab.tsx'),/written-data/);
for(const file of ['components/practical/written-practice.tsx','components/practical/written-practical-tab.tsx','components/practical/stage-practical-tab.tsx','components/practical/listen-practice.tsx']){
  const src=read(file);
  assert.equal((src.match(/localStorage/g)||[]).length,(src.match(/try \{/g)||[]).length,`${file}: localStorage 접근마다 try가 필요합니다`);
}
const total=writtenGuides.reduce((sum,x)=>sum+(data.findWrittenSet(x.slug)?.items.length??0),0);
console.log(`Written practice PASS: ${writtenGuides.length}종목 ${total}문항, 배점 합 100, 채점기·화면 계약`);
