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
