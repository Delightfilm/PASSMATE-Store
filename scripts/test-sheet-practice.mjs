import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadAnalyticsTs} from './helpers/load-analytics-ts.mjs';

const plain=x=>JSON.parse(JSON.stringify(x)); // vm에서 만든 배열은 원형이 달라 deepEqual 전에 평범한 값으로 바꾼다
const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const engine=loadAnalyticsTs('lib/practical/sheet-engine.ts');
const tasksModule=loadAnalyticsTs('lib/practical/sheet-tasks.ts');
const {evaluateFormula,fillDown,shiftFormula,formulaFunctions,isSheetError,FormulaSyntaxError,SUPPORTED_FUNCTIONS,createSheetEvaluator}=engine;

// ---------- 엔진: 손으로 계산한 Excel 결과와 대조 ----------
const S={
  A1:10,A2:20,A3:30,A4:'사과',A5:true,A6:'',
  B1:'영업',B2:'기획',B3:'영업부',B4:'영업',B5:'총무',
  C1:100,C2:250,C3:80,C4:120,C5:60,
  D1:'apple',D2:'Banana',D3:'cherry',D4:'a*b',D5:'5',
  F1:0,G1:'D',F2:60,G2:'C',F3:70,G3:'B',F4:80,G4:'A',F5:90,G5:'S',
  H1:90,H2:80,H3:70,H4:60,H5:0,
  J1:'사원',K1:'대리',L1:'과장',M1:'부장',J2:1,K2:2,L2:3,M2:4,
  P1:'이름',Q1:'부서',R1:'점수',
  P2:'가',Q2:'영업',R2:80, P3:'나',Q3:'기획',R3:90, P4:'다',Q4:'영업',R4:70,
  P5:'라',Q5:'영업부',R5:60, P6:'마',Q6:'총무',R6:95, P7:'바',Q7:'기획',R7:'결시',
  T1:'부서',U1:'점수',T2:'영업',U2:'>=70',
  V1:'부서',V2:'="=영업"',W1:'부서',W2:'영업',X1:'부서',X2:'기획',X3:'총무',Y1:'부서',Y2:'인사',
  Z1:'=A1*2',Z2:'=Z1+1',Z3:'=Z4',Z4:'=Z3',
};
let checks=0;
const ev=f=>evaluateFormula(f,S);
function eq(formula,expected){
  const v=ev(formula); checks++;
  if(typeof expected==='string'&&expected.startsWith('#')&&expected.length<9&&/[!?A]$/.test(expected)){
    assert.ok(isSheetError(v),`${formula}: 오류 ${expected}여야 하는데 ${JSON.stringify(v)}`);
    assert.equal(v.error,expected,formula); return;
  }
  if(typeof expected==='number'){ assert.equal(typeof v,'number',`${formula}: 숫자여야 함 (${JSON.stringify(v)})`); assert.ok(Math.abs(v-expected)<1e-9,`${formula}: ${v} ≠ ${expected}`); return; }
  assert.deepEqual(v,expected,formula);
}
// 연산자·우선순위·자료형
eq('=1+2*3',7); eq('=(1+2)*3',9); eq('=2^3^2',64); eq('=-2^2',4); eq('=10/4',2.5); eq('=1/0','#DIV/0!');
eq('="a"&"b"&1','ab1'); eq('=1&TRUE','1TRUE'); eq('=50%',0.5); eq('="1"=1',false); eq('="abc"="ABC"',true);
eq('=TRUE>1',true); eq('="b">"a"',true); eq('=A1+A2',30); eq('=A6+1',1); eq('=A4+1','#VALUE!'); eq('="3"+4',7);
eq('=a1+$A$2',30); eq('=A7=""',true); eq('=0.1+0.2=0.3',true);
// 집계·통계
eq('=SUM(A1:A5)',60); eq('=SUM(1,TRUE,"2")',4); eq('=SUM(A1,"x")','#VALUE!'); eq('=AVERAGE(A1:A6)',20);
eq('=COUNT(A1:A6)',3); eq('=COUNTA(A1:A6)',5); eq('=COUNTBLANK(A1:A7)',2); eq('=MAX(C1:C5)',250); eq('=MIN(C1:C5)',60);
eq('=LARGE(C1:C5,2)',120); eq('=SMALL(C1:C5,2)',80); eq('=LARGE(C1:C5,6)','#NUM!'); eq('=AVERAGE(A4:A5)','#DIV/0!');
eq('=RANK.EQ(80,C1:C5)',4); eq('=RANK.EQ(80,C1:C5,1)',2); eq('=RANK(250,C1:C5)',1); eq('=RANK.EQ(99,C1:C5)','#N/A');
// 반올림·수학
eq('=ROUND(2.675,2)',2.68); eq('=ROUND(-2.5,0)',-3); eq('=ROUND(1234.567,-2)',1200); eq('=ROUND(1250,-2)',1300);
eq('=ROUNDUP(3.21,1)',3.3); eq('=ROUNDUP(-3.21,1)',-3.3); eq('=ROUNDDOWN(-3.29,1)',-3.2); eq('=ROUNDDOWN(1999,-3)',1000);
eq('=INT(-3.7)',-4); eq('=TRUNC(-3.7)',-3); eq('=TRUNC(3.789,2)',3.78); eq('=ABS(-5)',5);
eq('=MOD(-7,3)',2); eq('=MOD(7,-3)',-2); eq('=MOD(5,0)','#DIV/0!'); eq('=MOD(5.3,1)',0.3);
// 논리
eq('=IF(A1>5,"큼","작음")','큼'); eq('=IF(FALSE,1)',false); eq('=IF(FALSE,1/0,2)',2); eq('=IF(TRUE,,1)',0);
eq('=IFS(85>=90,"A",85>=80,"B",TRUE,"C")','B'); eq('=IFS(1>2,"x")','#N/A');
eq('=AND(TRUE,1,A1>5)',true); eq('=OR(FALSE,0)',false); eq('=NOT(0)',true); eq('=AND("x")','#VALUE!'); eq('=AND(A1:A5)',true);
eq('=IFERROR(1/0,"오류")','오류'); eq('=IFERROR(5,"오류")',5); eq('=IFERROR(VLOOKUP("없음",B1:C5,2,FALSE),"-")','-');
// 조건 집계: 문자·비교 연산자·와일드카드·빈 셀
eq('=SUMIF(B1:B5,"영업",C1:C5)',220); eq('=SUMIF(B1:B5,"영업*",C1:C5)',300); eq('=SUMIF(C1:C5,">=100")',470);
eq('=SUMIF(B1:B5,"영업",C1)',220); // 합계 범위는 왼쪽 위 칸부터 조건 범위 크기로 맞춘다
eq('=COUNTIF(B1:B5,"<>영업")',3); eq('=COUNTIF(D1:D5,"?pple")',1); eq('=COUNTIF(D1:D5,"a~*b")',1); eq('=COUNTIF(D1:D5,"*AN*")',1);
eq('=COUNTIF(D1:D5,"*")',5); eq('=COUNTIF(A1:A7,"")',2); eq('=COUNTIF(A1:A7,"<>")',5); eq('=COUNTIF(C1:C5,">"&A3*3)',3);
eq('=COUNTIF(A1:A5,TRUE)',1); eq('=COUNTIF(C1:C5,100)',1); eq('=COUNTIF(C1:C5,"<=80")',2);
eq('=COUNTIFS(B1:B5,"영업",C1:C5,">100")',1); eq('=COUNTIFS(B1:B5,"영업",C1:C4,">100")','#VALUE!');
eq('=AVERAGEIF(B1:B5,"영업",C1:C5)',110); eq('=AVERAGEIF(B1:B5,"없음",C1:C5)','#DIV/0!');
eq('=SUMIFS(C1:C5,B1:B5,"영업*",C1:C5,"<120")',180); eq('=ROUND(AVERAGEIFS(C1:C5,B1:B5,"<>총무",C1:C5,">=100"),2)',156.67);
// 찾기·참조: 정확·근사 일치
eq('=VLOOKUP(75,F1:G5,2)','B'); eq('=VLOOKUP(75,F1:G5,2,TRUE)','B'); eq('=VLOOKUP(75,F1:G5,2,FALSE)','#N/A'); eq('=VLOOKUP(75,F1:G5,2,0)','#N/A');
eq('=VLOOKUP(-1,F1:G5,2)','#N/A'); eq('=VLOOKUP(90,F1:G5,2,FALSE)','S'); eq('=VLOOKUP(100,F1:G5,2)','S');
eq('=VLOOKUP(80,F1:G5,3,FALSE)','#REF!'); eq('=VLOOKUP(80,F1:G5,0,FALSE)','#VALUE!');
eq('=VLOOKUP("ban*",D1:D5,1,FALSE)','Banana'); eq('=VLOOKUP("APPLE",D1:D5,1,FALSE)','apple'); eq('=VLOOKUP(5,D1:D5,1,FALSE)','#N/A');
eq('=HLOOKUP("과장",J1:M2,2,FALSE)',3); eq('=HLOOKUP("차장",J1:M2,2,FALSE)','#N/A'); eq('=HLOOKUP("과장",J1:M2,3,FALSE)','#REF!');
eq('=MATCH(70,F1:F5,0)',3); eq('=MATCH(75,F1:F5)',3); eq('=MATCH(75,F1:F5,1)',3); eq('=MATCH(75,H1:H5,-1)',2);
eq('=MATCH(-5,F1:F5,1)','#N/A'); eq('=MATCH("b*",D1:D5,0)',2); eq('=MATCH(1,F1:G5,0)','#N/A'); eq('=MATCH("과장",J1:M1,0)',3);
eq('=INDEX(F1:G5,4,2)','A'); eq('=INDEX(G1:G5,2)','C'); eq('=INDEX(J1:M1,3)','과장'); eq('=INDEX(F1:G5,6,1)','#REF!');
eq('=SUM(INDEX(F1:G5,0,1))',300); eq('=INDEX(G1:G5,MATCH(85,F1:F5,1))','A');
eq('=CHOOSE(2,"a","b","c")','b'); eq('=CHOOSE(4,"a","b","c")','#VALUE!'); eq('=CHOOSE("3","a","b","c")','c');
// 문자
eq('=LEFT("컴퓨터활용",3)','컴퓨터'); eq('=LEFT("abc")','a'); eq('=RIGHT("2026-12",2)','12'); eq('=MID("ABCDEF",2,3)','BCD');
eq('=MID("ABC",0,1)','#VALUE!'); eq('=MID("ABC",5,2)',''); eq('=LEN("엑셀 함수")',5); eq('=UPPER("abc")','ABC'); eq('=LOWER("ABC")','abc');
eq('=PROPER("hello wORLD")','Hello World'); eq(`=PROPER("o'neil-kim")`,"O'Neil-Kim"); eq('=TRIM("  a   b  ")','a b');
eq('=CONCAT("a",A1:A2,"z")','a1020z'); eq('=REPT("★",3)','★★★'); eq('=REPT("a",-1)','#VALUE!');
eq('=VALUE("1,234")',1234); eq('=VALUE("12%")',0.12); eq('=VALUE("abc")','#VALUE!'); eq('=RIGHT(20260315,4)','0315'); eq('=LEN(1/4)',4);
// TEXT 표시 형식
eq('=TEXT(1234567,"#,##0")','1,234,567'); eq('=TEXT(3.14159,"0.00")','3.14'); eq('=TEXT(0.5,"0%")','50%'); eq('=TEXT(0.1234,"0.0%")','12.3%');
eq('=TEXT(2.5,"0")','3'); eq('=TEXT(-1234.5,"#,##0")','-1,235'); eq('=TEXT(7,"00")','07'); eq('=TEXT(1500,"#,##0원")','1,500원');
eq('=TEXT(0.5,"#.0")','.5'); eq('=TEXT(DATE(2026,3,1),"yyyy-mm-dd")','2026-03-01'); eq('=TEXT(DATE(2026,3,1),"aaa")','일');
eq('=TEXT(DATE(2026,3,1),"aaaa")','일요일'); eq('=TEXT(DATE(2026,12,8),"m월 d일 (aaa)")','12월 8일 (화)'); eq('=TEXT("abc","0")','abc');
// 날짜 (1900 날짜 체계)
eq('=DATE(2026,3,1)',46082); eq('=DATE(2026,13,1)',46388); eq('=DATE(2026,3,0)',46081); eq('=DATE(2024,2,29)',45351);
eq('=DATE(1900,1,1)',1); eq('=DATE(1900,3,1)',61); eq('=DATE(1900,2,28)',59);
eq('=YEAR(46082)',2026); eq('=MONTH(46082)',3); eq('=DAY(46082)',1); eq('=YEAR("2026-05-05")',2026); eq('=YEAR(-1)','#NUM!');
eq('=WEEKDAY(DATE(2026,3,1))',1); eq('=WEEKDAY(DATE(2026,3,1),2)',7); eq('=WEEKDAY(DATE(2026,3,1),3)',6); eq('=WEEKDAY(DATE(2026,12,8),2)',2);
eq('=WEEKDAY(DATE(2026,12,8),9)','#NUM!'); eq('=DAYS(DATE(2026,12,25),DATE(2026,12,8))',17); eq('=DAYS("2026-03-01","2026-02-01")',28);
// SUMPRODUCT
eq('=SUMPRODUCT(A1:A3,C1:C3)',8400); eq('=SUMPRODUCT((B1:B5="영업")*C1:C5)',220); eq('=SUMPRODUCT(A1:A3,C1:C2)','#VALUE!');
eq('=SUMPRODUCT((C1:C5>90)*1)',3); eq('=SUMPRODUCT(--(B1:B5="영업"))',2); eq('=SUMPRODUCT(B1:B5="영업")',0);
// 데이터베이스 함수: 같은 행 AND, 다른 행 OR, 문자 조건은 '…으로 시작'
eq('=DSUM(P1:R7,"점수",T1:U2)',150); eq('=DCOUNT(P1:R7,"점수",T1:U2)',2); eq('=DAVERAGE(P1:R7,3,T1:U2)',75);
eq('=DMAX(P1:R7,3,T1:U2)',80); eq('=DMIN(P1:R7,3,T1:U2)',70); eq('=DSUM(P1:R7,3,V1:V2)',150); eq('=DSUM(P1:R7,R1,W1:W2)',210);
eq('=DSUM(P1:R7,3,X1:X3)',185); eq('=DCOUNT(P1:R7,3,X1:X3)',2); eq('=DCOUNTA(P1:R7,3,X1:X3)',3); eq('=DCOUNT(P1:R7,,X1:X3)',3);
eq('=DAVERAGE(P1:R7,3,Y1:Y2)','#DIV/0!'); eq('=DSUM(P1:R7,"없는필드",T1:U2)','#VALUE!');
// 오류·수식 셀
eq('=FOO(1)','#NAME?'); eq('=abc+1','#NAME?'); eq('=#N/A','#N/A'); eq('=SUM(A1:A3,1/0)','#DIV/0!'); eq('=A1:A3','#VALUE!');
eq('=합계(A1)','#NAME?'); eq('=Z2',21); eq('=Z3','#REF!'); eq('=COUNT(1/0,1)',1); eq('=COUNTA(1/0,1)',2);
for(const bad of ['=SUM(1,2','=1+','=SUMIF(A1:A3)','="abc','=SUM(A1;A2)','=A1:','=SUMIFS(C1:C5,B1:B5)','=IFS(TRUE)','=ROUND(1)','=(1+2']){
  assert.throws(()=>ev(bad),e=>e instanceof FormulaSyntaxError&&e.message.length>3,`${bad}: 문법 오류`); checks++;
}
// 채우기: 상대 행만 옮기고 $ 고정은 그대로, 문자열 안은 건드리지 않음
const fd=(...a)=>{checks++;return plain(fillDown(...a));};
assert.deepEqual(fd('=A1+$B$1',1,3),['=A1+$B$1','=A2+$B$1','=A3+$B$1']);
assert.deepEqual(fd('=SUM($A1:A$2)*C3',5,6),['=SUM($A1:A$2)*C3','=SUM($A2:A$2)*C4']);
assert.equal(fd('=IF(A3="A3",1,0)',3,4)[1],'=IF(A4="A3",1,0)');
assert.equal(fd('=RANK.EQ(D3,$D$3:$D$10)',3,5)[2],'=RANK.EQ(D5,$D$3:$D$10)');
assert.equal(fd('=LOG10(A1)',1,2)[1],'=LOG10(A2)');
assert.equal(fd('=sum(a1:b2)',1,10).length,10);
assert.equal(fd('=sum(a1:b2)',1,2)[1],'=sum(A2:B3)');
assert.equal(shiftFormula('=A1',-1,0),'=#REF!'); checks++;
assert.equal(shiftFormula('=A$1+B2',2,1),'=B$1+C4'); checks++;
assert.equal(shiftFormula('=$A1+XFD1',0,1),'=$A1+#REF!'); checks++;
assert.deepEqual(plain(formulaFunctions('=iferror(vlookup(A1,B1:C3,2,false),"")')),['IFERROR','VLOOKUP']); checks++;
assert.deepEqual(plain(formulaFunctions('=RANK.EQ(D3,$D$3:$D$10)&"위"')),['RANK.EQ']); checks++;
// 같은 시트를 공유하는 계산기
const get=createSheetEvaluator({A1:2,A2:'=A1*3',A3:'=SUM(A1:A2)'}); assert.equal(get('A3'),8); assert.equal(get('B9'),null); checks+=2;
assert.ok(checks>=60,`엔진 검사 ${checks}개`);

// ---------- 연습 문제 ----------
const {SHEET_TASKS,MANUSCRIPT_FUNCTIONS,gradeSheetTask,expectedValues,targetCells,tasksForGrade,taskBounds,normalizeFormula}=tasksModule;
const supported=new Set(SUPPORTED_FUNCTIONS);
const ids=new Set();
// 문제마다 결과는 틀리지만 요구 함수는 모두 쓴 수식 (값으로 틀림을 잡는지)
const WRONG={
  'sumif-dept':'=SUMIF(B3:B10,"기획",D3:D10)',
  'countif-score':'=COUNTIF(D3:D10,">80")&"명"',
  'if-and-pass':'=IF(AND(C3>60,D3>60),"합격","불합격")',
  'rank-eq':'=RANK.EQ(D3,D3:D10)&"위"',
  'round-average':'=ROUND(AVERAGE(B3:D3),1)',
  'vlookup-grade':'=VLOOKUP(C3,$F$3:$G$7,2,FALSE)',
  'hlookup-allowance':'=HLOOKUP(B3,B13:F14,2,FALSE)',
  'choose-mid-branch':'=CHOOSE(MID(A3,1,1),"서울","부산","대전")',
  'countifs-team':'=COUNTIFS(B3:B10,"영업2팀",D3:D10,">=100")',
  'averageif-wildcard':'=ROUNDDOWN(AVERAGEIF(A3:A10,"노트*",D3:D10),0)',
  'weekday-choose':'=CHOOSE(WEEKDAY(C3),"월","화","수","목","금","토","일")',
  'expiry-date':'=DATE(YEAR(C3)+1,MONTH(C3),DAY(C3))',
  'dsum-criteria':'=DSUM(A2:E10,4,G2:H3)',
  'large-small':'=LARGE(C3:C10,1)-SMALL(C3:C10,1)',
  'code-upper':'=UPPER(LEFT(A3,3))&"-"&RIGHT(C3,4)',
  'iferror-vlookup':'=IFERROR(VLOOKUP(B3,$F$3:$H$7,2,TRUE),"코드 확인")',
  'index-match-2d':'=INDEX($G$3:$I$6,MATCH(B3,$F$3:$F$6,0),MATCH(C3,$G$2:$I$2,0))',
  'index-match-max':'=INDEX(A3:A10,MATCH(MAX(C3:C10),D3:D10,0))',
  'sumproduct-cond':'=SUMPRODUCT(C3:C10,D3:D10)',
  'sumifs-date':'=SUMIFS($D$3:$D$10,$B$3:$B$10,F3,$A$3:$A$10,">="&DATE(2026,4,1))',
  'countifs-average':'=COUNTIFS(B3:B10,"개발",D3:D10,">="&AVERAGE(D3:D10))',
  'nested-if-or':'=IF(OR(C3<=40,D3<=40,E3<=40),"과락",IF(AVERAGE(C3:E3)>=60,"합격","불합격"))',
  'daverage-or':'=ROUND(DAVERAGE(A2:D10,4,F2:F3),0)',
  'dmax-dmin':'=DMAX(A2:E10,4,G2:H3)-DMIN(A2:E10,4,G2:H3)',
  'rept-stars':'=REPT("★",INT(C3/10))',
  'text-concat':'=CONCAT(A3,"(",TEXT(C3/B3,"0%"),")")',
};
// 손으로 계산한 모범 답 (엔진이 맞게 계산하는지 문제 단위로도 확인)
const HAND={
  'sumif-dept':[15930],'countif-score':['5명'],'rank-eq':['5위','2위','6위','2위','8위','1위','7위','4위'],
  'round-average':[85.3,76,91.5,64.8,83.5,65.3,91,73.5],'vlookup-grade':['A','C','S','D','B','A','S','B'],
  'countifs-team':[3],'averageif-wildcard':[39],'weekday-choose':['월','수','토','일','목','금','화','토'],
  'expiry-date':[46036,46081,46141,46173,46221,46265,46336,46386],'dsum-criteria':[13000],'large-small':[31],
  'iferror-vlookup':['보조 배터리','스마트 워치','무선 이어폰','코드 확인','충전 케이블','보조 배터리','코드 확인','블루투스 스피커'],
  'index-match-2d':[3000,5500,11000,5000,6000,4000,5000,6000],'index-match-max':['신재윤'],'sumproduct-cond':[523600],
  'sumifs-date':[162000,1170000,47000],'countifs-average':[2],'nested-if-or':['합격','과락','불합격','합격','과락','합격','불합격','과락'],
  'daverage-or':[3038],'dmax-dmin':[25800],'text-concat':['서울(103.5%)','부산(93.0%)','대구(104.0%)','인천(93.8%)','광주(104.4%)','대전(91.6%)','울산(107.8%)','세종(97.5%)'],
};
for(const t of SHEET_TASKS){
  assert.ok(!ids.has(t.id),`${t.id}: 중복 id`); ids.add(t.id);
  assert.ok(t.grades.length>=1&&t.grades.every(g=>g==='1급'||g==='2급'),`${t.id}: 급수`);
  assert.ok(/\[표1\]|\[조건\]|\[표2\]/.test(t.prompt)&&/시오/.test(t.prompt),`${t.id}: 시험지 문체 요구사항`);
  assert.ok(t.required.length>=1&&t.tip.length>10&&t.title.length>3,`${t.id}: 요구 함수·요령`);
  for(const name of t.required){
    assert.ok(supported.has(name),`${t.id}: 엔진이 ${name}을 계산하지 못함`);
    assert.ok(t.prompt.includes(name),`${t.id}: 요구사항에 ${name} 표기`);
    for(const g of t.grades) assert.ok(MANUSCRIPT_FUNCTIONS[g].includes(name),`${t.id}: ${name}은 ${g} 원고 범위 밖`);
  }
  const used=formulaFunctions(t.model);
  for(const name of used) for(const g of t.grades) assert.ok(MANUSCRIPT_FUNCTIONS[g].includes(name),`${t.id}: 모범 수식의 ${name}은 ${g} 원고 범위 밖`);
  // 표 크기: 6~10행 자료, 정답 칸은 비어 있음
  const dataRows=new Set(Object.keys(t.cells).filter(a=>/^A\d+$/.test(a)).map(a=>Number(a.slice(1))).filter(r=>r>=3&&r<=12));
  assert.ok(dataRows.size>=6&&dataRows.size<=10,`${t.id}: 자료 ${dataRows.size}행`);
  for(const a of targetCells(t)) assert.equal(t.cells[a],undefined,`${t.id}: 정답 칸 ${a}는 비워 둬요`);
  const {cols}=taskBounds(t); assert.ok(cols<=10,`${t.id}: 열 ${cols}개`);
  // 모범 수식은 정답, 오류 값 없이 계산
  const expected=expectedValues(t);
  assert.ok(expected.every(v=>!isSheetError(v)),`${t.id}: 모범 수식 결과에 오류 ${JSON.stringify(expected)}`);
  const good=gradeSheetTask(t,t.model);
  assert.equal(good.ok,true,`${t.id}: 모범 수식이 정답`); assert.equal(good.cells.length,targetCells(t).length);
  assert.equal(gradeSheetTask(t,t.model.slice(1).toLowerCase()).ok,true,`${t.id}: 등호 없이·소문자로 써도 정답`);
  if(HAND[t.id]) assert.deepEqual(plain(expected),HAND[t.id],`${t.id}: 손 계산과 일치`);
  if(t.target.to>t.target.from) assert.ok(new Set(expected.map(String)).size>1,`${t.id}: 채우기 결과가 행마다 달라야 의미가 있음`);
  // 틀린 수식
  assert.ok(WRONG[t.id],`${t.id}: 오답 수식 준비`);
  const wrong=gradeSheetTask(t,WRONG[t.id]);
  assert.equal(wrong.syntaxError,null,`${t.id}: 오답 수식도 문법은 맞음`);
  assert.deepEqual(plain(wrong.missing),[],`${t.id}: 오답 수식도 요구 함수는 씀`);
  assert.equal(wrong.ok,false,`${t.id}: 값이 틀린 수식은 오답`);
  assert.ok(wrong.cells.some(c=>!c.ok),`${t.id}: 틀린 칸 표시`);
  const constant=gradeSheetTask(t,'=1');
  assert.equal(constant.ok,false,`${t.id}: 상수는 오답`); assert.deepEqual(plain(constant.missing),plain(t.required));
  // 모범 수식의 결과를 숫자·문자로 그대로 써도 함수가 없으면 오답
  const literal=typeof expected[0]==='number'?`=${expected[0]}`:`="${expected[0]}"`;
  assert.equal(gradeSheetTask(t,literal).ok,false,`${t.id}: 결과만 적으면 오답`);
  const broken=gradeSheetTask(t,`${t.model}(`);
  assert.equal(broken.ok,false); assert.ok(broken.syntaxError,`${t.id}: 문법 오류 안내`);
  assert.equal(gradeSheetTask(t,'   '),null,`${t.id}: 빈 입력은 채점하지 않음`);
}
// 모범 답과 다르지만 같은 결과가 나오는 수식은 정답
const byId=id=>SHEET_TASKS.find(t=>t.id===id);
assert.equal(gradeSheetTask(byId('dsum-criteria'),'=DSUM(A2:E10,"급여",G2:H3)').ok,true);
assert.equal(gradeSheetTask(byId('vlookup-grade'),'=VLOOKUP(C3,$F$3:$G$7,2)').ok,true);
assert.equal(gradeSheetTask(byId('sumproduct-cond'),'=SUMPRODUCT((B3:B10="음료")*1,C3:C10,D3:D10)').ok,true);
assert.equal(gradeSheetTask(byId('expiry-date'),'=DATE(YEAR(C3)+1,MONTH(C3),DAY(C3))-1').ok,true);
assert.equal(gradeSheetTask(byId('rank-eq'),'=RANK.EQ(D3,D$3:D$10)&"위"').ok,true,'행만 고정한 혼합 참조도 정답');
// 함수를 따옴표 안에 넣는 흔한 실수: 글자로 비교되어 값도 틀리고 AVERAGE를 쓴 것으로 치지 않는다
const quoted=gradeSheetTask(byId('countifs-average'),'=COUNTIFS(B3:B10,"마케팅",D3:D10,">=AVERAGE(D3:D10)")');
assert.equal(quoted.ok,false); assert.deepEqual(plain(quoted.missing),['AVERAGE']); assert.equal(plain(quoted.cells[0].user),0);
// 요구 함수를 빼면 값이 같아도 오답
const noRequired=gradeSheetTask(byId('rank-eq'),'=RANK(D3,$D$3:$D$10)&"위"');
assert.equal(noRequired.ok,false); assert.deepEqual(plain(noRequired.missing),['RANK.EQ']); assert.ok(noRequired.cells.every(c=>c.ok));
assert.equal(normalizeFormula(' SUM(A1) '),'=SUM(A1)'); assert.equal(normalizeFormula('=IF(A1=“x”,1,0)'),'=IF(A1="x",1,0)');
// 급수별 문제 수
const g2=tasksForGrade('2급'), g1=tasksForGrade('1급');
assert.ok(SHEET_TASKS.length>=22&&SHEET_TASKS.length<=28,`문제 ${SHEET_TASKS.length}개`);
assert.ok(g2.length>=12&&g1.length>g2.length,`2급 ${g2.length}·1급 ${g1.length}`);
const harder=['INDEX','MATCH','SUMPRODUCT','IFERROR','COUNTIFS','DAVERAGE','DMAX'];
for(const name of harder) assert.ok(g1.some(t=>t.grades.length===1&&t.required.includes(name)),`1급 전용 문제에 ${name} 조합`);

// ---------- 화면 계약 ----------
const ui=read('components/practical/sheet-practice.tsx');
assert.match(ui,/^"use client";/);
assert.match(ui,/export function SheetPractice\(\{ slug, backHref, grade/);
for(const cls of ['wsim lsim','esim-bar','wsim-item','wsim-explain','ptab-segments','lsim-actions']) assert.ok(ui.includes(cls),`화면 클래스 ${cls}`);
const storage=ui.match(/window\.localStorage\.[a-zA-Z]+/g)||[];
assert.equal(storage.length,2,'localStorage 읽기·쓰기 두 곳');
for(const line of ui.split('\n').filter(l=>l.includes('window.localStorage'))) assert.match(line,/try \{/,'localStorage 접근은 try 안에서');
assert.doesNotMatch(ui,/\beval\(|new Function/);
const src=read('lib/practical/sheet-engine.ts');
assert.doesNotMatch(src,/\beval\(|new Function|Function\(/,'엔진은 eval·Function을 쓰지 않는다');
const css=read('app/practical-sheet.css');
assert.match(css,/\.ssim-gridwrap \{[^}]*overflow-x: auto/,'격자는 상자 안에서만 가로 스크롤');
assert.match(css,/max-width: 767px/);

console.log(`Sheet practice PASS: 엔진 ${checks}개 검사, 문제 ${SHEET_TASKS.length}개 (2급 ${g2.length} · 1급 ${g1.length}) 모범·오답·요구 함수, 화면 계약`);
