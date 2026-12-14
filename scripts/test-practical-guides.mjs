import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const exists=file=>fs.existsSync(new URL(`../${file}`,import.meta.url));
for(const file of ['app/cbt/[certSlug]/practical/course/page.tsx','components/practical/practical-tab.tsx','components/practical/forklift-simulator.tsx','components/practical/forklift-draw.ts','lib/practical/forklift-course.ts','lib/practical/forklift-sim.ts','app/practical.css'])
  assert.ok(exists(file),`실기 파일 누락: ${file}`);
// 2026-12-08 사용자 요청: 우상단 서비스 전환은 스토어·문제은행·실기 세 개. 실기 첫 화면은 /practical/ (종목 찾기)
assert.ok(exists('app/practical/page.tsx'),'실기 서비스 첫 화면');
const switcher=read('components/service-switcher.tsx');
for(const [label,href] of [['스토어','/store/'],['문제은행','/cbt/'],['실기','/practical/']]) assert.ok(switcher.includes(`label: "${label}", href: "${href}"`),`서비스 전환: ${label}`);
const {serviceOf}=loadAnalyticsTs('components/service-switcher.tsx',{},{'next/link':{},'next/navigation':{usePathname:()=>'/'}});
for(const [p,want] of [['/','cbt'],['/cbt/','cbt'],['/cbt/a/','cbt'],['/cbt/a/practical/','practical'],['/practical/','practical'],['/store/','passmate'],['/library/','passmate']]) assert.equal(serviceOf(p),want,`서비스 판정 ${p}`);
assert.match(read('app/layout.tsx'),/import "\.\/practical\.css";/);

// CBT 종목 페이지 탭: fragment(#practical)로만 상태를 보관하고, 실기 자료가 있는 종목에서만 보인다
const client=read('components/question-bank-client.tsx');
assert.match(client,/const TAB_VALUES = \["subjects", "mock", "builder", "practical", "records"\] as const;/);
assert.match(client,/\.\.\.\(practical \? \[\['practical','실기'\]\] as const : \[\]\)/);
assert.match(client,/next === "practical" && !practical \? "exams"/,'실기 자료가 없는 종목의 #practical은 기본 탭으로 돌아갑니다');

// 시뮬레이션 화면: 검색 제외, 헤더·푸터 숨김(시험 화면과 같은 몰입 화면)
assert.match(read('app/cbt/[certSlug]/practical/course/page.tsx'),/robots: \{ index: false, follow: false \}/);
for(const file of ['components/site-header.tsx','components/site-footer.tsx','components/service-switcher.tsx']) assert.ok(read(file).includes(String.raw`\/cbt\/[^/]+\/(exam\/|practical\/[^/]+\/)`),`${file}: 시험·연습 화면에서만 숨기고 실기 안내 페이지(/practical/)에는 보인다`);
const sitemap=loadAnalyticsTs('app/sitemap.ts').default();
assert.ok(!sitemap.some(item=>/\/practical\/[^/]+\//.test(item.url)),'연습 화면은 사이트맵에 넣지 않습니다');

const {practicalGuides,practicalTabHref,practicalSimulatorHref,findPracticalGuide,countRules,practicalGuideCheckedAt,practicalGuideHref}=loadAnalyticsTs('lib/practical-guides.ts',{URLSearchParams});
// 첫 렌더에 모든 종목을 유지하고, 화면 너비와 상관없이 안내로 이동할 수 있어야 한다.
// Match next.config.ts when rendering next/link outside Next.
process.env.__NEXT_TRAILING_SLASH = "true";
const PracticalIndex = loadAnalyticsTs('app/practical/page.tsx').default;
const hubHtml = renderToStaticMarkup(React.createElement(PracticalIndex));
assert.match(hubHtml, /id="practical-query"/);
assert.match(hubHtml, /aria-label="연습 유형"/);
for (const guide of practicalGuides) {
  const href = 'href="' + practicalGuideHref(guide.slug) + '"';
  assert.equal(hubHtml.split(href).length - 1, 1, guide.slug + ' 안내 링크');
}
// 종목별 실기 안내 공개 페이지: 사이트맵에 넣고, 머리말·꼬리말이 보이며, 연습 화면은 계속 noindex
assert.equal(sitemap.filter(item=>/\/practical\/$/.test(item.url)).length,practicalGuides.length+1,'종목별 실기 화면과 실기 첫 화면은 사이트맵에 넣습니다');
assert.equal(practicalGuideHref('화약취급기능사'),'/cbt/%ED%99%94%EC%95%BD%EC%B7%A8%EA%B8%89%EA%B8%B0%EB%8A%A5%EC%82%AC/practical/');
const guidePage=read('app/cbt/[certSlug]/practical/page.tsx');
assert.match(guidePage,/publicMetadata\(`\$\{guide\.title\} \| PASSMATE`, guide\.description, practicalGuideHref\(guide\.slug\)\)/,'정식 주소(canonical)는 실기 안내 페이지');
assert.match(guidePage,/BreadcrumbList/);
assert.ok(guidePage.includes('<PracticalTab guide={guide} />'),'종목별 실기 화면에서 바로 연습한다');
assert.doesNotMatch(guidePage,/"use client"/,'검색엔진이 읽도록 서버에서 그린다');
const hide=/^\/cbt\/[^/]+\/(exam\/|practical\/[^/]+\/)/;
assert.ok(!hide.test('/cbt/a/practical/')&&hide.test('/cbt/a/practical/written/')&&hide.test('/cbt/a/exam/x/'),'머리말 숨김 규칙');
assert.match(read('components/cbt-public-content.tsx'),/practicalGuideHref\(qualification\.slug\)/,'CBT 종목 페이지에서 실기 안내로 연결');
assert.match(practicalGuideCheckedAt,/^\d{4}-\d{2}-\d{2}$/);
assert.equal(new Set(Array.from(practicalGuides,g=>g.slug)).size,practicalGuides.length);
for(const guide of practicalGuides){
  assert.equal(findPracticalGuide(encodeURIComponent(guide.slug))?.slug,guide.slug);
  const sourceIds=new Set(Array.from(guide.sources,s=>s.id));
  // 국가기술자격은 Q-Net, 무대예술전문인은 국립극장, 컴퓨터활용능력은 대한상공회의소, 전산회계는 한국세무사회 공식 자료만 근거로 쓴다
  const official=guide.stage?/^https:\/\/www\.ntok\.go\.kr\/staff\//:guide.slug.startsWith('컴퓨터활용능력')?/^https:\/\/license\.korcham\.net\//:guide.slug.startsWith('전산회계')?/^https:\/\/license\.kacta\.or\.kr\//:guide.slug==='항공무선통신사'?/^https:\/\/www\.cq\.or\.kr\//:/^https:\/\/www\.q-net\.or\.kr\//;
  for(const source of guide.sources) assert.match(source.href,official,'실기 근거는 시행기관 공식 자료만 사용합니다');
  for(const fact of guide.facts){ assert.ok(fact.sourceIds.length>0,`근거 없는 사실: ${fact.label}`); for(const id of fact.sourceIds) assert.ok(sourceIds.has(id),`없는 근거 ${id}`); }
  const ruleIds=guide.disqualifications.flatMap(g=>Array.from(g.rules,r=>r.id));
  assert.equal(new Set(ruleIds).size,ruleIds.length);
  assert.doesNotMatch(JSON.stringify(guide),/\[이동 파렛트\]|수험자 유의사항|국가기술자격 실기시험문제/,'공개문제 원문 표기를 그대로 옮기지 않습니다');
}
const forklift=findPracticalGuide('지게차운전기능사');
assert.equal(forklift.simulator,'forklift-course');
assert.equal(countRules(forklift),18,'2025-12-22 공개문제의 실격 기준 18가지');
assert.equal(forklift.timeLimitSeconds,240);
assert.equal(practicalTabHref('지게차운전기능사'),'/cbt/%EC%A7%80%EA%B2%8C%EC%B0%A8%EC%9A%B4%EC%A0%84%EA%B8%B0%EB%8A%A5%EC%82%AC/#practical');
assert.equal(practicalSimulatorHref('지게차운전기능사',{mode:'exam'}),'/cbt/%EC%A7%80%EA%B2%8C%EC%B0%A8%EC%9A%B4%EC%A0%84%EA%B8%B0%EB%8A%A5%EC%82%AC/practical/course/?mode=exam');

// 기록 저장은 브라우저 저장이 막혀도 화면이 깨지지 않아야 합니다
for(const file of ['components/practical/forklift-simulator.tsx','components/practical/practical-tab.tsx']){
  const src=read(file);
  assert.equal((src.match(/localStorage/g)||[]).length,(src.match(/try \{/g)||[]).length,`${file}: localStorage 접근마다 try가 필요합니다`);
}
// PC 3D: 시뮬레이션 경로는 화면 전환기를 쓰고, three.js 는 3D 모듈에서만, 3D 화면은 동적 로딩 (휴대폰은 내려받지 않음)
for(const file of ['components/practical/forklift-simulator-switch.tsx','components/practical/forklift-simulator-3d.tsx','components/practical/forklift-3d/scene.ts','components/practical/forklift-3d/textures.ts'])
  assert.ok(exists(file),`PC 3D 파일 누락: ${file}`);
assert.match(read('app/cbt/[certSlug]/practical/course/page.tsx'),/ForkliftSimulatorSwitch/);
const sw=read('components/practical/forklift-simulator-switch.tsx');
assert.match(sw,/dynamic\(\(\) => import\("\.\/forklift-simulator-3d"\)/,'3D 화면은 동적으로 불러온다');
assert.match(sw,/min-width: 1024px\) and \(pointer: fine\)/,'PC(1024px 이상 + 마우스)에서만 3D');
assert.doesNotMatch(sw,/from "three"/);
const walk=(dir)=>fs.readdirSync(new URL(`../${dir}`,import.meta.url),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(`${dir}/${e.name}`):[`${dir}/${e.name}`]);
for(const file of [...walk('components'),...walk('app'),...walk('lib')].filter(f=>/\.(tsx?|mjs)$/.test(f))){
  if(/from "three(\/|")/.test(read(file))) assert.ok(file.startsWith('components/practical/forklift-3d/'),`three.js 는 3D 모듈에서만 불러옵니다: ${file}`);
}
const pkg=JSON.parse(read('package.json'));
assert.equal(pkg.dependencies.three,'0.160.0','three 버전 고정');
console.log(`Practical tab PASS: ${practicalGuides.length}종목, CBT 탭 #practical, 시뮬레이션 noindex, 실격 기준 ${countRules(forklift)}가지`);
