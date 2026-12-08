"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CbtMateLogo } from "@/components/logo";
import type { PracticalFact, PracticalSource } from "@/lib/practical-guides";
import { PRACTICAL_SYNCED_EVENT } from "@/lib/practical/record-events";

/**
 * 실기 탭·연습 화면 공통 부품.
 * CBT 종목 페이지의 '회차별 기출' 탭(왼쪽 선택 카드 + 오른쪽 선택 요약)과
 * 문제 풀이 화면의 상단 바(CBT MATE 로고 · 종목 · 상태)를 그대로 따른다.
 */

/** 문제은행 탭 카드 머리 (번호 · 제목 · 한 줄 설명) */
export function CardHead({ no, title, desc }: { no: string; title: string; desc?: string }) {
  return <div className="question-card-head"><span>{no}</span><div><strong>{title}</strong>{desc && <p>{desc}</p>}</div></div>;
}

/** 번호 카드 하나 */
export function InfoCard({ no, title, desc, children }: { no: string; title: string; desc?: string; children: ReactNode }) {
  return <section className="question-library-card ptab-block"><CardHead no={no} title={title} desc={desc} />{children}</section>;
}

/** 시험 기본 정보 (과목·방식·시간·합격 기준) */
export function ExamFacts({ facts }: { facts: PracticalFact[] }) {
  return <dl className="ptab-facts">{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}{fact.note && <small>{fact.note}</small>}</dd></div>)}</dl>;
}

export type PracticeLink = { href: string; label: string };
export type PracticeOption = {
  id: string;
  /** 칩 묶음 이름 (같은 이름끼리 한 줄) */
  group: string;
  label: string;
  title: string;
  desc: string;
  start: PracticeLink;
  more?: PracticeLink[];
};

/** 왼쪽: 연습 고르기 칩 · 오른쪽: 선택한 연습과 시작 버튼 */
export function PracticeChooser({ options, desc, aside, body, title = "연습 고르기" }: { options: PracticeOption[]; desc?: string; aside?: ReactNode; body?: ReactNode; title?: string }) {
  const [id, setId] = useState(options[0]?.id ?? "");
  const selected = options.find((option) => option.id === id) ?? options[0];
  if (!selected) return null;
  const groups = Array.from(new Set(options.map((option) => option.group)));
  return <div className="question-bank-grid ptab-chooser">
    <section className="question-library-card">
      <CardHead no="01" title={title} desc={desc ?? "연습할 내용을 고르세요."} />
      {body ?? groups.map((group) => <div key={group}>
        <h3 className="cbt-field-label">{group}</h3>
        <div className="cbt-chip-list">{options.filter((option) => option.group === group).map((option) => <button type="button" key={option.id} className={option.id === selected.id ? "is-active" : ""} aria-pressed={option.id === selected.id} onClick={() => setId(option.id)}>{option.label}</button>)}</div>
      </div>)}
    </section>
    <aside className="question-selection-panel" aria-live="polite">
      <span className="eyebrow">선택한 연습</span>
      <h2>{selected.title}</h2>
      <p>{selected.desc}</p>
      <div className="question-selection-actions">
        <Link className="button button-primary" href={selected.start.href} prefetch={false}>{selected.start.label}</Link>
        {selected.more?.map((link) => <Link key={link.href} className="button button-secondary" href={link.href} prefetch={false}>{link.label}</Link>)}
      </div>
      {aside}
      <PracticalAccountSync note />
    </aside>
  </div>;
}

/** 최근 기록 한 줄 */
export function RecentRuns({ items }: { items: { key: string; label: ReactNode }[] }) {
  if (items.length === 0) return null;
  return <div className="ptab-recent"><span>최근 기록</span><ul>{items.map((item) => <li key={item.key}>{item.label}</li>)}</ul></div>;
}

/** 브라우저에 저장된 최근 기록 (저장이 막혀도 빈 목록). 계정 기록과 합쳐지면 다시 읽는다 */
export function useStoredRuns<T>(key: string, limit = 4) {
  const [runs, setRuns] = useState<T[]>([]);
  useEffect(() => {
    const read = () => { try { const raw = window.localStorage.getItem(key); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) setRuns((parsed as T[]).slice(0, limit)); } catch { /* 기록 없이 표시 */ } };
    read();
    window.addEventListener(PRACTICAL_SYNCED_EVENT, read);
    return () => window.removeEventListener(PRACTICAL_SYNCED_EVENT, read);
  }, [key, limit]);
  return runs;
}

/** 계정 기록과 합쳐진 뒤 화면 값을 다시 읽는다 (연습 화면의 누적 통계용) */
export function usePracticalSynced(reload: () => void) {
  const latest = useRef(reload);
  useEffect(() => { latest.current = reload; });
  useEffect(() => {
    const run = () => latest.current();
    window.addEventListener(PRACTICAL_SYNCED_EVENT, run);
    return () => window.removeEventListener(PRACTICAL_SYNCED_EVENT, run);
  }, []);
}

/**
 * 계정 동기화: 로그인한 경우 실기 연습 기록을 계정과 맞춘다 (Supabase 코드는 필요할 때만 불러온다).
 * note를 주면 로그인 여부에 맞는 안내 한 줄을 보여 준다.
 */
export function PracticalAccountSync({ note = false }: { note?: boolean }) {
  const [state, setState] = useState<"guest" | "saved" | "unavailable" | null>(null);
  const [next, setNext] = useState("/cbt/");
  useEffect(() => {
    let alive = true;
    let stop: (() => void) | undefined;
    setNext(`${window.location.pathname}${window.location.hash || ""}`);
    import("@/lib/practical/account-sync")
      .then((mod) => { if (alive) stop = mod.watchPracticalRecords((value) => { if (alive) setState(value); }); })
      .catch(() => undefined);
    return () => { alive = false; stop?.(); };
  }, []);
  // 계정 저장소를 못 쓰면(연결 실패 등) 저장된다고 말하지 않는다
  if (!note || state === null || state === "unavailable") return null;
  if (state === "saved") return <p className="ptab-account">연습 기록은 계정에 저장돼 다른 기기에서도 이어집니다.</p>;
  return <p className="ptab-account">연습 기록은 이 브라우저에만 남아요. <Link href={`/account/login/?next=${encodeURIComponent(next)}`} prefetch={false}>로그인</Link>하면 계정에 저장돼 다른 기기에서도 볼 수 있어요.</p>;
}

/** 목록 */
export function PlainList({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return <Tag className={ordered ? "ptab-olist" : "ptab-list"}>{items.map((item, i) => <li key={i}>{item}</li>)}</Tag>;
}

/** 근거 한 줄 */
export function SourceLine({ sources, checkedAt, note }: { sources: (PracticalSource | undefined)[]; checkedAt: string; note?: string }) {
  const list = sources.filter((item): item is PracticalSource => Boolean(item));
  return <p className="ptab-source">근거 {list.map((item, i) => <span key={item.id}>{i > 0 ? " · " : ""}<a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a></span>)} · 확인 {checkedAt}{note ? `. ${note}` : ""}</p>;
}

/** 연습 화면 상단 바의 돌아가기: PC는 CBT MATE 로고, 휴대폰은 화살표 (문제 풀이 화면과 같은 자리) */
export function PracticeBack({ href }: { href: string }) {
  return <Link className="esim-back" href={href} prefetch={false} aria-label="실기 탭으로 돌아가기">
    <span className="esim-back__logo"><CbtMateLogo /></span>
    <span className="esim-back__arrow" aria-hidden="true">←</span>
  </Link>;
}
