export const welfare = "사회복지사-1급";
export const notice = "https://www.q-net.or.kr/man004.do?ARTL_SEQ=5279324&BOARD_ID=Q001&gId=52&gSite=L&id=man00402";
export const subjects = [
  { name:"사회복지기초", max:50, min:20, code:"f1" },
  { name:"사회복지실천", max:75, min:30, code:"f2" },
  { name:"사회복지정책과 제도", max:75, min:30, code:"f3" }
];
export function welfareResult(raw: string[]) {
  if (raw.length !== 3 || raw.some((x,i) => !/^\d{1,2}$/.test(x) || +x > subjects[i].max)) return null;
  const total = raw.reduce((n,a)=>n+Number(a),0);
  const gaps = subjects.map((s,i)=> Math.max(0,s.min-Number(raw[i])));
  const needed = Math.max(120-total, gaps.reduce((a,b)=>a+b,0));
  return { total, gaps, needed };
}
export function koreanDay(now = Date.now()) {
  return new Date(now+32400000).toISOString().slice(0,10);
}
export function daysUntil(day: string, end: string) {
  return Math.round((Date.parse(end)-Date.parse(day))/86400000);
}
export function examNotice(day:string) {
  const d=daysUntil(day,"2027-01-16");
  if (!(d>=0)) return "";
  if (!d) return "오늘은 제25회 시험일입니다. 큐넷에서 시험 안내를 확인하세요.";
  const plan=d<=1?"내일 시험입니다. 새 문제보다 표시한 오답을 가볍게 확인하세요."
    :d<=3?"자주 틀린 보기의 근거를 확인하고 과락 위험 과목을 다시 푸세요."
    :d<=7?"1~3일은 한 교시씩, 4~5일은 오답, 6일은 시간 연습, 마지막 날은 핵심 개념을 복습하세요."
    :d<=9?"1월 7~8일 빈자리 추가접수 기간입니다. 남은 좌석은 큐넷에서 확인하세요."
    :"빈자리 추가접수는 1월 7~8일입니다. 교시별로 10문제씩 풀어 취약 과목을 찾으세요.";
  return 'D-'+d+' · 2027년 1월 16일 시험 · '+plan;
}

// Stable sampling from the public bank. A link contains only a day, section and
// version of the selection. Never put answers or a saved attempt key in a URL.
function sampleNumber(value:string) {
  let n=2166136261;
  for (let i=0;i<value.length;i++) n=Math.imul(n^value.charCodeAt(i),16777619);
  return n>>>0;
}
export function dailySet(pool:{id:string;certId:string}[], slug:string, day:string, period:number) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(Date.parse(day)) ||
      new Date(day).toISOString().slice(0,10)!==day || !Number.isInteger(period) ||
      period<0 || period>(slug===welfare?3:0)) return null;
  const seed=sampleNumber(slug+'|'+day+'|'+period);
  const codes=period?[subjects[period-1].code]:subjects.map(s=>s.code);
  const ids=Array.from(new Set(pool.filter(q=>slug!==welfare || codes.includes(q.certId)).map(q=>q.id))).sort();
  if(!ids.length) return null;
  let state=seed;
  for(let i=0;i<Math.min(10,ids.length);i++){
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    const j=i+Math.floor((state/4294967296)*(ids.length-i));
    [ids[i],ids[j]]=[ids[j],ids[i]];
  }
  const selected=ids.slice(0,10);
  return {ids:selected,fragment:'#daily='+day+'.'+period+'.'+sampleNumber(selected.join('/')).toString(36)};
}

export const tools = {
  sound: { title:"스피커 지연 시간 계산기", fields:["거리 차이 (m)","가정한 음속 (m/s)"], defaults:["17","340"], unit:"ms", rule:"거리 차이 ÷ 음속 × 1,000", example:"경로 차이가 17m이고 음속이 초당 340m라면 도착 시간은 50ms 차이 납니다.", calc:(a:number,b:number)=>a/b*1000 },
  cloth: { title:"원단 축률과 재단 길이 계산기", fields:["완성 길이 (cm)","축률 (%)","양 끝 각각의 시접 (cm)"], defaults:["90","5","1"], unit:"cm", rule:"(완성 길이 + 시접 × 2) ÷ (1 − 축률 ÷ 100)", example:"세탁 후 90cm에 양 끝 시접을 1cm씩 남기고 5% 줄어드는 경우입니다. 무늬 맞춤과 원단 폭은 별도로 고려하세요.",calc:(a:number,b:number,c:number)=>b<100?(a+2*c)/(1-b/100):NaN },
  light: { title:"거리별 조도 계산기",fields:["기준 조도 (lx)","기준 거리 (m)","새 거리 (m)"], defaults:["800","2","4"],unit:"lx", rule:"기준 조도 × (기준 거리 ÷ 새 거리)²",example:"점광원과 수직 입사를 가정합니다. 2m에서 800lx라면 4m에서는 200lx입니다.",calc:(a:number,b:number,c:number)=>a*(b/c)**2 },
  heat: { title:"환기 현열 부하 계산기",fields:["풍량 (m³/h)","실내외 온도 차 (°C)"],defaults:["600","10"],unit:"kW",rule:"1.2 × 1.005 × 풍량 × 온도 차 ÷ 3,600",example:"공기 밀도 1.2kg/m³, 비열 1.005kJ/(kg·K)를 가정한 연습입니다. 잠열과 건물 전체 부하는 제외합니다.",calc:(a:number,b:number)=>1.2*1.005*a*b/3600 },
  electric:{ title:"옴의 법칙 전류 계산기",fields:["전압 (V)","저항 (Ω)"],defaults:["12","6"],unit:"A",rule:"전압 ÷ 저항",example:"직류 저항 회로에서 전압 12V, 저항 6Ω이면 전류는 2A입니다.",calc:(a:number,b:number)=>a/b }
};
export function toolFor(slug:string) {
  if (/^무대음향-[123]급$/.test(slug)) return tools.sound;
  if (/^무대조명-[123]급$/.test(slug)) return tools.light;
  if (slug==="여성복기능사") return tools.cloth;
  if (/^건축설비(산업)?기사$/.test(slug)) return tools.heat;
  if (/^전기(기능사|기사|산업기사)$/.test(slug)) return tools.electric;
}
export function calculate(tool:typeof tools[keyof typeof tools], values:string[]) {
  if (values.length!==tool.fields.length || values.some(x=>!/^(\d{1,7}(\.\d{1,5})?|\.\d{1,5})$/.test(x))) return null;
  const [a,b,c]=values.map(Number);
  if ((tool===tools.light && (!b||!c)) || ((tool===tools.sound||tool===tools.electric)&&!b)) return null;
  const result=tool.calc(a,b,c);
  return Number.isFinite(result)?result:null;
}
