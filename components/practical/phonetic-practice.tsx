"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack, usePracticalSynced } from "./practical-ui";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  PHONETIC_CONTENTS, PHONETIC_DIGITS, PHONETIC_LETTERS, PHONETIC_SOURCE, PHONETIC_STATS_KEY, PHONETIC_TABLE,
  entryFor, gradeReceive, gradeSend, makePhoneticItems, normalizeChars, slotMs,
  type GradeResult, type PhoneticContent, type PhoneticEntry, type PhoneticModeStats, type PhoneticStats,
} from "@/lib/practical/phonetic";

type Mode = "send" | "receive" | "cards";
const MODES: { id: Mode; label: string }[] = [
  { id: "send", label: "송신 연습" },
  { id: "receive", label: "수신 연습" },
  { id: "cards", label: "통화표 외우기" },
];
const SPEEDS = [30, 40, 50, 60, 70];
const LENGTHS = [
  { chars: 25, label: "짧게 25자" },
  { chars: 50, label: "1분 분량 50자" },
  { chars: PHONETIC_SOURCE.examCpm * PHONETIC_SOURCE.examMinutes, label: "시험 분량 150자" },
];

function readStats(): PhoneticStats {
  try { const raw = window.localStorage.getItem(PHONETIC_STATS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : {}; return parsed && typeof parsed === "object" ? (parsed as PhoneticStats) : {}; } catch { return {}; }
}
function writeStats(stats: PhoneticStats) {
  try { window.localStorage.setItem(PHONETIC_STATS_KEY, JSON.stringify(stats)); notePracticalWrite(); } catch { /* 저장이 막혀도 화면 기록은 남는다 */ }
}
function addRound(prev: PhoneticModeStats | undefined, r: GradeResult): PhoneticModeStats {
  const p = prev ?? { rounds: 0, total: 0, correct: 0, best: 0 };
  return { rounds: p.rounds + 1, total: p.total + r.total, correct: p.correct + r.correct, best: Math.max(p.best, r.score) };
}
const pct = (s?: PhoneticModeStats) => (s && s.total ? Math.round((s.correct / s.total) * 100) : 0);

// ---------- 브라우저 음성 합성 ----------

function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
}
function englishVoice(): SpeechSynthesisVoice | null {
  try {
    const voices = window.speechSynthesis.getVoices();
    return voices.find((v) => /^en[-_](US|GB)/i.test(v.lang)) ?? voices.find((v) => /^en/i.test(v.lang)) ?? null;
  } catch { return null; }
}
function stopSpeech() {
  try { if (speechSupported()) window.speechSynthesis.cancel(); } catch { /* 무시 */ }
}

type Player = { cancel: () => void };
/**
 * 낱말을 하나씩 말하고, 한 칸(slot) 시간이 다 차면 다음 낱말로 넘어간다.
 * 빈 문자열은 한 칸 쉼. 첫 낱말은 클릭 처리 안에서 바로 말해야 iOS에서도 소리가 난다.
 */
function playSequence(items: string[], slot: number, rate: number, onStep: (index: number) => void, onDone: () => void): Player {
  let cancelled = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let guard: ReturnType<typeof setTimeout> | undefined;
  const voice = englishVoice();
  const next = (i: number) => {
    if (cancelled) return;
    if (i >= items.length) { onDone(); return; }
    onStep(i);
    const started = Date.now();
    const text = items[i];
    if (!text) { timer = setTimeout(() => next(i + 1), slot); return; }
    let moved = false;
    const advance = () => {
      if (moved || cancelled) return;
      moved = true;
      if (guard) clearTimeout(guard);
      timer = setTimeout(() => next(i + 1), Math.max(0, slot - (Date.now() - started)));
    };
    try {
      const u = new window.SpeechSynthesisUtterance(text);
      u.lang = voice?.lang ?? "en-US";
      if (voice) u.voice = voice;
      u.rate = rate;
      u.onend = advance;
      u.onerror = advance;
      window.speechSynthesis.speak(u);
    } catch { /* 말하지 못해도 시간은 흐른다 */ }
    // 일부 브라우저는 onend를 빠뜨린다: 칸 시간 + 여유가 지나면 넘어간다
    guard = setTimeout(advance, slot + 3000);
  };
  stopSpeech();
  next(0);
  return { cancel: () => { cancelled = true; if (timer) clearTimeout(timer); if (guard) clearTimeout(guard); stopSpeech(); } };
}
/** 낱말·조 목록 → 읽을 목록 (낱말·조 사이는 한 칸 쉼) */
function speechItems(items: string[]): string[] {
  const out: string[] = [];
  items.forEach((item, n) => {
    if (n > 0) out.push("");
    for (const ch of normalizeChars(item)) out.push(entryFor(ch)!.speak);
  });
  return out;
}
const rateFor = (cpm: number) => Math.min(1.5, Math.max(0.8, cpm / 50));

function useSpeech() {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [hasEnglish, setHasEnglish] = useState(true);
  useEffect(() => {
    const ok = speechSupported();
    setSupported(ok);
    if (!ok) return;
    const check = () => { const vs = window.speechSynthesis.getVoices(); if (vs.length) setHasEnglish(vs.some((v) => /^en/i.test(v.lang))); };
    check();
    window.speechSynthesis.addEventListener?.("voiceschanged", check);
    return () => { window.speechSynthesis.removeEventListener?.("voiceschanged", check); stopSpeech(); };
  }, []);
  return { supported, hasEnglish };
}

// ---------- 공통 조각 ----------

function Segments<T extends string | number>({ label, value, options, onChange, disabled }: { label: string; value: T; options: { id: T; label: string }[]; onChange: (v: T) => void; disabled?: boolean }) {
  return <div className="phx-field">
    <span className="phx-field__label">{label}</span>
    <div className="ptab-segments phx-seg" role="group" aria-label={label}>
      {options.map((o) => <button key={String(o.id)} type="button" disabled={disabled} className={o.id === value ? "is-on" : ""} aria-pressed={o.id === value} onClick={() => onChange(o.id)}>{o.label}</button>)}
    </div>
  </div>;
}

function ResultView({ result, mode }: { result: GradeResult; mode: "send" | "receive" }) {
  const good = result.score >= 60;
  return <div className="wsim-explain phx-result">
    <b className={good ? "lsim-ok" : "lsim-no"}>{result.correct}/{result.total}자 · {result.score}점</b>
    <ol className="phx-marks" aria-label="글자별 채점">
      {result.items.map((it, n) => <li key={n} className={it.ok ? "is-ok" : "is-no"}>
        <span className="phx-marks__char">{it.char}</span>
        {mode === "send"
          ? <><span className="phx-marks__word">{it.expected}</span>{!it.ok && <span className="phx-marks__got">{it.got ? `입력 ${it.got}` : "빠짐"}</span>}</>
          : !it.ok && <span className="phx-marks__got">{it.got ? `적음 ${it.got}` : "빠짐"}</span>}
      </li>)}
    </ol>
    {result.extra.length > 0 && <p>남는 입력: {result.extra.join(" ")} (하나에 0.5자씩 감점)</p>}
    <p className="lsim-hint">점수는 이 연습의 글자 일치율이에요. 실제 채점 방식은 공개되지 않았어요.</p>
  </div>;
}

// ---------- 송신 ----------

function SendPanel({ speech, onGraded }: { speech: ReturnType<typeof useSpeech>; onGraded: (r: GradeResult) => void }) {
  const [content, setContent] = useState<PhoneticContent>("letters");
  const [length, setLength] = useState(25);
  const [round, setRound] = useState(0);
  const [items, setItems] = useState<string[] | null>(null);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<GradeResult | null>(null);
  const player = useRef<Player | null>(null);
  useEffect(() => { setItems(makePhoneticItems(content, length)); setTyped(""); setResult(null); }, [content, length, round]);
  useEffect(() => () => player.current?.cancel(), []);

  const text = items?.join(" ") ?? "";
  const check = () => {
    if (!items || result || !typed.trim()) return;
    const r = gradeSend(text, typed);
    setResult(r); onGraded(r);
  };
  const listen = () => { player.current?.cancel(); player.current = playSequence(speechItems(items ?? []), slotMs(50), 1, () => {}, () => {}); };

  return <section className="wsim-item lsim-card phx-card" aria-live="polite">
    <div className="phx-settings">
      <Segments label="내용" value={content} options={PHONETIC_CONTENTS.map((c) => ({ id: c.id, label: c.label }))} onChange={setContent} />
      <Segments label="분량" value={length} options={LENGTHS.slice(0, 2).map((l) => ({ id: l.chars, label: l.label }))} onChange={setLength} />
    </div>
    <p className="wsim-prompt">아래 글자를 통화표 단어로 바꿔 띄어 써 주세요. 예: AB → ALFA BRAVO</p>
    {items && <p className="phx-groups" aria-label="송신할 글자">{items.map((g, n) => <span key={n}>{g}</span>)}</p>}
    <form onSubmit={(e) => { e.preventDefault(); check(); }}>
      <label className="phx-label" htmlFor="phx-send-input">통화 단어</label>
      <textarea id="phx-send-input" className="phx-input" rows={4} autoCapitalize="characters" autoComplete="off" autoCorrect="off" spellCheck={false} value={typed} disabled={Boolean(result)} onChange={(e) => setTyped(e.target.value)} placeholder="ALFA BRAVO CHARLIE …" />
      <div className="lsim-actions phx-actions">
        {result && speech.supported && <button type="button" className="button button-secondary" onClick={listen}>정답 들어 보기</button>}
        <button type="button" className="button button-secondary" onClick={() => { player.current?.cancel(); setRound((r) => r + 1); }}>{result ? "다음 문제" : "새 문제"}</button>
        {!result && <button type="submit" className="button button-primary" disabled={!typed.trim()}>채점</button>}
      </div>
    </form>
    {result && <ResultView result={result} mode="send" />}
  </section>;
}

// ---------- 수신 ----------

type ReceiveState = "idle" | "playing" | "done";

function ReceivePanel({ speech, onGraded }: { speech: ReturnType<typeof useSpeech>; onGraded: (r: GradeResult) => void }) {
  const [content, setContent] = useState<PhoneticContent>("plain");
  const [cpm, setCpm] = useState<number>(PHONETIC_SOURCE.examCpm);
  const [length, setLength] = useState(25);
  const [examLike, setExamLike] = useState(false);
  const [round, setRound] = useState(0);
  const [items, setItems] = useState<string[] | null>(null);
  const [state, setState] = useState<ReceiveState>("idle");
  const [plays, setPlays] = useState(0);
  const [progress, setProgress] = useState(0);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<GradeResult | null>(null);
  const player = useRef<Player | null>(null);
  const maxPlays = examLike ? 1 : 3;

  const reset = useCallback(() => { player.current?.cancel(); setState("idle"); setPlays(0); setProgress(0); setTyped(""); setResult(null); }, []);
  useEffect(() => { setItems(makePhoneticItems(content, length)); reset(); }, [content, length, round, reset]);
  useEffect(() => () => player.current?.cancel(), []);

  const seq = items ? speechItems(items) : [];
  const totalChars = items ? normalizeChars(items.join("")).length : 0;
  const seconds = Math.round((seq.length * slotMs(cpm)) / 1000);
  const play = () => {
    if (!items || plays >= maxPlays || state === "playing") return;
    setPlays((p) => p + 1);
    setState("playing");
    let heard = 0;
    player.current = playSequence(seq, slotMs(cpm), rateFor(cpm), (i) => { if (seq[i]) setProgress(++heard); }, () => setState("done"));
  };
  const stop = () => { player.current?.cancel(); setState("done"); };
  const check = () => {
    if (!items || result || !typed.trim()) return;
    player.current?.cancel(); setState("done");
    const r = gradeReceive(items.join(" "), typed);
    setResult(r); onGraded(r);
  };
  const locked = state === "playing" || plays > 0;
  const noSpeech = speech.supported === false;

  return <section className="wsim-item lsim-card phx-card" aria-live="polite">
    <div className="phx-settings">
      <Segments label="내용" value={content} options={PHONETIC_CONTENTS.map((c) => ({ id: c.id, label: c.label }))} onChange={setContent} disabled={locked && !result} />
      <Segments label="속도(자/분)" value={cpm} options={SPEEDS.map((s) => ({ id: s, label: s === PHONETIC_SOURCE.examCpm ? `${s} 시험` : String(s) }))} onChange={setCpm} disabled={state === "playing"} />
      <Segments label="분량" value={length} options={LENGTHS.map((l) => ({ id: l.chars, label: l.label }))} onChange={setLength} disabled={locked && !result} />
      <Segments label="방식" value={examLike ? "exam" : "practice"} options={[{ id: "practice", label: "연습 · 3번까지 듣기" }, { id: "exam", label: "시험처럼 · 1번만" }]} onChange={(v) => setExamLike(v === "exam")} disabled={locked && !result} />
    </div>

    {noSpeech
      ? <p className="wsim-notice phx-warn">이 브라우저는 음성 합성(speechSynthesis)을 지원하지 않아 소리를 낼 수 없어요. 최신 Chrome·Edge·Safari에서 열거나, 송신 연습과 통화표 외우기로 연습해 주세요.</p>
      : <>
        {!speech.hasEnglish && <p className="wsim-notice phx-warn">기기에 영어 음성이 없어 다른 언어 음성으로 읽힐 수 있어요. 기기 설정에서 영어 음성을 추가하면 더 정확하게 들려요.</p>}
        <p className="wsim-prompt">통화 단어를 듣고 글자만 받아 적어 주세요. 낱말·조 사이는 한 칸 쉬어요. 약 {seconds}초 · {totalChars}자</p>
        <div className="phx-player">
          <button type="button" className="button button-primary" onClick={play} disabled={!items || state === "playing" || plays >= maxPlays || Boolean(result)}>{plays === 0 ? "듣기 시작" : `다시 듣기 (${maxPlays - plays}번 남음)`}</button>
          {state === "playing" && <button type="button" className="button button-secondary" onClick={stop}>멈추기</button>}
          <span className="phx-progress" aria-live="off">{state === "playing" ? `${progress}/${totalChars}자` : plays >= maxPlays && !result ? "더 들을 수 없어요" : ""}</span>
        </div>
      </>}

    <form onSubmit={(e) => { e.preventDefault(); check(); }}>
      <label className="phx-label" htmlFor="phx-recv-input">받아 적은 글자</label>
      <textarea id="phx-recv-input" className="phx-input" rows={3} autoCapitalize="characters" autoComplete="off" autoCorrect="off" spellCheck={false} value={typed} disabled={Boolean(result) || noSpeech} onChange={(e) => setTyped(e.target.value)} placeholder="예: WIND CLEAR 또는 KX7QA" />
      <div className="lsim-actions phx-actions">
        <button type="button" className="button button-secondary" onClick={() => setRound((r) => r + 1)}>{result ? "다음 문제" : "새 문제"}</button>
        {!result && <button type="submit" className="button button-primary" disabled={!typed.trim()}>채점</button>}
      </div>
    </form>
    {result && items && <>
      <p className="phx-groups" aria-label="들려준 글자">{items.map((g, n) => <span key={n}>{g}</span>)}</p>
      <ResultView result={result} mode="receive" />
    </>}
  </section>;
}

// ---------- 카드 ----------

type Deck = "letters" | "digits" | "all";
type Direction = "char" | "word";
const deckOf = (d: Deck): readonly PhoneticEntry[] => (d === "letters" ? PHONETIC_LETTERS : d === "digits" ? PHONETIC_DIGITS : PHONETIC_TABLE);
function shuffled<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function CardsPanel({ speech, onCard }: { speech: ReturnType<typeof useSpeech>; onCard: (known: boolean) => void }) {
  const [deck, setDeck] = useState<Deck>("letters");
  const [direction, setDirection] = useState<Direction>("char");
  const [queue, setQueue] = useState<PhoneticEntry[]>([]);
  const [known, setKnown] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [round, setRound] = useState(0);
  const player = useRef<Player | null>(null);
  useEffect(() => { setQueue(shuffled(deckOf(deck))); setKnown(0); setFlipped(false); }, [deck, round]);
  useEffect(() => () => player.current?.cancel(), []);

  const size = deckOf(deck).length;
  const card = queue[0];
  const answer = (ok: boolean) => {
    if (!card) return;
    onCard(ok);
    setFlipped(false);
    setQueue((q) => {
      const rest = q.slice(1);
      if (ok) return rest;
      const at = Math.min(3, rest.length);
      return [...rest.slice(0, at), card, ...rest.slice(at)];
    });
    if (ok) setKnown((k) => k + 1);
  };
  const say = (e: PhoneticEntry) => { player.current?.cancel(); player.current = playSequence([e.speak], 1500, 1, () => {}, () => {}); };

  return <section className="wsim-item lsim-card phx-card" aria-live="polite">
    <div className="phx-settings">
      <Segments label="카드" value={deck} options={[{ id: "letters", label: "문자 26" }, { id: "digits", label: "숫자 10" }, { id: "all", label: "전체 36" }]} onChange={setDeck} />
      <Segments label="방향" value={direction} options={[{ id: "char", label: "글자 → 단어" }, { id: "word", label: "단어 → 글자" }]} onChange={(v) => { setDirection(v); setFlipped(false); }} />
    </div>
    <p className="phx-progress">외운 카드 {known}/{size}</p>
    {card ? <>
      <button type="button" className={`phx-flash${flipped ? " is-flipped" : ""}`} onClick={() => setFlipped((f) => !f)} aria-label={flipped ? "카드 앞면 보기" : "카드 뒤집기"}>
        {!flipped
          ? <span className="phx-flash__front">{direction === "char" ? card.char : card.word}</span>
          : <span className="phx-flash__back">
            <strong>{card.char} · {card.word}</strong>
            <small>발음 {card.say}</small>
            {card.printed && <small>고시 인쇄본 표기 {card.printed} (발음 안내로 보아 {card.word}의 오기)</small>}
          </span>}
      </button>
      <div className="lsim-actions phx-actions">
        {speech.supported && <button type="button" className="button button-secondary" onClick={() => say(card)}>들어 보기</button>}
        {!flipped
          ? <button type="button" className="button button-primary" onClick={() => setFlipped(true)}>뒤집기</button>
          : <>
            <button type="button" className="button button-secondary" onClick={() => answer(false)}>다시 볼래요</button>
            <button type="button" className="button button-primary" onClick={() => answer(true)}>외웠어요</button>
          </>}
      </div>
    </> : <div className="wsim-explain">
      <b className="lsim-ok">{size}장을 모두 외웠어요</b>
      <div className="lsim-actions"><button type="button" className="button button-primary" onClick={() => setRound((r) => r + 1)}>다시 섞기</button></div>
    </div>}

    <details className="phx-table">
      <summary>통화표 전체 보기</summary>
      <dl>{PHONETIC_TABLE.map((e) => <div key={e.char}><dt>{e.char}</dt><dd><b>{e.word}</b><small>{e.say}</small></dd></div>)}</dl>
    </details>
  </section>;
}

// ---------- 화면 ----------

/** 항공무선통신사 무선통신술: 영문 통화표 송신·수신·외우기 연습 */
export function PhoneticPractice({ slug, backHref }: { slug: string; backHref: string }) {
  const [mode, setMode] = useState<Mode>("send");
  const [stats, setStats] = useState<PhoneticStats>({});
  usePracticalSynced(() => setStats(readStats()));
  const [session, setSession] = useState({ total: 0, correct: 0 });
  const speech = useSpeech();
  useEffect(() => { setStats(readStats()); }, []);

  const graded = (key: "send" | "receive") => (r: GradeResult) => {
    setSession((s) => ({ total: s.total + r.total, correct: s.correct + r.correct }));
    setStats((prev) => { const next = { ...prev, [key]: addRound(prev[key], r) }; writeStats(next); return next; });
  };
  const carded = (known: boolean) => {
    setStats((prev) => { const c = prev.cards ?? { seen: 0, known: 0 }; const next = { ...prev, cards: { seen: c.seen + 1, known: c.known + (known ? 1 : 0) } }; writeStats(next); return next; });
  };
  const switchMode = (m: Mode) => { stopSpeech(); setMode(m); };
  const total = mode === "cards" ? null : stats[mode];

  return <div className="wsim lsim phx">
    <header className="esim-bar wsim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">{slug} 실기 · 무선통신술</span>
        <strong>통화표 송·수신 연습</strong>
      </div>
      <div className="wsim-status" aria-live="polite"><span>이번 {session.correct}/{session.total}자</span></div>
    </header>

    <nav className="ptab-segments lsim-kinds phx-seg" aria-label="연습 종류">
      {MODES.map((m) => <button key={m.id} type="button" className={m.id === mode ? "is-on" : ""} aria-pressed={m.id === mode} onClick={() => switchMode(m.id)}>{m.label}</button>)}
    </nav>
    <p className="wsim-disclaimer">
      실기는 {PHONETIC_SOURCE.examText}이에요. 통화표는 {PHONETIC_SOURCE.tableName}를 따르며 숫자는 NADAZERO·UNAONE처럼 읽어요(필기 영어의 TREE·NINER 발음표와 달라요).
      {mode === "send" && " 실제 시험은 말로 송신해요. 여기서는 단어를 입력해 철자를 확인해요."}
      {mode === "receive" && " 소리는 브라우저 합성 음성이라 시험장 감독관의 발음·간격과 달라요."}
      {total ? ` 누적 ${total.correct}/${total.total}자(${pct(total)}%) · 최고 ${total.best}점` : ""}
      {mode === "cards" && stats.cards ? ` 누적 카드 ${stats.cards.known}/${stats.cards.seen}장 외움` : ""}
    </p>

    {mode === "send" && <SendPanel speech={speech} onGraded={graded("send")} />}
    {mode === "receive" && <ReceivePanel speech={speech} onGraded={graded("receive")} />}
    {mode === "cards" && <CardsPanel speech={speech} onCard={carded} />}

    <p className="wsim-disclaimer phx-source">
      합격기준(실기): {PHONETIC_SOURCE.passText}. 출처 <a href={PHONETIC_SOURCE.examUrl} target="_blank" rel="noopener noreferrer">한국방송통신전파진흥원 자격검정안내</a>
    </p>
    <footer className="wsim-foot"><Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link></footer>
  </div>;
}
