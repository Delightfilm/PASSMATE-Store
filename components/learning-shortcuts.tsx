"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ReturnStudy } from "./return-study";
import { koreanDay } from "@/lib/study-tools";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { readLocalStore, STORE_KEY, type LocalAttempt } from "@/lib/question-bank";
import { CbtIcon } from "./cbt-icons";
import { resumableAttempt } from "./cbt-my-study";

export function ResumeExam({inHistory=false}:{inHistory?:boolean}={}) {
  const [week,setWeek] = useState<{name:string;day:string;done:boolean}[]>([]);
  const [attempt, setAttempt] = useState<LocalAttempt>();
  useEffect(() => {
    const refresh = () => {
      const { attempts } = readLocalStore();
      setAttempt(resumableAttempt(attempts));
      const completed = new Set(attempts.flatMap(a => {
        const timestamp = a.submittedAt || (Object.keys(a.answers).length ? a.startedAt : "");
        return timestamp && Number.isFinite(Date.parse(timestamp)) ? [koreanDay(Date.parse(timestamp))] : [];
      }));
      const today = Date.parse(koreanDay());
      setWeek(Array.from({length:7},(_,i)=>{
        const date = new Date(today+(i-6)*86400000);
        const day = date.toISOString().slice(0,10);
        return {name:"일월화수목금토"[date.getUTCDay()],day,done:completed.has(day)};
      }));
    };
    const onStorage = (event: StorageEvent) => { if (!event.key || event.key === STORE_KEY) refresh(); };
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", onStorage);
    window.addEventListener("cbt-store", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("cbt-store", refresh);
    };
  }, []);
  useEffect(() => {
    if (!attempt?.endAt) return;
    const timer = window.setTimeout(() => setAttempt(resumableAttempt(readLocalStore().attempts)), Math.min(2147483647, Date.parse(attempt.endAt) - Date.now() + 1));
    return () => clearTimeout(timer);
  }, [attempt]);
  if (!attempt) return inHistory ? null : <ReturnStudy compact />;
  const item = publicQualifications.find(entry => entry.codes.includes(attempt.config.certId));
  if (!item) return null;
  const done = Object.keys(attempt.answers).length;
  return <section className="clean-resume">
    {!inHistory && <div className="clean-heading"><h2>내 학습</h2><Link href="/cbt/history/">학습 기록 <CbtIcon name="chevron" size={16}/></Link></div>}
    <Link className="resume-line" href={`${qualificationHref(item.slug)}exam/${encodeURIComponent(attempt.id)}/`} prefetch={false}>
      <Image src="/learn/icon6.webp" unoptimized width={77} height={77} alt="" />
      <div className="resume-copy"><strong>{item.title}</strong><span>{attempt.config.gradeMode === "instant" ? "즉시 채점" : "한번에 채점"}　<b>{done}</b> / {attempt.questionIds.length}</span>
        <progress aria-label="응답 진행률" value={done} max={attempt.questionIds.length} /></div>
      <div className="resume-week"><span>최근 7일 <b>{week.filter(d=>d.done).length}일 학습</b></span><ol>{week.map(d=><li key={d.day} className={d.done?"done":""} aria-label={d.day+(d.done?" 학습 완료":" 학습 없음")}>{d.done?<CbtIcon name="check" size={15} />:d.name}</li>)}</ol></div>
      <b className="resume-go">이어 풀기 <CbtIcon name="arrow" size={18} /></b>
    </Link>
  </section>;
}
