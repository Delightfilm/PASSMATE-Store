"use client";

import { useEffect, useState } from "react";
import { practicalGuideCheckedAt, type PracticalGuide } from "@/lib/practical-guides";
import { ExamFacts, InfoCard, PlainList, SourceLine } from "./practical-ui";
import { OrderDrill, TaskTimer } from "./handwork-drills";

const checkKey = (slug: string) => `passmate:practical:handwork:${slug}:check`;

/** 체크 상태 (이 브라우저에만, 저장이 막혀도 화면에서는 동작) */
function useChecks(slug: string) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  useEffect(() => {
    try { const raw = window.localStorage.getItem(checkKey(slug)); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) setChecked(new Set(parsed.filter((x): x is string => typeof x === "string"))); } catch { /* 처음 상태로 */ }
  }, [slug]);
  const toggle = (id: string) => setChecked((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    try { window.localStorage.setItem(checkKey(slug), JSON.stringify([...next])); } catch { /* 이번 화면에서만 */ }
    return next;
  });
  const reset = () => { setChecked(new Set()); try { window.localStorage.removeItem(checkKey(slug)); } catch { /* 무시 */ } };
  return { checked, toggle, reset };
}

function CheckList({ items, checked, toggle }: { items: { id: string; text: string }[]; checked: Set<string>; toggle: (id: string) => void }) {
  return <ul className="ptab-check">{items.map((item) => <li key={item.id}>
    <label className={checked.has(item.id) ? "is-on" : ""}><input type="checkbox" checked={checked.has(item.id)} onChange={() => toggle(item.id)} /><span>{item.text}</span></label>
  </li>)}</ul>;
}

/** CBT 종목 페이지 '실기' 탭 — 손작업(작업형) 종목: 시험 전 점검표 + 공식 안내 */
export function HandworkPracticalTab({ guide }: { guide: PracticalGuide }) {
  const { checked, toggle, reset } = useChecks(guide.slug);
  const prepare = guide.examDay.map((text, i) => ({ id: `p${i + 1}`, text }));
  const rules = guide.disqualifications.flatMap((group) => group.rules.map((rule) => ({ id: rule.id, text: rule.text, group: group.title })));
  const total = prepare.length + rules.length;
  const done = [...prepare, ...rules].filter((item) => checked.has(item.id)).length;
  const hw = guide.handwork;
  const safety = hw?.safety;
  // 순서 맞추기: 공개문제의 정해진 절차, 없으면 작업 흐름 단계(3개 이상)
  const drills = hw?.drills?.length ? hw.drills : guide.steps.length >= 3 ? [{ title: "작업 흐름", steps: guide.steps.map((step) => step.title) }] : [];
  let no = 0;
  const next = () => String(++no).padStart(2, "0");

  return <div className="ptab">
    {total > 0 && <InfoCard no={next()} title="시험 전 점검">
      <p className="ptab-check__progress" aria-live="polite"><b>{done}</b> / {total} 확인{done > 0 && <button type="button" onClick={reset}>처음부터</button>}</p>
      {prepare.length > 0 && <><h3 className="cbt-field-label">시험 당일 준비</h3><CheckList items={prepare} checked={checked} toggle={toggle} /></>}
      {guide.disqualifications.map((group) => <div key={group.id}>
        <h3 className="cbt-field-label">{group.title}</h3>
        <CheckList items={rules.filter((rule) => rule.group === group.title)} checked={checked} toggle={toggle} />
      </div>)}
    </InfoCard>}

    {drills.length > 0 && <InfoCard no={next()} title="순서 맞추기">
      <OrderDrill drills={drills} />
    </InfoCard>}

    {hw?.timings && hw.timings.length > 0 && <InfoCard no={next()} title="과제 시간 재기">
      <TaskTimer timings={hw.timings} />
    </InfoCard>}

    <InfoCard no={next()} title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      
      <ExamFacts facts={guide.facts} />
      {safety && <dl className="ptab-facts ptab-facts--safety">
        {safety.grade && <div><dt>안전등급</dt><dd>{safety.grade}</dd></div>}
        {safety.equipment.length > 0 && <div><dt>주요 장비</dt><dd>{safety.equipment.join(", ")}</dd></div>}
        {safety.protective.length > 0 && <div><dt>보호구</dt><dd>{safety.protective.join(", ")}</dd></div>}
        {safety.scored && safety.scored.length > 0 && <div><dt>채점되는 안전 항목</dt><dd>{safety.scored.join(", ")}</dd></div>}
      </dl>}
      {guide.notes && guide.notes.length > 0 && <PlainList items={guide.notes} />}
    </InfoCard>

    {hw?.tasks && hw.tasks.length > 0 && <InfoCard no={next()} title={`공개 과제 ${hw.tasks.length}개`}>
      <PlainList items={hw.tasks} />
    </InfoCard>}

    {guide.steps.length > 0 && <InfoCard no={next()} title={`작업 흐름 ${guide.steps.length}단계`}>
      <ol className="ptab-olist">{guide.steps.map((step) => <li key={step.title}><strong>{step.title}</strong>{step.actions.length > 0 && <ul className="ptab-list">{step.actions.map((action) => <li key={action}>{action}</li>)}</ul>}</li>)}</ol>
    </InfoCard>}


    <SourceLine sources={guide.sources} checkedAt={guide.checkedAt ?? practicalGuideCheckedAt} />
  </div>;
}
