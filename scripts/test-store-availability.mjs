import fs from "node:fs";
import assert from "node:assert/strict";
import { loadAnalyticsTs } from "./helpers/load-analytics-ts.mjs";
import { createRequire } from "node:module";
import ts from "typescript";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
const require = createRequire(import.meta.url);
const react = require("react");
const root = new URL("../", import.meta.url);
const read = file => fs.readFileSync(new URL(file, root), "utf8");
assert.match(read("lib/store-availability.ts"), /export const STORE_ENABLED = (?:true|false);/);
const opening = loadAnalyticsTs("components/store-opening.tsx", {}, {"./store-opening.css": {}});
const {noteMatches} = loadAnalyticsTs("components/note-filter.tsx");
assert.ok(noteMatches("DIAT 정보통신AI상식","diat 정보통신 ai"));
assert.ok(noteMatches("미용사(일반)","미용사 일반"));
assert.ok(noteMatches("RFID-GL","rfid gl"));
assert.equal(noteMatches("전산회계 1급","전산회계2급"),false);
function load(file, enabled, calls, showOpening = false) {
  const exports = {}, product = { slug:"qa-core", code:"PM-C2", title:"QA", year:2027, description:"QA" };
  const component = ({children}) => React.createElement("div", null, children);
  const imports = {
    "react":react,"react/jsx-runtime":require("react/jsx-runtime"),
    "next/link":{default:({children,href,...props})=>React.createElement("a",{href,...props},children)},
    "next/script":{default:props=>React.createElement("script",props)},
    "next/navigation":{notFound:()=>{throw Error("unexpected_not_found");}},
    "@/lib/seo":loadAnalyticsTs("lib/seo.ts"),
    "@/lib/store-availability":{STORE_ENABLED:enabled, OPENING_CATALOG_ENABLED:showOpening},
    "@/components/store-opening":opening,
    "@/components/store-unavailable":{StoreUnavailable:()=>React.createElement("h1",null,"스토어는 준비중이에요!")},
    "@/lib/products":{getProducts:async()=>{calls.catalog++;return[product];},getProduct:async()=>{calls.catalog++;return product;}},
    "@/lib/server-product-prices":{getServerProductPrices:async()=>{calls.prices++;return{};}},
    "@/lib/cart":{getPackageSlug:slug=>slug},
    "@/lib/product-display":{getCoreProductTitle:s=>s,getCustomerCopy:s=>s},
    "@/components/home-products":{HomeProducts:component},"@/components/product-card":{ProductCard:component},
    "@/components/product-gallery":{ProductGallery:component},"@/components/product-purchase-options":{ProductPurchaseOptions:component},
    "@/components/scroll-reveal":{ScrollReveal:component},"@/components/product-section-nav":{ProductSectionNav:component},
    "@/components/product-thumbnail":{coverTitleLines:t=>[t]},"@/lib/product-previews":{getProductPreviews:()=>[]},
    "@/components/cart-client":{CartClient:component},"@/components/checkout-client":{CheckoutClient:component},
  };
  const code=ts.transpileModule(read(file),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
  Function("require","exports",code)(name=>{assert.ok(name in imports,`Unmapped presentation dependency ${name}`);return imports[name];},exports);
  return exports;
}
// Match next.config.ts when rendering next/link outside Next.
process.env.__NEXT_TRAILING_SLASH = "true";
const { StoreUnavailable } = loadAnalyticsTs("components/store-unavailable.tsx");
const preview = renderToStaticMarkup(React.createElement(StoreUnavailable));
assert.match(preview, /판매 준비 중/);
assert.match(preview, /핵심노트/);
assert.match(preview, /완성패키지/);
assert.equal((preview.match(/scope="row"/g) || []).length, 5);
for (const href of ["/library/", "/cbt/", "/practical/"]) assert.ok(preview.includes('href="' + href + '"'));
assert.doesNotMatch(preview, /portone|장바구니|구매하기|href="\/(?:cart|checkout|products)/);
const pages=["app/store/page.tsx","app/products/page.tsx","app/products/[slug]/page.tsx","app/cart/page.tsx","app/checkout/page.tsx"];
for(const enabled of[false,true])for(const file of pages){
  const calls={catalog:0,prices:0},page=load(file,enabled,calls);
  const html=renderToStaticMarkup(await page.default({params:Promise.resolve({slug:"qa-core"})}));
  if(!enabled){assert.match(html,/스토어는 준비중이에요!/);assert.deepEqual(calls,{catalog:0,prices:0});assert.doesNotMatch(html,/portone|장바구니/);}
  else{assert.doesNotMatch(html,/스토어는 준비중이에요!/);if(file.includes("products")||file.includes("store/"))assert.ok(calls.catalog>0&&calls.prices>0,"Reopening restores the existing catalog and price path");if(file.includes("checkout"))assert.match(html,/https:\/\/cdn.portone.io\/v2\/browser-sdk.js/);}
  if(page.generateMetadata){const before=calls.catalog;const meta=await page.generateMetadata({params:Promise.resolve({slug:"qa-core"})});if(enabled)assert.equal(meta.alternates.canonical,"https://www.mypassmate.com/products/qa-core/");else assert.equal(meta.robots.index,false);assert.equal(calls.catalog-before,enabled?1:0);}
}
const approved = [
  "iz","ja","jc","s2","dk","df","gk","pf","cev","gx",
  "h1","ga","mc","k1","j5","he","r2","fb","cew","dp",
  "c8","c7","d2","h2","g9","jv","cco","cgv","jd","je",
  "cgr","c4","vv","e6","du","cau","fa","k4","jm","cag",
  "g5","ccr","q6","caw","kt","d8","cex","nb","kw","cdr",
  "cgs","ea","e4","dv","ex","official-stage-lighting-1","j1","bf","caf","cca",
  "c9","cgq","j3","j6","kk","w6","w5","w4","jf","jn",
  "rw","ccs","official-stage-lighting-2","official-stage-lighting-3","f1","f2","f3","hh","hi","mn",
  "cab","b7","ki","cgf","pe","pi","cds","hx","cgg",
  "ht","cge","cci","pd","ph","b4","ceu","mu","hs",
  "cea","eu","cgc","vn","ccm","cat","cgj","cgi","cgh",
  "hm","ccf","hr","pg","ez","hj","fd","cap","eh"
].map(id => "note-" + id);
const notes = JSON.parse(read("lib/store-opening.json"));
const samples = JSON.parse(read("data/opening-samples.json"));
assert.deepEqual(Object.keys(samples).sort(), [...approved].sort());
assert.deepEqual(notes.map(note => note.slug).sort(), [...approved].sort());
assert.equal(notes.flatMap(note => note.pages).reduce((s,n) => s+n, 0), 9418);
for (const note of notes) {
  const sample = samples[note.slug];
  assert.match(sample.version, /^[0-9]{4}-v[0-9.]+-p5-[a-f0-9]{12}$/);
  assert.equal(sample.pages.length, 5);
  assert.equal(new Set(sample.pages.slice(0,3)).size, 3);
  sample.pages.forEach((n,i) => assert.ok(Number.isInteger(n) && n >= 3 && n <= note.pages[Math.max(0,i-2)]));
  assert.equal(note.price, 5900);
  assert.equal(note.pages.length, 3);
  assert.deepEqual(Object.keys(note).sort(), ["name","notice","pages","price","slug","topics","units"]);
}
for (const file of pages) {
  const calls = {catalog:0,prices:0};
  const page = load(file,false,calls,true);
  const testSlugs = file.includes("[slug]") ? [...approved,"computer-literacy-2","computer-literacy-2-pass","note-da","not-a-note","constructor"] : [approved[0]];
  for (const slug of testSlugs) {
    const props = {params: Promise.resolve({slug})};
    const html = renderToStaticMarkup(await page.default(props));
    assert.doesNotMatch(html,/portone|구매하기|장바구니|href="\/(?:cart|checkout)|\.pdf|master_key|supabase/i);
    if (file.includes("[slug]")) {
      const note = notes.find(n => n.slug === slug);
      const meta = await page.generateMetadata(props);
      if (note) {
        assert.equal(meta.alternates.canonical, "https://www.mypassmate.com/products/"+slug+"/");
        assert.ok(html.includes(note.name) && html.includes(note.notice) && html.includes(note.topics));
        assert.match(html,/아직 결제할 수 없습니다/);
        assert.match(html,/본문 미리보기/);
        assert.match(html,/크게 보기/);
        assert.equal((html.match(/aria-pressed=/g) || []).length, 5);
        const base = "/store-previews/PM-" + slug.slice(5).toUpperCase() + "/" + samples[slug].version + "/";
        const images = [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);
        assert.equal(new Set(images).size,5);
        for(let i=1; i<=5; i++) assert.ok(images.some(url=>url.endsWith(base+"0"+i+".webp")));
        assert.match(html,/5,900원/);
        for (const count of note.pages) assert.ok(html.includes(">"+count+"쪽<"));
      } else {
        assert.equal(meta.robots.index,false);
        assert.match(html,/스토어는 준비중이에요!/);
        assert.doesNotMatch(html,/store-previews|note-sampler/);
      }
    } else if (file.includes("/cart/") || file.includes("/checkout/")) {
      assert.match(html,/스토어는 준비중이에요!/);
    } else {
      assert.equal(page.metadata.alternates.canonical,"https://www.mypassmate.com/store/");
      assert.match(html,/판매 준비 중/);
      assert.doesNotMatch(html,/store-previews|note-sampler/);
      assert.deepEqual([...html.matchAll(/href="\/products\/([^/]+)\/"/g)].map(m => m[1]).sort(), [...approved].sort());
    }
    assert.deepEqual(calls,{catalog:0,prices:0});
  }
}
assert.match(read("components/site-header.tsx"),/STORE_ENABLED && <Link/);
assert.match(read("components/auth-nav.tsx"),/STORE_ENABLED && service === "passmate"/);
assert.match(read("components/learning-home.tsx"),/STORE_ENABLED && <Link/);
assert.doesNotMatch(read("app/checkout/complete/page.tsx")+read("app/library/page.tsx"),/STORE_ENABLED|StoreUnavailable/);
console.log("Store availability PASS: closed pages/read-free metadata, reversible catalog/prices/SDK, preserved library and payment completion");
