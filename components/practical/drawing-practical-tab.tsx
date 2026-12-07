"use client";

import type { PracticalGuide } from "@/lib/practical-guides";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";
import { PROJECTION_KINDS, projectionHref } from "@/lib/practical/drawing-meta";
import { ExamFacts, InfoCard, PlainList, PracticeChooser, RecentRuns, SourceLine, useStoredRuns, type PracticeOption } from "./practical-ui";
import { writtenRunLabel } from "./written-practical-tab";

/** CBT 종목 페이지 '실기' 탭 — CAD 제도 종목: 연습 고르기(도면 읽기 문제·투상도 훈련) + 공식 안내 */
export function DrawingPracticalTab({ guide }: { guide: PracticalGuide }) {
  const set = WRITTEN_SUMMARY[guide.slug];
  const drawing = guide.drawing;
  const runs = useStoredRuns<WrittenRun>(writtenRunsKey(guide.slug));
  if (!drawing) return null;
  const lastWrong = runs[0]?.wrong.length ?? 0;
  const info = guide.sources.find((source) => source.id === "qnet-info");
  const topics = drawing.field === "기계" ? "선의 종류, 투상·단면, 치수 기호, 끼워맞춤·공차, 기하공차, 표면 거칠기, 재료·요소 기호" : "축척, 선의 종류, 철근 표시와 상세, 단면 표현, 구조물 도면 읽기";

  const options: PracticeOption[] = [];
  if (set) {
    options.push({ id: "practice", group: "도면 읽기 문제", label: "연습", title: "도면 읽기 문제", desc: `${topics}을 묻는 ${set.count}문항입니다. 실제 시험은 CAD로 직접 그리는 작업형입니다.`, start: { href: writtenPracticeHref(guide.slug, { mode: "practice" }), label: "연습 시작" }, more: lastWrong > 0 ? [{ href: writtenPracticeHref(guide.slug, { mode: "practice", retry: "wrong" }), label: `지난번 틀린 ${lastWrong}문항 다시` }] : [] });
    options.push({ id: "exam", group: "도면 읽기 문제", label: `제한 시간 ${Math.round(set.timeLimitSeconds / 60)}분`, title: `제한 시간 모드 (${Math.round(set.timeLimitSeconds / 60)}분)`, desc: "복습용 제한 시간 안에 모두 풀고 채점합니다.", start: { href: writtenPracticeHref(guide.slug, { mode: "exam" }), label: "시작" } });
    if (set.areas.length > 1) for (const area of set.areas) options.push({ id: `area-${area}`, group: "영역별 연습", label: area, title: `${area} 연습`, desc: "이 영역 문항만 풉니다.", start: { href: writtenPracticeHref(guide.slug, { mode: "practice", area }), label: "연습 시작" } });
  }
  for (const k of PROJECTION_KINDS) options.push({ id: `proj-${k.kind}`, group: "투상도 훈련", label: k.label, title: `투상도 훈련 · ${k.label}`, desc: "블록을 쌓은 입체의 등각도를 보고 3각법 투상도를 고릅니다. 입체는 매번 새로 나옵니다.", start: { href: projectionHref(guide.slug, k.kind), label: "훈련 시작" } });

  return <div className="ptab">
    <PracticeChooser options={options} desc="PASSMATE가 새로 만든 복습 문제와 투상도 훈련입니다."
      aside={<RecentRuns items={runs.map((run) => ({ key: run.at, label: writtenRunLabel(run, "제한 시간") }))} />} />

    <InfoCard no="02" title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      <p className="ptab-lead">{guide.introduction}</p>
      <ExamFacts facts={guide.facts} />
      <p className="ptab-lead"><b>실기 작업</b> {drawing.task}</p>
    </InfoCard>

    {guide.notes && guide.notes.length > 0 && <InfoCard no="03" title="알아 둘 점">
      <PlainList items={guide.notes} />
    </InfoCard>}

    <SourceLine sources={[info]} checkedAt={guide.checkedAt ?? ""} note="과제 도면과 요구사항은 Q-Net 공개문제에서 확인하세요" />
  </div>;
}
