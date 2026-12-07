import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const ph=loadAnalyticsTs('lib/practical/phonetic.ts');
const plain=v=>JSON.parse(JSON.stringify(v)); // vm 문맥의 배열·객체를 비교 가능한 값으로

// ---------- 통화표: 문자 26 + 숫자 10, 중복 없음, 고시 표기 ----------
const L=ph.PHONETIC_LETTERS,D=ph.PHONETIC_DIGITS,T=ph.PHONETIC_TABLE;
assert.equal(L.length,26,'문자 26개');
assert.equal(D.length,10,'숫자 10개');
assert.equal(T.length,36,'전체 36개');
assert.equal(L.map(e=>e.char).join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','문자 A~Z 순서');
assert.equal(D.map(e=>e.char).join(''),'0123456789','숫자 0~9 순서');
assert.equal(new Set(T.map(e=>e.char)).size,36,'글자 중복 없음');
assert.equal(new Set(T.map(e=>e.word)).size,36,'단어 중복 없음');
const squash=w=>w.toUpperCase().replace(/[^A-Z]/g,'');
assert.equal(new Set([...T.map(e=>squash(e.word)),...T.filter(e=>e.printed).map(e=>squash(e.printed))]).size,38,'인쇄형까지 겹치지 않음');
for(const e of T){ assert.match(e.word,/^[A-Z][A-Z-]+$/,`${e.char}: 대문자 단어`); assert.ok(e.say&&e.speak,`${e.char}: 발음 안내·읽기 문자열`); }
const word=c=>T.find(e=>e.char===c).word;
assert.equal(word('A'),'ALFA'); assert.equal(word('J'),'JULIETT'); assert.equal(word('X'),'X-RAY'); assert.equal(word('W'),'WHISKEY');
assert.equal(word('K'),'KILO'); assert.equal(word('Z'),'ZULU');
assert.deepEqual(plain(D.map(e=>e.word)),['NADAZERO','UNAONE','BISSOTWO','TERRATHREE','KARTEFOUR','PANTAFIVE','SOXISIX','SETTESEVEN','OKTOEIGHT','NOVENINE'],'숫자는 고시 합성형');
assert.ok(!T.some(e=>/^(NINER|TREE|FIFE|ALPHA|JULIET)$/.test(e.word)),'ICAO 숫자 발음·흔한 오철자를 표에 넣지 않음');
assert.match(ph.PHONETIC_SOURCE.examText,/1분간 50자의 속도로 3분간/);
assert.equal(ph.PHONETIC_SOURCE.examCpm*ph.PHONETIC_SOURCE.examMinutes,150);

// ---------- 변환: 문자 ↔ 통화 단어 왕복 ----------
let seed=11; const rand=()=>{seed=(seed*1103515245+12345)%2147483648; return seed/2147483648;};
assert.deepEqual(plain(ph.textToPhonetic('aj 3x')),['ALFA','JULIETT','TERRATHREE','X-RAY']);
for(let i=0;i<300;i++){
  const text=Array.from({length:1+Math.floor(rand()*12)},()=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(rand()*36)]).join('');
  const words=ph.textToPhonetic(text);
  assert.equal(words.length,text.length);
  const back=ph.phoneticToText(words.join(' '));
  assert.equal(back.text,text,`왕복 ${text}`); assert.equal(back.unknown.length,0);
  assert.equal(ph.phoneticToText(words.join('').toLowerCase()).text,text,`붙여 쓴 소문자도 ${text}`);
  assert.equal(ph.phoneticToText(words.join(', ')).text,text,`쉼표 구분 ${text}`);
}
for(const e of T) assert.equal(ph.charForWord(e.word.toLowerCase()),e.char);
assert.equal(ph.charForWord('x ray'),'X','단어 조회는 띄어쓰기·하이픈 무시');
assert.equal(ph.phoneticToText('x ray').text,'X','문장 입력의 X RAY는 X');
assert.equal(ph.phoneticToText('XRAY').text,'X');
assert.equal(ph.charForWord('Kiro'),'K','고시 인쇄형 Kiro'); assert.equal(ph.charForWord('julu'),'Z','고시 인쇄형 Julu');
assert.equal(ph.charForWord('ALPHA'),null,'ALPHA는 통화표 철자가 아님');
assert.equal(ph.charForWord('JULIET'),null,'JULIET은 통화표 철자가 아님');
assert.equal(ph.charForWord('NINER'),null); assert.equal(ph.charForWord('WHISKY'),null);
assert.deepEqual(plain(ph.phoneticToText('alfa bogus charlie')),{text:'A?C',unknown:['BOGUS']});

// ---------- 채점 ----------
const s1=ph.gradeSend('AJ3','  alfa   Juliett\nterrathree ');
assert.equal(s1.score,100,'송신: 대소문자·띄어쓰기 무시'); assert.equal(s1.correct,3);
const s2=ph.gradeSend('AJ3','ALPHA JULIET TERRATHREE');
assert.equal(s2.correct,1,'송신: ALPHA·JULIET은 오답'); assert.equal(s2.items[0].ok,false); assert.equal(s2.items[0].got,'ALPHA'); assert.equal(s2.items[0].expected,'ALFA');
const s3=ph.gradeSend('A3','ALFA TREE'); assert.equal(s3.items[1].ok,false,'송신: 실기 통화표는 TREE가 아닌 TERRATHREE');
const s4=ph.gradeSend('ABCDE','ALFA CHARLIE DELTA ECHO');
assert.equal(s4.correct,4,'송신: 한 단어 빠져도 뒤는 맞음'); assert.equal(s4.items[1].got,null);
const s5=ph.gradeSend('AB','ALFA ALFA BRAVO'); assert.equal(s5.correct,2); assert.deepEqual(plain(s5.extra),['ALFA']); assert.equal(s5.score,75,'남는 단어 0.5자 감점');
assert.equal(ph.gradeSend('KZ','kiro julu').score,100,'고시 인쇄형도 정답');
assert.equal(ph.gradeSend('X','x-ray').score,100); assert.equal(ph.gradeSend('X','X RAY').score,100);
assert.equal(ph.gradeSend('ABC','').score,0);
const r1=ph.gradeReceive('WIND CLEAR','wind  clear'); assert.equal(r1.score,100,'수신: 대소문자·띄어쓰기 무시');
const r2=ph.gradeReceive('KX7QA','KX7QB'); assert.equal(r2.correct,4); assert.equal(r2.items[4].got,'B');
const r3=ph.gradeReceive('ABCDE','ACDE'); assert.equal(r3.correct,4,'수신: 빠진 글자 하나'); assert.equal(r3.items[1].got,null);
const r4=ph.gradeReceive('ABC','AXBC'); assert.equal(r4.correct,3); assert.deepEqual(plain(r4.extra),['X']);

// ---------- 문제 만들기: 조 길이·글자 종류 ----------
for(let i=0;i<300;i++){
  const n=1+Math.floor(rand()*30);
  const letters=ph.makeGroups(n,'letters',rand);
  assert.equal(letters.length,n);
  assert.ok(letters.every(g=>/^[A-Z]{5}$/.test(g)),'문자 조는 A~Z 5자');
  const mixed=ph.makeGroups(n,'mixed',rand);
  assert.ok(mixed.every(g=>/^[A-Z0-9]{5}$/.test(g)&&/\d/.test(g)),'혼합 조는 5자이며 숫자 포함');
  assert.ok(ph.makeGroups(3,'letters',rand,4).every(g=>g.length===4),'조 길이 지정');
  const target=[25,50,150][i%3];
  const words=ph.makePlainWords(target,rand);
  const chars=words.join('').length;
  assert.ok(chars>=target&&chars<target+8,`보통어 글자 수 ${chars} ≈ ${target}`);
  assert.ok(words.every(w=>/^[A-Z]+$/.test(w)),'보통어는 영문 대문자');
  assert.ok(words.every((w,k)=>k===0||w!==words[k-1]),'같은 낱말 연달아 없음');
  for(const content of ['plain','letters','mixed']){
    const items=ph.makePhoneticItems(content,target,rand);
    assert.ok(items.join('').length>=target,`${content}: ${target}자 이상`);
  }
}
assert.equal(ph.slotMs(50),1200,'50자/분 = 한 글자 1.2초');

// ---------- 화면 계약 ----------
const ui=read('components/practical/phonetic-practice.tsx');
assert.match(ui,/^"use client";/);
assert.match(ui,/export function PhoneticPractice\(\{ slug, backHref \}/);
assert.match(ui,/speechSynthesis/); assert.match(ui,/PHONETIC_STATS_KEY/);
assert.match(ui,/try \{[^}]*window\.localStorage\.getItem/); assert.match(ui,/try \{[^}]*window\.localStorage\.setItem/);
assert.match(ui,/지원하지 않아/,'음성 합성이 없을 때 안내');
assert.doesNotMatch(read('lib/practical/phonetic.ts'),/\bwindow\.|\bdocument\.|localStorage\./,'라이브러리는 브라우저 객체를 쓰지 않음');
console.log(`Phonetic practice PASS: 통화표 ${T.length}개, 변환 왕복 300회, 송·수신 채점, 문제 생성 300회, 화면 계약`);
