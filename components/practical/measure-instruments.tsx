"use client";

import { dialParts, microParts, vernierCoincidence, vernierSpec, type MeasureView } from "@/lib/practical/measure";

const INK = "#1e3a5f";
const HL = "#dc2626";

/** 버니어캘리퍼스 주척·부척. zoom = 1 mm당 픽셀 */
export function VernierScale({ reading, least, zoom, reveal }: { reading: number; least: 0.05 | 0.02; zoom: number; reveal: boolean }) {
  const spec = vernierSpec(least);
  const start = Math.max(0, Math.floor(reading) - 6);
  const end = Math.ceil(reading + spec.span) + 6;
  const pad = 24;
  const X = (mm: number) => pad + (mm - start) * zoom;
  const width = X(end) + pad;
  const k = vernierCoincidence(reading, least);
  const labelEvery = least === 0.05 ? 2 : 5;
  const ticks = [];
  for (let mm = start; mm <= end; mm++) {
    const len = mm % 10 === 0 ? 30 : mm % 5 === 0 ? 22 : 14;
    ticks.push(<line key={`m${mm}`} x1={X(mm)} y1={70} x2={X(mm)} y2={70 - len} stroke={INK} strokeWidth={1.2} />);
    if (mm % 10 === 0) ticks.push(<text key={`ml${mm}`} x={X(mm)} y={30} textAnchor="middle" fontSize={15} fill={INK}>{mm / 10}</text>);
  }
  const vticks = [];
  for (let i = 0; i <= spec.divisions; i++) {
    const x = X(reading + i * spec.pitch);
    const major = i % labelEvery === 0;
    const hit = reveal && i === k;
    vticks.push(<line key={`v${i}`} x1={x} y1={72} x2={x} y2={72 + (major ? 24 : 15)} stroke={hit ? HL : INK} strokeWidth={hit ? 2.4 : 1.2} />);
    if (major) vticks.push(<text key={`vl${i}`} x={x} y={114} textAnchor="middle" fontSize={12} fill={hit ? HL : INK}>{i / labelEvery}</text>);
  }
  return <svg className="msim-svg" width={width} height={130} viewBox={`0 0 ${width} 130`} role="img" aria-label={`버니어캘리퍼스 눈금 (최소 읽음 ${least} mm)`}>
    <rect x={0} y={4} width={width} height={68} fill="#f1f5f9" />
    <rect x={X(reading) - 10} y={70} width={spec.span * zoom + 20} height={52} rx={4} fill="#e0ecff" stroke={INK} strokeWidth={1} />
    {ticks}{vticks}
    <line x1={0} y1={70.5} x2={width} y2={70.5} stroke={INK} strokeWidth={1} />
  </svg>;
}

/** 외측 마이크로미터 앞면(슬리브·심블)과 0.001 mm형의 부척 면 */
export function MicrometerScale({ reading, least, reveal }: { reading: number; least: 0.01 | 0.001; reveal: boolean }) {
  const s = 26; // 1 mm당 픽셀
  const yRef = 110;
  const g = 10; // 심블 한 눈금 간격(px)
  const p = microParts(reading);
  const start = Math.max(0, Math.floor(reading) - 6);
  const X = (mm: number) => 24 + (mm - start) * s;
  const edge = X(reading);
  const sleeveTicks = [];
  for (let h = start * 2; h / 2 <= reading + 1e-9; h++) {
    const mm = h / 2;
    const whole = h % 2 === 0;
    sleeveTicks.push(<line key={`s${h}`} x1={X(mm)} y1={yRef} x2={X(mm)} y2={whole ? yRef - 16 : yRef + 12} stroke={INK} strokeWidth={1.2} />);
    if (whole && mm % 5 === 0 && X(mm) < edge - 12) sleeveTicks.push(<text key={`sl${h}`} x={X(mm)} y={yRef - 22} textAnchor="middle" fontSize={13} fill={INK}>{mm}</text>);
  }
  const thimbleLines = [];
  for (let j = Math.floor(p.thimble) - 7; j <= Math.floor(p.thimble) + 8; j++) {
    const y = yRef - (j - p.thimble) * g;
    if (y < 34 || y > 190) continue;
    const label = ((j % 50) + 50) % 50;
    const major = label % 5 === 0;
    const hit = reveal && least === 0.01 && j === p.thimbleWhole;
    thimbleLines.push(<line key={`t${j}`} x1={edge} y1={y} x2={edge + (major ? 26 : 16)} y2={y} stroke={hit ? HL : INK} strokeWidth={hit ? 2.2 : 1.2} />);
    if (major) thimbleLines.push(<text key={`tl${j}`} x={edge + 32} y={y + 4} fontSize={12} fill={hit ? HL : INK}>{label}</text>);
  }
  const front = <svg className="msim-svg" width={edge + 120} height={200} viewBox={`0 0 ${edge + 120} 200`} role="img" aria-label="마이크로미터 슬리브와 심블">
    <rect x={0} y={yRef - 40} width={edge} height={80} fill="#f1f5f9" stroke={INK} strokeWidth={1} />
    <line x1={0} y1={yRef} x2={edge} y2={yRef} stroke={INK} strokeWidth={1.2} />
    {sleeveTicks}
    <rect x={edge} y={20} width={90} height={180} rx={6} fill="#e0ecff" stroke={INK} strokeWidth={1.2} />
    {thimbleLines}
  </svg>;
  const cap = <p className="msim-cap">슬리브 기준선 위는 1 mm, 아래는 0.5 mm 눈금 · 오른쪽 심블은 50등분(한 눈금 0.01 mm){least === 0.001 ? " · 오른쪽 그림은 부척 면(부척 한 눈금 0.001 mm)" : ""}</p>;
  if (least === 0.01) return <><div className="msim-scroll">{front}</div>{cap}</>;
  // 부척 면: 심블 눈금 9칸을 10등분한 부척 (일치하는 번호 × 0.001 mm)
  const vy = (k: number) => 170 - k * 0.9 * 14;
  const tline = [];
  for (let j = Math.floor(p.thimble) - 2; j <= Math.floor(p.thimble) + 11; j++) {
    const y = 170 - (j - p.thimble) * 14;
    if (y < 18 || y > 190) continue;
    const label = ((j % 50) + 50) % 50;
    tline.push(<line key={`vt${j}`} x1={120} y1={y} x2={170} y2={y} stroke={INK} strokeWidth={1.2} />);
    if (label % 5 === 0) tline.push(<text key={`vtl${j}`} x={176} y={y + 4} fontSize={11} fill={INK}>{label}</text>);
  }
  const vlines = Array.from({ length: 11 }, (_, k) => {
    // 부척 0번과 10번은 같은 값(0)을 뜻한다
    const hit = reveal && (k === p.vernier || (p.vernier === 0 && k === 10));
    return <g key={`vv${k}`}><line x1={60} y1={vy(k)} x2={120} y2={vy(k)} stroke={hit ? HL : INK} strokeWidth={hit ? 2.2 : 1.2} /><text x={52} y={vy(k) + 4} textAnchor="end" fontSize={11} fill={INK}>{k % 10 % 2 === 0 ? k % 10 : ""}</text></g>;
  });
  return <><div className="msim-scroll msim-two">
    {front}
    <svg className="msim-svg" width={220} height={200} viewBox="0 0 220 200" role="img" aria-label="마이크로미터 부척 면">
      <rect x={30} y={10} width={90} height={185} fill="#f1f5f9" stroke={INK} />
      <rect x={120} y={10} width={90} height={185} rx={6} fill="#e0ecff" stroke={INK} />
      {vlines}{tline}
      <text x={34} y={24} fontSize={10} fill="#64748b">부척</text>
      <text x={124} y={24} fontSize={10} fill="#64748b">심블</text>
    </svg>
  </div>{cap}</>;
}

/** 다이얼 게이지 (긴 바늘 0.01 mm/눈금, 작은 바늘 회전 수) */
export function DialGauge({ reading, reveal }: { reading: number; reveal: boolean }) {
  const p = dialParts(reading);
  const cx = 160, cy = 160, R = 130;
  const ang = (frac: number) => (frac * 360 - 90) * (Math.PI / 180);
  const ticks = Array.from({ length: 100 }, (_, i) => {
    const a = ang(i / 100);
    const len = i % 10 === 0 ? 18 : i % 5 === 0 ? 12 : 7;
    return <line key={i} x1={cx + Math.cos(a) * R} y1={cy + Math.sin(a) * R} x2={cx + Math.cos(a) * (R - len)} y2={cy + Math.sin(a) * (R - len)} stroke={INK} strokeWidth={i % 10 === 0 ? 1.6 : 1} />;
  });
  const labels = Array.from({ length: 10 }, (_, i) => {
    const a = ang(i / 10);
    return <text key={i} x={cx + Math.cos(a) * (R - 32)} y={cy + Math.sin(a) * (R - 32) + 5} textAnchor="middle" fontSize={14} fill={INK}>{i * 10}</text>;
  });
  const main = ang(p.divisions / 100);
  const scx = cx, scy = cy + 55, sr = 30;
  const small = ang((p.turns + p.divisions / 100) / 10);
  return <svg className="msim-svg msim-dial" viewBox="0 0 320 320" width={320} height={320} role="img" aria-label="다이얼 게이지">
    <circle cx={cx} cy={cy} r={R + 12} fill="#f8fafc" stroke={INK} strokeWidth={2} />
    {ticks}{labels}
    <circle cx={scx} cy={scy} r={sr} fill="#fff" stroke={INK} />
    {Array.from({ length: 10 }, (_, i) => { const a = ang(i / 10); return <g key={`s${i}`}><line x1={scx + Math.cos(a) * sr} y1={scy + Math.sin(a) * sr} x2={scx + Math.cos(a) * (sr - 6)} y2={scy + Math.sin(a) * (sr - 6)} stroke={INK} /><text x={scx + Math.cos(a) * (sr - 13)} y={scy + Math.sin(a) * (sr - 13) + 3} textAnchor="middle" fontSize={8} fill={INK}>{i}</text></g>; })}
    <line x1={scx} y1={scy} x2={scx + Math.cos(small) * (sr - 8)} y2={scy + Math.sin(small) * (sr - 8)} stroke={reveal ? HL : "#2563eb"} strokeWidth={2.5} strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={cx + Math.cos(main) * (R - 10)} y2={cy + Math.sin(main) * (R - 10)} stroke={reveal ? HL : "#2563eb"} strokeWidth={3} strokeLinecap="round" />
    <circle cx={cx} cy={cy} r={7} fill={INK} />
    <text x={cx} y={cy - 40} textAnchor="middle" fontSize={11} fill="#64748b">0.01 mm</text>
  </svg>;
}

export function InstrumentView({ view, reveal, zoom }: { view: MeasureView; reveal: boolean; zoom: number }) {
  if (view.type === "vernier") return <><div className="msim-scroll"><VernierScale reading={view.reading} least={view.least} zoom={zoom} reveal={reveal} /></div><p className="msim-cap">위: 주척 (숫자는 cm, 작은 눈금 1 mm) · 아래: 부척. 확대해서 주척과 똑바로 이어지는 부척 눈금을 찾으세요</p></>;
  if (view.type === "micrometer") return <MicrometerScale reading={view.reading} least={view.least} reveal={reveal} />;
  return <div className="msim-dialwrap"><DialGauge reading={view.reading} reveal={reveal} /></div>;
}
