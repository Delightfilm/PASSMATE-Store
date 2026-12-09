"use client";

import { practicalGuideCheckedAt, type PracticalGuide } from "@/lib/practical-guides";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";
import { ExamFacts, InfoCard, PlainList, PracticeChooser, RecentRuns, SourceLine, useStoredRuns, type PracticeOption } from "./practical-ui";

export const fmtTime = (sec: number) => (sec >= 3600 ? `${Math.floor(sec / 3600)}시간${sec % 3600 ? ` ${Math.round((sec % 3600) / 60)}분` : ""}` : `${Math.round(sec / 60)}분`);

export function writtenRunLabel(run: WrittenRun, examName = "실전") {
  const head = run.mode === "exam" ? examName : "연습";
  if (run.percent !== null && run.percent !== undefined) return <>{head} <b className={run.pass ? "is-good" : "is-bad"}>{run.percent}점</b></>;
  return <>{head}{(run.parts ?? []).map((p) => <span key={p.id}> {p.name} <b className={p.percent >= 60 ? "is-good" : "is-bad"}>{p.percent}점</b></span>)}</>;
}

/** CBT 종목 페이지 '실기' 탭 — 필답형·복합형 종목: 연습 고르기 + 공식 실기 안내 */
export function WrittenPracticalTab({ guide }: { guide: PracticalGuide }) {
  // 문항 데이터 대신 요약만 쓴다 (CBT 종목 페이지 번들을 가볍게 유지)
  const set = WRITTEN_SUMMARY[guide.slug];
  const runs = useStoredRuns<WrittenRun>(writtenRunsKey(guide.slug));
  const source = guide.sources.find((item) => item.id === "qnet-info");
  const lastWrong = runs[0]?.wrong.length ?? 0;
  const retry = lastWrong > 0 ? [{ href: writtenPracticeHref(guide.slug, { mode: "practice", retry: "wrong" }), label: `지난번 틀린 ${lastWrong}문항 다시` }] : [];
  // 작업형 한 부분짜리 종목은 필답형처럼 보여 준다
  const parts = set?.parts && set.parts.length > 1 ? set.parts : undefined;
  const single = set?.parts?.length === 1 ? set.parts[0] : undefined;
  const weighted = parts?.every((p) => p.points !== undefined);

  const options: PracticeOption[] = [];
  if (set && parts) {
    options.push({
      id: "exam", group: "실전", label: "실전 세트",
      title: `실전 세트 (${fmtTime(set.timeLimitSeconds)})`,
      desc: `${parts.map((p) => `${p.name} ${fmtTime(p.seconds)}`).join(" → ")}${weighted ? ` · ${parts.map((p) => `${p.name} ${p.points}점`).join(" + ")}` : ""}`,
      start: { href: writtenPracticeHref(guide.slug, { mode: "exam" }), label: "실전 시작" },
    });
    for (const p of parts) options.push({
      id: `part-${p.id}`, group: "부분 연습", label: p.name,
      title: `${p.name} 연습`,
      desc: p.id === "oral" ? `${p.count}문항 · 소리 내어 답하고 모범 답안과 비교` : `${p.count}문항${p.scenes > 0 ? ` · 작업 장면 ${p.scenes}개` : ""}`,
      start: { href: writtenPracticeHref(guide.slug, { mode: "practice", part: p.id }), label: "연습 시작" },
      more: retry,
    });
    options.push({ id: "all", group: "부분 연습", label: "전체", title: "전체 연습", desc: `${set.count}문항`, start: { href: writtenPracticeHref(guide.slug, { mode: "practice" }), label: "연습 시작" }, more: retry });
  } else if (set) {
    const name = single ? `${single.name} 판독` : "필답형 답안";
    options.push({
      id: "practice", group: "모드", label: "연습",
      title: `${name} 연습`,
      desc: `${set.count}문항${set.calc > 0 ? ` (계산 ${set.calc}문항)` : ""}${single && single.scenes > 0 ? ` · 그림 ${single.scenes}개` : ""}`,
      start: { href: writtenPracticeHref(guide.slug, { mode: "practice" }), label: "연습 시작" },
      more: retry,
    });
    options.push({
      id: "exam", group: "모드", label: "실전",
      title: `실전 모드 (${fmtTime(set.timeLimitSeconds)})`,
      desc: "실제 시험 시간 · 100점 만점 채점",
      start: { href: writtenPracticeHref(guide.slug, { mode: "exam" }), label: "실전 시작" },
    });
    if (set.areas.length > 1) for (const area of set.areas) options.push({
      id: `area-${area}`, group: "영역별 연습", label: area,
      title: `${area} 연습`, desc: "",
      start: { href: writtenPracticeHref(guide.slug, { mode: "practice", area }), label: "연습 시작" },
    });
  }

  let no = set ? 1 : 0;
  const next = () => String(++no).padStart(2, "0");
  return <div className="ptab">
    {set && <PracticeChooser options={options} aside={<RecentRuns items={runs.map((run) => ({ key: run.at, label: writtenRunLabel(run) }))} />} />}

    <InfoCard no={next()} title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      
      <ExamFacts facts={guide.facts} />
      {guide.notes && guide.notes.length > 0 && <PlainList items={guide.notes} />}
    </InfoCard>

    {guide.reported && guide.reported.length > 0 && <InfoCard no={next()} title="응시 후기" desc="비공식">
      <PlainList items={guide.reported} />
    </InfoCard>}

    <InfoCard no={next()} title="채점 방식">
      <PlainList items={[
        "자동 채점은 최종 답만 비교",
        "서술형은 모범 답안을 보고 직접 판정",
        ...(guide.scopeNote ? [guide.scopeNote] : []),
      ]} />
    </InfoCard>

    <SourceLine sources={[source]} checkedAt={guide.checkedAt ?? practicalGuideCheckedAt} />
  </div>;
}
