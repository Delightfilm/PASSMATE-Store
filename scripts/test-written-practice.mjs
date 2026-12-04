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

// ---------- 문항 데이터 계약 ----------
const data=loadAnalyticsTs('lib/practical/written-data.ts');
const guides=loadAnalyticsTs('lib/practical-guides.ts',{URLSearchParams});
const writtenGuides=guides.practicalGuides.filter(x=>x.simulator==='written-answer');
assert.deepEqual(Array.from(writtenGuides,x=>x.slug).sort(),['위험물기능사','전기기사','전기산업기사','정보처리기사'].sort());
const allIds=new Set();
for(const guide of writtenGuides){
  const s=data.findWrittenSet(guide.slug);
  assert.ok(s,`${guide.slug}: 문항 세트가 없습니다`);
  assert.equal(s.timeLimitSeconds,guide.timeLimitSeconds,`${guide.slug}: 실전 시간은 공식 시험 시간과 같아야 합니다`);
  assert.equal(s.subject,guide.taskName,`${guide.slug}: 실기 과목명 불일치`);
  assert.ok(s.items.length>=10,`${guide.slug}: 문항이 너무 적습니다`);
  assert.equal(s.items.reduce((sum,i)=>sum+i.points,0),100,`${guide.slug}: 배점 합은 100`);
  assert.deepEqual(Array.from(guide.facts,f=>f.label),['실기 과목','시험 방식','시험 시간','합격 기준']);
  assert.match(guide.sources[0].href,/^https:\/\/www\.q-net\.or\.kr\/crf005\.do\?id=crf00503&gSite=Q&gId=&jmCd=\d{4}$/);
  for(const item of s.items){
    assert.ok(!allIds.has(item.id),`중복 id ${item.id}`); allIds.add(item.id);
    assert.ok(item.prompt.trim().length>=10,`${item.id}: 문제 본문`);
    assert.ok(item.explanation.trim().length>=10,`${item.id}: 해설`);
    assert.ok(item.basis.trim().length>0,`${item.id}: 내부 근거 기록`);
    assert.ok(item.points>0&&item.blanks.length>0,`${item.id}: 배점·답 칸`);
    assert.doesNotMatch(item.prompt+item.explanation,/기출|\d{4}년\s*\d회/,`${item.id}: 기출 회차를 표시하지 않습니다`);
    for(const b of item.blanks){
      assert.ok(['number','text','list','self'].includes(b.kind),`${item.id}: 칸 종류`);
      if(b.kind==='number'){ assert.ok(Number.isFinite(b.answer),`${item.id}: 숫자 정답`); assert.ok((b.tolerance??0.01)<=0.02,`${item.id}: 허용 오차는 2% 이하`); assert.ok(g.numberMatches(b,String(b.answer)),`${item.id}: 정답이 스스로 맞아야 합니다`); }
      if(b.kind==='text'){ assert.ok(b.accept.length>0&&b.accept.every(a=>g.normalizeText(a).length>0),`${item.id}: 정답 표현`); assert.ok(g.textMatches(b.accept,b.accept[0])); }
      if(b.kind==='list'){ assert.ok(b.count>0&&b.options.length>=b.count,`${item.id}: 목록 정답 수`); assert.equal(g.listMatches(b,Array.from(b.options.slice(0,b.count),o=>o[0]).join('\n')),b.count,`${item.id}: 목록 정답이 스스로 맞아야 합니다`);
        const owner=new Map(); b.options.forEach((o,i)=>o.forEach(x=>{const k=g.normalizeText(x); assert.ok(!owner.has(k)||owner.get(k)===i,`${item.id}: 서로 다른 답에 같은 표현 ${x}`); owner.set(k,i); assert.doesNotMatch(x,/[,·、]/,`${item.id}: 목록 답 표현에는 구분 기호를 쓰지 않습니다 (${x})`);})); }
      if(b.kind==='self') assert.ok(b.model.trim().length>0,`${item.id}: 모범 답안`);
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
for(const guide of writtenGuides) assert.deepEqual(JSON.parse(JSON.stringify(summary.WRITTEN_SUMMARY[guide.slug])),JSON.parse(JSON.stringify(data.writtenSummary(guide.slug))),`${guide.slug}: written-summary.ts를 다시 만드세요 (node scripts/test-written-practice.mjs --write-summary)`);

// ---------- 화면 ----------
for(const file of ['app/cbt/[certSlug]/practical/written/page.tsx','components/practical/written-practice.tsx','components/practical/written-practical-tab.tsx','app/practical-written.css']) assert.ok(exists(file),`누락: ${file}`);
const page=read('app/cbt/[certSlug]/practical/written/page.tsx');
assert.match(page,/robots: \{ index: false, follow: false \}/,'연습 화면은 검색 제외');
assert.match(page,/basis: ""/,'내부 근거 기록은 화면으로 보내지 않습니다');
assert.match(read('app/layout.tsx'),/import "\.\/practical-written\.css";/);
const tab=read('components/practical/written-practical-tab.tsx');
assert.doesNotMatch(tab,/import\(?["']@\/lib\/practical\/written-data["']\)?|from "@\/lib\/practical\/written-data"/,'실기 탭은 문항 데이터를 불러오지 않습니다 (CBT 페이지 번들)');
assert.doesNotMatch(read('components/practical/practical-tab.tsx'),/written-data/);
for(const file of ['components/practical/written-practice.tsx','components/practical/written-practical-tab.tsx']){
  const src=read(file);
  assert.equal((src.match(/localStorage/g)||[]).length,(src.match(/try \{/g)||[]).length,`${file}: localStorage 접근마다 try가 필요합니다`);
}
const total=writtenGuides.reduce((sum,x)=>sum+data.findWrittenSet(x.slug).items.length,0);
console.log(`Written practice PASS: ${writtenGuides.length}종목 ${total}문항, 배점 합 100, 채점기·화면 계약`);
