"use client";

import { useEffect, useMemo, useState } from "react";
import type { LocalStore, Question } from "@/lib/question-bank";
import { dailySet, koreanDay, welfare } from "@/lib/study-tools";
import { StudyPlan, useStudyDay } from "./study-tools";

type Props = {
  slug:string; title:string; questions:Question[]; store:LocalStore;
  launch:(ids:string[],label:string)=>void;
};

export function DailyPractice({slug,title,questions,store,launch}:Props) {
  const day=useStudyDay();
  const social=slug===welfare;
  const [period,choose]=useState(0);
  const [link,setLink]=useState("");
  const [message,setMessage]=useState("");
  const [fallback,setFallback]=useState("");
  useEffect(()=>{
    const sync=()=>{
      const hash=window.location.hash;
      if (["#weekly-plan","#today-practice","#review-wrong"].includes(hash)) {
        const plan=document.querySelector<HTMLDetailsElement>("#weekly-plan");
        if(plan && hash==="#weekly-plan") plan.open=true;
        const control=document.querySelector<HTMLElement>(hash==="#weekly-plan" ? "#weekly-plan summary"
          : hash==="#review-wrong" ? ".bk-daily .bk-wrong, .bk-daily .bk-no-wrong" : ".bk-daily .bk-solve");
        control?.scrollIntoView({block:"center"});
        control?.focus({preventScroll:true});
      }
      const review=social && /^#review-[123]$/.test(hash);
      if(review){
        setLink("");choose(Number(hash.slice(-1)));setMessage("");setFallback("");
        const button=document.querySelector<HTMLButtonElement>(".bk-daily .bk-solve");
        button?.scrollIntoView({block:"center"});button?.focus({preventScroll:true});
        return;
      }
      setLink(hash.startsWith("#daily=")?hash:"");
      choose(Number(hash.match(/^#daily=\d{4}-\d{2}-\d{2}\.([0-3])\./)?.[1]||0));
      setMessage("");setFallback("");
    };
    sync();window.addEventListener("hashchange",sync);
    return ()=>window.removeEventListener("hashchange",sync);
  },[social,day,!!questions.length]);
  const selectedDay=link?link.slice(7,17):day;
  const pick=useMemo(()=>dailySet(questions,slug,selectedDay,period),[questions,slug,selectedDay,period]);
  const wrong=useMemo(()=>questions.filter(q=>{
    const note=store.wrongNotes[q.id];
    return note?.wrongCount>0&&!note.mastered;
  }).sort((a,b)=>store.wrongNotes[b.id].lastWrongAt.localeCompare(store.wrongNotes[a.id].lastWrongAt)).slice(0,10).map(q=>q.id),[questions,store]);
  const invalid=!!link&&pick?.fragment!==link;
  const days=useMemo(()=>new Set(store.attempts.filter(a=>a.config.certSlug===slug&&a.status==="submitted"&&a.submittedAt&&Number.isFinite(Date.parse(a.submittedAt))).map(a=>koreanDay(Date.parse(a.submittedAt!)))),[slug,store]);
  const week=day?Array.from({length:7},(_,i)=>new Date(Date.parse(day)-(6-i)*86400000).toISOString().slice(0,10)):[];
  const done=week.filter(d=>days.has(d)).length;
  function change(p:number) {
    if(link || window.location.hash.startsWith("#review-")) window.history.replaceState(window.history.state,"",window.location.pathname+window.location.search);
    setLink("");choose(p);setMessage("");setFallback("");
  }
  if(!day||!questions.length) return null;
  const shareUrl=pick?window.location.origin+window.location.pathname+pick.fragment:"";
  async function share(native:boolean) {
    setMessage("");setFallback("");
    try{
      if(native&&navigator.share) {
        await navigator.share({title:title+" 기출 연습",text:title+" 같은 문제에 도전해 보세요.",url:shareUrl});
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setMessage("링크를 복사했습니다. 점수와 답안은 공유되지 않습니다.");
      }
    }catch(e){if((e as Error).name!=="AbortError")setFallback(shareUrl);}
  }
  return <section id="today-practice" className="bk-daily" aria-label="매일 기출 연습">
    {invalid?<div role="alert">문항 구성이 바뀌었거나 올바르지 않은 공유 링크입니다. <button type="button" onClick={()=>change(0)}>오늘 문제 보기</button></div>:pick&&<>
      <div className="bk-actions">
        {social&&<select aria-label="연습 교시" value={period} onChange={e=>change(Number(e.target.value))}>
          <option value="0">전 교시</option><option value="1">1교시 기초</option><option value="2">2교시 실천</option><option value="3">3교시 정책과 제도</option>
        </select>}
        <button type="button" className="bk-solve" onClick={()=>launch(pick.ids,(period?period+"교시 · ":"")+selectedDay+" 기출 연습")}>{link?"공유받은":"오늘의"} {pick.ids.length}문제 풀기</button>
        <button type="button" onClick={()=>share(false)}>문제 링크 복사</button>
        {typeof navigator.share==="function"&&<button type="button" onClick={()=>share(true)}>공유하기</button>}
        {link&&<button type="button" onClick={()=>change(0)}>오늘 문제로</button>}
        {!!wrong.length&&<button id="review-wrong" className="bk-wrong" type="button" onClick={()=>launch(wrong,"오답 복습")}>오답 {wrong.length}개 다시 풀기</button>}
      </div>
      {!wrong.length&&<p className="bk-no-wrong" id="review-wrong" tabIndex={-1}>이 종목에 복습할 오답이 없습니다. 오늘의 문제로 연습해 보세요.</p>}
      {fallback&&<label>아래 링크를 복사하세요<input aria-label="같은 문제 링크" value={fallback} readOnly onFocus={e=>e.target.select()}/></label>}
      {message&&<p role="status">{message}</p>}
    </>}
    <div className="bk-days"><span>최근 7일 중 {done}일 풀이 완료</span><span aria-hidden="true">{week.map(d=><i key={d} data-active={days.has(d)}/>)}</span></div>
    <StudyPlan slug={slug} title={title} day={day} social={social}/>
  </section>;
}
export function ResultCard({title,score,total}:{title:string;score:number;total:number}) {
  function download(){
    const canvas=document.createElement("canvas");
    canvas.width=1080;canvas.height=1080;
    const ctx=canvas.getContext("2d");
    if(!ctx) return;
    ctx.fillStyle="#153b9a";ctx.fillRect(0,0,1080,1080);
    ctx.fillStyle="#ffffff";ctx.textAlign="center";
    for(const [line,size,y] of [["PASSMATE",42,135],[title,67,330],[total+"문제 연습",48,440],[score+"점",174,675],["나도 오늘의 기출문제에 도전하기",43,855],["www.mypassmate.com",37,949]] as const){
      ctx.font="bold "+size+"px sans-serif";ctx.fillText(line,540,y,950);
    }
    const a=document.createElement("a");a.href=canvas.toDataURL("image/png");a.download="passmate-practice.png";a.click();
  }
  return <div className="bk-actions"><button type="button" onClick={download}>내 점수 카드 저장</button><small>종목과 연습 점수가 담긴 이미지를 기기에 저장합니다.</small></div>;
}
