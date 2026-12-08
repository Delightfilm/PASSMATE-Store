import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const canon=v=>JSON.stringify(v,(k,x)=>x&&typeof x==="object"&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(key=>[key,x[key]])):x);
const same=(a,b,msg)=>assert.equal(canon(a),canon(b),msg);
const m=loadAnalyticsTs('lib/practical/record-merge.ts');

// ---------- 키: 계정에 올리는 것만 ----------
for(const key of ['passmate:practical:bake:stats','passmate:practical:forklift:runs','passmate:practical:written:화약취급기능사:runs','passmate:practical:written:전산회계 2급:runs','passmate.practical.phonetic.v1'])
  assert.ok(m.isPracticalRecordKey(key),key);
for(const key of ['passmate:practical:electric:tip2','passmate:practical:forklift:view','passmate:practical:electric:save:t1:practice','passmate:cbt:store','passmate:practical:written:a:b:runs','',`passmate:practical:written:${'가'.repeat(81)}:runs`])
  assert.ok(!m.isPracticalRecordKey(key),`올리지 않음: ${key}`);

// ---------- 최근 기록: 시각으로 합치고 최신순·개수 제한 ----------
const run=(at,percent)=>({at,mode:'practice',percent});
const merged=m.mergePracticalRecord('passmate:practical:written:x:runs',[run('2026-12-08T03:00:00Z',80),run('2026-12-08T01:00:00Z',50)],[run('2026-12-08T02:00:00Z',70),run('2026-12-08T01:00:00Z',50)]);
same(merged.map(r=>r.percent),[80,70,50],'같은 시각은 한 번, 최신순');
const many=Array.from({length:40},(_,i)=>run(new Date(Date.UTC(2026,11,1,0,i)).toISOString(),i));
assert.equal(m.mergePracticalRecord('passmate:practical:written:x:runs',many.slice(0,25),many.slice(15)).length,20);
assert.equal(m.mergePracticalRecord('passmate:practical:forklift:runs',many.slice(0,25),many.slice(15)).length,30,'지게차는 30개');
assert.equal(m.mergePracticalRecord('passmate:practical:forklift:runs',many,[])[0].percent,39);

// ---------- 누적 통계: 더하지 않고 큰 값·합집합 ----------
const statsKey='passmate:practical:sheet:stats';
same(m.mergePracticalRecord(statsKey,{'2급':{tried:5,correct:3,best:3,solved:['a','b']}},{'2급':{tried:4,correct:4,best:2,solved:['b','c']},'1급':{tried:1,correct:0,best:0,solved:[]}}),
  {'2급':{tried:5,correct:4,best:3,solved:['a','b','c']},'1급':{tried:1,correct:0,best:0,solved:[]}});
same(m.mergePracticalRecord('passmate:practical:cnc:stats',{t1:{tried:1,correct:0,solved:false}},{t1:{tried:1,correct:1,solved:true}}),{t1:{tried:1,correct:1,solved:true}});
same(m.mergePracticalRecord('passmate.practical.phonetic.v1',{send:{rounds:2,total:20,correct:15,best:9}},{cards:{seen:10,known:4}}),{cards:{seen:10,known:4},send:{rounds:2,total:20,correct:15,best:9}});
const unchanged={a:{tried:1,correct:1,best:1}};
assert.ok(m.sameRecord(m.mergePracticalRecord(statsKey,unchanged,unchanged),unchanged),'같으면 그대로 (다시 올리지 않음)');

// ---------- 한쪽만 있거나 깨진 값 ----------
same(m.mergePracticalRecord(statsKey,undefined,{a:{tried:1}}),{a:{tried:1}});
same(m.mergePracticalRecord(statsKey,'깨짐',{a:{tried:1}}),{a:{tried:1}});
assert.equal(m.mergePracticalRecord(statsKey,null,null),undefined);
same(m.mergePracticalRecord('passmate:practical:measure:runs',{bad:true},[run('2026-12-08T00:00:00Z',1)]).length,1);

// ---------- DB 규칙: 본인 행만, 키·크기·개수 제한 ----------
const sql=read('supabase/migrations/20261208120000_practical_records.sql');
assert.match(sql,/enable row level security/);
assert.match(sql,/revoke all on public\.practical_records from anon, authenticated/);
for(const action of ['select','insert','update','delete']) assert.match(sql,new RegExp(`for ${action} to authenticated[^;]*auth\\.uid\\(\\)\\) = user_id`),`${action} 정책`);
assert.match(sql,/on delete cascade/,'계정을 지우면 기록도 지운다');
assert.match(sql,/pg_column_size\(value\) <= 65536/);
assert.match(sql,/>= 200/);
assert.ok(sql.includes("'^passmate:practical:[a-z]+:(runs|stats)$'")&&sql.includes("'^passmate:practical:written:[^:]{1,80}:runs$'")&&sql.includes("'passmate.practical.phonetic.v1'"),'DB 키 검사가 코드와 같다');
assert.doesNotMatch(sql,/\b(drop table|alter table public\.(?!practical_records))/i,'다른 표를 바꾸지 않는다');

// ---------- 화면 연결 ----------
const events=read('lib/practical/record-events.ts');
assert.doesNotMatch(events,/import[^;]*supabase/i,'연습 화면 번들에 Supabase를 넣지 않는다');
const ui=read('components/practical/practical-ui.tsx');
assert.match(ui,/import\("@\/lib\/practical\/account-sync"\)/,'동기화 코드는 필요할 때만 불러온다');
assert.doesNotMatch(ui,/from "@\/lib\/practical\/account-sync"/);
for(const tab of fs.readdirSync(new URL('../components/practical/',import.meta.url)).filter(f=>/-tab\.tsx$/.test(f)))
  assert.doesNotMatch(read(`components/practical/${tab}`),/import[^;]*(account-sync|supabase)/,`${tab}: 탭 번들 가볍게`);
assert.match(read('app/cbt/[certSlug]/practical/layout.tsx'),/<PracticalAccountSync \/>/,'연습 화면 전체에서 동기화');
const writers={'bake-practice':'BAKE_STATS_KEY','cnc-practice':'CNC_STATS_KEY','journal-practice':'JOURNAL_STATS_KEY','listen-practice':'LISTEN_STATS_KEY','phonetic-practice':'PHONETIC_STATS_KEY','projection-practice':'PROJECTION_STATS_KEY','sheet-practice':'SHEET_STATS_KEY','measure-practice':'MEASURE_RUNS_KEY','forklift-simulator':'RUNS_KEY','written-practice':'writtenRunsKey(slug)','electric-wiring':'RUNS_KEY'};
for(const [file,key] of Object.entries(writers)){
  const src=read(`components/practical/${file}.tsx`);
  const line=src.split(/\r?\n/).find(l=>l.includes(`localStorage.setItem(${key}`));
  assert.ok(line&&line.includes('notePracticalWrite()'),`${file}: 저장 뒤 계정에 알림`);
}
for(const file of ['bake-practice','cnc-practice','journal-practice','listen-practice','phonetic-practice','projection-practice','sheet-practice'])
  assert.match(read(`components/practical/${file}.tsx`),/usePracticalSynced\(\(\) => setStats\(readStats\(\)\)\)/,`${file}: 계정 기록을 합친 뒤 다시 읽음`);
const sync=read('lib/practical/account-sync.ts');
assert.match(sync,/getSession\(\)/);
assert.match(sync,/onConflict: "user_id,record_key"/);
assert.ok(sync.includes('.catch((): PracticalAccountState => "unavailable")'),'동기화 실패가 화면을 막지 않는다');
assert.ok(ui.includes('state === "unavailable") return null'),'계정 저장소를 못 쓰면(표가 아직 없을 때 포함) 저장된다고 말하지 않는다');
assert.ok(sync.includes('if (error) return "unavailable"')&&sync.includes('if (saveError) return "unavailable"'));
console.log('Practical sync PASS: 키 규칙, 기록 합치기(목록·통계), DB 권한·제한, 화면 11곳 연결');

// ---------- 실기 연습 사용량 (동의한 경우만) ----------
const usage=read('components/practical/practical-usage.tsx');
assert.match(usage,/trackAnalyticsEvent\("practical_start"/,'연습 화면 진입');
assert.match(usage,/trackAnalyticsEvent\("practical_complete"/,'기록 저장');
assert.match(usage,/PRACTICAL_WRITE_EVENT/);
assert.doesNotMatch(usage,/score|answer|percent/,'점수·답안은 보내지 않는다');
assert.match(read('app/cbt/[certSlug]/practical/layout.tsx'),/<PracticalUsage \/>/);
assert.match(read('components/analytics-settings.tsx'),/실기 연습의 시작·완료/,'분석 설정 안내에 실기 연습을 밝힌다');
console.log('Practical usage PASS: 동의 확인 경로, 종목·도구·모드만');
