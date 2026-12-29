"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { checkNumber, type Drill } from "@/lib/quick-practice";

export function QuickPractice({items,title,href}:{items:Drill[];title:string;href:string}) {
  const [round,setRound]=useState(()=>items.map((_,i)=>i));
  const [step,setStep]=useState(0);
  const [missed,setMissed]=useState<number[]>([]);
  const [input,setInput]=useState("");
  const [mark,setMark]=useState<ReturnType<typeof checkNumber>>();
  const [copy,result]=useState("");
  const index=round[step];
  const current=items[index];
  const finished=step>=round.length;
  function reset(next:number[]) {
    setStep(0);setMissed([]);setRound(next);setInput("");setMark(undefined);result("");
  }
  useEffect(()=>{
    function sync() {
      const i=items.findIndex(q=>window.location.hash==="#try-"+q.id);
      if(i<0) return;
      reset(items.map((_,n)=>(i+n)%items.length));
      document.getElementById("quick-practice")?.scrollIntoView({block:"start"});
    }
    sync();
    window.addEventListener("hashchange",sync);
    return ()=>window.removeEventListener("hashchange",sync);
  },[items]);
  const graded=mark==="correct"||mark==="retry";
  const link=typeof window!=="undefined" && current ? window.location.origin+window.location.pathname+"#try-"+current.id : "";
  return <section id="quick-practice" className="bk-drill" aria-labelledby="drill-title">
    <div className="bk-drill-head">
      <h2 id="drill-title">{title} 계산 연습</h2>
      <span>{finished?"채점 완료":(step+1)+" / "+round.length+"문제"}</span>
    </div>
    {finished?<div aria-live="polite">
      <strong>{round.length}문제 중 {round.length-missed.length}문제를 맞혔어요.</strong>
      <p>{missed.length?"한 번 더 계산해 보고 풀이에서 단위를 확인하세요.":"이제 같은 종목의 기출문제로 연습해 보세요."}</p>
      <div className="bk-actions">
        {missed.length>0&&<button type="button" onClick={()=>reset(missed)}>틀린 {missed.length}문제만 다시 풀기</button>}
        <Link prefetch={false} href={href+"#today-practice"} className="bk-solve">오늘의 기출 풀기</Link>
        <button type="button" onClick={()=>reset(items.map((_,i)=>i))}>처음부터</button>
      </div>
    </div>:<>
      <p className="bk-prompt" aria-live="polite">{current.question}</p>
      <p>연습 조건 · {current.assumption}</p>
      <form onSubmit={e=>{
        e.preventDefault();
        if(graded) return;
        const status=checkNumber(input,current);
        setMark(status);
        if(status==="retry") setMissed(prev=>prev.includes(index)?prev:[...prev,index]);
      }}>
        <label>내 답 <input aria-label="계산한 수치" maxLength={24} autoComplete="off"
          inputMode={current.result.value<0?"text":"decimal"} placeholder="숫자만 입력"
          readOnly={graded} value={input} onChange={e=>{setInput(e.target.value);setMark(undefined);}}/>
          <b>{current.result.unit}</b>
        </label>
        {!graded&&<button type="submit" className="bk-solve">정답 확인</button>}
      </form>
      <div role="status">
        {mark==="invalid"&&<p>단위를 제외하고 숫자를 입력하세요. 소수점은 점으로 표시합니다.</p>}
        {graded&&<div className="bk-solution">
          <strong>{mark==="correct"?"정답입니다.":"다시 확인해 보세요."} 답은 {current.answer}입니다.</strong>
          <p>{current.formula}</p>
          {mark==="retry"&&<p>{current.mistake}</p>}
        </div>}
      </div>
      <div className="bk-actions">
        {graded&&<button type="button" className="bk-solve" onClick={()=>{
          setStep(step+1);setInput("");setMark(undefined);result("");
        }}>{step+1===round.length?"결과 보기":"다음 문제"}</button>}
        <a href={"#"+current.id}>풀이 과정 보기</a>
        <button type="button" onClick={async()=>{
          try {await navigator.clipboard.writeText(link);result("문제 링크를 복사했습니다. 입력한 답은 포함되지 않습니다.");}
          catch {result(link);}
        }}>문제 링크 복사</button>
      </div>
      {copy&&<p role="status">{copy.startsWith("https:")||copy.startsWith("http:")?<input aria-label="공유할 문제 주소" readOnly onFocus={e=>e.currentTarget.select()} value={copy}/>:copy}</p>}
      <small>패스메이트 자체 연습 문제입니다. 채점 결과는 이 화면에서만 표시됩니다.</small>
    </>}
  </section>;
}
