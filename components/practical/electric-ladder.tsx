"use client";

/**
 * 시퀀스도(제어회로)를 과제 데이터에서 그린다. 정답 결선 계산과 같은 데이터라 그림과 채점이 어긋나지 않는다.
 * 줄마다 왼쪽 접속점 → 접점·코일 → 오른쪽 접속점. 기호에 마우스를 올리면 제어판에서 그 단자를 보여 준다.
 */
import type { ElectricTask, LadderEl, Par, Series } from "@/lib/practical/electric-tasks";
import type { Snapshot } from "@/lib/practical/electric-sim";

const CELL = 76;
const ROW = 60;
const NODE_W = 40;
const PAD = NODE_W + 14;

const isPar = (item: Series[number]): item is Par => "par" in item;
function measure(series: Series): { w: number; h: number } {
  let w = 0, h = 1;
  for (const item of series) {
    if (isPar(item)) {
      const parts = item.par.map(measure);
      w += Math.max(...parts.map((p) => p.w));
      h = Math.max(h, parts.reduce((sum, p) => sum + p.h, 0));
    } else { w += 1; }
  }
  return { w, h };
}

const pinText = (ref: string) => (ref.startsWith("TB") ? ref.replace(".", "-") : ref.split(".")[1]);
const LOADS = ["coil", "power", "lamp", "buzzer"];

export type PinLabel = { a: string; b: string; state: "ok" | "bad" | "empty" | "plain" };

function Symbol({ el, x, y, active, onHover, label, focus, tbName }: { el: LadderEl; x: number; y: number; active: boolean; onHover?: (refs: string[] | null) => void; label?: PinLabel | null; focus?: boolean; tbName?: (ref: string) => string }) {
  const cx = x + CELL / 2;
  const contact = (closedBar: boolean, extra?: React.ReactNode) => <g className="eld-sym">
    <line x1={x} y1={y} x2={cx - 8} y2={y} /><line x1={cx + 8} y1={y} x2={x + CELL} y2={y} />
    <line x1={cx - 8} y1={y - 10} x2={cx - 8} y2={y + 10} /><line x1={cx + 8} y1={y - 10} x2={cx + 8} y2={y + 10} />
    {closedBar && <line x1={cx - 13} y1={y + 11} x2={cx + 13} y2={y - 11} />}
    {extra}
  </g>;
  const load = (shape: React.ReactNode) => <g className="eld-sym">
    <line x1={x} y1={y} x2={cx - 14} y2={y} /><line x1={cx + 14} y1={y} x2={x + CELL} y2={y} />{shape}
  </g>;
  const nc = el.sym.endsWith("-nc") || el.sym === "nc";
  let body: React.ReactNode;
  switch (el.sym) {
    case "coil": body = load(<circle cx={cx} cy={y} r="14" className="eld-fill" />); break;
    case "power": body = load(<rect x={cx - 16} y={y - 11} width="32" height="22" rx="4" className="eld-fill" />); break;
    case "lamp": body = load(<g><circle cx={cx} cy={y} r="14" className="eld-fill eld-fill--lamp" /><path d={`M${cx - 9} ${y - 9} L${cx + 9} ${y + 9} M${cx - 9} ${y + 9} L${cx + 9} ${y - 9}`} /></g>); break;
    case "buzzer": body = load(<path d={`M${cx - 14} ${y + 9} A14 14 0 0 1 ${cx + 14} ${y + 9} Z`} className="eld-fill eld-fill--lamp" />); break;
    case "pb-no": case "pb-nc": body = contact(nc, <path d={`M${cx} ${y - 11} V${y - 20} M${cx - 6} ${y - 20} H${cx + 6}`} />); break;
    case "ss-a": case "ss-m": body = contact(false, <path d={`M${cx} ${y - 11} V${y - 18} M${cx - 6} ${y - 22} l6 4 l6 -4`} />); break;
    case "delay-no": case "delay-nc": body = contact(nc, <path d={`M${cx - 7} ${y - 15} A7 7 0 0 1 ${cx + 7} ${y - 15}`} />); break;
    case "flicker-no": case "flicker-nc": body = contact(nc, <path d={`M${cx} ${y - 22} l4.5 5.5 l-4.5 5.5 l-4.5 -5.5 Z`} className="eld-solid" />); break;
    case "trip-no": case "trip-nc": body = contact(nc, <path d={`M${cx - 5} ${y - 21} l10 8 M${cx + 5} ${y - 21} l-10 8`} />); break;
    case "fls-no": case "fls-nc": body = contact(nc, <path d={`M${cx - 6} ${y - 17} h12`} />); break;
    default: body = contact(nc);
  }
  const inside = el.sym === "coil" || el.sym === "power";
  const lampLike = el.sym === "lamp" || el.sym === "buzzer";
  // 바깥 기구(단자대로 들어오는 기구)는 단자대 번호를 이름 아래 한 줄로, 제어판 기구는 핀 번호를 양쪽 위에 적는다
  const external = el.a.startsWith("TB") && el.b.startsWith("TB");
  const tagY = inside ? y + 3.5 : y + (lampLike ? 27 : 24);
  const ta = tbName ? tbName(el.a) : el.a, tb = tbName ? tbName(el.b) : el.b;
  const tbCaption = !external ? "" : !ta || !tb ? "단자대 ?" : ta.split(".")[0] === tb.split(".")[0] ? `${ta.split(".")[0]} ${ta.split(".")[1]}·${tb.split(".")[1]}` : `${ta.replace(".", "-")} · ${tb.replace(".", "-")}`;
  const pa = label ? label.a || "?" : pinText(el.a), pb = label ? label.b || "?" : pinText(el.b);
  const pinCls = `eld-pin${label ? ` is-${label.state}` : ""}`;
  return <g className={`eld-el${active ? " is-active" : ""}${focus ? " is-focus" : ""}${LOADS.includes(el.sym) ? " is-load" : ""}`} onPointerEnter={() => onHover?.([el.a, el.b])} onPointerLeave={() => onHover?.(null)}>
    <rect x={x} y={y - 28} width={CELL} height={ROW} className="eld-hit" />
    {body}
    <text x={cx} y={tagY} textAnchor="middle" className={inside ? "eld-tag eld-tag--in" : "eld-tag"}>{el.tag}</text>
    {external ? <text x={cx} y={tagY + 11} textAnchor="middle" className="eld-tb">{tbCaption}</text> : <>
      <text x={x + 4} y={y - 6} className={pinCls}>{pa}</text>
      <text x={x + CELL - 4} y={y - 6} textAnchor="end" className={pinCls}>{pb}</text>
    </>}
  </g>;
}

type Ctx = { n: number; snap: Snapshot | null; onHover?: (refs: string[] | null) => void; labels?: (index: number) => PinLabel | null; focus?: number; tbName?: (ref: string) => string };
function drawSeries(series: Series, x: number, y: number, width: number, ctx: Ctx, out: React.ReactNode[], key: string) {
  const total = measure(series).w;
  let cx = x;
  series.forEach((item, i) => {
    const k = `${key}-${i}`;
    if (isPar(item)) {
      const w = Math.max(...item.par.map((b) => measure(b).w));
      let by = y;
      const ys: number[] = [];
      item.par.forEach((branch, j) => { ys.push(by); drawSeries(branch, cx, by, w, ctx, out, `${k}-${j}`); by += measure(branch).h * ROW; });
      const yl = ys[ys.length - 1];
      out.push(<path key={`${k}-b`} d={`M${cx} ${y} V${yl} M${cx + w * CELL} ${y} V${yl}`} className="eld-wire" />);
      out.push(<circle key={`${k}-dl`} cx={cx} cy={y} r="3" className="eld-dot" />, <circle key={`${k}-dr`} cx={cx + w * CELL} cy={y} r="3" className="eld-dot" />);
      cx += w * CELL;
    } else {
      const index = ctx.n++;
      const active = !!ctx.snap && LOADS.includes(item.sym) && !!ctx.snap.loads[item.tag];
      out.push(<Symbol key={k} el={item} x={cx} y={y} active={active} onHover={ctx.onHover} label={ctx.labels?.(index)} focus={ctx.focus === index} tbName={ctx.tbName} />);
      cx += CELL;
    }
  });
  if (total < width) out.push(<line key={`${key}-fill`} x1={cx} y1={y} x2={x + width * CELL} y2={y} className="eld-wire" />);
}

const NODE_HELP: Record<string, string> = { R0: "퓨즈 2차 (F 2번)", T: "퓨즈 2차 (F 4번)", R: "EOCR b접점 뒤" };

/** labels: 기호 순서(index)별로 수험자가 적은 핀 번호를 보여 줄 때. 없으면 정답 핀 번호를 보여 준다 */
/** tbName: 단자대 주소를 수험자가 매긴 번호로 바꿔 보여 줄 때 (배정 안 됐으면 빈 문자열) */
export function ElectricLadder({ task, snap, onHover, labels, focus, tbName }: { task: ElectricTask; snap: Snapshot | null; onHover?: (refs: string[] | null) => void; labels?: (index: number) => PinLabel | null; focus?: number; tbName?: (ref: string) => string }) {
  const sizes = task.ladder.map((rung) => measure(rung.body));
  const maxW = Math.max(...sizes.map((s) => s.w));
  const width = PAD * 2 + maxW * CELL;
  const height = sizes.reduce((sum, s) => sum + s.h * ROW, 0) + 12;
  const out: React.ReactNode[] = [];
  const ctx: Ctx = { n: 0, snap, onHover, labels, focus, tbName };
  let y = 32;
  task.ladder.forEach((rung, i) => {
    const node = (name: string, x: number) => <g key={`${i}${name}${x}`} className={`eld-node${NODE_HELP[name] ? " is-rail" : ""}`}>
      <rect x={x} y={y - 11} width={NODE_W} height="22" rx="11" />
      <text x={x + NODE_W / 2} y={y + 4} textAnchor="middle">{name}</text>
      {NODE_HELP[name] && <title>{NODE_HELP[name]}</title>}
    </g>;
    out.push(node(rung.from, 2), node(rung.to, width - NODE_W - 2));
    out.push(<line key={`l${i}`} x1={NODE_W + 2} y1={y} x2={PAD} y2={y} className="eld-wire" />, <line key={`r${i}`} x1={PAD + maxW * CELL} y1={y} x2={width - NODE_W - 2} y2={y} className="eld-wire" />);
    drawSeries(rung.body, PAD, y, maxW, ctx, out, `r${i}`);
    y += sizes[i].h * ROW;
  });
  return <svg className="eld" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${task.title} 시퀀스도`}>{out}</svg>;
}
