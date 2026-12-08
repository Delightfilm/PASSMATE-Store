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
    options.push({ id: "practice", group: "모드", label: "연습", title: `${stage.field} ${stage.grade}급 실기 연습`, desc: `2026년 출제기준과 공지 장비 범위에서 새로 만든 ${set.count}문항입니다.${audio ? " 소리 문항은 브라우저 합성음을 헤드폰으로 듣습니다." : ""}`, start: { href: writtenPracticeHref(guide.slug, { mode: "practice" }), label: "연습 시작" }, more: lastWrong > 0 ? [{ href: writtenPracticeHref(guide.slug, { mode: "practice", retry: "wrong" }), label: `지난번 틀린 ${lastWrong}문항 다시` }] : [] });
    options.push({ id: "exam", group: "모드", label: "실전", title: `실전 모드 (${fmtTime(set.timeLimitSeconds)})`, desc: "공지된 시험 시간의 최대치로 재고, 다 풀고 나서 채점합니다.", start: { href: writtenPracticeHref(guide.slug, { mode: "exam" }), label: "실전 시작" } });
    if (set.areas.length > 1) for (const area of set.areas) options.push({ id: `area-${area}`, group: "영역별 연습", label: area, title: `${area} 연습`, desc: "이 영역 문항만 풉니다.", start: { href: writtenPracticeHref(guide.slug, { mode: "practice", area }), label: "연습 시작" } });
  }
  if (audio) options.push({ id: "listen", group: "귀 훈련", label: "청음 훈련", title: "청음 훈련", desc: "사인파 주파수, 올라간 대역, 효과, 잡음·고장을 듣고 고릅니다. 문제는 매번 새로 나옵니다.", start: { href: listenPracticeHref(guide.slug), label: "청음 훈련 시작" } });

  return <div className="ptab">
    {options.length > 0 && <PracticeChooser options={options} desc="실제 시험 문제는 공개되지 않습니다. PASSMATE가 새로 만든 연습 문제입니다."
      aside={<RecentRuns items={runs.map((run) => ({ key: run.at, label: writtenRunLabel(run) }))} />} />}

    <InfoCard no="02" title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      <p className="ptab-lead">{guide.introduction}</p>
      <ExamFacts facts={guide.facts} />
    </InfoCard>

    <InfoCard no="03" title={`실기 출제기준 ${stage.criteria.length}개 영역`} desc={`2026년도 출제기준표(실기)의 ${stage.field} 항목입니다. 1~3급이 같은 기준을 씁니다.`}>
      <ol className="ptab-timeline">{stage.criteria.map((step) => <li key={step.title}><b>{step.title}</b><span>{step.actions.join(" · ")}</span></li>)}</ol>
    </InfoCard>

    <InfoCard no="04" title="2026년 공지 장비" desc="급수 구분 없이 공지된 장비입니다.">
      <ul className="ptab-tags">{stage.equipment.map((item) => <li key={item}>{item}</li>)}</ul>
    </InfoCard>

    <InfoCard no="05" title="응시 후기" desc="응시자 후기를 모은 비공식 내용입니다. 해마다 형태가 바뀝니다.">
      {stage.reported.length > 0
        ? <PlainList items={stage.reported} />
        : <p className="ptab-lead">{stage.field} {stage.grade}급의 구체적인 과제를 알려 주는 후기를 찾지 못했습니다. 연습 문제는 출제기준과 공지 장비만 바탕으로 만들었습니다.</p>}
    </InfoCard>

    <SourceLine sources={[source("ntok-exam"), source("ntok-notice"), source("ntok-equipment"), source("ntok-criteria")]} checkedAt={guide.checkedAt ?? ""} note="실기 문제와 세부 배점은 공개되지 않습니다. 시험 전 국립극장 공지를 확인하세요" />
  </div>;
}
