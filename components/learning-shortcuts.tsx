"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORY_ORDER, certCategory } from "@/lib/cbt-catalog-layout";
import { publicQualifications, qualificationHref, rankedQualifications } from "@/lib/cbt-home-catalog";
import { readLocalStore, STORE_KEY, type LocalAttempt } from "@/lib/question-bank";
import { CbtIcon } from "./cbt-icons";
import { resumableAttempt } from "./cbt-my-study";

const choices = ["전체", ...CATEGORY_ORDER];
export function QuickExams() {
  const [category, setCategory] = useState("전체");
  const all = category === "전체";
  const items = (all ? rankedQualifications : rankedQualifications.filter(item => certCategory(item.title) === category)).slice(0, 6);
  return <section className="learning-quick" aria-labelledby="learning-quick-title">
    <div className="study-section-heading">
      <h2 id="learning-quick-title">기출문제 둘러보기</h2>
      <Link href={all ? "/cbt/" : `/cbt/?cat=${encodeURIComponent(category)}`} prefetch={false}>
        {category} {all ? "자격증" : "전체"} 보기 <CbtIcon name="chevron" size={16} />
      </Link>
    </div>
    <div className="study-filters" role="group" aria-label="종목 분류">
      {choices.map(name => <button type="button" key={name} aria-pressed={name === category}
        onClick={event => {
          setCategory(name);
          event.currentTarget.scrollIntoView({ inline: "nearest", block: "nearest" });
        }}>{name}</button>)}
    </div>
    <div className="learning-quick-grid">
      {items.map(item => <Link href={qualificationHref(item.slug)} prefetch={false} key={item.code}>
        <strong>{item.title}<CbtIcon name="arrow" className="qualification-arrow" /></strong>
        <span>{item.exams.toLocaleString("ko-KR")}개 회차<span className="quick-total"> · {item.questions.toLocaleString("ko-KR")}문항</span></span>
      </Link>)}
    </div>
  </section>;
}

export function ResumeExam() {
  const [attempt, setAttempt] = useState<LocalAttempt>();
  useEffect(() => {
    const refresh = () => setAttempt(resumableAttempt(readLocalStore().attempts));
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
  if (!attempt) return null;
  const item = publicQualifications.find(entry => entry.codes.includes(attempt.config.certId));
  if (!item) return null;
  const done = Object.keys(attempt.answers).length;
  return <Link className="study-resume" href={`${qualificationHref(item.slug)}exam/${encodeURIComponent(attempt.id)}/`} prefetch={false}>
    <div><strong>{item.title}</strong><span>{attempt.config.gradeMode === "instant" ? "즉시 채점" : "한번에 채점"} · {done} / {attempt.questionIds.length}문항</span></div>
    <progress aria-label="응답 진행률" value={done} max={attempt.questionIds.length} />
    <b>이어 풀기 <CbtIcon name="arrow" size={18} /></b>
  </Link>;
}
