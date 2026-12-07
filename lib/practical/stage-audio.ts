/**
 * 무대음향 청음 연습용 소리 합성 (Web Audio OfflineAudioContext).
 * 실제 시험은 녹음 음원을 스피커로 틀어 주지만, 여기서는 저작권 문제가 없는 합성음으로
 * 같은 판단(주파수·대역 변화·효과·고장 소리)을 연습한다. 같은 레시피는 항상 같은 소리를 만든다.
 */

/** 원음 */
export type AudioSource =
  | { type: "sine"; freq: number }
  | { type: "pink" }
  /** 베이스·화음·멜로디·드럼이 있는 짧은 반주 (100 BPM 2마디) */
  | { type: "music" }
  /** 드럼만 */
  | { type: "drums" }
  /** 띄엄띄엄 치는 단음 (리버브·딜레이 꼬리를 듣기 좋다) */
  | { type: "pluck" };

/** 원음에 거는 처리·고장 */
export type AudioFx =
  | { type: "peak"; freq: number; gain: number; q?: number }
  | { type: "hpf"; freq: number }
  | { type: "lpf"; freq: number }
  | { type: "reverb"; seconds: number }
  | { type: "delay"; ms: number; feedback?: number }
  | { type: "pingpong"; ms: number }
  | { type: "chorus" } | { type: "flanger" } | { type: "phaser" } | { type: "tremolo" } | { type: "vibrato" } | { type: "autopan" }
  | { type: "wah" } | { type: "haas" } | { type: "doppler" }
  | { type: "clip" }
  | { type: "hum" } | { type: "buzz" } | { type: "hiss" }
  | { type: "dropout" } | { type: "pop" }
  | { type: "feedback"; freq: number }
  | { type: "comb"; ms: number }
  | { type: "polarity" }
  | { type: "gate" }
  | { type: "woofer" } | { type: "driver" };

export type AudioClip = { label: string; source: AudioSource; fx?: AudioFx[] };

export const SAMPLE_RATE = 44100;
const BPM = 100;
const BEAT = 60 / BPM;

export function clipSeconds(source: AudioSource) {
  if (source.type === "sine") return 2.5;
  if (source.type === "pink") return 3;
  return BEAT * 8 + 0.4; // 2마디 + 여유
}

/** 결정적 난수 (같은 레시피 → 같은 소리) */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function noiseBuffer(ctx: BaseAudioContext, seconds: number, kind: "white" | "pink", seed: number) {
  const length = Math.ceil(seconds * ctx.sampleRate);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  const r = rng(seed);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = r() * 2 - 1;
    if (kind === "white") { data[i] = white; continue; }
    // Paul Kellet 핑크 노이즈 근사 필터
    b0 = 0.99886 * b0 + white * 0.0555179; b1 = 0.99332 * b1 + white * 0.0750759; b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856; b4 = 0.55 * b4 + white * 0.5329522; b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11; b6 = white * 0.115926;
  }
  return buffer;
}

/** 음 하나: 시작 시각·길이·주파수·파형·음량 */
function tone(ctx: BaseAudioContext, out: AudioNode, at: number, dur: number, freq: number, wave: OscillatorType, level: number, cutoff?: number) {
  const osc = ctx.createOscillator(); osc.type = wave; osc.frequency.value = freq;
  const env = ctx.createGain(); env.gain.setValueAtTime(0, at); env.gain.linearRampToValueAtTime(level, at + 0.008); env.gain.exponentialRampToValueAtTime(level * 0.35, at + dur * 0.4); env.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  if (cutoff) { const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = cutoff; osc.connect(lp).connect(env); } else osc.connect(env);
  env.connect(out); osc.start(at); osc.stop(at + dur + 0.02);
}

function kick(ctx: BaseAudioContext, out: AudioNode, at: number) {
  const osc = ctx.createOscillator(); osc.frequency.setValueAtTime(140, at); osc.frequency.exponentialRampToValueAtTime(45, at + 0.15);
  const env = ctx.createGain(); env.gain.setValueAtTime(0.9, at); env.gain.exponentialRampToValueAtTime(0.0001, at + 0.35);
  osc.connect(env).connect(out); osc.start(at); osc.stop(at + 0.4);
}
function noiseHit(ctx: BaseAudioContext, out: AudioNode, at: number, noise: AudioBuffer, filter: BiquadFilterType, freq: number, dur: number, level: number) {
  const src = ctx.createBufferSource(); src.buffer = noise;
  const f = ctx.createBiquadFilter(); f.type = filter; f.frequency.value = freq; f.Q.value = filter === "bandpass" ? 0.8 : 0.7;
  const env = ctx.createGain(); env.gain.setValueAtTime(level, at); env.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(f).connect(env).connect(out); src.start(at, (at * 0.37) % 0.5, dur + 0.05);
}
function drums(ctx: BaseAudioContext, out: AudioNode, t0: number, noise: AudioBuffer) {
  for (let i = 0; i < 16; i++) {
    const at = t0 + i * (BEAT / 2);
    noiseHit(ctx, out, at, noise, "highpass", 7000, 0.05, i % 2 ? 0.12 : 0.2); // 하이햇 8분음표
    if (i % 4 === 0) kick(ctx, out, at);
    if (i % 4 === 2) { noiseHit(ctx, out, at, noise, "bandpass", 1800, 0.18, 0.55); tone(ctx, out, at, 0.12, 190, "triangle", 0.25); } // 스네어
  }
}

const NOTE = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);
/** 원음을 out에 만든다. 반환: 원음의 음 시작 시각들 (게이트 표현에 쓴다) */
function buildSource(ctx: BaseAudioContext, source: AudioSource, out: AudioNode, seconds: number): number[] {
  const t0 = 0.05;
  if (source.type === "sine") {
    const osc = ctx.createOscillator(); osc.frequency.value = source.freq;
    const env = ctx.createGain(); env.gain.setValueAtTime(0, t0); env.gain.linearRampToValueAtTime(0.15, t0 + 0.03); env.gain.setValueAtTime(0.15, seconds - 0.1); env.gain.linearRampToValueAtTime(0, seconds - 0.03);
    osc.connect(env).connect(out); osc.start(t0); osc.stop(seconds); return [t0];
  }
  if (source.type === "pink") {
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(ctx, seconds, "pink", 7);
    const env = ctx.createGain(); env.gain.setValueAtTime(0, 0); env.gain.linearRampToValueAtTime(0.5, 0.05); env.gain.setValueAtTime(0.5, seconds - 0.08); env.gain.linearRampToValueAtTime(0, seconds - 0.02);
    src.connect(env).connect(out); src.start(0); return [0];
  }
  const noise = noiseBuffer(ctx, 1, "white", 11);
  const onsets: number[] = [];
  if (source.type === "drums") { drums(ctx, out, t0, noise); for (let i = 0; i < 16; i++) onsets.push(t0 + i * (BEAT / 2)); return onsets; }
  if (source.type === "pluck") {
    const notes = [64, 67, 71, 72, 71, 67];
    notes.forEach((n, i) => { const at = t0 + i * BEAT * 1.3; tone(ctx, out, at, 0.35, NOTE(n), "triangle", 0.45, 3500); tone(ctx, out, at, 0.25, NOTE(n + 12), "sine", 0.12); onsets.push(at); });
    return onsets;
  }
  // music: Am – F – C – G 반주 (한 박에 한 화음 두 박씩)
  const chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
  chords.forEach((chord, c) => {
    const at = t0 + c * BEAT * 2;
    chord.forEach((n) => tone(ctx, out, at, BEAT * 2, NOTE(n), "sawtooth", 0.06, 2200));
    tone(ctx, out, at, BEAT * 0.9, NOTE(chord[0] - 12), "triangle", 0.4); tone(ctx, out, at + BEAT, BEAT * 0.9, NOTE(chord[0] - 12), "triangle", 0.35);
  });
  const melody = [76, 74, 72, 74, 76, 76, 77, 79, 76, 74, 72, 71, 72, 74, 72, 71];
  melody.forEach((n, i) => { const at = t0 + i * (BEAT / 2); tone(ctx, out, at, BEAT * 0.45, NOTE(n), "square", 0.07, 4000); onsets.push(at); });
  const drumBus = ctx.createGain(); drumBus.gain.value = 0.6; drumBus.connect(out); drums(ctx, drumBus, t0, noise);
  return onsets;
}

function lfo(ctx: BaseAudioContext, rate: number, depth: number, target: AudioParam, wave: OscillatorType = "sine") {
  const osc = ctx.createOscillator(); osc.type = wave; osc.frequency.value = rate;
  const amt = ctx.createGain(); amt.gain.value = depth; osc.connect(amt).connect(target); osc.start(0);
}
/** 원음(dry)과 효과음(wet)을 섞는 단계 */
function mix(ctx: BaseAudioContext, input: AudioNode, wetChain: (from: AudioNode, to: AudioNode) => void, dry: number, wet: number) {
  const out = ctx.createGain();
  const d = ctx.createGain(); d.gain.value = dry; input.connect(d).connect(out);
  const w = ctx.createGain(); w.gain.value = wet; wetChain(input, w); w.connect(out);
  return out;
}
function shaper(ctx: BaseAudioContext, amount: number) {
  const ws = ctx.createWaveShaper(); const n = 1024; const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; curve[i] = Math.max(-1, Math.min(1, x * amount)) * 0.7; }
  ws.curve = curve; return ws;
}
function reverbIR(ctx: BaseAudioContext, seconds: number) {
  const length = Math.ceil(seconds * ctx.sampleRate); const ir = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const r = rng(31 + ch); const d = ir.getChannelData(ch); for (let i = 0; i < length; i++) d[i] = (r() * 2 - 1) * Math.pow(1 - i / length, 2) * Math.exp((-3 * i) / length); }
  return ir;
}
/** 일정 시각에 덧붙이는 소리(잡음·험 등) */
function addNoise(ctx: BaseAudioContext, out: AudioNode, seconds: number, kind: "white" | "pink", level: number, filter?: { type: BiquadFilterType; freq: number }) {
  const src = ctx.createBufferSource(); src.buffer = noiseBuffer(ctx, seconds, kind, 23);
  const g = ctx.createGain(); g.gain.value = level;
  if (filter) { const f = ctx.createBiquadFilter(); f.type = filter.type; f.frequency.value = filter.freq; src.connect(f).connect(g); } else src.connect(g);
  g.connect(out); src.start(0);
}

function applyFx(ctx: BaseAudioContext, input: AudioNode, fx: AudioFx, seconds: number, onsets: number[]): AudioNode {
  switch (fx.type) {
    case "peak": { const f = ctx.createBiquadFilter(); f.type = "peaking"; f.frequency.value = fx.freq; f.gain.value = fx.gain; f.Q.value = fx.q ?? 1.4; input.connect(f); return f; }
    case "hpf": case "lpf": {
      // 2단(약 24 dB/oct)으로 확실히 자른다
      const a = ctx.createBiquadFilter(); a.type = fx.type === "hpf" ? "highpass" : "lowpass"; a.frequency.value = fx.freq;
      const b = ctx.createBiquadFilter(); b.type = a.type; b.frequency.value = fx.freq; input.connect(a).connect(b); return b;
    }
    case "reverb": return mix(ctx, input, (from, to) => { const c = ctx.createConvolver(); c.buffer = reverbIR(ctx, fx.seconds); from.connect(c).connect(to); }, 0.75, 0.7);
    case "delay": return mix(ctx, input, (from, to) => {
      const d = ctx.createDelay(2); d.delayTime.value = fx.ms / 1000; const fb = ctx.createGain(); fb.gain.value = fx.feedback ?? 0.45;
      from.connect(d); d.connect(fb).connect(d); d.connect(to);
    }, 1, 0.6);
    case "pingpong": {
      const out = ctx.createGain(); input.connect(out);
      const merger = ctx.createChannelMerger(2); merger.connect(out);
      const mono = ctx.createGain(); mono.channelCount = 1; mono.channelCountMode = "explicit"; input.connect(mono);
      const dl = ctx.createDelay(2); const dr = ctx.createDelay(2); dl.delayTime.value = fx.ms / 1000; dr.delayTime.value = fx.ms / 1000;
      const fl = ctx.createGain(); const fr = ctx.createGain(); fl.gain.value = 0.55; fr.gain.value = 0.55;
      mono.connect(dl); dl.connect(fl).connect(dr); dr.connect(fr).connect(dl);
      const gl = ctx.createGain(); gl.gain.value = 0.7; const gr = ctx.createGain(); gr.gain.value = 0.7;
      dl.connect(gl).connect(merger, 0, 0); dr.connect(gr).connect(merger, 0, 1); return out;
    }
    case "chorus": return mix(ctx, input, (from, to) => {
      const merger = ctx.createChannelMerger(2);
      [0, 1].forEach((ch) => { const d = ctx.createDelay(0.1); d.delayTime.value = 0.022 + ch * 0.004; lfo(ctx, 0.8 + ch * 0.27, 0.004, d.delayTime); const m = ctx.createGain(); m.channelCount = 1; m.channelCountMode = "explicit"; from.connect(m).connect(d).connect(merger, 0, ch); });
      merger.connect(to);
    }, 0.8, 0.8);
    case "flanger": return mix(ctx, input, (from, to) => {
      const d = ctx.createDelay(0.05); d.delayTime.value = 0.003; lfo(ctx, 0.25, 0.0025, d.delayTime);
      const fb = ctx.createGain(); fb.gain.value = 0.7; from.connect(d); d.connect(fb).connect(d); d.connect(to);
    }, 0.7, 0.7);
    case "phaser": return mix(ctx, input, (from, to) => {
      let node: AudioNode = from;
      for (let i = 0; i < 6; i++) { const ap = ctx.createBiquadFilter(); ap.type = "allpass"; ap.frequency.value = 700; ap.Q.value = 0.6; lfo(ctx, 0.4, 550, ap.frequency, "triangle"); node.connect(ap); node = ap; }
      node.connect(to);
    }, 0.7, 0.7);
    case "tremolo": { const g = ctx.createGain(); g.gain.value = 0.55; lfo(ctx, 6, 0.45, g.gain); input.connect(g); return g; }
    case "vibrato": { const d = ctx.createDelay(0.05); d.delayTime.value = 0.006; lfo(ctx, 5.5, 0.0025, d.delayTime); input.connect(d); return d; }
    case "autopan": {
      const mono = ctx.createGain(); mono.channelCount = 1; mono.channelCountMode = "explicit";
      const p = ctx.createStereoPanner(); p.pan.value = 0; lfo(ctx, 0.5, 0.95, p.pan); input.connect(mono).connect(p); return p;
    }
    case "wah": { const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 3.5; f.frequency.value = 1100; lfo(ctx, 1.6, 800, f.frequency, "triangle"); const g = ctx.createGain(); g.gain.value = 2.2; input.connect(f).connect(g); return g; }
    case "haas": {
      // 한쪽만 약 15 ms 늦춘다: 소리가 먼저 온 쪽으로 쏠린다
      const split = ctx.createChannelSplitter(2); const merger = ctx.createChannelMerger(2); input.connect(split);
      const d = ctx.createDelay(0.1); d.delayTime.value = 0.015; split.connect(merger, 0, 0); split.connect(d, 1).connect(merger, 0, 1); return merger;
    }
    case "doppler": {
      // 왼쪽에서 오른쪽으로 지나가는 음원: 지연(거리/음속)의 변화가 음높이 변화를 만든다
      const d = ctx.createDelay(1); const n = 64; const curve = new Float32Array(n);
      for (let i = 0; i < n; i++) { const x = -30 + (60 * i) / (n - 1); curve[i] = Math.hypot(x, 3) / 343; }
      d.delayTime.setValueCurveAtTime(curve, 0, seconds);
      const p = ctx.createStereoPanner(); p.pan.setValueAtTime(-0.9, 0); p.pan.linearRampToValueAtTime(0.9, seconds);
      const mono = ctx.createGain(); mono.channelCount = 1; mono.channelCountMode = "explicit"; input.connect(mono).connect(d).connect(p); return p;
    }
    case "clip": { const pre = ctx.createGain(); pre.gain.value = 6; const ws = shaper(ctx, 1); const post = ctx.createGain(); post.gain.value = 0.3; input.connect(pre).connect(ws).connect(post); return post; }
    case "hum": {
      const out = ctx.createGain(); input.connect(out);
      [60, 120, 180].forEach((f, i) => { const o = ctx.createOscillator(); o.frequency.value = f; const g = ctx.createGain(); g.gain.value = [0.06, 0.02, 0.01][i]; o.connect(g).connect(out); o.start(0); });
      return out;
    }
    case "buzz": {
      const out = ctx.createGain(); input.connect(out);
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = 60; const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 900; const g = ctx.createGain(); g.gain.value = 0.09;
      o.connect(hp).connect(g).connect(out); o.start(0); return out;
    }
    case "hiss": { const out = ctx.createGain(); input.connect(out); addNoise(ctx, out, seconds, "white", 0.03, { type: "highpass", freq: 3000 }); return out; }
    case "dropout": {
      // 무선 수신이 끊기는 순간: 소리가 사라지고 잡음이 튄다
      const g = ctx.createGain(); input.connect(g); const out = ctx.createGain(); g.connect(out);
      const nz = ctx.createGain(); nz.gain.value = 0; addNoise(ctx, nz, seconds, "white", 0.25, { type: "bandpass", freq: 2500 }); nz.connect(out);
      [0.9, 1.05, 2.6, 3.4].forEach((at, i) => { const len = [0.12, 0.08, 0.25, 0.1][i]; g.gain.setValueAtTime(1, at - 0.005); g.gain.linearRampToValueAtTime(0, at); g.gain.setValueAtTime(0, at + len); g.gain.linearRampToValueAtTime(1, at + len + 0.005); nz.gain.setValueAtTime(0, at); nz.gain.setValueAtTime(1, at + 0.01); nz.gain.setValueAtTime(0, at + Math.min(0.05, len)); });
      return out;
    }
    case "pop": {
      const out = ctx.createGain(); input.connect(out);
      const r = rng(5); const buf = ctx.createBuffer(1, Math.ceil(seconds * ctx.sampleRate), ctx.sampleRate); const data = buf.getChannelData(0);
      for (let k = 0; k < 7; k++) { const at = Math.floor((0.3 + r() * (seconds - 0.6)) * ctx.sampleRate); for (let j = 0; j < 220; j++) data[at + j] = (j < 3 ? 0.9 : 0) + Math.sin(j / 9) * 0.6 * Math.exp(-j / 40); }
      const s = ctx.createBufferSource(); s.buffer = buf; s.connect(out); s.start(0); return out;
    }
    case "feedback": {
      // 하울링: 한 주파수가 점점 커지며 울린다 (청력 보호를 위해 크기를 제한)
      const out = ctx.createGain(); input.connect(out);
      const o = ctx.createOscillator(); o.frequency.value = fx.freq; const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, 0); g.gain.exponentialRampToValueAtTime(0.2, Math.min(seconds - 0.2, 2.4)); g.gain.setValueAtTime(0.2, seconds - 0.1); g.gain.linearRampToValueAtTime(0, seconds);
      o.connect(g).connect(out); o.start(0.1); return out;
    }
    case "comb": {
      const out = ctx.createGain(); out.gain.value = 0.6; input.connect(out);
      const d = ctx.createDelay(0.1); d.delayTime.value = fx.ms / 1000; input.connect(d).connect(out); return out;
    }
    case "polarity": {
      // 오른쪽 채널만 극성 반전: 헤드폰에서 가운데 소리가 퍼지고 저음이 빈다
      const split = ctx.createChannelSplitter(2); const merger = ctx.createChannelMerger(2); input.connect(split);
      const inv = ctx.createGain(); inv.gain.value = -1; split.connect(merger, 0, 0); split.connect(inv, 1).connect(merger, 0, 1); return merger;
    }
    case "gate": {
      // 게이트가 음의 꼬리를 잘라낸다
      const g = ctx.createGain(); g.gain.value = 0; input.connect(g);
      onsets.forEach((at) => { g.gain.setValueAtTime(0, Math.max(0, at - 0.002)); g.gain.linearRampToValueAtTime(1, at + 0.002); g.gain.setValueAtTime(1, at + 0.09); g.gain.linearRampToValueAtTime(0, at + 0.1); });
      return g;
    }
    case "woofer": {
      // 저음 유닛 손상: 저음이 찌그러지며 떨린다
      const out = ctx.createGain();
      const lo = ctx.createBiquadFilter(); lo.type = "lowpass"; lo.frequency.value = 250; const pre = ctx.createGain(); pre.gain.value = 14; const ws = shaper(ctx, 1); const lg = ctx.createGain(); lg.gain.value = 0.35;
      input.connect(lo).connect(pre).connect(ws).connect(lg).connect(out);
      const hi = ctx.createBiquadFilter(); hi.type = "highpass"; hi.frequency.value = 250; input.connect(hi).connect(out); return out;
    }
    case "driver": {
      // 고음 드라이버 손상: 고음 대역이 찌그러져 거칠게 깨지고 가늘어진다 (깨끗이 깎이는 하이컷과 구분)
      const out = ctx.createGain();
      const lo = ctx.createBiquadFilter(); lo.type = "lowpass"; lo.frequency.value = 1800; input.connect(lo).connect(out);
      const hi = ctx.createBiquadFilter(); hi.type = "highpass"; hi.frequency.value = 1800; const pre = ctx.createGain(); pre.gain.value = 12; const ws = shaper(ctx, 1); const hg = ctx.createGain(); hg.gain.value = 0.12;
      input.connect(hi).connect(pre).connect(ws).connect(hg).connect(out); return out;
    }
  }
}

/** 레시피를 소리로 만든다 (브라우저 전용) */
export async function renderClip(clip: AudioClip): Promise<AudioBuffer> {
  const seconds = clipSeconds(clip.source);
  const OfflineCtx = (window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext }).webkitOfflineAudioContext);
  const ctx = new OfflineCtx(2, Math.ceil(seconds * SAMPLE_RATE), SAMPLE_RATE);
  const bus = ctx.createGain(); bus.channelCount = 2; bus.channelCountMode = "explicit"; bus.channelInterpretation = "speakers";
  const onsets = buildSource(ctx, clip.source, bus, seconds);
  let node: AudioNode = bus;
  for (const fx of clip.fx ?? []) node = applyFx(ctx, node, fx, seconds, onsets);
  // 마지막 보호 단계: 크기를 맞추고 넘치지 않게 제한한다
  const master = ctx.createGain(); master.gain.value = 0.8;
  const limiter = ctx.createDynamicsCompressor(); limiter.threshold.value = -6; limiter.ratio.value = 20; limiter.attack.value = 0.002; limiter.release.value = 0.1;
  node.connect(master).connect(limiter).connect(ctx.destination);
  return ctx.startRendering();
}

/** 1/3옥타브 중심주파수 (31밴드 그래픽 EQ 표기) */
export const THIRD_OCTAVE = [20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000, 20000];
/** 1/1옥타브 중심주파수 */
export const OCTAVE = [63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
export const fmtHz = (hz: number) => (hz >= 1000 ? `${Number((hz / 1000).toFixed(hz % 1000 ? 2 : 0))}k` : `${hz}`) + "Hz";
