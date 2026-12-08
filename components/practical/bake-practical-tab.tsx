"use client";

import type { PracticalGuide } from "@/lib/practical-guides";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";
import { BAKE_KINDS, bakeDrillHref } from "@/lib/practical/bake-meta";
import { BAKE_TASKS } from "@/lib/practical/bake-tasks";
import { ExamFacts, InfoCard, PlainList, PracticeChooser, RecentRuns, SourceLine, useStoredRuns, type PracticeOption } from "./practical-ui";
import { writtenRunLabel } from "./written-practical-tab";

const fmtMin = (min: number) => `${min >= 60 ? `${Math.floor(min / 60)}시간` : ""}${min % 60 ? `${min >= 60 ? " " : ""}${min % 60}분` : ""}`;

/** CBT 종목 페이지 '실기' 탭 — 제과·제빵기능사: 연습 고르기(공정 확인 문제·배합 계산) + 공개과제 표 + 실격 기준 */
export function BakePracticalTab({ guide }: { guide: PracticalGuide }) {
  const set = WRITTEN_SUMMARY[guide.slug];
  const field = guide.bake?.field;
  const runs = useStoredRuns<WrittenRun>(writtenRunsKey(guide.slug));
  if (!field) return null;
  const tasks = BAKE_TASKS.filter((task) => task.field === field).sort((a, b) => a.no - b.no);
  const lastWrong = runs[0]?.wrong.length ?? 0;
  const open = guide.sources.find((source) => source.id === "qnet-open");
  const info = guide.sources.find((source) => source.id === "qnet-info");
  const kinds = field === "제빵" ? BAKE_KINDS : BAKE_KINDS.filter((k) => k.kind !== "friction" && k.kind !== "water" && k.kind !== "ice");

  const options: PracticeOption[] = [];
  if (set) {
    options.push({ id: "practice", group: "공정 확인 문제", label: "연습", title: "공정 확인 문제", desc: `과제별 반죽법·반죽온도·계량 시간, 분할·성형 수량, 실격·감점 기준을 묻는 ${set.count}문항입니다.`, start: { href: writtenPracticeHref(guide.slug, { mode: "practice" }), label: "연습 시작" }, more: lastWrong > 0 ? [{ href: writtenPracticeHref(guide.slug, { mode: "practice", retry: "wrong" }), label: `지난번 틀린 ${lastWrong}문항 다시` }] : [] });
    options.push({ id: "exam", group: "공정 확인 문제", label: `제한 시간 ${Math.round(set.timeLimitSeconds / 60)}분`, title: `제한 시간 모드 (${Math.round(set.timeLimitSeconds / 60)}분)`, desc: "복습용 제한 시간 안에 모두 풀고 채점합니다. 실제 시험은 직접 만드는 작업형입니다.", start: { href: writtenPracticeHref(guide.slug, { mode: "exam" }), label: "시작" } });
  }
  for (const k of kinds) options.push({ id: `calc-${k.kind}`, group: "배합·온도 계산", label: k.label, title: `${k.label} 계산`, desc: "숫자가 매번 새로 나옵니다. 틀리면 공식과 풀이를 보여 줍니다.", start: { href: bakeDrillHref(guide.slug, k.kind), label: "계산 연습 시작" } });

  return <div className="ptab">
    <PracticeChooser options={options} desc="2026년 공개문제 요구사항을 바탕으로 새로 만든 복습 문제입니다."
      aside={<RecentRuns items={runs.map((run) => ({ key: run.at, label: writtenRunLabel(run, "제한 시간") }))} />} />

    <InfoCard no="02" title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      <p className="ptab-lead">{guide.introduction}</p>
      <ExamFacts facts={guide.facts} />
    </InfoCard>

    <InfoCard no="03" title={`2026년 공개과제 ${tasks.length}개`} desc="시험시간 · 계량 시간 · 반죽법 · 표준 반죽온도입니다. 누르면 기억할 요구사항이 나옵니다.">
      <ol className="ptab-tasks">{tasks.map((task) => <li key={task.no}>
        <details>
          <summary>
            <span className="ptab-tasks__no">{task.no}</span>
            <b>{task.name}</b>
            <span className="ptab-tasks__meta">{fmtMin(task.minutes)} · 계량 {task.weighMinutes}분 · {task.method}{task.doughTempC !== null ? ` · ${task.doughTempC}℃` : ""}</span>
          </summary>
          <PlainList items={task.points} />
        </details>
      </li>)}</ol>
    </InfoCard>

    <InfoCard no="04" title="실격과 큰 감점">
      <PlainList items={guide.disqualifications.flatMap((group) => group.rules).map((rule) => rule.text)} />
      <dl className="ptab-numbers">{guide.numbers.map((n) => <div key={n.value}><dt>{n.value}</dt><dd>{n.meaning}</dd></div>)}</dl>
    </InfoCard>

    <InfoCard no="05" title="위생복장과 시험 당일">
      <PlainList items={[...guide.examDay, ...(guide.notes ?? [])]} />
    </InfoCard>

    <SourceLine sources={[info, open]} checkedAt={guide.checkedAt ?? ""} note="공개문제는 한국산업인력공단 저작물이라 원문을 옮기지 않고 사실만 정리했습니다. 배합표와 문제지 원문은 Q-Net 공개문제에서 확인하세요" />
  </div>;
}
