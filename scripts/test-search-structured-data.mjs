import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

// 홈: 검색 결과의 사이트 이름(PASSMATE)을 알려 주는 WebSite 구조화 데이터
const seo = read("lib/seo.ts");
assert.match(seo, /"@type": "WebSite"/, "home needs WebSite structured data for the site name");
assert.match(seo, /name: "PASSMATE"/);
assert.match(seo, /url: `\$\{SITE_URL\}\/`/, "WebSite url must be the canonical home URL");
assert.match(read("app/page.tsx"), /jsonLdText\(websiteJsonLd\)/, "home page must render the WebSite JSON-LD");
// 종목 페이지: CBT 문제은행 > 종목 경로
const cert = read("app/cbt/[certSlug]/page.tsx");
assert.match(cert, /breadcrumbJsonLd\(\[\{ name: "CBT 문제은행", path: "\/cbt\/" \}, \{ name: qualification\.title, path: qualificationHref\(qualification\.slug\) \}\]\)/, "qualification pages need a breadcrumb that ends at their own canonical URL");
assert.match(cert, /type="application\/ld\+json"/);
assert.match(seo, /replace\(\/<\/g, "\\\\u003c"\)/, "JSON-LD text must escape < so page text cannot close the script tag");

// IndexNow: 공개 키 파일과 스크립트의 키가 같아야 하고, 스크립트는 기본으로 아무것도 보내지 않는다
const { INDEXNOW_KEY, KEY_LOCATION, payload } = await import("./indexnow-submit.mjs");
assert.match(INDEXNOW_KEY, /^[0-9a-f]{32}$/);
assert.equal(fs.readFileSync(path.join(root, "public", `${INDEXNOW_KEY}.txt`), "utf8").trim(), INDEXNOW_KEY, "the key file must hold exactly the key");
assert.equal(KEY_LOCATION, `https://www.mypassmate.com/${INDEXNOW_KEY}.txt`);
const body = payload(["https://www.mypassmate.com/cbt/", "https://www.mypassmate.com/cbt/", "https://evil.example/x"]);
assert.deepEqual(body.urlList, ["https://www.mypassmate.com/cbt/"], "only this site's URLs, once each");
assert.match(read("scripts/indexnow-submit.mjs"), /const send = args\.includes\("--send"\)/, "sending must need an explicit --send");
console.log("search structured data and IndexNow checks passed");

const {main}=await import("./indexnow-submit.mjs");
const url="https://www.mypassmate.com/cbt/물류관리사/guide/";
const calls=[];
const fixture=async (u,options)=>{calls.push(u);return new Response(u===KEY_LOCATION?INDEXNOW_KEY:url,{status:options.method==="POST"?202:200})};
await main([url],fixture);
await assert.rejects(main(["--send"],fixture));
for(const path of ["account/","admin/","cbt/bookmarks/","cbt/전기기사/exam/","cbt/?q=x","cbt/전기기사/#mock","cbt/전기기사%2Fexam/"])
  await assert.rejects(main(["--send","https://www.mypassmate.com/"+path],fixture));
assert.equal(calls.length,0);
await main([url,"--send"],fixture);
assert.equal(calls.length,3);
assert.equal(calls[2],"https://api.indexnow.org/indexnow");

const {execFileSync}=await import("node:child_process");
const run=(entry,args=[])=>execFileSync(process.execPath,[path.resolve(root,"scripts",entry),...args],{encoding:"utf8"});
assert.match(run("indexnow-submit.mjs",[url]),/1개 미리보기/);
const release=JSON.parse(read("data/indexnow-release.json"));
if(release.length) assert.ok(run("indexnow-release.mjs").includes(release.length+"개 미리보기"));

let submitted=0;
const challenge=async(_url,options)=> {
  if (options.method==="POST") { submitted++;return new Response(null,{status:200}); }
  return new Response(null,{status:429,headers:{"x-vercel-mitigated":"challenge"}});
};
await assert.rejects(main([url,"--send"],challenge),/429/);
await assert.rejects(main([url,"--send"],challenge,()=> "wrong key"),/인증 파일/);
await assert.rejects(main([url,"--send"],challenge,u=>u===KEY_LOCATION?INDEXNOW_KEY:"https://www.mypassmate.com/"),/사이트맵/);
await assert.rejects(main([url,"--send"],async()=>new Response(null,{status:429}),()=>url),/429/);
assert.equal(submitted,0);
await main([url,"--send"],challenge,u=>u===KEY_LOCATION?INDEXNOW_KEY:url);
assert.equal(submitted,1);
const {loadAnalyticsTs}=await import("./helpers/load-analytics-ts.mjs");
const canonical=new Set(loadAnalyticsTs("app/sitemap.ts").default().map(item=>decodeURIComponent(new URL(item.url).pathname)));
for(const p of release) assert.ok(canonical.has(p),"Release URL outside public sitemap: "+p);
