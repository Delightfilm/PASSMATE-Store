"use client";

import { practicalGuideCheckedAt, type PracticalGuide } from "@/lib/practical-guides";
import { MEASURE_KINDS, MEASURE_RUNS_KEY, type MeasureRun } from "@/lib/practical/measure-meta";
import { ExamFacts, InfoCard, PlainList, PracticeChooser, RecentRuns, SourceLine, useStoredRuns, type PracticeOption } from "./practical-ui";

const href = (slug: string, q: string) => `/cbt/${encodeURIComponent(slug)}/practical/measure/?${q}`;

/** CBT 종목 페이지 '실기' 탭 — 정밀측정기능사: 연습 고르기 + 공식 실기 안내 */
export function MeasurePracticalTab({ guide }: { guide: PracticalGuide }) {
  const runs = useStoredRuns<MeasureRun>(MEASURE_RUNS_KEY);
  const open = guide.sources.find((s) => s.id === "qnet-open");
  const info = guide.sources.find((s) => s.id === "qnet-info");
  const options: PracticeOption[] = [
    { id: "practice", group: "모드", label: "연습", title: "측정 연습", desc: "버니어캘리퍼스·마이크로미터·다이얼 게이지 눈금 읽기와 측정값 계산을 무작위 값으로 끝없이 풉니다.", start: { href: href(guide.slug, "mode=practice"), label: "연습 시작" } },
    { id: "exam", group: "모드", label: "실전", title: "실전 모드 (30분)", desc: "30분 안에 9문항을 풉니다. 공개문제 기록 규칙(소수 셋째 자리, 계산 과정)을 어기면 0점입니다.", start: { href: href(guide.slug, "mode=exam"), label: "실전 시작" } },
    ...MEASURE_KINDS.map((k) => ({ id: `kind-${k.kind}`, group: "종류별 연습", label: k.label, title: k.label, desc: "이 종류만 반복해서 연습합니다.", start: { href: href(guide.slug, `mode=practice&kind=${k.kind}`), label: "연습 시작" } })),
  ];

  return <div className="ptab">
    <PracticeChooser options={options} desc="화면 눈금은 기기 원리대로 그린 연습용입니다."
      aside={<RecentRuns items={runs.map((run) => ({ key: run.at, label: <>{run.mode === "exam" ? "실전" : "연습"} <b className={run.total && run.correct / run.total >= 0.6 ? "is-good" : "is-bad"}>{run.correct}/{run.total}</b></> }))} />} />

    <InfoCard no="02" title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      <p className="ptab-lead">{guide.introduction}</p>
      <ExamFacts facts={guide.facts} />
    </InfoCard>

    <InfoCard no="03" title={`측정 과제 ${guide.steps.length}개`} desc="공개 도면 1번 기준의 측정 항목과 요구 정밀도입니다. 도면마다 값이 다를 수 있습니다.">
      <div className="ptab-groups">{guide.steps.map((step) => <div key={step.title}><h3>{step.title}</h3><PlainList items={step.actions} /></div>)}</div>
    </InfoCard>

    <InfoCard no="04" title="기록 규칙">
      <dl className="ptab-numbers">{guide.numbers.map((n) => <div key={n.value + n.meaning}><dt>{n.value}</dt><dd>{n.meaning}</dd></div>)}</dl>
    </InfoCard>

    <InfoCard no="05" title="답안 작성과 실격">
      <PlainList items={[...guide.examDay, ...guide.disqualifications.flatMap((g) => g.rules).map((r) => `실격: ${r.text}`)]} />
    </InfoCard>

    <SourceLine sources={[open, info]} checkedAt={guide.checkedAt ?? practicalGuideCheckedAt} note="공개문제 원문과 도면의 저작권은 한국산업인력공단에 있습니다" />
  </div>;
}
