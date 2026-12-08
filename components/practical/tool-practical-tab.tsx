"use client";

import type { PracticalGuide } from "@/lib/practical-guides";
import { ExamFacts, InfoCard, PlainList, PracticeChooser, SourceLine, type PracticeOption } from "./practical-ui";

/** CBT 종목 페이지 '실기' 탭 — 연습 도구 하나를 쓰는 종목(엑셀 함수·분개·CNC·정비 진단·통화표): 연습 + 공식 안내 */
export function ToolPracticalTab({ guide }: { guide: PracticalGuide }) {
  const tool = guide.tool;
  if (!tool) return null;
  const options: PracticeOption[] = [{
    id: "tool", group: "연습", label: tool.title, title: tool.title, desc: tool.bullets[0] ?? "",
    start: { href: `/cbt/${encodeURIComponent(guide.slug)}/practical/${tool.route}/`, label: tool.start },
  }];

  return <div className="ptab">
    <PracticeChooser options={options} title="연습 방법" desc={tool.title} body={tool.bullets.length > 1 ? <PlainList items={tool.bullets.slice(1)} /> : null} />

    <InfoCard no="02" title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      <p className="ptab-lead">{guide.introduction}</p>
      <ExamFacts facts={guide.facts} />
    </InfoCard>

    {guide.steps.length > 0 && <InfoCard no="03" title="실기 구성">
      <ol className="ptab-timeline">{guide.steps.map((step) => <li key={step.title}><b>{step.title}</b><span>{step.actions.join(" · ")}</span></li>)}</ol>
    </InfoCard>}

    {guide.notes && guide.notes.length > 0 && <InfoCard no={guide.steps.length > 0 ? "04" : "03"} title="알아 둘 점">
      <PlainList items={guide.notes} />
    </InfoCard>}

    <SourceLine sources={guide.sources} checkedAt={guide.checkedAt ?? ""} note="시험 전 시행기관 공지를 확인하세요" />
  </div>;
}
