"use client";

import Link from "next/link";
import { useMemo, type ReactNode } from "react";
import { CbtIcon } from "@/components/cbt-icons";
import { readAttemptMeta, type AttemptMeta } from "@/lib/cbt-attempt-meta";
import { belongsToQualification, qualificationGroups } from "@/lib/question-bank-groups";
import { certSlug, type Dataset, type LocalAttempt, type LocalStore } from "@/lib/question-bank";
import { timeLeftSeconds } from "@/lib/exam-time";
import { formatScore } from "@/lib/cbt-pass-rule";

const shortDate = (value?: string) => value ? new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric" }).format(new Date(value)) : "";
const modeName = (attempt: LocalAttempt) => attempt.config.gradeMode === "instant" ? "한 문제씩 채점" : "시험처럼 풀기";

/** 응시 기록의 종목 이름과 링크 (첫 화면은 종목 목록만 있으므로 목록에서 찾는다) */
function useAttemptNamer(dataset: Dataset) {
  const groups = useMemo(() => qualificationGroups(dataset.certs), [dataset.certs]);
  return (attempt: LocalAttempt) => {
    const group = groups.find((item) => belongsToQualification(item, attempt.config.certId));
    const name = group?.name || dataset.certs.find((cert) => cert.id === attempt.config.certId)?.name || "이전 시험";
    const slug = attempt.config.certSlug || (group ? certSlug(group) : "");
    return { name, href: slug ? `/cbt/${encodeURIComponent(slug)}/exam/${attempt.id}/` : "" };
  };
}

export function firstUnanswered(attempt: LocalAttempt) {
  const index = attempt.questionIds.findIndex((id) => attempt.answers[id] === undefined);
  return index < 0 ? attempt.questionIds.length - 1 : index;
}

export function resumableAttempt(attempts: LocalAttempt[], match: (attempt: LocalAttempt) => boolean = () => true) {
  return attempts
    .filter((attempt) => attempt.questionIds.length > 0 && attempt.status === "in_progress" && match(attempt) && !(attempt.endAt && timeLeftSeconds(attempt.endAt) === 0))
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt))[0];
}

/** 점수 옆에 붙는 판정 표시. 판정 기록이 없는 예전 응시는 점수만 보여 준다 */
export function VerdictText({ meta, score }: { meta?: AttemptMeta; score?: number }) {
  const value = meta?.score ?? score ?? 0;
  const tone = meta?.verdict === "pass" ? "is-pass" : meta?.verdict ? "is-fail" : "";
  const word = meta?.verdict === "pass" ? "합격" : meta?.verdict === "cutoff" ? "과락" : meta?.verdict === "fail" ? "불합격" : "";
  return <>
    {meta?.verdict && <span className={`bk-pill ${meta.verdict === "pass" ? "is-ok" : "is-bad"}`}>{meta.verdict === "cutoff" ? `과락 ${meta.cutoffCount || 1}과목` : word}</span>}
    <b className={`bk-score ${tone}`}>{formatScore(value)}점{word && <span className="bk-score-tag"> · {word}</span>}</b>
  </>;
}

export function hasMyStudy(store: LocalStore) {
  return store.attempts.length > 0 || store.bookmarks.length > 0 || Object.values(store.wrongNotes).some((note) => note.wrongCount > 0);
}

export function CbtMyStudy({ dataset, store, finder }: { dataset: Dataset; store: LocalStore; finder: ReactNode }) {
  const nameOf = useAttemptNamer(dataset);
  const meta = useMemo(() => readAttemptMeta(), [store]);
  const resume = resumableAttempt(store.attempts);
  const recent = store.attempts.filter((attempt) => attempt.status === "submitted").sort((a, b) => (b.submittedAt || "").localeCompare(a.submittedAt || "")).slice(0, 3);
  const wrong = Object.values(store.wrongNotes).filter((note) => note.wrongCount > 0).length;
  const bookmarks = store.bookmarks.length;
  const expired = store.attempts.filter(item => item.status === "in_progress" && timeLeftSeconds(item.endAt) === 0)
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt))[0];
  const expiredInfo = expired && nameOf(expired);
  const resumeInfo = resume && nameOf(resume);
  const done = resume ? Object.keys(resume.answers).length : 0;
  const next = resume ? firstUnanswered(resume) + 1 : 0;

  return <div className="bk-home">
    <section className="bk-my" aria-labelledby="bk-my-title">
      <h2 className="bk-h1" id="bk-my-title"><span className="bk-pc">{resume ? "이어서 공부해 볼까요?" : "내 학습"}</span><span className="bk-m">내 학습</span></h2>
      {resume && resumeInfo && <section className="bk-resume" aria-label="풀던 시험">
        <small>풀이 중 · {modeName(resume)}</small>
        <h3>{resumeInfo.name}<span className="bk-resume-round">{meta[resume.id]?.label || `${resume.questionIds.length}문항`}</span></h3>
        <div className="bk-resume-row"><b>{done}<small> / {resume.questionIds.length}문제</small></b></div>
        <i className="bk-bar" role="progressbar" aria-label="푼 문제" aria-valuenow={done} aria-valuemin={0} aria-valuemax={resume.questionIds.length}><b style={{ width: `${done / Math.max(1, resume.questionIds.length) * 100}%` }} /></i>
        {resumeInfo.href && <Link className="bk-resume-go" href={resumeInfo.href}>{next}번{done ? "부터" : ""} 이어 풀기<CbtIcon name="arrow" size={18} /></Link>}
      </section>}
      {expiredInfo && <Link className="bk-expired" href={expiredInfo.href || "/cbt/history/"} prefetch={false}>
        <span>{expiredInfo.name} · 시간 종료</span><b>결과 확인하기 <CbtIcon name="chevron" size={16} /></b>
      </Link>}
      {(wrong > 0 || bookmarks > 0) && <div className="bk-tiles">
        <Link className="bk-tile" href="/cbt/wrong-notes/"><CbtIcon name="note" size={18} stroke={1.8} /><span>오답노트</span><b>{wrong.toLocaleString()}</b><CbtIcon name="chevron" size={16} className="bk-tile-go" /></Link>
        <Link className="bk-tile" href="/cbt/bookmarks/"><CbtIcon name="bookmark" size={18} stroke={1.8} /><span>북마크</span><b>{bookmarks.toLocaleString()}</b><CbtIcon name="chevron" size={16} className="bk-tile-go" /></Link>
      </div>}
      {recent.length > 0 && <section className="bk-recent" aria-labelledby="bk-recent-title">
        <div className="bk-sec-h"><h3 id="bk-recent-title">최근 학습</h3><Link href="/cbt/history/">전체 기록<CbtIcon name="chevron" size={15} /></Link></div>
        <ul className="bk-rows">{recent.map((attempt) => {
          const info = nameOf(attempt);
          const body = <><span className="bk-row-main"><b>{info.name}{meta[attempt.id]?.label ? ` ${meta[attempt.id].label}` : ""}</b><span>{shortDate(attempt.submittedAt)} · {modeName(attempt)}</span></span><span className="bk-row-side"><VerdictText meta={meta[attempt.id]} score={attempt.score} /></span><CbtIcon name="chevron" size={16} className="bk-row-go" /></>;
          return <li key={attempt.id}>{info.href ? <Link href={info.href}>{body}</Link> : <div>{body}</div>}</li>;
        })}</ul>
      </section>}
    </section>
    <section className="bk-finder" aria-labelledby="bk-finder-title">
      <h2 className="bk-h2" id="bk-finder-title">다른 시험 찾기</h2>
      {finder}
    </section>
  </div>;
}
