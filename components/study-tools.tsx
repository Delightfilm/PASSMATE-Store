"use client";

import { calendarEvent, changePlan, planKey, readPlans } from "@/lib/return-study";
import { useEffect, useState } from "react";
import { calculate, daysUntil, examNotice, koreanDay, notice, subjects, toolFor, tools, welfare, welfareResult } from "@/lib/study-tools";

export function useStudyDay() {
  const [day,setDay]=useState("");
  useEffect(()=>{
    const sync=()=>setDay(koreanDay());
    sync();
    const id=setInterval(sync,60000);
    document.addEventListener("visibilitychange",sync);
    return ()=>{clearInterval(id);document.removeEventListener("visibilitychange",sync);};
  },[]);
  return day;
}

function WelfareCalculator() {
  const [scores,set]=useState(["","",""]);
  const result=welfareResult(scores);
  return <>
    <p>각 교시에서 맞힌 문제 수를 입력하세요.</p>
    <div className="bk-fields">{subjects.map((s,i)=><label key={s.code}>{i+1}교시 · {s.name}
      <span><input inputMode="numeric" maxLength={3} placeholder="정답 수" value={scores[i]} onChange={e=>set(scores.map((a,j)=>i===j?e.target.value:a))} /> / {s.max}</span>
    </label>)}</div>
    <div className="bk-answer" role="status" data-outcome={result ? result.needed ? "below" : "met" : undefined}>{result ? <>
      <strong>{result.total} / 200점 · {result.needed?'최소 '+result.needed+'문제 더 필요':'필기 점수 기준 충족'}</strong>
      <div>{result.gaps.map((gap,i)=>gap>0?<span key={i}>{i+1}교시 과락 해소까지 {gap}개 · </span>:null)}
      {result.total<120?'총점 기준까지 '+(120-result.total)+'개':'총점 기준 충족'}</div>
    </> : scores.some((x,i)=>x && (!/^\d{1,2}$/.test(x)||Number(x)>subjects[i].max)) ? '각 과목의 문항 수 범위 안에서 정수를 입력하세요.' : '세 과목에 각각 맞힌 문제 수를 입력하세요.'}</div>
    <div className="bk-actions">
      {result?.gaps.map((gap,i)=>gap>0 && <a key={i} href={"#review-"+(i+1)}>{i+1}교시 연습으로</a>)}
      <button type="button" onClick={()=>set(["","",""])}>다시 계산하기</button>
    </div>
    <details className="score-proof">
      <summary>합격 기준과 계산 예시 보기</summary>
    <p>1교시 20개, 2·3교시 각 30개 이상이면서 합계 120개 이상이면 필기 점수 기준을 충족합니다. 과락은 8개 영역을 묶은 3개 과목별로 판단합니다.</p>
    <p>1교시는 인간행동과 사회환경·조사론, 2교시는 실천론·실천기술론·지역사회복지론, 3교시는 정책론·행정론·법제론입니다. 각 영역은 25문항입니다.</p>
    <p>예를 들어 19·51·50개를 맞히면 총점은 120점이지만 1교시가 1개 부족합니다. 최종 합격에는 응시자격 서류심사 등이 필요합니다.</p>
    </details>
  </>;
}

function SumTool({tool}:{tool:NonNullable<ReturnType<typeof toolFor>>}) {
  const [vals,set]=useState(tool.defaults);
  const value=calculate(tool,vals);
  const format=(n:number)=>n.toLocaleString("ko-KR",{maximumSignificantDigits:6});
  return <>
    <p>{tool.example}</p>
    <div className="bk-fields">{tool.fields.map((f,i)=><label key={f}>{f}
      <span><input inputMode="decimal" maxLength={13} value={vals[i]} onChange={e=>set(vals.map((a,j)=>i===j?e.target.value:a))}/></span>
    </label>)}</div>
    <div className="bk-answer" role="status"><strong>{value===null?'입력값을 확인하세요':format(value)+' '+tool.unit}</strong>
    <div>{tool.rule}</div></div>
    {value===null && <p>음수와 빈칸을 제외하고 입력하세요. 나누는 값은 0보다 커야 하며 축률은 100% 미만입니다.</p>}
    {value!==null && tool===tools.cloth && <svg viewBox="0 0 340 86" role="img" aria-label="재단 길이에서 수축과 시접을 제외하면 완성 길이가 남습니다">
      <rect x="5" y="5" width="330" height="32" rx="4" fill="var(--bk-blue-t)"/>
      <text x="170" y="26" fontSize="14" fill="var(--bk-blue-d)" textAnchor="middle">재단 {format(value)} cm</text>
      <rect x="18" y="44" width="304" height="34" fill="var(--bk-ok-t)"/>
      <path d="M65 44v34M275 44v34" stroke="var(--bk-ok)" strokeDasharray="4 2"/>
      <text x="170" y="66" textAnchor="middle" fill="var(--bk-ok)" fontSize="14">완성 {vals[0]} cm</text>
      {[41,298].map(x=><text key={x} x={x} y="66" textAnchor="middle" fontSize="14" fill="var(--bk-ok)">시접</text>)}
    </svg>}
    <button type="button" onClick={()=>set(tool.defaults)}>예시 값 복원</button>
  </>;
}

const drinks=[
  ["시럽 1, 라임즙 2, 탄산수 5의 비율로 240mL를 만듭니다. 시럽은?","30mL · 240 ÷ 8 × 1"],
  ["레몬즙 15mL에 사과즙을 세 배 넣습니다. 전체 용량은?","60mL · 15 + 45"],
  ["주스와 탄산수의 비율이 2 대 3입니다. 주스 60mL에 넣을 탄산수는?","90mL · 60 ÷ 2 × 3"],
  ["민트 시럽 10mL와 오렌지즙 40mL를 한 잔에 넣습니다. 세 잔 분량의 시럽은?","30mL · 10 × 3"]
];
function Recipe() {
  const [index,set]=useState(0);
  const [shown,show]=useState(false);
  return <><p>패스메이트가 만든 무알코올 배합 연습입니다. 실기 공개 레시피와 구분해 활용하세요.</p>
    <div className="bk-answer" role="status">{drinks[index][0]}{shown&&<div><strong>{drinks[index][1]}</strong></div>}</div>
    <div className="bk-actions"><button onClick={()=>show(!shown)} type="button">{shown?"정답 가리기":"정답 확인"}</button>
    <button type="button" onClick={()=>{set((index+1+Math.floor(Math.random()*(drinks.length-1)))%drinks.length);show(false);}}>다른 배합 문제</button></div></>;
}

export function StudyTools({slug}:{slug:string}) {
  const social=slug===welfare, tool=toolFor(slug);
  const day=useStudyDay();
  const reminder=social&&day?examNotice(day):"";
  useEffect(()=>{
    const sync=()=>{
      if(window.location.hash!=="#study-tools") return;
      const panel=document.querySelector<HTMLDetailsElement>("#study-tools details");
      if(panel){panel.open=true;panel.scrollIntoView({block:"start"});}
    };
    sync();
    window.addEventListener("hashchange",sync);
    return ()=>window.removeEventListener("hashchange",sync);
  },[slug]);
  if(!social && !tool && slug!=="조주기능사") return null;
  return <div className="bk-tools" id="study-tools">
    {social&&<><div className="bk-timing">{reminder && <b>{reminder}</b>}
      <a href={notice} target="_blank" rel="noreferrer">큐넷 제25회 시행계획 3~4쪽 ↗</a>
    </div></>}
    <details key={slug}>
      <summary>{social?"사회복지사 1급 과락·합격점수 계산기":tool?.title??"조주기능사 배합비 랜덤 퀴즈"}</summary>
      <div className="bk-inside">{social?<WelfareCalculator/>:tool?<SumTool tool={tool}/>:<Recipe/>}</div>
    </details>
  </div>;
}

function saveReminder(day:string,title:string,slug:string) {
  const d=day.replaceAll("-","");
  const text=calendarEvent(day,title,slug,new Date());
  const file=URL.createObjectURL(new Blob([text],{type:"text/calendar;charset=utf-8"}));
  const a=document.createElement("a");a.href=file;a.download="passmate-"+d+".ics";a.click();
  setTimeout(()=>URL.revokeObjectURL(file),3000);
}

export function StudyPlan({title,day,social,slug}:{title:string;day:string;social:boolean;slug:string}) {
  const [chosen,setDate]=useState("");
  const [count,setCount]=useState("70");
  const [checks, setChecks]=useState<boolean[]>(()=>Array(7).fill(false));
  const [saved, setSaved]=useState(false);
  const [message, setMessage]=useState("");
  useEffect(()=>{
    function load() {
      try {
        const plan=readPlans(localStorage.getItem(planKey)).find(p=>p.slug===slug);
        setSaved(!!plan);
        if (plan) { setDate(plan.target); setCount(plan.count); setChecks(plan.checked); }
      } catch { setMessage("저장할 수 없는 환경입니다. 인쇄 기능을 이용해 주세요."); }
    }
    load();
    function sync(e:StorageEvent) { if(e.key===planKey || e.key===null) load(); }
    window.addEventListener("storage",sync);
    return ()=>window.removeEventListener("storage",sync);
  },[slug]);
  const end=chosen||(social && day && day<="2027-01-16"?"2027-01-16":"");
  const days=day&&end?daysUntil(day,end):NaN;
  const next=day?new Date(Date.parse(day)+86400000).toISOString().slice(0,10):"";
  function write(remove=false, checked=checks, amount=count, target=end) {
    if (!remove && !/^[1-9]\d{0,5}$/.test(amount)) {
      setMessage("남은 문제 수를 1 이상으로 입력한 뒤 저장하세요.");
      return;
    }
    try {
      const nextPlans=changePlan(readPlans(localStorage.getItem(planKey)),slug,
        remove ? undefined : {slug,target,count:amount,checked,updated:Date.now()});
      if (nextPlans.length) localStorage.setItem(planKey,JSON.stringify(nextPlans));
      else localStorage.removeItem(planKey);
      setSaved(!remove);
      if(remove) {setChecks(Array(7).fill(false));setDate("");setCount("70");}
      setMessage(remove ? "이 기기에서 이 종목의 학습표를 삭제했습니다." : "이 브라우저에 저장했습니다. 홈에서 이어서 공부할 수 있어요.");
    } catch {setMessage("저장에 실패했습니다. 학습표를 인쇄해 주세요.");}
  }
  return <details className="bk-plan" id="weekly-plan">
    <summary>공부량 계산 · 복습 일정 · 학습표 인쇄</summary>
    <div className="bk-inside">
      <div className="bk-fields">
        <label>목표 시험일<input type="date" min={day} value={end} onChange={e=>{setDate(e.target.value);setMessage("");}} onBlur={()=>{if(saved) write();}}/></label>
        <label>남은 문제 수<input maxLength={6} inputMode="numeric" value={count} onChange={e=>{setCount(e.target.value);setMessage("");}} onBlur={()=>{if(saved) write();}}/></label>
      </div>
      <div className="bk-answer" role="status">{days>0 && /^[1-9]\d{0,5}$/.test(count)?'D-'+days+' · 오늘부터 전날까지 하루 '+Math.ceil(Number(count)/days)+'문제씩 풀어 보세요.':days===0?'시험 당일입니다. 오답을 가볍게 점검하세요.':'미래 날짜와 남은 문제 수를 입력하세요.'}</div>
      <h3>{title} · 7일 학습표</h3>
      <ol>{(social?["기초 1교시","실천 2교시","정책과 제도 3교시","과락 위험 과목","자주 틀린 보기","교시별 시간 연습","법령과 오답 최종 확인"]:["첫 기출 풀기","취약 단원 정리","두 번째 기출","틀린 보기 확인","취약 단원 재도전","모의시험","오답 최종 확인"]).map((line,i)=><li key={line}><label><input type="checkbox" checked={checks[i]} onChange={()=>{const updated=checks.map((b,n)=>n===i?!b:b);setChecks(updated);if(saved) write(false,updated);}}/> {i+1}일 · {line}</label></li>)}</ol>
      <p>{saved?"체크와 입력 내용은 이 브라우저에 자동 저장됩니다.":"학습표를 저장하면 이 브라우저에서만 체크한 내용과 목표를 이어서 볼 수 있습니다."} 복습 일정은 캘린더에 추가한 뒤 내일 오후 7시(한국 시간)에 열어 보세요.</p>
      <p role="status">{message}</p>
      <div className="bk-actions">{saved?<button type="button" onClick={()=>write(true)}>저장한 학습표 삭제</button>:<button type="button" className="bk-solve" onClick={()=>write()}>이 기기에 학습표 저장</button>}
        <button type="button" disabled={!next} onClick={()=>saveReminder(next,title,slug)}>내일 복습 일정 받기</button>
      <button type="button" onClick={()=>window.print()}>인쇄 / PDF 저장</button></div>
    </div>
  </details>;
}
