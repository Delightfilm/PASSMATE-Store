import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const p=loadAnalyticsTs('lib/practical/projection.ts');

// ---------- 투상도 계산: 손으로 그린 답과 비교 ----------
const keys=v=>new Set(v.segs);
// 기둥 하나 (x0,y0 높이 2): 정면도·우측면도는 1×2 직사각형, 평면도는 1×1
const post=[[2,0,0],[0,0,0],[0,0,0]];
assert.deepEqual(keys(p.projectView(post,'front')),new Set(['0,1,0,2','0,2,0,3','1,1,1,2','1,2,1,3','0,1,1,1','0,3,1,3']));
assert.deepEqual(keys(p.projectView(post,'top')),new Set(['0,2,0,3','1,2,1,3','0,2,1,2','0,3,1,3']),'평면도: 앞(y=0)은 도면 아래쪽');
assert.deepEqual(keys(p.projectView(post,'right')),new Set(['0,1,0,2','0,2,0,3','1,1,1,2','1,2,1,3','0,1,1,1','0,3,1,3']),'우측면도: 앞(y=0)은 도면 왼쪽');
// 계단 (앞줄 높이 1, 뒷줄 높이 2): 정면도에는 단 경계선이 보이고, 우측면도는 L자 외형만
const step=[[1,2,0],[1,2,0],[1,2,0]];
const front=keys(p.projectView(step,'front'));
for(const u of [0,1,2]) assert.ok(front.has(`${u},2,${u+1},2`),'정면도: 앞면과 뒷면 사이 선');
const right=keys(p.projectView(step,'right'));
assert.ok(!right.has('1,2,1,3'),'우측면도: 같은 면(깊이 0)이라 칸 사이 선 없음');
assert.ok(right.has('0,2,1,2')&&right.has('1,1,1,2'),'우측면도: L자 꺾임');
const top=keys(p.projectView(step,'top'));
for(const u of [0,1,2]) assert.ok(top.has(`${u},2,${u+1},2`),'평면도: 높이가 다른 두 줄 사이 선');
// 좌우 반전
assert.deepEqual(keys(p.mirrorView(p.projectView(post,'front'))),new Set(['2,1,2,2','2,2,2,3','3,1,3,2','3,2,3,3','2,1,3,1','2,3,3,3']));

// ---------- 무작위 문제: 보기 4개가 모두 다르고 정답은 실제 투상도 ----------
let seed=11; const rand=()=>{seed=(seed*1103515245+12345)%2147483648; return seed/2147483648;};
for(const ask of ['front','top','right']){
  for(let i=0;i<200;i++){
    const q=p.makeProjectionQuestion(ask,rand);
    assert.equal(q.options.length,4);
    assert.equal(new Set(q.options.map(p.viewKey)).size,4,'보기 4개가 서로 달라야 합니다');
    assert.equal(p.viewKey(q.options[q.answer]),p.viewKey(p.projectView(q.solid,ask)));
    const cubes=q.solid.flat().reduce((a,b)=>a+b,0);
    assert.equal(p.isoFaces(q.solid,30).faces.length,cubes*3);
    assert.ok(q.solid.flat().filter(h=>h>0).length>=5,'블록 칸 5개 이상');
  }
}

// ---------- 안내·화면 계약 ----------
const guides=loadAnalyticsTs('lib/practical-guides.ts',{URLSearchParams});
for(const slug of ['전산응용기계제도기능사','전산응용토목제도기능사']){
  const g=guides.findPracticalGuide(slug);
  assert.equal(g.simulator,'drawing-read'); assert.equal(g.examType,'작업형'); assert.ok(g.drawing?.task.length>10);
  assert.match(g.sources[0].href,/jmCd=(6151|7072)$/);
}
const page=read('app/cbt/[certSlug]/practical/projection/page.tsx');
assert.match(page,/robots: \{ index: false, follow: false \}/,'투상도 훈련 화면은 noindex');
assert.match(page,/simulator !== "drawing-read"\) notFound\(\)/);
assert.doesNotMatch(read('components/practical/drawing-practical-tab.tsx'),/projection"/,'CBT 탭 번들에 입체 생성기를 넣지 않는다');
console.log('Drawing practice PASS: 투상도 계산(기둥·계단·반전), 무작위 600문제 보기 4개 서로 다름, 안내·화면 계약');
