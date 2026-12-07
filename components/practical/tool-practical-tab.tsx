"use client";

import Link from "next/link";
import type { PracticalGuide } from "@/lib/practical-guides";

/** CBT 종목 페이지 '실기' 탭 — 연습 도구 하나를 쓰는 종목(엑셀 함수·분개·CNC 프로그램): 공식 안내 + 연습 도구 + 알아 둘 점 */
export function ToolPracticalTab({ guide }: { guide: PracticalGuide }) {
  const tool = guide.tool;
  if (!tool) return null;

  return <div className="ptab">
    <section className="ptab-card" aria-labelledby="ptab-info-title">
      <h2 id="ptab-info-title">실기 시험 안내</h2>
      <p>{guide.introduction}</p>
      <dl className="ptab-facts wtab-facts">{guide.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd>{fact.note && <dd className="etab-note">{fact.note}</dd>}</div>)}</dl>
    </section>

    <section className="ptab-card ptab-sim" aria-labelledby="ptab-sim-title">
      <div>
        <span className="eyebrow">연습하기</span>
        <h2 id="ptab-sim-title">{tool.title}</h2>
        <ul>{tool.bullets.map((line) => <li key={line}>{line}</li>)}</ul>
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={`/cbt/${encodeURIComponent(guide.slug)}/practical/${tool.route}/`} prefetch={false}>{tool.start}</Link>
      </div>
    </section>

    {guide.steps.length > 0 && <section className="ptab-card" aria-labelledby="ttab-steps-title">
      <h2 id="ttab-steps-title">실기 구성</h2>
      <ol className="stab-criteria">{guide.steps.map((step) => <li key={step.title}><b>{step.title}</b><span>{step.actions.join(" · ")}</span></li>)}</ol>
    </section>}

    {guide.notes && guide.notes.length > 0 && <section className="ptab-card" aria-labelledby="ttab-notes-title">
      <h2 id="ttab-notes-title">알아 둘 점</h2>
      <ul className="wtab-notes">{guide.notes.map((line) => <li key={line}>{line}</li>)}</ul>
    </section>}

    <p className="ptab-source">
      근거: {guide.sources.map((item, i) => <span key={item.id}>{i > 0 ? " · " : ""}<a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a></span>)} · 확인일 {guide.checkedAt}.
      시험 전 시행기관 공지를 꼭 확인하세요.
    </p>
  </div>;
}
