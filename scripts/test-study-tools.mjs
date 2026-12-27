import assert from "node:assert/strict";
import { loadAnalyticsTs } from "./helpers/load-analytics-ts.mjs";
const { welfare, welfareResult, examNotice, koreanDay, dailySet, calculate, tools }=loadAnalyticsTs("lib/study-tools.ts");
assert.equal(welfareResult(["20","30","70"]).needed,0);
assert.equal(welfareResult(["19","51","50"]).needed,1);
assert.equal(welfareResult(["50","29","29"]).needed,12);
assert.equal(welfareResult(["0","0","0"]).needed,120);
for(const v of ["51","-1","1.1","", "NaN"]) assert.equal(welfareResult([v,"50","50"]),null);
assert.equal(koreanDay(Date.parse("2027-01-15T15:00Z")),"2027-01-16");
assert.match(examNotice("2027-01-07"),/추가접수/);
assert.match(examNotice("2027-01-09"),/D-7/);
assert.match(examNotice("2027-01-15"),/내일/);
assert.equal(examNotice("2027-01-17"),"");
const pool=Array.from({length:120},(_,i)=>({id:"item"+i,certId:"f"+(1+i%6)}));
for(const section of [0,1,2,3]){
  const get=p=>dailySet(p,welfare,"2027-01-03",section);
  const a=get(pool);
  assert.equal(new Set(a.ids).size,10);
  assert.equal(a.fragment,get(pool.slice().reverse()).fragment);
  assert.equal(JSON.stringify(a.ids),JSON.stringify(get(pool.slice().reverse()).ids));
  assert.ok(a.ids.every(id=>{const code=pool.find(q=>q.id===id).certId;return section?code==="f"+section:/^f[123]$/.test(code);}));
  assert.match(a.fragment,/^#daily=2027-01-03\.[0-3]\.[a-z0-9]+$/);
}
assert.equal(dailySet(pool,welfare,"2027-02-30",1),null);
assert.equal(dailySet(pool,"여성복기능사","2027-01-01",2),null);
for(const [t,x] of [[tools.light,200],[tools.heat,2.01],[tools.electric,2],[tools.sound,50],[tools.cloth,92/0.95]]) assert.ok(Math.abs(calculate(t,t.defaults)-x)<1e-8);
assert.equal(calculate(tools.cloth,["12","100","1"]),null);
assert.equal(calculate(tools.sound,["17","0"]),null);
console.log("Study tools: threshold, KST, sampling, link and calculation checks passed");