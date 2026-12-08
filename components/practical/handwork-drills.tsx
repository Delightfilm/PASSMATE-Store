"use client";

import { useEffect, useRef, useState } from "react";

type Drill = { title: string; steps: string[] };

function shuffled<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  // 우연히 정답 순서가 나오면 한 번 더 섞는다
  return out.length > 2 && out.every((x, i) => x === items[i]) ? shuffled(items) : out;
}

/** 순서 맞추기: 섞인 단계를 순서대로 눌러 놓고 채점한다 (끌어 놓기 대신 눌러서 고르기 — 휴대폰에서도 쉽게) */
export function OrderDrill({ drills }: { drills: Drill[] }) {
  const [index, setIndex] = useState(0);
  const drill = drills[Math.min(index, drills.length - 1)];
  const [pool, setPool] = useState<number[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  // 섞기는 화면이 붙은 뒤에 (서버 화면과 어긋나지 않도록)
  useEffect(() => { setPool(shuffled(drill.steps.map((_, i) => i))); setPicked([]); setChecked(false); }, [drill]);
  const reshuffle = () => { setPool(shuffled(drill.steps.map((_, i) => i))); setPicked([]); setChecked(false); };
  const pick = (step: number) => { if (checked) return; setPicked((prev) => [...prev, step]); setPool((prev) => prev.filter((s) => s !== step)); };
  const unpick = (step: number) => { if (checked) return; setPicked((prev) => prev.filter((s) => s !== step)); setPool((prev) => [...prev, step]); };
  const correct = picked.filter((step, i) => step === i).length;
  const done = picked.length === drill.steps.length;

  return <div className="hw-drill">
    {drills.length > 1 && <div className="cbt-chip-list" role="group" aria-label="연습할 절차">
      {drills.map((d, i) => <button type="button" key={d.title} className={i === index ? "is-active" : ""} aria-pressed={i === index} onClick={() => setIndex(i)}>{d.title}</button>)}
    </div>}
    <p className="hw-drill__lead"><b>{drill.title}</b> — 첫 단계부터 차례로 누르세요. 잘못 놓은 것은 다시 누르면 빠집니다.</p>
    <ol className="hw-drill__answer" aria-label="내가 놓은 순서">
      {picked.map((step, i) => <li key={step} className={checked ? (step === i ? "is-good" : "is-bad") : ""}>
        <button type="button" onClick={() => unpick(step)} disabled={checked}><span className="hw-drill__no">{i + 1}</span>{drill.steps[step]}</button>
      </li>)}
      {!done && <li className="hw-drill__slot" aria-hidden="true"><span className="hw-drill__no">{picked.length + 1}</span>다음 단계를 고르세요</li>}
    </ol>
    {pool.length > 0 && <div className="hw-drill__pool" aria-label="남은 단계">
      {pool.map((step) => <button type="button" key={step} onClick={() => pick(step)}>{drill.steps[step]}</button>)}
    </div>}
    <div className="hw-drill__actions">
      {done && !checked && <button type="button" className="button button-primary" onClick={() => setChecked(true)}>채점하기</button>}
      <button type="button" className="button button-secondary" onClick={reshuffle}>다시 섞기</button>
    </div>
    {checked && <div className="hw-drill__result" aria-live="polite">
      <p><b>{correct}</b> / {drill.steps.length} 자리 맞음{correct === drill.steps.length ? " — 순서를 모두 맞혔어요" : ""}</p>
      {correct < drill.steps.length && <><p className="hw-drill__label">올바른 순서</p><ol>{drill.steps.map((s) => <li key={s}>{s}</li>)}</ol></>}
    </div>}
  </div>;
}

const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

/** 과제 시간 재기: 공개문제의 과제별 시간으로 거꾸로 센다 (실제 시험처럼 작업하며 시간 감각 익히기) */
export function TaskTimer({ timings }: { timings: { task: string; minutes: number }[] }) {
  const [index, setIndex] = useState(0);
  const task = timings[Math.min(index, timings.length - 1)];
  const [left, setLeft] = useState(task.minutes * 60);
  const [running, setRunning] = useState(false);
  const tick = useRef<number | undefined>(undefined);
  useEffect(() => { setLeft(task.minutes * 60); setRunning(false); }, [task]);
  useEffect(() => {
    if (!running) return;
    tick.current = window.setInterval(() => setLeft((s) => { if (s <= 1) { setRunning(false); return 0; } return s - 1; }), 1000);
    return () => window.clearInterval(tick.current);
  }, [running]);
  const low = left > 0 && left <= Math.min(300, task.minutes * 12);

  return <div className="hw-timer">
    <div className="cbt-chip-list" role="group" aria-label="과제 고르기">
      {timings.map((t, i) => <button type="button" key={t.task} className={i === index ? "is-active" : ""} aria-pressed={i === index} onClick={() => setIndex(i)}>{t.task} · {t.minutes}분</button>)}
    </div>
    <p className={`hw-timer__clock${low ? " is-low" : ""}${left === 0 ? " is-over" : ""}`} role="timer" aria-live="off">{left === 0 ? "시간 종료" : clock(left)}</p>
    <div className="hw-drill__actions">
      <button type="button" className="button button-primary" onClick={() => setRunning((r) => !r)} disabled={left === 0}>{running ? "일시정지" : left === task.minutes * 60 ? "시작" : "계속"}</button>
      <button type="button" className="button button-secondary" onClick={() => { setRunning(false); setLeft(task.minutes * 60); }}>처음으로</button>
    </div>
  </div>;
}
