"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { readLocalStore, STORE_KEY } from "@/lib/question-bank";
import { calendarEvent, planKey, readPlans, returnTopics } from "@/lib/return-study";
import { useStudyDay } from "./study-tools";

export function ReturnStudy({compact=false}:{compact?:boolean}={}) {
  const day = useStudyDay();
  const [topics, setTopics] = useState<ReturnType<typeof returnTopics>>([]);
  const [index, select] = useState(0);
  useEffect(() => {
    if (!day) return;
    function refresh() {
      let plans = null;
      try { plans = localStorage.getItem(planKey); } catch { /* optional device storage */ }
      setTopics(returnTopics(readLocalStore(), readPlans(plans), publicQualifications, day));
    }
    function sync(event: StorageEvent) {
      if (!event.key || [planKey, STORE_KEY].includes(event.key)) refresh();
    }
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", sync);
    window.addEventListener("cbt-store", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", sync);
      window.removeEventListener("cbt-store", refresh);
    };
  }, [day]);
  const item = topics[index] || topics[0];
  if (!item) return null;
  const href = qualificationHref(item.slug);
  if(compact) return <section className="clean-resume">
    <div className="clean-heading"><h2>내 학습</h2><Link href="/cbt/history/">학습 기록 ›</Link></div>
    <div className="resume-line completed">
      <div className="resume-copy"><strong>{item.title}</strong><span>최근 7일 중 {item.days}일 학습</span></div>
      <Link className="resume-go" href={href+(item.doneToday ? "#review-wrong" : "#today-practice")}>{item.doneToday ? "복습하기" : "오늘의 문제"} →</Link>
    </div></section>;
  return <section className="bk-return" aria-label="내 기기에서 최근 공부한 종목">
    <div>
      <span>{item.doneToday ? "오늘 풀이 완료" : "오늘의 기출 연습"} · 최근 7일 중 {item.days}일 학습</span>
      {topics.length > 1 ?
        <select aria-label="최근 공부한 종목" value={item.slug} onChange={e=>select(e.currentTarget.selectedIndex)}>
          {topics.map(t=><option value={t.slug} key={t.slug}>{t.title}</option>)}
        </select> : <strong>{item.title}</strong>}
    </div>
    <div className="bk-actions">
      <Link href={href+"#weekly-plan"} prefetch={false}>학습표{item.steps !== undefined ? " "+item.steps+"/7" : " 만들기"}</Link>
      <Link href={href+(item.doneToday ? "#review-wrong" : "#today-practice")} prefetch={false} className="bk-solve">
        {item.doneToday ? "복습할 문제 확인" : "오늘 문제 보기"} <span aria-hidden="true">→</span>
      </Link>
    </div>
  </section>;
}

export function Reminder({title,slug}:{title:string;slug:string}) {
  const day = useStudyDay();
  const next = day ? new Date(Date.parse(day)+86400000).toISOString().slice(0,10) : "";
  function download() {
    const file = URL.createObjectURL(new Blob([calendarEvent(next,title,slug,new Date())],{type:"text/calendar;charset=utf-8"}));
    const a = document.createElement("a");
    a.href=file;
    a.download="passmate-"+next+".ics";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(file),3000);
  }
  return <div className="bk-follow">
    <div><strong>내일도 {title} 연습하기</strong>
      <p>파일을 캘린더에 추가하면 내일 오후 7시(한국 시간)에 이 종목으로 돌아올 수 있어요.</p>
    </div>
    <div className="bk-actions">
      <Link prefetch={false} href={qualificationHref(slug)+"#weekly-plan"}>7일 학습표</Link>
      <button type="button" disabled={!next} onClick={download}>내일 복습 일정 받기</button>
    </div>
  </div>;
}
