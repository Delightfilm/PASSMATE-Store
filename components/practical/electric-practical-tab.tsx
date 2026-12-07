"use client";

import { practicalGuideCheckedAt, type PracticalGuide } from "@/lib/practical-guides";
import { ELECTRIC_TASKS, electricWiringHref } from "@/lib/practical/electric-tasks";
import { ELECTRIC_RULES } from "@/lib/practical/electric-sim";
import { ExamFacts, InfoCard, PlainList, PracticeChooser, RecentRuns, SourceLine, useStoredRuns, type PracticeOption } from "./practical-ui";

type Run = { at: string; task: string; mode: string; pass: boolean; fails: string[] };

/** 수험 후기 대조(외곽 reports/practical-electric-sources-20261201/REVIEW_VALIDATION.md). 비공식 경험담이라 숫자는 범위로만 쓴다 */
const EXAM_RUN: { title: string; text: string; time?: string }[] = [
  { title: "입실·안내", text: "신분 확인과 휴대폰 제출 뒤 감독위원이 주의사항과 그날 요구사항을 읽어 줘요. 인출선 길이, 리밋스위치 위치 같은 지시도 이때 나와요", time: "시작 전 10~40분" },
  { title: "과제·재료 확인", text: "공개도면 18종 중 하나가 그날 과제로 나와요. 소켓·박스·램프·스위치 개수를 확인하고, 부족한 소모품은 추가로 받아요", time: "약 10분" },
  { title: "제도", text: "받은 시퀀스도에 제어판 단자대 번호와 기구 핀 번호를 직접 적어요. 이 번호가 틀리면 결선 전체가 어긋나요", time: "목표 10분 안팎" },
  { title: "제어판", text: "작업대에서 소켓·단자대·MCCB·퓨즈홀더를 치수와 방향대로 고정하고 주회로, 보조회로 순서로 배선해요", time: "목표 1시간 30분 안팎" },
  { title: "1차 점검", text: "제어판을 마치면 벨시험기·회로시험기로 결선을 확인해요. 전원은 넣을 수 없어요" },
  { title: "배관·입선", text: "자리로 옮겨 제어판·단자대·컨트롤박스·8각 박스를 붙이고 전선관·케이블을 배관한 뒤 전선을 넣어요. 컨트롤박스 안은 고리 결선으로 단단히 묶어요" },
  { title: "마무리·제출", text: "케이블 타이 정리, 커버 조립, 전체 점검을 마치고 제출해요. 커버 볼트를 못 조여 미완성이 된 사례도 있어요", time: "보통 3~4시간 30분 사용" },
  { title: "동작 검사", text: "기다리면 감독위원이 채점용 기구를 꽂고 전원을 넣어 확인해요. 정상이면 작업판에 OK 표시를 해 주지만, 정상 동작이 곧 합격은 아니에요" },
];
const REVIEW_FAILS = [
  "시간 안에 끝내지 못해 미완성 (배관 꺾임을 다시 잡다가, 커버를 못 조여서)",
  "결선이 틀려 동작 검사에서 작동 불량",
  "소켓·MCCB·케이블 커넥터를 반대 방향으로 붙임. 동작해도 탈락할 수 있어요",
  "전선 색을 틀림. 동작해도 실격이에요",
  "컨트롤박스 안 전선이 빠짐. 고리 결선으로 단단히 묶으세요",
];
const AUTO = new Set(ELECTRIC_RULES.filter((rule) => rule.auto).map((rule) => rule.id));

/** CBT 종목 페이지 '실기' 탭 — 전기기능사: 연습 고르기(과제) + 공식 실기 안내 + 후기 진행 순서 */
export function ElectricPracticalTab({ guide }: { guide: PracticalGuide }) {
  const runs = useStoredRuns<Run>("passmate:practical:electric:runs");
  const openSource = guide.sources.find((source) => source.id === "qnet-open");
  const infoSource = guide.sources.find((source) => source.id === "qnet-info");
  const titleOf = (id: string) => ELECTRIC_TASKS.find((task) => task.id === id)?.title ?? id;
  const options: PracticeOption[] = [
    { id: "practice", group: "모드", label: "연습", title: "제어판 결선 연습", desc: `제도 → 제어판 결선 → 회로시험기 점검 → 제출 순서로 진행합니다. 작품 실격 기준 ${ELECTRIC_RULES.length}가지 중 ${AUTO.size}가지를 자동 판정합니다.`, start: { href: electricWiringHref(guide.slug, { mode: "practice" }), label: "연습 시작" } },
    { id: "exam", group: "모드", label: "실전", title: "실전 모드", desc: "전원 없이 회로시험기로만 점검하고 제출합니다. 큰 화면(PC)에서 쓰기 좋습니다.", start: { href: electricWiringHref(guide.slug, { mode: "exam" }), label: "실전 시작" } },
    ...ELECTRIC_TASKS.map((task) => ({ id: `task-${task.id}`, group: "과제", label: `${task.level} ${task.title}`, title: task.title, desc: `${task.level} 과제를 연습 모드로 엽니다.`, start: { href: electricWiringHref(guide.slug, { task: task.id, mode: "practice" }), label: "연습 시작" } })),
  ];

  return <div className="ptab">
    <PracticeChooser options={options} desc="시퀀스도를 보고 제어판 단자를 직접 잇습니다."
      aside={<RecentRuns items={runs.map((run) => ({ key: run.at, label: <>{run.mode === "exam" ? "실전" : "연습"} {titleOf(run.task)} <b className={run.pass ? "is-good" : "is-bad"}>{run.pass ? "실격 없음" : `실격 ${run.fails.length}`}</b></> }))} />} />

    <InfoCard no="02" title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      <ExamFacts facts={guide.facts} />
    </InfoCard>

    <InfoCard no="03" title="시험 진행 순서" desc="합격자·응시자 후기 10건에서 공통으로 나온 순서입니다. 공식 안내가 아니라 경험담이라 시험장마다 다를 수 있습니다.">
      <ol className="ptab-timeline">{EXAM_RUN.map((item) => <li key={item.title}><b>{item.title}</b>{item.time && <small>{item.time}</small>}<span>{item.text}</span></li>)}</ol>
    </InfoCard>

    <InfoCard no="04" title="작업 규칙" desc="공개문제 유의사항의 작업 방법입니다. 4시간 30분 안에 배관과 제어판 배선을 모두 끝내야 합니다.">
      <div className="ptab-groups">{guide.steps.map((step) => <div key={step.title}><h3>{step.title}</h3><PlainList items={step.actions} /></div>)}</div>
    </InfoCard>

    <InfoCard no="05" title="꼭 기억할 숫자">
      <dl className="ptab-numbers">{guide.numbers.map((item) => <div key={item.value + item.meaning}><dt>{item.value}</dt><dd>{item.meaning}</dd></div>)}</dl>
    </InfoCard>

    <InfoCard no="06" title="실격 기준" desc="시간 안에 낸 작품이라도 하나라도 해당하면 채점하지 않습니다. 파란 항목은 결선 연습에서 자동 판정합니다.">
      <div className="ptab-groups">{guide.disqualifications.map((group) => <div key={group.id}><h3>{group.title}</h3>
        <ul className="ptab-list">{group.rules.map((rule) => <li key={rule.id} className={AUTO.has(rule.id) ? "is-auto" : ""}>{rule.text}</li>)}</ul>
      </div>)}</div>
    </InfoCard>

    <InfoCard no="07" title="시험 당일">
      <PlainList items={guide.examDay} />
    </InfoCard>

    <InfoCard no="08" title="후기에서 자주 나온 탈락 이유" desc="응시자 경험담입니다. 실격 기준은 공개문제를 따릅니다.">
      <PlainList items={REVIEW_FAILS} />
    </InfoCard>

    <SourceLine sources={[openSource, infoSource]} checkedAt={practicalGuideCheckedAt} note="결선 연습 회로는 PASSMATE가 시험과 같은 기구·규칙으로 만든 연습용입니다. 공개문제 원문과 도면의 저작권은 한국산업인력공단에 있습니다" />
  </div>;
}
