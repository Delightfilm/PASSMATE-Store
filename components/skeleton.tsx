"use client";

import { CbtIcon } from "./cbt-icons";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/**
 * 로딩 자리표시(스켈레톤). 실제 화면과 같은 자리·크기의 블록을 브랜드 파란빛으로 칠하고 빛이 지나가게 한다.
 * 빨리 끝나는 로딩에서 깜빡이지 않도록 기본 300ms 뒤에 나타난다 (문제 자료 로딩 안내와 같은 기준).
 */
export const SKELETON_DELAY_MS = 300;

type BoneProps = { w?: number | string; h?: number | string; r?: number | string; className?: string; style?: CSSProperties };
export function Bone({ w = "100%", h = 14, r, className = "", style }: BoneProps) {
  return <span className={`sk-bone ${className}`} style={{ width: w, height: h, borderRadius: r, ...style }} aria-hidden="true" />;
}

/** 지연 표시: delay 전에는 같은 높이의 빈 자리만 둔다 */
export function DelayedSkeleton({ children, delay = SKELETON_DELAY_MS, label = "불러오는 중" }: { children: ReactNode; delay?: number; label?: string }) {
  const [shown, setShown] = useState(delay <= 0);
  useEffect(() => {
    if (delay <= 0) return;
    const timer = window.setTimeout(() => setShown(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay]);
  return <div className={`sk-root${shown ? " is-shown" : ""}`} role="status" aria-busy="true" aria-label={label}><div inert aria-hidden="true">{children}</div></div>;
}

const repeat = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Inline masks keep the parent typography and line box, including mobile overrides. */
function Ink({ w = "6em" }: { w?: string | number }) {
  return <i className="sk-bone sk-ink" style={{ width: w }} />;
}

export function CatalogSkeleton() {
  return <DelayedSkeleton label="종목 목록을 불러오는 중">
    <div className="clean-bank">
      <h2><Ink w="3.5em" /></h2>
      <div className="cbt-hsearch"><div className="study-search"><Bone w="48%" h={16} style={{ marginLeft: 16 }} /></div></div>
      <div id="browse" className="cbt-dir-anchor" />
      <div className="study-filters">{[49, 74, 56, 82, 67, 67, 53].map((w, i) =>
        <button key={i} disabled type="button"><Ink w={w} /></button>)}</div>
      <section className="cbt-dir-section">
        <h3><Ink /></h3>
        <ul className="cbt-dir-list">{repeat(12).map(i => <li key={i}>
          <div className="cbt-dir-item">
            <i className="sk-bone" /><strong><Ink w={i % 3 === 0 ? "7em" : "5em"} /></strong>
            <span><Ink w="8em" /></span>
          </div>
        </li>)}</ul>
        <div className="show-more"><Ink w={65} /></div>
      </section>
    </div>
  </DelayedSkeleton>;
}

function RoundSkeleton() {
  return <div className="bk-cert">
    <section className="bk-cert-main">
      <h2 className="bk-label"><Ink w="4em" /></h2>
      <div className="bk-years">{repeat(7).map(i => <button key={i} type="button" className="bk-yr" disabled><Ink w={35} /></button>)}</div>
      <h2 className="bk-label"><Ink w="4em" /></h2>
      <div className="bk-opts">{repeat(4).map(i => <div key={i} className="bk-opt">
        <Bone w={20} h={20} r="50%" /><div className="bk-opt-main"><b><Ink /></b><small><Ink w="10em" /></small></div>
      </div>)}</div>
    </section>
    <aside className="bk-cert-side">
      <div className="bk-side-head"><small><Ink /></small><h3><Ink w="8em" /></h3><p><Ink w="6em" /></p></div>
      <h2 className="bk-label bk-m"><Ink /></h2>
      <div className="bk-opts">{repeat(2).map(i => <div className="bk-opt" key={i}><Bone w={20} h={20} r="50%" /><div className="bk-opt-main"><b><Ink /></b><small><Ink w="9em" />{i === 0 && <> <Ink w="7em" /></>}</small></div></div>)}</div>
      <div className="bk-cta"><small className="bk-m"><Ink w="55%" /></small><div className="bk-btn sk-bone" /></div>
    </aside>
  </div>;
}

// Disabled controls inherit the same line boxes, wrap rules and target sizes as the loaded UI.
function MaskButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <button type="button" disabled className={className + " sk-control"}><span>{children}</span></button>;
}

export function ArchivePreview({ initialYears, social, pending = false }: {
  initialYears: [string, number][]; social: boolean; pending?: boolean;
}) {
  return <div className="year-index archive-preview">
    <div className="clean-heading"><h2>연도별 기출문제</h2>
      {pending && social && <select aria-label="교시 선택" disabled><option>전체 교시</option></select>}
    </div>
    {(pending ? initialYears.slice(0, 6) : initialYears).map(([year, count]) =>
      <div className="year-row" key={year}>
        <CbtIcon name="note" size={20} /><strong>{year}년 기출문제</strong>
        <small>{social && count === 3 ? "1~3교시" : count + "개 자료"}</small>
        {pending && <b><Bone w={44} h={14} /></b>}
      </div>)}
    {pending && initialYears.length > 6 && <div className="more-years">이전 연도 {initialYears.length - 6}개</div>}
  </div>;
}

export function SubjectSkeleton({ social, practical, papers, subjectCount = 1, signedIn, initialYears }: {
  initialYears?: [string, number][];
  social: boolean; practical: boolean; papers?: number; subjectCount?: number; signedIn?: boolean;
}) {
  const [tab, setTab] = useState("");
  const [share, setShare] = useState(false);
  useEffect(() => {
    setShare(typeof navigator.share === "function");
    const sync = () => {
      const next = location.hash.slice(1) || new URLSearchParams(location.search).get("tab") || "";
      setTab(next === "practical" && !practical ? "" : next);
    };
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => { window.removeEventListener("hashchange", sync); window.removeEventListener("popstate", sync); };
  }, [practical]);
  const detail = ["rounds", "mock", "builder", "subjects", "records", "practical"].includes(tab);
  const modes = <div className="paper-modes"><div className="question-bank-tabs">
    {[66, 38, 50, 63, ...(practical ? [26] : []), 42].map((w, i) =>
      <button type="button" key={i} disabled>{i === 0 || i === 3 ? <>
        <span className="tab-full"><Ink w={w} /></span><span className="tab-short"><Ink w={i === 0 ? 38 : 26} /></span>
      </> : <Ink w={w} />}</button>)}
  </div></div>;
  // The public release already has the same per-year counts as the live picker.
  // Keep real headings and dates outside the inert, delayed loading region.
  if (initialYears?.length && (!tab || tab === "exams")) {
    return <div className="paper-controls">
      <ArchivePreview initialYears={initialYears} social={social} pending />
      <DelayedSkeleton label="기출문제를 불러오는 중">{modes}</DelayedSkeleton>
    </div>;
  }
  return <DelayedSkeleton label="기출문제를 불러오는 중">
    <section className="bk-daily"><div className="bk-actions">
      {social && <Bone w={108} h={44} />}
      <button type="button" disabled><Ink w={109} /></button>
      <button type="button" disabled><Ink w={78} /></button>
      {share && <button type="button" disabled><Ink w={56} /></button>}
    </div>
      <div className="bk-days"><span><Ink w="10em" /></span><span>{repeat(7).map(i => <i className="sk-bone" key={i} />)}</span></div>
      <details className="bk-plan"><summary><Ink w="12em" /></summary></details>
    </section>
    <div className="paper-controls">
      {tab === "rounds" && <button className="back-years" type="button" disabled><Ink w={116} /></button>}
      {detail && modes}
      {tab === "records" ? <div className="question-empty cbt-empty"><strong><Ink w="10em" /></strong></div> :
        tab === "rounds" ? <RoundSkeleton /> : tab === "practical" ? <PracticeBody /> :
        tab === "mock" ? <div className="mock-exam-layout">
          <section className="mock-exam-card mock-preflight">
            <h2><Ink w="7em" /></h2>
            <label className="builder-field-label"><span><Ink /></span><select disabled className="sk-control" /></label>
            <strong className="mock-preflight-total"><Ink w="5.2em" /></strong><p><Ink w="14em" /></p>
            <div className="mock-subject-list">{repeat(subjectCount).map(i =>
              <div key={i}><span><Ink /></span><strong><Ink w="3em" /></strong></div>)}</div>
            <p className="mock-reference"><Ink w="12em" /></p>
            <div className="mock-candidate"><span><Ink w="8em" /></span></div>
          </section>
          <aside className="mock-exam-start"><h2><Ink w="4em" /></h2>
            <p className="mock-rights"><Ink /></p>
            <label className="mock-guide-toggle"><input type="checkbox" disabled /><Ink w="8em" /></label>
            <MaskButton className="button button-primary">안내 보기 →</MaskButton>
            <small><Ink w="14em" /></small>
          </aside>
        </div> : tab === "builder" ? <div className="question-builder-grid custom-builder">
          <section className="builder-card">
            <div className="custom-builder-heading"><div><span className="eyebrow"><Ink w="4em" /></span><h2><Ink /></h2></div><Bone w={92} h={30} /></div>
            <fieldset className="cbt-builder-group"><legend><Ink /></legend>
              <div className="builder-quick"><MaskButton>전체</MaskButton><MaskButton>최근 5회</MaskButton><MaskButton>해제</MaskButton><span><Ink w="5.5em" /></span></div>
              <div className="builder-chip-row builder-paper-grid">{repeat(papers ?? 1).map(i => <MaskButton key={i}><Ink /></MaskButton>)}</div>
            </fieldset>
            <fieldset className="cbt-builder-group"><legend><Ink /></legend>
              <div className="builder-chip-row">{["전체", "안 푼 문제", "틀렸던 문제", "북마크"].map(t => <MaskButton key={t}>{t}</MaskButton>)}</div>
            </fieldset>
            <label className="builder-field-label"><span><Ink /></span><select disabled className="sk-control" /></label>
          </section>
          {papers !== undefined && <aside className="builder-summary-card custom-builder-summary">
            <span className="eyebrow"><Ink /></span><h2><Ink w="8em" /></h2>
            <div className="builder-subject-counts">{repeat(subjectCount).map(i =>
              <div key={i} className="builder-subject-count"><div><label><Ink /></label><small><Ink /></small></div><div className="number-stepper"><MaskButton>−</MaskButton><Bone h={44} /><MaskButton>+</MaskButton></div></div>)}</div>
            <div className="builder-total"><span><Ink /></span><strong><Ink w="3em" /></strong></div>
            <div className="builder-summary-fields">{repeat(2).map(i => <label key={i}><span><Ink /></span><select disabled className="sk-control" /></label>)}</div>
            <div className="builder-action-row"><MaskButton className="button button-primary">시험지 시작</MaskButton>{signedIn && <MaskButton className="button button-secondary">시험지 저장</MaskButton>}</div>
          </aside>}
        </div> : tab === "subjects" ? <div className="question-bank-grid">
          <section className="question-library-card cbt-subject-card">
            <div className="question-card-head"><span/><div><strong><Ink w="4em" /></strong></div></div>
            <div className="cbt-select-all"><MaskButton>전체 선택</MaskButton><span><Ink w="4em" /></span></div>
            <div className="cbt-subject-list">{repeat(subjectCount).map(i =>
              <label className="cbt-subject-row" key={i}><Bone w={20} h={20} /><strong><Ink /></strong><small><Ink w="4em" /></small></label>)}</div>
          </section>
          <aside className="question-selection-panel"><span className="eyebrow"><Ink /></span>
            <h2><Ink w="9em" /></h2>
            <div className="question-selection-actions"><MaskButton className="button button-primary">시험 시작</MaskButton><small className="cbt-guidance"><Ink w="12em" /></small></div>
          </aside>
        </div> :
        <div className="year-index">
          <div className="clean-heading"><h2><Ink w="7em" /></h2>{social && <Bone w={100} h={44} r={11} />}</div>
          {repeat(6).map(i => <button key={i} className="year-row" type="button" disabled>
            <svg width="20" height="20" className="sk-bone" /><strong><Ink w="6.5em" /></strong>
            <small><Ink w="3em" /></small><b><Ink w={44} /></b>
          </button>)}
          <div className="more-years"><Ink w="10em" /></div>
        </div>}
      {!detail && modes}
    </div>
  </DelayedSkeleton>;
}

export function RecordsSkeleton({ mode, count }: { mode: "history" | "wrong-notes" | "bookmarks"; count: number }) {
  const wrong = mode === "wrong-notes";
  const emptyTitle = mode === "history" ? "응시 기록이 없습니다." : wrong ? "조건에 맞는 오답이 없습니다." : "저장한 북마크가 없습니다.";
  const filters = mode === "history" ? [240] : wrong ? [240, count ? 126 : 98, 104, 134] : count ? [240, 126] : [];
  return <DelayedSkeleton label="학습 기록을 불러오는 중">
    {filters.length > 0 && <div className="cbt-learning-filters">
      {filters.map((width, i) => <select key={i} disabled style={{ width }} className="sk-bone" />)}
    </div>}
    {count === 0 ? <div className="question-empty cbt-empty">
      {/* Preserve the real line box and responsive action width without a live link. */}
      <strong className="sk-bone"><span>{emptyTitle}</span></strong>
      <span className="button button-primary sk-bone"><span>{mode === "history" ? "종목 선택" : "문제 풀기"}</span></span>
    </div> : <section className="records-card">
      {mode === "history" ? <h2><Ink w={86} /></h2> : <div className="cbt-section-head"><h2><Ink w={95} /></h2><Bone w="min(100%, 185px)" h={44} r={10} /></div>}
      {wrong && <p className="cbt-list-range"><Ink w="min(100%, 25em)" /> <a><Ink w="14em" /></a></p>}
      {repeat(Math.min(count, wrong ? 20 : 8)).map(i =>
        wrong ? <article key={i} className="cbt-learning-row cbt-wrong-row">
          <div className="cbt-note-select"><Bone w={18} h={18} /></div>
          <div className="cbt-note-content">
            <div className="cbt-note-meta"><Bone w="min(100%, 157px)" h={22} /></div>
            <strong><Ink w="min(100%, 16em)" /></strong><div className="cbt-note-foot"><Bone w={116} h={28} /></div>
          </div>
          <div className="cbt-row-controls"><div className="cbt-row-actions">
            <MaskButton className="cbt-note-retry">다시 풀기</MaskButton>
            <MaskButton className="cbt-note-explanation">해설</MaskButton>
            <details className="cbt-note-menu"><summary className="sk-control"><span>⋯</span></summary></details>
          </div></div>
        </article> : mode === "history" ? <div className="record-row" key={i}>
          <span><span><Ink w="min(100%, 8em)" /></span><small><Ink w="min(100%, 11em)" /></small></span>
          <span className="bk-rec-verdict"><Ink w="4em" /></span>
          <span className="button button-ghost sk-control"><span>결과 보기</span></span>
        </div> : <div className="cbt-learning-row" key={i}>
          <div><Bone w={160} h={16} /><Bone w={95} h={12} className="sk-gap" /></div><Bone w={76} h={34} />
        </div>)}
    </section>}
  </DelayedSkeleton>;
}

export function ExamSkeleton({ count = 60, social }: { count?: number; social: boolean }) {
  const [sideSheet, setSideSheet] = useState(true);
  useEffect(() => {
    try { setSideSheet(localStorage.getItem("cbt-answer-position") !== "b"); }
    catch { /* The live exam uses the side sheet if storage is unavailable. */ }
  }, []);
  const choices = social ? 5 : 4;
  return <DelayedSkeleton label="시험 화면을 불러오는 중">
    <section className="exam-page exam-redesign bk-exam">
      <header className="bk-xbar">
        <div className="bk-xbar-logo"><Bone w={124} h={24} /></div>
        <div className="bk-xbar-back"><Bone w={20} h={20} /></div>
        <div className="bk-xbar-id"><strong><Ink w={114} /></strong><small><Ink w={92} /></small></div>
        <Bone w={65} h={22} /><Bone w={36} h={36} /><Bone w={58} h={40} />
      </header>
      <div className={`cbt-live-layout bk-xlayout ${sideSheet ? "is-a" : "is-b"}`}>
        <div className="cbt-live-main">
          <article className="bk-q font-base">
            <div className="bk-qmeta"><Bone w={42} h={16} /><Bone w={110} /><Bone w={44} h={44} style={{ marginLeft: "auto" }} /></div>
            <div className="bk-stem"><h1><Ink w="min(92%, 23em)" /></h1></div>
            <div className="bk-choices">{repeat(choices).map(i =>
              <div className="bk-ch" key={i}><span className="bk-cn sk-bone" /><div className="bk-ch-body"><Ink w={i % 2 ? "64%" : "82%"} /></div></div>)}</div>
            <Bone w={110} h={44} style={{ marginTop: 22 }} />
            <div className="bk-xnav">
              <button type="button" disabled className="bk-xnav-prev"><Ink w={49} /></button>
              <button type="button" disabled className="bk-xnav-count"><Ink w={58} /></button>
              <span className="bk-xnav-keys"><Ink w={168} /></span>
              <button type="button" disabled className="bk-xnav-next"><Ink w={49} /></button>
            </div>
          </article>
          {!sideSheet && <section className="cbt-number-strip"><Bone w="26%" /><Bone h={44} className="sk-gap" /></section>}
        </div>
        <aside className="cbt-answer-sheet">
          <div className="cbt-answer-head"><div><h2><Ink w={56} /></h2><p><Ink w={148} /></p></div></div>
          <div className="bk-sheet-filter" style={{ marginBottom: 20 }}>{repeat(3).map(i => <Bone key={i} w="30%" h={44} r={18} />)}</div>
          {count > 60 && <Bone h={44} />}
          <div className="cbt-answer-scroll"><section className="cbt-answer-section"><h3><Ink w={80} /></h3>
            {repeat(Math.min(count, 60)).map(i => <div key={i} className="cbt-answer-row">
              <Bone w="17%" h={28} />{repeat(choices).map(j => <Bone key={j} w={25} h={25} r="50%" />)}
            </div>)}
          </section></div>
          <div className="cbt-answer-legend"><Ink w={190} /></div>
          <div className="bk-sheet-foot"><Bone w={78} h={44} /><Bone w={86} h={44} /></div>
        </aside>
      </div>
    </section>
  </DelayedSkeleton>;
}

export function ResultSkeleton({ practice }: { practice: boolean }) {
  return <DelayedSkeleton label="채점 결과를 불러오는 중">
    <div className="result-page bk-result">
      <p className="bk-rmeta"><Ink w="21em" /> <Ink w="6.5em" /></p>
      {practice ? <section className="bk-practice-result"><h1><Ink w="7em" /></h1><p><Ink w="72%" /></p><Bone w={142} h={44} /></section> :
        <section className="bk-verdict">
          <div className="bk-vhead"><div className="bk-vscore"><small><Ink w={32} /></small><p><b><Ink w={72} /></b></p></div><h1 className="bk-vword"><Ink w="3em" /></h1></div>
          <p className="bk-vwhy"><Ink w="min(100%, 19em)" /></p>
        </section>}
      <dl className="bk-stats">{repeat(4).map(i => <div key={i} className={i === 0 ? "bk-pc" : ""}><dt><Ink w={50} /></dt><dd><Ink w={58} /></dd></div>)}</dl>
      <div className="bk-ractions"><div className="bk-btn sk-bone" /><div className="bk-btn-line sk-bone" /></div>
      <div className="bk-rmore">{repeat(4).map(i => <Bone key={i} w={108} h={32} />)}</div>
      <div className="sk-gap"><Bone w="42%" h={23} /><Bone className="sk-gap" h={114} /></div>
    </div>
  </DelayedSkeleton>;
}

export function PracticalHubSkeleton() {
  return <DelayedSkeleton label="실기 종목을 불러오는 중">
    <section className="study-shell practice-index">
      <div className="study-banner practice-banner">
        <div className="study-heading"><div className="sk-practice-title"><Ink w="4em" /></div><p><Ink w="13em" /></p></div>
        <div className="study-search"><Bone w="55%" h={16} style={{ marginLeft: 16 }} /></div>
      </div>
      <div className="practice-results">
        <div className="study-section-heading"><h2><Ink w="6em" /></h2><span><Ink w="5em" /></span></div>
        <div className="study-filters">{[48, 104, 85, 95].map(w => <button type="button" disabled key={w}><Ink w={w} /></button>)}</div>
        <section className="practice-group">
          <h3><Ink w="8em" /></h3>
          <ul>{repeat(11).map(i => <li key={i}><a>
            <span className="practice-tool sk-bone" />
            <span><strong><Ink w="7em" /></strong><span><Ink w="8em" /></span></span>
          </a></li>)}</ul>
        </section>
      </div>
    </section>
  </DelayedSkeleton>;
}

function PracticeBody() {
  const heading = <div className="question-card-head"><span className="sk-bone" /><div><strong><Ink w="7em" /></strong></div></div>;
  return <div className="ptab">
    <div className="question-bank-grid ptab-chooser">
      <section className="question-library-card">
        {heading}
        {[2, 5].map(n => <div key={n}>
          <h3 className="cbt-field-label"><Ink w="4em" /></h3>
          <div className="cbt-chip-list">{repeat(n).map(i => <button type="button" disabled key={i}><Ink w={n === 2 ? 32 : [72, 60, 122, 60, 112][i]} /></button>)}</div>
        </div>)}
      </section>
      <aside className="question-selection-panel">
        <span className="eyebrow"><Ink w="5em" /></span><h2><Ink w="6em" /></h2><p><Ink w="80%" /></p>
        <div className="question-selection-actions"><Bone h={48} r={24} /></div>
      </aside>
    </div>
    <section className="question-library-card ptab-block">
      {heading}
      <dl className="ptab-facts">{repeat(6).map(i => <div key={i}><dt><Ink w="3em" /></dt><dd><Ink w="68%" /></dd></div>)}</dl>
      <Bone w="86%" className="sk-gap" /><Bone w="68%" className="sk-gap" />
    </section>
  </div>;
}

export function PracticalSkeleton({ withTitle = false, course = false }: { withTitle?: boolean; course?: boolean }) {
  return <DelayedSkeleton label="실기 안내를 불러오는 중">
    {withTitle ? <article className="practical-subject container">
      <nav className="learning-guide-breadcrumb"><a><Ink w="2em" /></a><Ink w="8em" /></nav>
      <header className="practical-subject__head">
        <div className="sk-practice-title"><Ink w={course ? "min(100%, 14em)" : "min(100%, 12em)"} />{course && <Ink w="6em" />}</div>
        <nav className="practical-subject__links">{["5.4em", "7.4em", "5.7em"].map(w => <a key={w}><Ink w={w} /></a>)}</nav>
      </header>
      {course && <div className="course-summary">
        <p><Ink w="100%" /><i className="sk-bone sk-ink sk-line-mobile" /><Ink w="48%" /></p>
        <nav className="cbt-public-links">{repeat(3).map(i => <a key={i}><Ink w="6em" /></a>)}</nav>
      </div>}
      <PracticeBody />
    </article> : <PracticeBody />}
  </DelayedSkeleton>;
}

// Only reserve the dimensions of locally known activity, never render its values.
export type StudyLayout = { rows: number; chart: boolean; digits?: number; labels?: string[]; resumable?: boolean[] };
function StudyPanels({ layout }: { layout?: StudyLayout }) {
  return <>
    <div className="account-summary-origin"><section className="account-metrics">
      {repeat(3).map(i => <div key={i} className="account-metric">
        <h3><Ink w="4.5em" /></h3>
        <div className="account-metric-stat"><strong className="account-metric-value" data-value={i === 0 && layout?.rows ? "0".repeat(layout.digits ?? 2) + "%" : undefined}><span><Ink w={i === 0 ? "1em" : "1.7em"} /></span></strong>
          {i === 0 && !!layout?.rows && <svg className="account-completion-ring sk-bone" />}</div>
        <p className="account-muted">{i === 1 && !layout?.chart
          ? <span className="sk-copy">채점된 시험이 없어요</span>
          : <><Ink w="min(100%, 10em)" />{i < 2 && <Ink w="3em" />}</>}</p>
      </div>)}
    </section></div>
    <div className="account-learning-grid">
      <section className="account-panel account-trend">
        <div className="account-panel-heading"><h3><Ink /></h3><Ink w={66} /></div>
        {layout?.chart ? <>
          <div className="account-chart-plot"><svg className="account-chart sk-bone" viewBox="0 0 640 200" /></div>
          <div className="account-chart-dates account-muted"><span><Ink w="4em" /></span><span><Ink w="4em" /></span></div>
          <details className="account-chart-data"><summary><Ink w="7em" /></summary></details>
        </> : <div className="account-chart-empty"><Bone h={134} /></div>}
      </section>
      <section className="account-panel account-review">
        <h3><Ink /></h3>
        {repeat(2).map(i => <div key={i} className="account-review-link"><Ink /><strong><Ink w={40} /></strong></div>)}
        <p className="account-muted"><Ink w="70%" /></p>
      </section>
    </div>
    <section className="account-panel account-history">
      <div className="account-panel-heading"><h3><Ink w="8em" /></h3><span className="account-text-link"><Ink w={56} /></span></div>
      {layout?.rows ? <div className="account-table-wrap">
          <table><thead><tr>{["자격증", "날짜", "상태", "정답률", ""].map(t => <th key={t}><span className="sk-copy">{t}</span></th>)}</tr></thead>
            <tbody>{repeat(layout.rows).map(i => <tr key={i}>
              <th><span className="sk-copy">{layout.labels?.[i] ?? "가가가가가"}</span></th><td><span className="sk-copy">00. 00.</span></td>
              <td><span className="sk-copy">{layout.resumable?.[i] ? "진행 중" : "완료"}</span></td><td><span className="sk-copy">00%</span></td>
              <td><span className="account-history-action"><span className="sk-copy">{layout.resumable?.[i] ? "이어서 풀기" : "결과 보기"}</span></span></td>
            </tr>)}</tbody>
          </table>
        </div> : <div className="account-empty"><p><Ink w="min(100%, 13em)" /></p><span className="account-text-link"><Ink /></span></div>}
    </section>
  </>;
}

export function StudySkeleton({ layout }: { layout?: StudyLayout } = {}) {
  return <div className="account-study-skeleton" role="status" aria-label="학습 기록을 불러오는 중" aria-busy="true">
    <div inert aria-hidden="true"><StudyPanels layout={layout} /></div>
  </div>;
}

export function AccountSkeleton({ profileOnly = false, layout }: { profileOnly?: boolean; layout?: StudyLayout }) {
  return <DelayedSkeleton label="계정 정보를 불러오는 중">
    <div className="account-dashboard">
      {!profileOnly && <>
        <div className="account-welcome">
          <div><h2><Ink w="9em" /></h2><p className="account-muted"><Ink w="14em" /></p></div>
          <div className="account-primary-actions"><span className="button button-primary sk-control"><span>문제 풀기</span></span><span className="button button-ghost sk-control"><span>내 자료</span></span></div>
        </div>
        <div><StudyPanels layout={layout} /></div>
      </>}
      <section className="account-panel account-settings">
        <h3><Ink /></h3>
        <p className="account-email account-muted"><Ink w="11em" /></p>
        <div className="auth-form account-profile-form">
          <div className="auth-field"><label><Ink w="4em" /></label><Bone h={profileOnly ? 48 : 54} r={11} /></div>
          <button disabled type="button" className="button auth-submit"><Ink w="3.7em" /></button>
        </div>
        <p className="account-save-status account-muted" />
        <div className="account-settings-actions">
          <span className="account-text-link"><Ink w="7em" /></span>
          {profileOnly && <span className="account-text-link"><Ink w="5em" /></span>}
          <button type="button" disabled className="account-text-link"><Ink w="4em" /></button>
        </div>
      </section>
    </div>
  </DelayedSkeleton>;
}
