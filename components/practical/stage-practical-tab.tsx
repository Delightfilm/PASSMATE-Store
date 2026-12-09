"use client";

import type { PracticalGuide } from "@/lib/practical-guides";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";
import { listenPracticeHref } from "@/lib/practical/listen-meta";
import { ExamFacts, InfoCard, PlainList, PracticeChooser, RecentRuns, SourceLine, useStoredRuns, type PracticeOption } from "./practical-ui";
import { fmtTime, writtenRunLabel } from "./written-practical-tab";

/** CBT 종목 페이지 '실기' 탭 — 무대예술전문인(국립극장) 종목: 연습 고르기(음향은 청음 훈련 포함) + 공식 안내 + 출제기준 */
export function StagePracticalTab({ guide }: { guide: PracticalGuide }) {
  const set = WRITTEN_SUMMARY[guide.slug];
  const stage = guide.stage;
  const runs = useStoredRuns<WrittenRun>(writtenRunsKey(guide.slug));
  if (!stage) return null;
  const source = (id: string) => guide.sources.find((item) => item.id === id);
  const lastWrong = runs[0]?.wrong.length ?? 0;
  const audio = stage.field === "무대음향";

  const options: PracticeOption[] = [];
  if (set) {
    options.push({ id: "practice", group: "모드", label: "연습", title: `${stage.field} ${stage.grade}급 실기 연습`, desc: `${set.count}문항${audio ? " · 소리 문항은 헤드폰 사용" : ""}`, start: { href: writtenPracticeHref(guide.slug, { mode: "practice" }), label: "연습 시작" }, more: lastWrong > 0 ? [{ href: writtenPracticeHref(guide.slug, { mode: "practice", retry: "wrong" }), label: `지난번 틀린 ${lastWrong}문항 다시` }] : [] });
    options.push({ id: "exam", group: "모드", label: "실전", title: `실전 모드 (${fmtTime(set.timeLimitSeconds)})`, desc: "공지 시험 시간 최대치", start: { href: writtenPracticeHref(guide.slug, { mode: "exam" }), label: "실전 시작" } });
    if (set.areas.length > 1) for (const area of set.areas) options.push({ id: `area-${area}`, group: "영역별 연습", label: area, title: `${area} 연습`, desc: "", start: { href: writtenPracticeHref(guide.slug, { mode: "practice", area }), label: "연습 시작" } });
  }
  if (audio) options.push({ id: "listen", group: "귀 훈련", label: "청음 훈련", title: "청음 훈련", desc: "사인파 주파수, 올라간 대역, 효과, 잡음·고장 듣고 고르기", start: { href: listenPracticeHref(guide.slug), label: "청음 훈련 시작" } });

  return <div className="ptab">
    {options.length > 0 && <PracticeChooser options={options}
      aside={<RecentRuns items={runs.map((run) => ({ key: run.at, label: writtenRunLabel(run) }))} />} />}

    <InfoCard no="02" title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      
      <ExamFacts facts={guide.facts} />
    </InfoCard>

    <InfoCard no="03" title={`실기 출제기준 ${stage.criteria.length}개 영역`} desc="2026년도 출제기준표 · 1~3급 공통">
      <ol className="ptab-timeline">{stage.criteria.map((step) => <li key={step.title}><b>{step.title}</b><span>{step.actions.join(" · ")}</span></li>)}</ol>
    </InfoCard>

    <InfoCard no="04" title="2026년 공지 장비" desc="1~3급 공통">
      <ul className="ptab-tags">{stage.equipment.map((item) => <li key={item}>{item}</li>)}</ul>
    </InfoCard>

    <InfoCard no="05" title="응시 후기" desc="비공식">
      {stage.reported.length > 0
        ? <PlainList items={stage.reported} />
        : <p className="ptab-lead">확인된 후기 없음</p>}
    </InfoCard>

    <SourceLine sources={[source("ntok-exam"), source("ntok-notice"), source("ntok-equipment"), source("ntok-criteria")]} checkedAt={guide.checkedAt ?? ""} note="실기 문제와 세부 배점 비공개" />
  </div>;
}
