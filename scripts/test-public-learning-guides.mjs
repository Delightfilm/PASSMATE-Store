import assert from 'node:assert/strict';
import fs from 'node:fs';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

process.env.__NEXT_TRAILING_SLASH='true';
assert.ok(fs.existsSync(new URL('../app/cbt/[certSlug]/guide/page.tsx',import.meta.url)), 'Public guides must have a server-rendered route');
const {learningGuides,learningGuideHref,learningGuideCheckedAt}=loadAnalyticsTs('lib/public-learning-guides.ts');
const route=loadAnalyticsTs('app/cbt/[certSlug]/guide/page.tsx');
const {GuideReviewLink}=loadAnalyticsTs('components/guide-review-link.tsx');
assert.equal(renderToStaticMarkup(React.createElement(GuideReviewLink,{slug:'missing',name:'missing'})),'');
const sitemap=loadAnalyticsTs('app/sitemap.ts').default();
const robots=loadAnalyticsTs('app/robots.ts').default();
assert.ok(Array.isArray(robots.rules),'Search and training crawler policies must be separate');
const trainer=robots.rules.find(rule=>rule.userAgent==='GPTBot');
const search=robots.rules.find(rule=>rule.userAgent==='OAI-SearchBot');
assert.equal(trainer?.disallow,'/');
assert.equal(search?.allow,'/');
assert.ok(search.disallow.includes('/api/') && search.disallow.includes('/admin/'),'Explicit search bot rule must retain private exclusions');
assert.equal(learningGuides.length,50);
const {GUIDE_SLUGS}=await import('../lib/public-slugs.mjs');
const {sanitizePage}=await import('../lib/analytics-policy.mjs');
const {trafficPageKey,verifyTrafficPageKeys}=await import('../lib/traffic-aggregate-policy.mjs');
const {publicQualifications}=loadAnalyticsTs('lib/cbt-home-catalog.ts');
const {pageKey}=await import('../supabase/functions/_shared/traffic-aggregate-contract.mjs');
assert.deepEqual([...GUIDE_SLUGS].sort(),Array.from(learningGuides,g=>g.slug).sort());
for(const url of sitemap.map(x=>x.url)){
 const path=new URL(url).pathname;
 if(!path.startsWith('/cbt/') && path!=='/practical/')continue;
 const key=trafficPageKey(path,publicQualifications);
 assert.ok(key && pageKey(key) && verifyTrafficPageKeys({pages:[{key}]},publicQualifications),url);
 assert.equal(sanitizePage(url,publicQualifications)?.location,url);
}
assert.equal(new Set(learningGuides.flatMap(g=>g.examples.map(e=>e.id))).size,151);
assert.equal(learningGuideCheckedAt,'2026-11-13');
const joju=learningGuides.find(g=>g.slug==='조주기능사');
assert.ok(joju,'The actually crawled but unindexed qualification needs its own sourced learning guide');
assert.equal(joju.checkedAt,'2026-12-01');
const practicalPages=sitemap.filter(item=>/\/practical\/$/.test(item.url)).length;
assert.equal(sitemap.length,505+learningGuides.length+practicalPages,'Existing URLs (incl. /refund/) + authored learning guides + one practical guide page per practical guide (/cbt/<slug>/practical/)');
assert.ok(practicalPages>=48);
assert.ok(joju.sources.some(s=>s.href.startsWith('https://www.q-net.or.kr/')));
const {AppRouterContext}=await import('next/dist/shared/lib/app-router-context.shared-runtime.js');
const homeModule=loadAnalyticsTs('app/page.tsx');
const home=renderToStaticMarkup(React.createElement(AppRouterContext.Provider,{value:{}},homeModule.default()));
const hub=renderToStaticMarkup(loadAnalyticsTs('app/cbt/page.tsx',{}, {'@/components/question-bank-client':{QuestionBankClient:()=>null}}).default());
// 공부 방법 링크는 첫 화면·문제은행 목록 본문에서 빼고(2026-12-08 사용자 요청) 모든 공개 화면의 바닥글(서버 HTML)에 둔다
const footerLinks=renderToStaticMarkup(loadAnalyticsTs('components/cbt-public-content.tsx').FooterSeoLinks());
assert.ok(footerLinks.includes('aria-label="종목별 학습 안내"'),'Public pages must expose authored guides before client hydration');
for(const guide of learningGuides)assert.ok(footerLinks.includes(`href="${learningGuideHref(guide.slug)}"`),'Public guide discovery must not require NAS or login');
for(const html of [home,hub]) assert.ok(!html.includes('개념부터 복습하기'),'Guide links live in the footer, not in the home or hub body');
for(const guide of learningGuides){
 const review=renderToStaticMarkup(React.createElement(GuideReviewLink,{slug:guide.slug,name:guide.slug}));
 assert.ok(review.includes(`href="${learningGuideHref(guide.slug)}#worked-examples"`),guide.slug);
 const params=Promise.resolve({certSlug:encodeURIComponent(guide.slug)});
 const html=renderToStaticMarkup(await route.default({params}));
 assert.ok(html.includes('id="quick-practice"') && html.includes('#today-practice') && html.includes('#weekly-plan'),guide.slug);
 assert.ok(html.includes('id="worked-examples"') && !html.includes('href="/products/'));
 const structured=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1]));
 const resource=structured.find(item=>item['@type']==='LearningResource');
 assert.equal(resource.url,'https://www.mypassmate.com'+learningGuideHref(guide.slug));
 assert.equal(resource.name,guide.title);
 assert.equal(resource.description,guide.introduction);
 assert.deepEqual(resource.teaches,Array.from(guide.examples,e=>e.concept));
 assert.deepEqual(resource.citation.map(c=>c.url),Array.from(guide.sources,s=>s.href));
 assert.ok(guide.questions.every(q=>html.includes('id="'+q.id+'"')));
 const breadcrumb=structured.find(item=>item['@type']==='BreadcrumbList');
 assert.ok(breadcrumb,'Visible learning-guide navigation needs a machine-readable breadcrumb');
 assert.equal(breadcrumb['@context'],'https://schema.org');
 assert.equal(breadcrumb.itemListElement.length,3);
 assert.deepEqual(Array.from(breadcrumb.itemListElement,item=>item.position),[1,2,3]);
 assert.ok(breadcrumb.itemListElement.every(item=>item['@type']==='ListItem' && item.name && item.item.startsWith('https://www.mypassmate.com/')));
 assert.equal(breadcrumb.itemListElement[0].item,'https://www.mypassmate.com/cbt/');
 assert.equal(breadcrumb.itemListElement[1].item,`https://www.mypassmate.com/cbt/${encodeURIComponent(guide.slug)}/`);
 assert.equal(breadcrumb.itemListElement[2].item,`https://www.mypassmate.com${learningGuideHref(guide.slug)}`);
 assert.equal(breadcrumb.itemListElement[2].name,'학습 안내');
 assert.ok(html.includes(`<h1>${guide.title}</h1>`));
 assert.ok(html.includes('자체 제작'));
 assert.ok(html.includes(guide.checkedAt ?? learningGuideCheckedAt));
 if(guide.slug==='조주기능사'){
  assert.ok(html.includes('56회차') && html.includes('3,337문항'),'Coverage must come from the existing public catalog');
  assert.ok(html.includes('fl oz') && html.includes('ABV'));
  assert.ok(!html.includes('물리 법칙과 신호 처리'),'References must describe this guide, not unrelated physics content');
 }
 assert.ok(html.includes(`/cbt/${encodeURIComponent(guide.slug)}/`),'Guide must lead to its actual practice page');
 assert.equal(guide.examples.length,guide.slug==='무대음향-3급'?4:3);
 assert.ok(html.includes(`개념 풀이 예시 ${guide.examples.length}개`),'Example counts must follow actual authored content');
 assert.ok(guide.questions.length>=2);
 for(const question of guide.questions){
  assert.ok(html.includes(`<h3 id="${question.id}-title">${question.question}</h3>`),'A concise answer must be visible in the initial HTML');
  assert.ok(guide.examples.some(example=>example.id===question.exampleId),'Question must lead to an existing numerical example');
  assert.ok(html.includes(`href="#${question.exampleId}"`));
  assert.ok(question.sourceIds.length && question.sourceIds.every(id=>guide.sources.some(source=>source.id===id)),'Every new conceptual answer needs reviewed references');
 }
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,'Guide anchors must be unique');
 for(const example of guide.examples){
  assert.ok(html.includes(`id="${example.id}"`));
  assert.ok(html.includes(example.answer));
  assert.ok(example.steps.length>=2);
  assert.ok(example.sourceIds.every(id=>guide.sources.some(s=>s.id===id)));
 }
 const meta=await route.generateMetadata({params});
 const image=meta.openGraph.images[0], src=new URL(image.url).pathname;
 assert.ok(image.alt && html.includes(image.alt) && html.includes('src="'+src+'"') && fs.existsSync("public"+src),guide.slug);
 assert.equal(meta.twitter.images[0].url,image.url);
 assert.equal(meta.alternates.canonical,`https://www.mypassmate.com${learningGuideHref(guide.slug)}`);
 assert.equal(sitemap.filter(e=>e.url===meta.alternates.canonical).length,1);
 assert.equal(sitemap.find(e=>e.url===meta.alternates.canonical).lastModified,[guide.checkedAt ?? learningGuideCheckedAt,'2027-01-02'].sort().at(-1),'Study content updates must not rewrite source review dates');
 assert.ok(!/noindex|문제 데이터를 불러오지 못/.test(html));
}
for(const slug of ['missing-guide','jo','산림기능사','%E0%A4%A']){
 await assert.rejects(route.default({params:Promise.resolve({certSlug:slug})}),e=>e.digest==='NEXT_HTTP_ERROR_FALLBACK;404');
}
// Independently recompute the authored examples, including units/ideal-model assumptions.
const expandedChecks={
  light3: [[150*6,"W"], [900/3,"Wh"], [2*60+7-(60+52),"초"]],
  airradio: [[.45*1e3,"kHz"], [3e8/150e6,"m"], [1e6/2e6,"μs"]],
  sound2: [[(17-13.6)/340*1000,"ms"], [340/85,"m"], [200/100,"주기"]],
  books2: [[12+8-5,"만원"], [45+25-18+3,"개"], [(6*100+4*150)/10,"원/개"]],
  hansik: [[680/800*100,"%"], [600/.8,"g"], [1200/8,"g"]],
  rig3: [[4.8-1.2,"m"], [3.6/.3,"초"], [3.6/18,"m/s"]],
  gaspro: [[1200/150,"L"], [10*360/300,"L"], [18*100*400/(200*300),"L"]],
  weldeng: [[40*12,"mm"], [480/160,"분"], [9/15*100,"%"]],
  draftcivil: [[8*500/100,"m"], [8*3*25,"m²"], [24.3-21.8,"m"]],
  penetrant: [[30*20,"cm²"], [18/600*100,"개"], [6/40*100,"%"]],
  marine: [[500/50+1,"개"], [1500*.08/2,"m"], [2.5*240,"m"]],
  measure: [[(19.994-20)*1000,"μm"], [(-6+2+7)/3,"μm"], [.002*7000,"μm"]],
  sound1: [[48000*48/1e6,"Mb/s"], [240/48,"ms"], [288000*300/1e6,"MB"]],
  eleceng: [[1/(1/6+1/3),"Ω"], [12/(4+2),"A"], [Math.round(400/3)/100,"A"]],
  pastry: [[450*.6,"g"], [960/24,"g"], [6/40*100,"%"]],
  gasind: [[(35.4-34.2)*1000,"L"], [1200/20,"L/min"], [60*60/1000,"m³/h"]],
  arch: [[8*3,"m²"], [24-2*1.5*2,"m²"], [Math.ceil(18/.8),"장"]],
  airquality: [[12/3,"mg/m³"], [4*600,"mg/h"], [100*(1-600/2400),"%"]],
  taxone: [[90*20/60,"만원"], [80+40*.5,"개"], [450000/100,"원/개"]],
  chemeng: [[250*.12,"g"], [(200*.1+300*.2)/500*100,"%"], [68/80*100,"%"]],
  weldtech: [[5*3,"mm"], [2000-350*5-15,"mm"], [Math.floor(1000/123),"개"]],
  infoeng: [[24*8,"Mb"], [192/16,"초"], [900/(25*4),"초"]],
  civil: [[6*3,"m²"], [(18+26)*10,"m³"], [440*1.2,"m³"]],
  electech: [[3+6,"μF"], [1/(1/3+1/6),"μF"], [2*5,"μC"]],
  radioeng: [[(150.2-149.8)*1000,"kHz"], [(149.8+150.2)/2,"MHz"], [3e8/150e6,"m"]],
  waterproof: [[6*4,"m²"], [20*.3,"m²"], [1+3*.9,"m"]],
  coffee: [[36/18,"배"], [200*4/5,"g"], [18*15,"g"]],
  weldmaster: [[480-60,"분"], [420/14+420/21,"개"], [4/50*100,"%"]],
  gaseng: [[2/8*100,"%"], [160*.25,"kPa"], [200-150,"kPa"]],
  light2: [[4*3,"m²"], [3600/12,"lx"], [300/4,"lx"]],
  taxtwo: [[88000/1.1,"원"], [15-3,"만원"], [120000*.95,"원"]],
  foodproc: [[10*.3,"kg"], [3/.75,"kg"], [4000/250,"봉지"]],
  survey: [[42+1.35,"m"], [43.35-.85,"m"], [.5*100/25,"%"]],
  gem: [[2.5*.2,"g"], [1.5/2.5*100,"%"], [1.5/6,"ct"]],
  social2: [[65/100*100,"%"], [60/80*100+40/80*100,"%"], [160*500/2000,"명"]],
  fashion: [[Math.ceil(153/20)*20,"cm"], [150*160/10000,"m²"], [1.92/2.4*100,"%"]],
};
const checks={
 gas:[0.75*1000,12*60,6/80*100],garment:[(88+8)/4,30+1.5*2,(120-114)*100/120],
 nail:[36/9*5,(80-28)/80*100,6+3*8],building:[45/1000*100,600*300/1e6,.18*5*3600],
 retail:[25000*.9*.8,3000/15000*100,(2000+4500)/5],bread:[320/500*100,1400/1.75,1200/15],
 auto:[900*20/45,3.14*(8/2)**2*9,450*4/1000],logistics:[180+70-95+5,(180+160)/2,30000*2+500*80],
 sheet:[10+0+20,30/3,[10,0,20].filter(x=>x>=10).length],safety:[8/80*100,(40-30)/40*100,84-72]
};
const values=Object.fromEntries(learningGuides.flatMap(g=>g.examples.map(e=>[e.id,e.result])));
for(const [key,results] of Object.entries(expandedChecks)) results.forEach(([value,unit],i)=>{
 const id=key+"-practice-"+(i+1);
 assert.ok(Math.abs(values[id].value-value)<1e-6,id);
 assert.equal(values[id].unit,unit,id);
});
for(const [subject,numbers] of Object.entries(checks)) numbers.forEach((number,i)=>{
 const id=subject+"-practice-"+(i+1);assert.ok(Math.abs(values[id].value-number)<0.00001,id);
});
for(const [id,value,unit] of [
 ['electric-ohm',120/20,'A'],['electric-parallel',1/(1/12+1/6),'Ω'],['electric-energy',(230**2/46)/1000*0.5,'kWh'],
 ['forklift-hydraulic',120*(10/2),'N'],['forklift-moment',100*2,'N·m'],['forklift-work',(1000*0.2)/5,'W'],
 ['audio-level',20*Math.log10(3),'dB'],['audio-sampling',48000-30000,'Hz'],['audio-delay',10.29/343*1000,'ms'],
 ['audio-reference-voltage',0.775*10**(4/20),'V RMS'],
 ['joju-ratio',120*2/(2+1+1),'mL'],['joju-fluid-ounce',2*29.57,'mL'],['joju-abv',(60*0.40)/(60+90)*100,'% vol'],
]){assert.ok(Math.abs(values[id].value-value)<0.01,`${id}: independently checked value`);assert.equal(values[id].unit,unit);}
const enabledRoute=products=>loadAnalyticsTs('app/cbt/[certSlug]/guide/page.tsx',{},{
 '@/lib/store-availability':{STORE_ENABLED:true}, '@/lib/products':{getProducts:products}
});
const family=enabledRoute(async()=>[{code:'PM-C2',slug:'test-core'}]);
const renderGuide=async (page,certSlug)=>renderToStaticMarkup(await page.default({params:Promise.resolve({certSlug})}));
assert.ok((await renderGuide(family,'컴퓨터활용능력-2급')).includes('href="/products/test-core/"'));
assert.ok(!(await renderGuide(family,'무대음향-3급')).includes('/products/test-core/'));
assert.ok(!(await renderGuide(family,'전기기사')).includes('/products/test-core/'));
assert.ok((await renderGuide(enabledRoute(async()=>{throw Error('offline')}),'컴퓨터활용능력-2급')).includes('id="worked-examples"'));
console.log('Public learning guides PASS: 50 cold-rendered guides, 151 examples, sourced question anchors, per-guide review dates, home/hub discovery, canonical/sitemap, real404 and numerical/unit checks');
