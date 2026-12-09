"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack } from "./practical-ui";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { aiCheckable, blankAnswerText, formatMarks, parseChoice, SPOT_MARKS, gradeItem, gradeParts, gradeSet, matchSpots, parseMarks, PASS_PERCENT, type BlankAnswer, type ItemResult, type PartsResult } from "@/lib/practical/written-grade";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import type { WrittenBlank, WrittenItem, WrittenPart, WrittenScene, WrittenSet } from "@/lib/practical/written-types";
import { AudioClips, setVolume, stopAudio } from "./audio-clips";

type Mode = "practice" | "exam";
type Props = { set: WrittenSet; backHref: string; initialMode: Mode; part?: string; area?: string; retryWrong?: boolean; label?: string };
type Answers = Record<string, BlankAnswer[]>;
type SpotBlank = Extract<WrittenBlank, { kind: "spot" }>;

const clock = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const r = s % 60;
  return `${h ? `${h}:` : ""}${String(m).padStart(h ? 2 : 1, "0")}:${String(r).padStart(2, "0")}`;
};
const partOf = (item: WrittenItem) => item.part ?? "written";
const answeredItem = (answers: BlankAnswer[] = []) => answers.some((a) => a?.value?.trim());
/** 실전 모드에서 소리 하나를 들을 수 있는 횟수 (시험장에서는 감독관이 몇 번만 틀어 준다) */
const EXAM_PLAYS = 3;

function readRuns(slug: string): WrittenRun[] {
  try { const raw = window.localStorage.getItem(writtenRunsKey(slug)); const parsed: unknown = raw ? JSON.parse(raw) : []; return Array.isArray(parsed) ? (parsed as WrittenRun[]) : []; } catch { return []; }
}
function writeRun(slug: string, run: WrittenRun) {
  try { const rest = readRuns(slug).filter((item) => item.at !== run.at); window.localStorage.setItem(writtenRunsKey(slug), JSON.stringify([run, ...rest].slice(0, 20))); notePracticalWrite(); } catch { /* 저장이 막혀도 결과는 화면에 남는다 */ }
}

/** 필답형·복합형 실기 답안 연습 화면: 연습(문항마다 바로 채점) · 실전(실제 시험 순서·시간, 부분별 제출 후 채점) */
export function WrittenPractice({ set, backHref, initialMode, part, area, retryWrong, label }: Props) {
  const mode = initialMode;
  const stages: WrittenPart[] = useMemo(() => set.parts ?? [{ id: "written", name: set.drill ? "복습" : "필답형", seconds: set.timeLimitSeconds, points: 100 }], [set]);
  const partName = part ? stages.find((s) => s.id === part)?.name : undefined;
  const [items, setItems] = useState<WrittenItem[]>(() => set.items.filter((item) => (!part || partOf(item) === part) && (!area || item.area === area)));
  const [notice, setNotice] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [work, setWork] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [stage, setStage] = useState(0);
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [stageElapsed, setStageElapsed] = useState(0);
  const runAt = useRef(new Date().toISOString());

  // 지난 기록에서 틀린 문항만 다시 풀기
  useEffect(() => {
    if (!retryWrong) return;
    const wrong = new Set(readRuns(set.slug)[0]?.wrong ?? []);
    const picked = set.items.filter((item) => wrong.has(item.id));
    if (picked.length) { setItems(picked); setNotice(`지난 기록에서 틀린 ${picked.length}문항만 모았어요`); }
    else setNotice("지난 기록에 틀린 문항이 없어 전체 문항을 보여 줘요");
  }, [retryWrong, set]);

  const running = !(mode === "exam" && finished);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => { setElapsed((v) => v + 1); setStageElapsed((v) => v + 1); }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const current = stages[stage];
  const remaining = current.seconds - stageElapsed;
  // 실전: 지금 부분의 문항만 보여 주고, 다 끝나면 전체 결과를 보여 준다
  const visible = mode === "exam" && !finished ? items.filter((item) => partOf(item) === current.id) : items;
  const graded: PartsResult = useMemo(() => gradeParts(set, items, answers), [set, items, answers]);
  const checkedItems = useMemo(() => items.filter((item) => checked.has(item.id)), [items, checked]);
  const checkedGraded: PartsResult = useMemo(() => gradeParts(set, checkedItems, answers), [set, checkedItems, answers]);
  const checkedSimple = useMemo(() => gradeSet(checkedItems, answers), [checkedItems, answers]);

  const elapsedRef = useRef(0);
  elapsedRef.current = elapsed;
  const save = useCallback((result: PartsResult) => {
    const all = result.parts.flatMap((p) => p.result.items);
    const score = Math.round(all.reduce((s, r) => s + r.score, 0) * 10) / 10;
    const max = all.reduce((s, r) => s + r.max, 0);
    const single = result.parts.length === 1 ? result.parts[0].result : null;
    const percent = result.total ?? single?.percent ?? null;
    const pass = result.pass ?? single?.pass ?? null;
    const wrong = all.filter((r) => r.score < r.max && !r.pending).map((r) => r.id);
    writeRun(set.slug, { at: runAt.current, mode, score, max, percent, pass, wrong, seconds: elapsedRef.current, parts: set.parts ? result.parts.map((p) => ({ id: p.id, name: p.name, percent: p.result.percent })) : undefined });
  }, [set, mode]);

  const nextStage = useCallback(() => {
    if (stage + 1 < stages.length) { setStage(stage + 1); setStageElapsed(0); }
    else setFinished(true);
  }, [stage, stages.length]);
  // 부분 시간이 다 되면 자동 제출
  useEffect(() => { if (mode === "exam" && !finished && remaining <= 0) nextStage(); }, [mode, finished, remaining, nextStage]);
  // 제출·스스로 채점이 바뀔 때마다 기록 갱신
  useEffect(() => { if (mode === "exam" && finished) save(graded); }, [mode, finished, graded, save]);
  useEffect(() => { if (mode === "practice" && checked.size > 0) save(checkedGraded); }, [mode, checked, checkedGraded, save]);
  // 실전 진행 중 나가기 경고
  useEffect(() => {
    if (mode !== "exam" || finished) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [mode, finished]);

  const setBlank = (id: string, index: number, patch: Partial<BlankAnswer>) => setAnswers((prev) => {
    const list = [...(prev[id] ?? [])];
    list[index] = { ...(list[index] ?? { value: "" }), ...patch };
    return { ...prev, [id]: list };
  });
  const check = (id: string) => setChecked((prev) => new Set(prev).add(id));
  const retry = (id: string) => {
    setChecked((prev) => { const next = new Set(prev); next.delete(id); return next; });
    setAnswers((prev) => { const next = { ...prev }; delete next[id]; return next; });
  };

  const answered = visible.filter((item) => answeredItem(answers[item.id])).length;
  const reveal = (id: string) => (mode === "exam" ? finished : checked.has(id));
  const isLast = stage + 1 >= stages.length;
  const confirmStage = () => {
    const left = visible.length - answered;
    const what = isLast ? "제출하고 채점할까요?" : `제출하고 ${stages[stage + 1].name}으로 넘어갈까요? 제출한 답은 고칠 수 없어요.`;
    if (!window.confirm(left > 0 ? `아직 답을 쓰지 않은 문항이 ${left}개 있어요. ${what}` : what)) return;
    nextStage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // 부분이 둘 이상인 복합형만 단계 표시·부분별 점수를 쓴다 (작업형 한 부분은 필답형처럼 한 번에)
  const multi = (set.parts?.length ?? 0) > 1;
  const hasAudio = items.some((item) => item.audio);
  useEffect(() => () => stopAudio(), []);
  const single = set.parts?.length === 1 ? set.parts[0] : undefined;
  const eyebrow = label ?? (multi ? (mode === "exam" ? "실전 세트" : "실기 연습") : single ? `${single.name} 연습` : "필답형 답안 연습");
  const disclaimer = mode === "exam"
    ? multi
      ? ` · ${stages.map((s) => `${s.name} ${clock(s.seconds)}`).join(" → ")}`
      : ` · 제한 시간 ${clock(set.timeLimitSeconds)}`
    : "";

  return <div className="wsim">
    <header className="esim-bar wsim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">{set.slug} 실기 · {eyebrow}</span>
        <strong>{set.subject}{mode === "exam" && multi && !finished ? ` · ${current.name}` : partName ? ` · ${partName}` : ""}{area ? ` · ${area}` : ""}</strong>
      </div>
      <div className="wsim-status" aria-live="polite">
        {mode === "exam" && !finished && <span className={`wsim-timer${remaining <= 300 ? " is-low" : ""}`} aria-label="남은 시간">남은 시간 {clock(remaining)}</span>}
        {!(mode === "exam" && finished) && <span>{answered}/{visible.length}문항 작성</span>}
      </div>
      <div className="esim-seg" role="group" aria-label="모드">
        <Link className={mode === "practice" ? "is-on" : ""} aria-current={mode === "practice" ? "page" : undefined} href={writtenPracticeHref(set.slug, { mode: "practice", part, area })} prefetch={false}>연습</Link>
        <Link className={mode === "exam" ? "is-on" : ""} aria-current={mode === "exam" ? "page" : undefined} href={writtenPracticeHref(set.slug, { mode: "exam" })} prefetch={false}>실전</Link>
      </div>
    </header>

    {mode === "exam" && multi && !finished && <ol className="wsim-stages" aria-label="실전 진행">{stages.map((s, i) => <li key={s.id} className={i === stage ? "is-current" : i < stage ? "is-done" : ""}><b>{i < stage ? "✓" : i + 1}</b> {s.name} <small>{clock(s.seconds)}{s.points ? ` · ${s.points}점` : ""}</small></li>)}</ol>}
    <p className="wsim-disclaimer">PASSMATE 자체 제작 연습 문제{disclaimer}</p>
    {notice && <p className="wsim-notice">{notice}</p>}
    {hasAudio && <div className="wsim-audiohead">
      <p>헤드폰 <b>음량을 낮게 시작</b>{mode === "exam" ? ` · 소리마다 ${EXAM_PLAYS}번까지` : ""}</p>
      <label>음량 <input type="range" min={0.1} max={1} step={0.05} defaultValue={0.7} onChange={(e) => setVolume(Number(e.target.value))} /></label>
    </div>}

    {mode === "exam" && finished && <ResultPanel graded={graded} items={items} />}
    {mode === "practice" && checked.size > 0 && <div className="wsim-score" aria-live="polite">채점한 {checked.size}문항 <b>{checkedSimple.score}/{checkedSimple.max}점</b>{multi
      ? checkedGraded.parts.map((p) => <span key={p.id}> · {p.name} <b className={p.result.pass ? "is-good" : "is-bad"}>{p.result.percent}점</b></span>)
      : <> · 100점 환산 <b className={checkedSimple.pass ? "is-good" : "is-bad"}>{checkedSimple.percent}점</b></>}</div>}

    <ol className="wsim-items">
      {visible.map((item, index) => <ItemCard key={item.id} slug={set.slug} no={index + 1} item={item} answers={answers[item.id] ?? []} work={work[item.id] ?? ""} playLimit={mode === "exam" && !finished ? EXAM_PLAYS : undefined}
        locked={mode === "exam" ? finished : checked.has(item.id)} revealed={reveal(item.id)} result={reveal(item.id) ? gradeItem(item, answers[item.id]) : null}
        onBlank={(i, patch) => setBlank(item.id, i, patch)} onWork={(value) => setWork((prev) => ({ ...prev, [item.id]: value }))}
        onCheck={mode === "practice" ? () => check(item.id) : undefined} onRetry={mode === "practice" ? () => retry(item.id) : undefined} />)}
    </ol>

    <footer className="wsim-foot">
      {mode === "exam" && !finished && <button type="button" className="button button-primary" onClick={confirmStage}>{isLast ? "답안 제출하고 채점" : `${current.name} 제출하고 ${stages[stage + 1].name}으로`}</button>}
      {mode === "exam" && finished && <Link className="button button-primary" href={writtenPracticeHref(set.slug, { mode: "practice", retry: "wrong" })} prefetch={false}>틀린 문항 다시 풀기</Link>}
      <Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link>
    </footer>
  </div>;
}

function ResultPanel({ graded, items }: { graded: PartsResult; items: WrittenItem[] }) {
  const byArea = new Map<string, { score: number; max: number }>();
  const index = new Map(items.map((item) => [item.id, item]));
  graded.parts.flatMap((p) => p.result.items).forEach((r) => { const a = index.get(r.id)?.area ?? ""; const cur = byArea.get(a) ?? { score: 0, max: 0 }; byArea.set(a, { score: cur.score + r.score, max: cur.max + r.max }); });
  const weakest = Array.from(byArea.entries()).filter(([, v]) => v.max > 0).sort((x, y) => x[1].score / x[1].max - y[1].score / y[1].max)[0];
  const pending = graded.parts.reduce((s, p) => s + p.result.pending, 0);
  const single = graded.parts.length === 1 ? graded.parts[0].result : null;
  const total = graded.total ?? single?.percent ?? null;
  const pass = graded.pass ?? single?.pass ?? null;
  return <section className="wsim-result" aria-labelledby="wsim-result-title">
    {total !== null
      ? <h2 id="wsim-result-title">채점 결과 <b className={pass ? "is-good" : "is-bad"}>{total}점</b> <small>{pass ? "합격 기준 통과" : `합격 기준 ${PASS_PERCENT}점 미만`}</small></h2>
      : <h2 id="wsim-result-title">채점 결과</h2>}
    {graded.parts.length > 1 && <ul className="wsim-parts">{graded.parts.map((p) => <li key={p.id}><span>{p.name}</span><b className={p.result.pass ? "is-good" : "is-bad"}>{p.result.percent}점</b><small>{p.points !== undefined && graded.weighted ? `100점 환산 · 배점 ${p.points}점 중 ${Math.round(p.result.percent * p.points) / 100}점` : "100점 환산"}</small></li>)}</ul>}
    {graded.parts.length > 1 && !graded.weighted && <p>이 종목은 부분별 배점 비율이 공개되지 않아 합산 점수를 내지 않아요. 부분마다 60점 이상을 목표로 연습하세요.</p>}
    {pending > 0 && <p>서술형 {pending}문항은 아래에서 모범 답안과 비교해 직접 채점하면 점수에 들어가요.</p>}
    <ul className="wsim-areas">{Array.from(byArea.entries()).map(([area, v]) => <li key={area}><span>{area}</span><b>{Math.round(v.score * 10) / 10}/{v.max}</b></li>)}</ul>
    {weakest && weakest[1].score < weakest[1].max && <p>가장 약한 영역은 <b>{weakest[0]}</b>이에요. 해설을 읽고 이 영역을 연습 모드로 다시 풀어 보세요.</p>}
  </section>;
}

type CardProps = {
  slug: string; no: number; item: WrittenItem; answers: BlankAnswer[]; work: string; locked: boolean; revealed: boolean; result: ItemResult | null; playLimit?: number;
  onBlank: (index: number, patch: Partial<BlankAnswer>) => void; onWork: (value: string) => void; onCheck?: () => void; onRetry?: () => void;
};

function ItemCard({ slug, no, item, answers, work, locked, revealed, result, playLimit, onBlank, onWork, onCheck, onRetry }: CardProps) {
  const state = result ? (result.pending ? "is-pending" : result.score >= result.max ? "is-good" : result.score > 0 ? "is-part" : "is-bad") : "";
  const spotIndex = item.blanks.findIndex((blank) => blank.kind === "spot");
  const spotBlank = spotIndex >= 0 ? (item.blanks[spotIndex] as SpotBlank) : undefined;
  return <li className={`wsim-item ${state}`} id={`q-${item.id}`}>
    <div className="wsim-item__head">
      <span className="wsim-item__no">문제 {no}</span>
      <span className="wsim-item__area">{item.area}</span>
      <span className="wsim-item__pts">{result ? `${result.score}/${item.points}점` : `${item.points}점`}</span>
    </div>
    <p className="wsim-prompt">{item.prompt}</p>
    {item.audio && <AudioClips id={item.id} clips={item.audio.clips} caption={item.audio.caption} limit={playLimit} />}
    {item.scene && <ScenePanel scene={item.scene} spot={spotBlank} value={spotIndex >= 0 ? answers[spotIndex]?.value ?? "" : ""} locked={locked} revealed={revealed}
      onChange={spotIndex >= 0 ? (value) => onBlank(spotIndex, { value }) : undefined} />}
    {item.table && <div className="wsim-tablewrap"><table className="wsim-table">{item.table.caption && <caption>{item.table.caption}</caption>}<thead><tr>{item.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead><tbody>{item.table.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>)}</tbody></table></div>}
    {item.code && <pre className="wsim-code" data-lang={item.code.lang}><code>{item.code.text}</code></pre>}
    {item.showWork && <label className="wsim-work"><span>풀이 과정 <small>채점하지 않아요</small></span><textarea value={work} onChange={(e) => onWork(e.target.value)} rows={3} disabled={locked && !revealed} placeholder="식 → 대입 → 답 순서로 적어 보세요" /></label>}
    <div className="wsim-blanks">{item.blanks.map((blank, i) => <BlankField key={i} blank={blank} answer={answers[i]} locked={locked} revealed={revealed} result={result?.blanks[i]} onChange={(patch) => onBlank(i, patch)} id={`${item.id}-${i}`} />)}</div>
    {onCheck && !revealed && <button type="button" className="button button-primary wsim-check" onClick={onCheck}>채점하기</button>}
    {revealed && <AiRecheck slug={slug} item={item} answers={answers} onBlank={onBlank} />}
    {revealed && <div className="wsim-explain"><b>해설</b><p>{item.explanation}</p>{onRetry && <button type="button" className="wsim-link" onClick={onRetry}>이 문항 다시 풀기</button>}</div>}
  </li>;
}

/** 장면 그림 + 위치 표시 층. 장면 그림은 data URI 이미지라 스크립트가 실행되지 않는다 */
function ScenePanel({ scene, spot, value, locked, revealed, onChange }: { scene: WrittenScene; spot?: SpotBlank; value: string; locked: boolean; revealed: boolean; onChange?: (value: string) => void }) {
  const src = useMemo(() => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(scene.svg)}`, [scene.svg]);
  const marks = parseMarks(value);
  const hits = new Set(spot && revealed ? matchSpots(spot.spots, marks.slice(0, spot.count)) : []);
  const interactive = Boolean(spot && onChange && !locked);
  const place = (event: MouseEvent<SVGSVGElement>) => {
    if (!spot || !onChange || locked) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 640;
    const y = ((event.clientY - box.top) / box.height) * 400;
    const near = marks.findIndex((m) => Math.hypot(m.x - x, m.y - y) < 22);
    if (near >= 0) onChange(formatMarks(marks.filter((_, i) => i !== near)));
    else if (marks.length < spot.count) onChange(formatMarks([...marks, { x, y }]));
  };
  return <figure className={`wsim-scene${interactive ? " is-interactive" : ""}`}>
    <div className="wsim-scene__frame">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={scene.alt} width={640} height={400} draggable={false} />
      <svg className="wsim-scene__layer" viewBox="0 0 640 400" onClick={place} role={interactive ? "application" : undefined} aria-label={interactive ? `장면을 눌러 ${spot!.count}곳 표시` : undefined}>
        {revealed && spot?.spots.map((s, i) => <g key={s.id} className={`wsim-spot${hits.has(s.id) ? " is-hit" : ""}`}><title>{s.name}</title><circle cx={s.x} cy={s.y} r={s.r} /><text x={s.x} y={Math.max(18, s.y - s.r - 6)} textAnchor="middle">{SPOT_MARKS[i] ?? i + 1}</text></g>)}
        {marks.map((m, i) => <g key={`${m.x}-${m.y}`} className="wsim-mark-pin"><circle cx={m.x} cy={m.y} r={13} /><text x={m.x} y={m.y + 5} textAnchor="middle">{i + 1}</text></g>)}
      </svg>
    </div>
    {scene.caption && <figcaption>{scene.caption}</figcaption>}
  </figure>;
}

function BlankField({ blank, answer, locked, revealed, result, onChange, id }: { blank: WrittenBlank; answer?: BlankAnswer; locked: boolean; revealed: boolean; result?: ItemResult["blanks"][number]; onChange: (patch: Partial<BlankAnswer>) => void; id: string }) {
  const value = answer?.value ?? "";
  const mark = revealed && result && !result.pending ? (result.correct ? "✓" : result.score > 0 ? "△" : "✗") : null;
  const placed = blank.kind === "spot" ? parseMarks(value).length : 0;
  return <div className={`wsim-blank${mark ? ` is-${result!.correct ? "good" : result!.score > 0 ? "part" : "bad"}` : ""}`}>
    <label htmlFor={blank.kind === "spot" || blank.kind === "choice" ? undefined : id} id={`${id}-label`}>{blank.label}{blank.kind === "list" ? ` (${blank.count}가지, 줄마다 하나씩)` : blank.kind === "choice" && blank.multi ? ` (${blank.answer.length}개 고르기)` : ""}</label>
    <div className="wsim-blank__row">
      {blank.kind === "number" && <input id={id} inputMode="decimal" autoComplete="off" value={value} disabled={locked} onChange={(e) => onChange({ value: e.target.value })} placeholder="숫자" />}
      {blank.kind === "text" && <input id={id} autoComplete="off" autoCapitalize="off" spellCheck={false} value={value} disabled={locked} onChange={(e) => onChange({ value: e.target.value })} placeholder="답" />}
      {(blank.kind === "list" || blank.kind === "self") && <textarea id={id} rows={blank.kind === "list" ? Math.max(2, blank.count) : 3} spellCheck={false} value={value} disabled={locked} onChange={(e) => onChange({ value: e.target.value })} placeholder={blank.kind === "list" ? "한 줄에 하나씩" : "답안을 서술하세요"} />}
      {blank.kind === "spot" && <div className="wsim-spotbar" aria-live="polite">
        <span>위 장면에서 <b>{blank.count}곳</b>을 눌러 표시하세요 ({placed}/{blank.count}). 표시를 다시 누르면 지워져요</span>
        {placed > 0 && !locked && <button type="button" className="wsim-link" onClick={() => onChange({ value: "" })}>표시 모두 지우기</button>}
      </div>}
      {blank.kind === "choice" && <ChoiceField blank={blank} value={value} locked={locked} revealed={revealed} labelId={`${id}-label`} onChange={(v) => onChange({ value: v })} />}
      {blank.kind === "number" && blank.unit && <span className="wsim-unit">{blank.unit}</span>}
      {mark && <span className="wsim-mark" aria-label={mark === "✓" ? "정답" : mark === "△" ? "부분 정답" : "오답"}>{mark}</span>}
    </div>
    {revealed && <div className="wsim-answer">{blank.kind === "self" ? "모범 답안" : blank.kind === "spot" ? "찾아야 할 곳" : "정답"}: <b>{blankAnswerText(blank)}</b></div>}
    {revealed && answer?.ai && <p className={`wsim-ai is-${answer.ai.verdict}`}><b>AI 재확인 · {answer.ai.verdict === "correct" ? "정답으로 인정" : answer.ai.verdict === "partial" ? "부분 인정" : "오답 유지"}</b> {answer.ai.reason}</p>}
    {revealed && blank.kind === "self" && <div className="wsim-self" role="group" aria-label="스스로 채점">
      {(["full", "half", "none"] as const).map((grade) => <button key={grade} type="button" className={answer?.self === grade ? "is-on" : ""} aria-pressed={answer?.self === grade} onClick={() => onChange({ self: grade })}>{grade === "full" ? "맞음" : grade === "half" ? "부분" : "틀림"}</button>)}
    </div>}
  </div>;
}

/** 자동 채점이 틀렸다고 본 답(표기·동의어·단위 차이)과 서술형 답을 AI(Claude)에게 다시 판정받는다. 결과는 점수를 올리기만 한다 */
function AiRecheck({ slug, item, answers, onBlank }: { slug: string; item: WrittenItem; answers: BlankAnswer[]; onBlank: (index: number, patch: Partial<BlankAnswer>) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const targets = item.blanks.map((blank, index) => ({ blank, index })).filter(({ blank, index }) => aiCheckable(blank, answers[index]) && !answers[index]?.ai);
  if (!targets.length && !error) return null;
  const run = async () => {
    setBusy(true); setError("");
    const response = await fetch("/api/practical/answer-check/", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, itemId: item.id, checks: targets.map(({ index }) => ({ index, value: answers[index].value })) }) }).catch(() => null);
    const body = response ? await response.json().catch(() => ({})) : {};
    setBusy(false);
    if (!response) { setError("연결이 끊겼어요. 다시 시도해 주세요"); return; }
    if (!response.ok || !Array.isArray(body.results)) { setError(typeof body.error === "string" ? body.error : "AI 확인에 실패했어요"); return; }
    for (const result of body.results) onBlank(result.index, { ai: { verdict: result.verdict, reason: result.reason } });
  };
  const selfOnly = targets.every(({ blank }) => blank.kind === "self");
  return <div className="wsim-recheck">
    {targets.length > 0 && <button type="button" className="button button-secondary" onClick={run} disabled={busy} aria-busy={busy}>
      {busy ? "AI가 확인하는 중…" : selfOnly ? "서술형 답 AI로 채점" : "AI로 채점 다시 확인"}
    </button>}
    {error && <p className="wsim-recheck__error" role="alert">{error}</p>}
  </div>;
}

/** 보기 고르기: 한 개면 라디오, 여러 개면 체크 상자처럼 동작하는 단추 목록 */
function ChoiceField({ blank, value, locked, revealed, labelId, onChange }: { blank: Extract<WrittenBlank, { kind: "choice" }>; value: string; locked: boolean; revealed: boolean; labelId: string; onChange: (value: string) => void }) {
  const picked = new Set(parseChoice(value));
  const answer = new Set(blank.answer);
  const toggle = (i: number) => {
    if (locked) return;
    if (!blank.multi) { onChange(String(i)); return; }
    const next = new Set(picked); if (next.has(i)) next.delete(i); else next.add(i);
    onChange(Array.from(next).sort((a, b) => a - b).join(","));
  };
  const compact = blank.options.length > 6 && blank.options.every((option) => option.length <= 7);
  return <div className={`wsim-choices${compact ? " is-compact" : ""}`} role={blank.multi ? "group" : "radiogroup"} aria-labelledby={labelId}>
    {blank.options.map((option, i) => {
      const on = picked.has(i);
      const state = revealed ? (answer.has(i) ? " is-answer" : on ? " is-wrong" : "") : "";
      return <button key={i} type="button" role={blank.multi ? "checkbox" : "radio"} aria-checked={on} disabled={locked} className={`wsim-choice${on ? " is-on" : ""}${state}`} onClick={() => toggle(i)}>
        <span className="wsim-choice__no" aria-hidden="true">{i + 1}</span>{option}
      </button>;
    })}
  </div>;
}
