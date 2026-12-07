"use client";

import { useEffect, useRef, useState } from "react";
import type { AudioClip } from "@/lib/practical/stage-audio";

type Player = { ctx: AudioContext; gain: GainNode; source: AudioBufferSourceNode | null; owner: string | null; cache: Map<string, Promise<AudioBuffer>>; listeners: Set<() => void> };
let shared: Player | null = null;

/** 한 페이지에서 소리는 하나만 재생한다 (다른 소리를 누르면 앞 소리를 멈춘다) */
function player(): Player | null {
  if (shared) return shared;
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const gain = ctx.createGain(); gain.gain.value = 0.7; gain.connect(ctx.destination);
    shared = { ctx, gain, source: null, owner: null, cache: new Map(), listeners: new Set() };
    return shared;
  } catch { return null; }
}
function notify(p: Player) { p.listeners.forEach((fn) => fn()); }
export function stopAudio() {
  const p = shared; if (!p?.source) return;
  try { p.source.stop(); } catch { /* 이미 멈춤 */ }
  p.source = null; p.owner = null; notify(p);
}
export async function playClip(id: string, clip: AudioClip) {
  const p = player(); if (!p) throw new Error("no-audio");
  if (p.ctx.state === "suspended") await p.ctx.resume();
  stopAudio();
  const key = JSON.stringify(clip);
  let pending = p.cache.get(key);
  if (!pending) { pending = import("@/lib/practical/stage-audio").then((m) => m.renderClip(clip)); p.cache.set(key, pending); }
  const buffer = await pending;
  const src = p.ctx.createBufferSource(); src.buffer = buffer; src.connect(p.gain);
  src.onended = () => { if (p.source === src) { p.source = null; p.owner = null; notify(p); } };
  p.source = src; p.owner = id; notify(p); src.start();
}
export function setVolume(v: number) { const p = player(); if (p) p.gain.gain.value = v; }

/** 지금 재생 중인 소리 id */
export function usePlaying() {
  const [owner, setOwner] = useState<string | null>(null);
  useEffect(() => {
    const p = player(); if (!p) return;
    const fn = () => setOwner(p.owner); p.listeners.add(fn); fn();
    return () => { p.listeners.delete(fn); };
  }, []);
  return owner;
}

/** 문항의 소리 단추들. limit가 있으면 소리마다 재생 횟수를 제한한다 (실전: 감독관이 몇 번만 틀어 준다) */
export function AudioClips({ id, clips, caption, limit }: { id: string; clips: AudioClip[]; caption?: string; limit?: number }) {
  const playing = usePlaying();
  const [counts, setCounts] = useState<number[]>(() => clips.map(() => 0));
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<number | null>(null);
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);
  const play = async (i: number) => {
    const clipId = `${id}:${i}`;
    if (playing === clipId) { stopAudio(); return; }
    if (limit !== undefined && counts[i] >= limit) return;
    setError(null); setLoading(i);
    try {
      await playClip(clipId, clips[i]);
      if (mounted.current) setCounts((prev) => prev.map((c, k) => (k === i ? c + 1 : c)));
    } catch { if (mounted.current) setError("이 브라우저에서는 소리를 만들 수 없어요. 최신 Chrome·Safari·Edge에서 열어 주세요"); }
    finally { if (mounted.current) setLoading(null); }
  };
  return <div className="wsim-audio" role="group" aria-label="들을 소리">
    <div className="wsim-audio__row">
      {clips.map((clip, i) => {
        const clipId = `${id}:${i}`; const on = playing === clipId; const left = limit !== undefined ? limit - counts[i] : undefined;
        return <button key={i} type="button" className={`wsim-audio__btn${on ? " is-on" : ""}`} onClick={() => play(i)} disabled={left === 0 && !on} aria-pressed={on}>
          <span aria-hidden="true">{loading === i ? "…" : on ? "■" : "▶"}</span> {clip.label}{left !== undefined ? <small> {left}회 남음</small> : null}
        </button>;
      })}
    </div>
    {caption && <p className="wsim-audio__cap">{caption}</p>}
    {error && <p className="wsim-audio__err" role="alert">{error}</p>}
  </div>;
}
