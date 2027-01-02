import assert from 'node:assert/strict';

export const canonicalOrigin='https://www.mypassmate.com';
export const priorityPaths=['/','/cbt/',...['전기기능사','지게차운전기능사',...['무대음향','무대기계','무대조명'].flatMap(field=>[1,2,3].map(grade=>`${field}-${grade}급`))].map(slug=>`/cbt/${encodeURIComponent(slug)}/`)];
const decode=value=>value.replace(/&amp;/gi,'&').replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,'<').replace(/&gt;/gi,'>');
const attributes=tag=>Object.fromEntries([...tag.matchAll(/([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1].toLowerCase(),decode(m[2]??m[3]??m[4])]));
const headOf=html=>{const m=html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);assert.ok(m,'Response has no head');return m[1];};
const metas=head=>[...head.matchAll(/<meta\b[^>]*>/gi)].map(m=>attributes(m[0]));
export function expectedMetadata(path){
  if(path==='/')return {title:'무료 CBT 문제은행 | 자격증 필기 기출문제 풀기 · 패스메이트 PASSMATE',description:'패스메이트에서 자격증과 공무원 시험 기출문제를 무료로 풀어보세요. 오늘의 문제와 회차별 모의시험을 풀고 오답을 복습하세요. 7일 학습표를 기기에 저장해 공부를 이어갈 수 있습니다.'};
  if(path==='/cbt/')return {title:'CBT 문제은행 종목 찾기 | 자격증·공무원 기출문제 · PASSMATE',description:'기능사·기사·산업기사·기능장과 공무원 시험 기출문제를 종목별로 찾아보세요. 종목명이나 초성으로 검색하고, 원하는 회차를 선택하거나 매일 바뀌는 문제를 무료로 풀고 7일 학습표로 복습하세요.'};
  assert.ok(priorityPaths.includes(path),'Metadata expectation is not approved for this path');
  const slug=decodeURIComponent(path.split('/')[2]),name=slug.replace(/-([123]급)$/,' $1');
  // Keep explicit expectations for the search pages with tailored titles.
  const focused = {
    "전기기능사": ["전기기능사 필기 기출문제 3,420제 · 무료 CBT와 옴의 법칙 계산기", "회차별 전기기능사 기출문제와 오늘의 문제를 풀어 보세요. 전압과 저항으로 전류를 구하고 틀린 문제를 복습합니다."],
    "지게차운전기능사": ["지게차운전기능사 필기 기출문제 1,920제 · 무료 CBT와 실기 코스", "회차별 필기 문제를 풀고 틀린 문제만 다시 연습하세요. 유압 계산 연습과 실기 코스 모의연습도 연결됩니다."],
    "무대음향-3급": ["무대음향 3급 기출문제 1,915제 · 스피커 지연 시간 계산기", "무대음향 3급 2008–2026년 필기 기출문제를 연도별로 풀어 보세요. 스피커 지연 시간을 계산하고 dBu와 dBV의 차이를 예제로 확인할 수 있습니다."],
    "무대조명-3급": ["무대조명 3급 기출문제 1,915제 · 조도 계산과 무료 CBT", "거리별 조도 계산 예제를 풀고 무대조명 3급 기출문제로 연습하세요. 7일 학습표를 기기에 저장할 수 있습니다."],
  }[slug];
  if (focused) return {title:focused[0]+" | PASSMATE",description:focused[1]};
  return {title:`${name} 기출문제·CBT 문제은행 | PASSMATE`,description:`${name} 2008–2026년 기출문제 19회차 · 1,915문항. 회차를 골라 무료로 풀고, CBT 모의시험과 오답노트로 복습하세요.`};
}
export function verifyMetadata(html,canonical){
  const head=headOf(html), titles=[...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
  assert.equal(titles.length,1,'Expected exactly one title in head');
  const title=decode(titles[0][1]).trim();assert.ok(title.includes('PASSMATE'),'Expected PASSMATE page title');
  const descriptions=metas(head).filter(m=>m.name?.toLowerCase()==='description');
  assert.equal(descriptions.length,1,'Expected one description in head');assert.ok(descriptions[0].content?.trim(),'Description is empty');
  const canonicals=[...head.matchAll(/<link\b[^>]*>/gi)].map(m=>attributes(m[0])).filter(m=>m.rel?.toLowerCase()==='canonical');
  assert.equal(canonicals.length,1,'Expected one canonical in head');
  assert.equal(new URL(canonicals[0].href).href,new URL(canonical).href,'Wrong canonical URL');
  const expected=expectedMetadata(new URL(canonical).pathname);
  assert.equal(title,expected.title,'Wrong page-specific title');
  assert.equal(descriptions[0].content,expected.description,'Wrong page-specific description');
  assert.ok(!metas(head).some(m=>m.name?.toLowerCase()==='robots'&&/\bnoindex\b/i.test(m.content??'')),'Public page is noindex');
  return {title,description:descriptions[0].content,canonical:canonicals[0].href};
}
export function verifyNoIndex(html){assert.ok(metas(headOf(html)).some(m=>m.name?.toLowerCase()==='robots'&&/\bnoindex\b/i.test(m.content??'')),'Private page must remain noindex');}
export function extractAssets(html,base){
  const origin=new URL(base).origin, found=new Set();
  // Include chunks referenced by streamed Flight imports, not just script elements.
  for(const m of html.matchAll(/((?:\/_next\/)?static\/[^"'\s<>\\]+?\.(?:js|css))(?:\?[^"'\s<>\\]*)?/g)){
    const path=m[0].startsWith('/_next/')?m[0]:`/_next/${m[0]}`;
    found.add(new URL(decode(path),origin).href);
  }
  return [...found];
}
export function verifyAsset({url,status,mimeType,body}){
  assert.ok((status>=200&&status<300)||status===304,`${url}: HTTP ${status}`);
  const css=new URL(url).pathname.endsWith('.css');
  assert.ok(css?/^text\/css(?:;|$)/i.test(mimeType??''):/^(?:application|text)\/(?:javascript|x-javascript|ecmascript)(?:;|$)/i.test(mimeType??''),`${url}: wrong content type ${mimeType}`);
  assert.equal(typeof body,'string',`${url}: missing captured response body`);
  assert.ok(!/^\s*(?:<!doctype html|<html)/i.test(body),`${url}: HTML returned as asset`);
}
export function verifyNetworkLog(log){
  const origin=new URL(log.origin).origin, paths=new Set();let resources=0;
  for(const page of log.pages??[]){
    const url=new URL(page.url);assert.equal(url.origin,origin,'Wrong page origin');
    assert.equal(page.documentStatus,200,`${url.pathname}: document is not 200`);paths.add(url.pathname);
    const assets=(page.resources??[]).filter(r=>new URL(r.url).origin===origin&&['Script','Stylesheet'].includes(r.type));
    assert.ok(assets.some(r=>r.type==='Script')&&assets.some(r=>r.type==='Stylesheet'),`${url.pathname}: missing observed scripts/styles`);
    for(const r of assets){assert.ok(r.fromDiskCache===false&&r.fromServiceWorker===false,`${r.url}: explicit fresh browser cache flags required`);verifyAsset(r);resources++;}
  }
  for(const path of priorityPaths)assert.ok(paths.has(path),`Missing page coverage: ${path}`);
  return {pages:paths.size,resources};
}
export async function fetchHtml(url,userAgent){
  const response=await fetch(url,{headers:{'User-Agent':userAgent},signal:AbortSignal.timeout(30000),redirect:'error'});
  assert.equal(response.status,200,`${url}: HTTP ${response.status}`);
  assert.match(response.headers.get('content-type')??'',/text\/html/i,`${url}: not HTML`);
  return response.text();
}
