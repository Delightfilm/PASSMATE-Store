import test from 'node:test';
import assert from 'node:assert/strict';
import {analytics,sourceGroup,channelTotals,searchReport,health,monthly} from '../supabase/functions/admin-operations/report.mjs';

test('calendar-month pace uses closed days only and never rolls into another month',()=>{
  assert.equal(monthly('2026-12-01',null),null);
  const estimate=(today,views,closed,complete=true)=>monthly(today,{views,closed,complete});
  assert.equal(estimate('2026-12-01',132,null).forecast,null);
  assert.equal(estimate('2026-12-02',1520,1500).due,20);
  assert.equal(estimate('2026-12-30',3447,2914).due,null);
  assert.equal(estimate('2026-12-30',3447,2914).forecast,3547);
  assert.equal(estimate('2026-12-30',30200,23000).remaining,0);
  assert.equal(estimate('2026-12-30',30000,23000).due,null);
  assert.equal(estimate('2028-02-29',29000,28000).due,null);
  assert.equal(estimate('2026-12-30',29900,28000,false).forecast,null);
});
test('separate social and organic sources, no raw referring domains leave server',()=>{
  const domains=['naver_blog / blog','m.blog.naver.com / referral','l.instagram.com / referral','youtube / social','youtu.be / referral','naver / organic','chatgpt.com / referral','host.invalid / referral','notyoutube.com / social'];
  assert.deepEqual(domains.map(sourceGroup),['blog','blog','instagram','youtube','youtube','organic','chatgpt','other','other']);
  const channels=channelTotals({rows:domains.map(value=>({dimensionValues:[{value}],metricValues:[{value:'1'},{value:'2'}]}))});
  assert.equal(channels.totals.youtube.views,4);
  assert.equal(channels.totals.instagram.sessions,1);
  assert.ok(!JSON.stringify(channels).includes('invalid'));
  assert.equal(channelTotals({}),null);
});
test('returning share uses unique total, missing sample does not become zero',async()=>{
  const answer=await analytics({runReport:async body=>({rows:[{metricValues:[{value:body.dimensionFilter.andGroup?'7':'9'}]}]})},'a','b');
  assert.deepEqual(answer.audience,{total:9,repeat:7});assert.equal(answer.channels,null);
  const empty=await analytics({runReport:async()=>({})},'a','b');
  assert.equal(empty.audience,null);
});
test('search totals come from property, use Pacific dates and omit sensitive query shapes',async()=>{
  const data=await searchReport(async body=>body.dimensions?{rows:['시험 문제','a@b.com','010-1234-5678'].map(q=>({keys:[q],clicks:3,impressions:5}))}:{rows:[{clicks:16,impressions:90}]},new Date('2026-12-30T01:00:00Z'),7);
  assert.equal(data.end,'2026-12-26');assert.equal(data.start,'2026-12-20');
  assert.equal(data.rows.length,1);assert.equal(data.clicks,16);
});
test('NAS checks reject version drift, HTTP errors and unusable content',async()=>{
  const res=await health(async url=>url.includes('ai-cache')?new Response(null,{status:502}):Response.json(url.endsWith('catalog.json')?{schemaVersion:'passmate.question-bank.catalog.v1',releaseId:'a',totals:{questions:88}}:{status:'ok',releaseId:'b'}));
  assert.deepEqual(res.map(v=>v.state),['ok','mismatch','HTTP 502']);
  assert.deepEqual((await health(async()=>Response.json({}))).map(v=>v.state),['invalid','invalid','invalid']);
});
