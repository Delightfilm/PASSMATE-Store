"use client";

/**
 * 제어판 화면: 단자대 TB5·TB6, 소켓 기구, 퓨즈홀더, MCCB와 사용자가 이은 전선.
 * 전선은 실제 제어판처럼 수평·수직으로 그린다 (기구 몸체를 피해 빈 통로로 돈다).
 * 단자를 차례로 두 번 누르면 전선이 생긴다. 전선을 누르면 선택된다.
 */
import { useMemo, useRef, useState } from "react";
import { DEVICE_TYPES, wireKind } from "@/lib/practical/electric-parts";
import { BOARD, type ElectricTask, type Ref } from "@/lib/practical/electric-tasks";
import type { Wire } from "@/lib/practical/electric-sim";

/** edge: 단자에서 기구 몸체 바깥까지 거리 (전선이 몸체를 뚫지 않게) */
export type PinGeo = { ref: Ref; x: number; y: number; dir: -1 | 1; edge: number };
type Rect = { l: number; t: number; r: number; b: number };
const TB_PITCH = 20;
const TB_H = 44;
const TB_PIN_Y = 22;

export function boardPins(task: ElectricTask): Map<Ref, PinGeo> {
  const pins = new Map<Ref, PinGeo>();
  for (const device of task.devices) {
    const type = DEVICE_TYPES[device.type];
    for (const pin of type.pins) {
      const ref = `${device.id}.${pin.id}`;
      pins.set(ref, { ref, x: device.x + pin.x, y: device.y + pin.y, dir: pin.dir, edge: pin.dir === -1 ? pin.y : type.h - pin.y });
    }
  }
  for (const tb of task.tbs) tb.links.forEach((_, i) => {
    const ref = `${tb.id}.${i + 1}`;
    pins.set(ref, { ref, x: tb.x + TB_PITCH / 2 + i * TB_PITCH, y: tb.y + TB_PIN_Y, dir: tb.dir, edge: tb.dir === 1 ? TB_H - TB_PIN_Y : TB_PIN_Y });
  });
  return pins;
}

function obstacles(task: ElectricTask): Rect[] {
  const list: Rect[] = task.devices.map((d) => ({ l: d.x, t: d.y, r: d.x + DEVICE_TYPES[d.type].w, b: d.y + DEVICE_TYPES[d.type].h }));
  for (const tb of task.tbs) list.push({ l: tb.x, t: tb.y, r: tb.x + tb.links.length * TB_PITCH, b: tb.y + TB_H });
  return list;
}

/** 모서리를 둥글린 직각 경로 */
function rounded(points: { x: number; y: number }[], r = 7) {
  const pts = points.filter((p, i) => i === 0 || Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y) > 0.5);
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], a = pts[i - 1], b = pts[i + 1];
    const la = Math.hypot(p.x - a.x, p.y - a.y), lb = Math.hypot(b.x - p.x, b.y - p.y);
    const k = Math.min(r, la / 2, lb / 2);
    const s = { x: p.x - ((p.x - a.x) / la) * k, y: p.y - ((p.y - a.y) / la) * k };
    const e = { x: p.x + ((b.x - p.x) / lb) * k, y: p.y + ((b.y - p.y) / lb) * k };
    d += ` L${s.x} ${s.y} Q${p.x} ${p.y} ${e.x} ${e.y}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L${last.x} ${last.y}`;
}

/** 단자에서 몸체 밖으로 나와, 비어 있는 세로 통로를 골라 상대 단자로 간다 */
function route(a: PinGeo, b: PinGeo, lane: number, rects: Rect[]) {
  const off = 7 + (lane % 7) * 4;
  let ya = a.y + a.dir * (a.edge + off);
  let yb = b.y + b.dir * (b.edge + off);
  if (Math.abs(ya - yb) < 30 && a.dir === b.dir) {
    const y = a.dir === -1 ? Math.min(ya, yb) : Math.max(ya, yb);
    return rounded([a, { x: a.x, y }, { x: b.x, y }, b]);
  }
  const lo = Math.min(ya, yb), hi = Math.max(ya, yb);
  const blocked = (x: number) => rects.some((r) => x > r.l - 5 && x < r.r + 5 && hi > r.t - 2 && lo < r.b + 2);
  const shift = ((lane % 5) - 2) * 4;
  const candidates = [a.x, b.x, 22, BOARD.w - 22, ...rects.flatMap((r) => [r.l - 12 + shift, r.r + 12 + shift])];
  let best = BOARD.w - 22, score = Infinity;
  for (const x of candidates) {
    if (x < 14 || x > BOARD.w - 14 || blocked(x)) continue;
    const s = Math.abs(x - a.x) + Math.abs(x - b.x);
    if (s < score) { score = s; best = x; }
  }
  if (best === a.x) ya = yb;
  return rounded([a, { x: a.x, y: ya }, { x: best, y: ya }, { x: best, y: yb }, { x: b.x, y: yb }, b]);
}

const LEAD_COLOR: Record<string, string> = { L1: "#8a5a2b", L2: "#262a33", L3: "#6b7280", PE: "#2f9a4b" };
const GROUP_NAME: Record<string, string> = { SRC: "전원", EL: "전극" };

export function ElectricBoard(props: {
  task: ElectricTask;
  wires: Wire[];
  pending: Ref | null;
  selectedWire: string | null;
  highlight: Set<Ref>;
  flagged: Set<Ref>;
  hintRefs: Set<Ref>;
  badWires: Set<string>;
  probes: Ref[];
  ghost: Wire[];
  energized: Record<string, boolean>;
  zoom: number;
  onPin: (ref: Ref) => void;
  onHover: (ref: Ref | null) => void;
  onWire: (id: string) => void;
  onBlank: () => void;
}) {
  const { task, wires, pending, selectedWire, highlight, flagged, hintRefs, badWires, probes, ghost, energized } = props;
  const pins = useMemo(() => boardPins(task), [task]);
  const rects = useMemo(() => obstacles(task), [task]);
  const svgRef = useRef<SVGSVGElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const counts = new Map<Ref, number>();
  for (const wire of wires) for (const ref of [wire.a, wire.b]) counts.set(ref, (counts.get(ref) ?? 0) + 1);
  const pend = pending ? pins.get(pending) : undefined;

  const move = (event: React.PointerEvent<SVGSVGElement>) => {
    if (!pend || !svgRef.current) return;
    const m = svgRef.current.getScreenCTM();
    if (!m) return;
    const pt = new DOMPoint(event.clientX, event.clientY).matrixTransform(m.inverse());
    setPointer({ x: pt.x, y: pt.y });
  };

  const drawWire = (wire: Wire, i: number, mode: "real" | "ghost") => {
    const a = pins.get(wire.a), b = pins.get(wire.b);
    if (!a || !b) return null;
    const kind = wireKind(wire.kind);
    const d = route(a, b, i, rects);
    if (mode === "ghost") return <path key={`g${wire.id}`} d={d} className="ebd-ghost" stroke={kind.color} />;
    const selected = selectedWire === wire.id, bad = badWires.has(wire.id);
    return <g key={wire.id} className={`ebd-wire${selected ? " is-selected" : ""}${bad ? " is-bad" : ""}`} onClick={(event) => { event.stopPropagation(); props.onWire(wire.id); }}>
      <path d={d} className="ebd-wire__hit" />
      {(selected || bad) && <path d={d} className="ebd-wire__halo" />}
      <path d={d} className="ebd-wire__edge" />
      <path d={d} stroke={kind.color} className="ebd-wire__core" />
      {kind.stripe && <path d={d} stroke={kind.stripe} className="ebd-wire__stripe" />}
    </g>;
  };

  return <svg
    ref={svgRef}
    className="ebd"
    style={props.zoom > 1 ? { width: `${props.zoom * 100}%`, maxWidth: "none" } : undefined}
    viewBox={`0 0 ${BOARD.w} ${BOARD.h}`}
    role="application"
    aria-label="제어판 결선 화면"
    onPointerMove={move}
    onPointerLeave={() => props.onHover(null)}
    onClick={() => props.onBlank()}
  >
    <defs>
      <filter id="ebd-shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#0f172a" floodOpacity="0.10" /></filter>
      <pattern id="ebd-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="0.9" fill="#cbd5e1" /></pattern>
    </defs>
    <rect x="1" y="1" width={BOARD.w - 2} height={BOARD.h - 2} rx="16" className="ebd-panel" />
    <rect x="1" y="1" width={BOARD.w - 2} height={BOARD.h - 2} rx="16" fill="url(#ebd-grid)" />

    {task.tbs.map((tb) => {
      const groups: { dev: string; from: number; to: number }[] = [];
      tb.links.forEach((link, i) => {
        if (!link) return;
        const last = groups[groups.length - 1];
        if (last && last.dev === link.dev && last.to === i - 1) last.to = i; else groups.push({ dev: link.dev, from: i, to: i });
      });
      const x0 = tb.x + TB_PITCH / 2;
      const labelY = tb.dir === 1 ? tb.y - 26 : tb.y + TB_H + 30;
      const leadY = tb.dir === 1 ? tb.y - 7 : tb.y + TB_H + 13;
      const brY = tb.dir === 1 ? tb.y - 20 : tb.y + TB_H + 19;
      return <g key={tb.id}>
        <rect x={tb.x - 6} y={tb.y} width={tb.links.length * TB_PITCH + 12} height={TB_H} rx="8" className="ebd-tb" filter="url(#ebd-shadow)" />
        {tb.links.map((_, i) => <rect key={i} x={tb.x + i * TB_PITCH + 1.5} y={tb.y + 4} width={TB_PITCH - 3} height={TB_H - 8} rx="3" className="ebd-tb__cell" />)}
        <text x={tb.x - 14} y={tb.y + TB_H / 2 + 5} textAnchor="end" className="ebd-name">{tb.id}</text>
        {tb.links.map((_, i) => <text key={i} x={x0 + i * TB_PITCH} y={tb.y + (tb.dir === 1 ? 10.5 : TB_H - 4)} textAnchor="middle" className="ebd-tbno">{i + 1}</text>)}
        {groups.map((g) => {
          const ext = task.externals.find((e) => e.id === g.dev);
          const xa = x0 + g.from * TB_PITCH - 7, xb = x0 + g.to * TB_PITCH + 7;
          const name = GROUP_NAME[g.dev] ?? g.dev;
          return <g key={`${g.dev}${g.from}`} className="ebd-group">
            <path d={tb.dir === 1 ? `M${xa} ${brY + 5} V${brY} H${xb} V${brY + 5}` : `M${xa} ${brY - 5} V${brY} H${xb} V${brY - 5}`} className="ebd-group__bracket" />
            <text x={(xa + xb) / 2} y={labelY} textAnchor="middle" className="ebd-group__name" style={ext?.color ? { fill: ext.color } : undefined}>{name}</text>
            {tb.links.slice(g.from, g.to + 1).map((link, j) => link && !["1", "2"].includes(link.lead) && <text key={j} x={x0 + (g.from + j) * TB_PITCH} y={leadY} textAnchor="middle" className="ebd-lead" style={LEAD_COLOR[link.lead] ? { fill: LEAD_COLOR[link.lead] } : undefined}>{link.lead}</text>)}
          </g>;
        })}
      </g>;
    })}

    {task.devices.map((device) => {
      const type = DEVICE_TYPES[device.type];
      const on = !!energized[device.id];
      return <g key={device.id} className={`ebd-dev${on ? " is-on" : ""}`}>
        <rect x={device.x} y={device.y} width={type.w} height={type.h} rx="12" className="ebd-dev__body" filter="url(#ebd-shadow)" />
        <text x={device.x + type.w / 2} y={device.y + type.h / 2 + 1} textAnchor="middle" className="ebd-dev__id">{device.id}</text>
        <text x={device.x + type.w / 2} y={device.y + type.h / 2 + 15} textAnchor="middle" className="ebd-dev__type">{on ? "여자됨" : type.name}</text>
        {type.pins.map((pin) => <text key={pin.id} x={device.x + pin.x} y={device.y + pin.y + (pin.dir === -1 ? 19 : -12)} textAnchor="middle" className="ebd-pinno">{pin.id}</text>)}
      </g>;
    })}

    {ghost.map((wire, i) => drawWire(wire, i, "ghost"))}
    {wires.map((wire, i) => drawWire(wire, i, "real"))}
    {pend && pointer && <line x1={pend.x} y1={pend.y} x2={pointer.x} y2={pointer.y} className="ebd-rubber" />}

    {Array.from(pins.values()).map((pin) => {
      const n = counts.get(pin.ref) ?? 0;
      const cls = ["ebd-pin", pending === pin.ref && "is-pending", highlight.has(pin.ref) && "is-highlight", flagged.has(pin.ref) && "is-flag", hintRefs.has(pin.ref) && "is-hint", probes.includes(pin.ref) && "is-probe", n >= 3 && "is-over", n > 0 && "is-used"].filter(Boolean).join(" ");
      const probe = probes[0] === pin.ref ? "A" : probes[1] === pin.ref ? "B" : "";
      return <g key={pin.ref} className={cls} onClick={(event) => { event.stopPropagation(); props.onPin(pin.ref); }} onPointerEnter={() => props.onHover(pin.ref)}>
        <circle cx={pin.x} cy={pin.y} r="12" className="ebd-pin__hit" />
        {pending === pin.ref && <circle cx={pin.x} cy={pin.y} r="11" className="ebd-pin__pulse" />}
        <circle cx={pin.x} cy={pin.y} r="6.8" className="ebd-pin__screw" />
        {!probe && <path d={`M${pin.x - 3} ${pin.y} H${pin.x + 3} M${pin.x} ${pin.y - 3} V${pin.y + 3}`} className="ebd-pin__cross" />}
        {probe && <text x={pin.x} y={pin.y + 3.5} textAnchor="middle" className="ebd-pin__probe">{probe}</text>}
        {n >= 2 && <g><circle cx={pin.x + 7.5} cy={pin.y - 7.5} r="5" className={`ebd-pin__badge${n >= 3 ? " is-over" : ""}`} /><text x={pin.x + 7.5} y={pin.y - 5.3} textAnchor="middle" className="ebd-pin__count">{n}</text></g>}
      </g>;
    })}
  </svg>;
}
