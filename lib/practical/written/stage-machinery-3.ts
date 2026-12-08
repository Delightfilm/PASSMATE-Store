import type { WrittenSet } from "../written-types";

/**
 * 무대기계 3급 실기 연습 (과목: 무대기계 Ⅰ, 약 40분, 100점 만점 60점 이상)
 * 근거: 국립극장 2026년도 실기 출제기준(무대기계: 무대장치와 소통·무대기술공학·평면장치·무대장치 연결·
 *       로프와 와이어로프·상부/하부무대 전환장치·무대전기)과 2026년 실기 공지 장비(합성섬유 무대슬링·단조 섀클·
 *       턴버클·버니어캘리퍼스·카라비너·와이어로프·심블·토크렌치·컨트롤 판넬 등),
 *       passmate-store-pdf/_production/jobs/official-stage-machinery-3/draft 원고(사실 검수 완료본).
 * 3급 실기의 실제 문항 형식은 공개되지 않아 출제기준과 공지 장비를 바탕으로 철물 식별·로프 단말·측정·
 * 기초 하중 계산·제어반 구성 판단을 연습하게 만들었다. 장면은 모두 PASSMATE가 직접 그린 SVG다.
 * 매듭 이름은 원고에 없어 다루지 않았다. 클립 개수·간격·조임 토크 같은 제품 수치는 만들지 않았다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const OPEN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>`;
const BG = `<rect width="640" height="400" fill="#ffffff"/><rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>`;
const NAVY = "#1e3a5f";
const BLUE = "#2563eb";
const LB = "#dbeafe";
const G1 = "#94a3b8";
const G2 = "#e2e8f0";
const AMB = "#f59e0b";
const RED = "#dc2626";
const f = (n: number) => n.toFixed(1);
const rad = (deg: number) => (deg * Math.PI) / 180;

const title = (t: string) => `<text x="34" y="46" font-size="18" font-weight="700" fill="${NAVY}">${t}</text>`;
/** 흰 원 안의 중립 기호 */
function tag(x: number, y: number, t: string) {
  return `<circle cx="${x}" cy="${y}" r="14" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">${t}</text>`;
}
/** 진한 원 안의 글자 (A·B·C) */
function badge(x: number, y: number, t: string) {
  return `<circle cx="${x}" cy="${y}" r="15" fill="${NAVY}"/><text x="${x}" y="${y + 6}" font-size="16" font-weight="700" fill="#ffffff" text-anchor="middle">${t}</text>`;
}
/** 로프: 진한 테두리 + 회색 몸 */
function rope(d: string, w = 9) {
  return `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${G1}" stroke-width="${w - 4}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const arrowDown = (x: number, y: number) => `<path d="M${x - 7} ${y - 10} L${x} ${y} L${x + 7} ${y - 10} Z" fill="${BLUE}"/>`;

/* ───────────── 01 철물 네 가지 ───────────── */
function card(x: number, letter: string, body: string) {
  return `<g transform="translate(${x} 62)"><rect width="128" height="296" rx="12" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>${body}${badge(64, 272, letter)}</g>`;
}
const TURNBUCKLE = (() => {
  let s = `<circle cx="64" cy="40" r="13" fill="none" stroke="${NAVY}" stroke-width="5"/>`;
  s += `<rect x="58" y="52" width="12" height="62" fill="${G2}" stroke="${NAVY}" stroke-width="1.5"/>`;
  for (let y = 62; y <= 108; y += 6) s += `<line x1="58" y1="${y}" x2="70" y2="${y - 4}" stroke="${NAVY}" stroke-width="1"/>`;
  s += `<rect x="44" y="110" width="40" height="92" rx="9" fill="${LB}" stroke="${NAVY}" stroke-width="2"/><rect x="53" y="124" width="22" height="64" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>`;
  s += `<rect x="58" y="198" width="12" height="40" fill="${G2}" stroke="${NAVY}" stroke-width="1.5"/>`;
  for (let y = 206; y <= 234; y += 6) s += `<line x1="58" y1="${y - 4}" x2="70" y2="${y}" stroke="${NAVY}" stroke-width="1"/>`;
  s += `<path d="M46 256 L46 244 Q46 236 54 236 L74 236 Q82 236 82 244 L82 256" fill="none" stroke="${NAVY}" stroke-width="5"/>`;
  s += `<line x1="40" y1="252" x2="88" y2="252" stroke="${NAVY}" stroke-width="4"/><circle cx="38" cy="252" r="4" fill="${NAVY}"/>`;
  return s;
})();
const THIMBLE = (() => {
  const d = "M64 58 C 112 110, 112 214, 64 230 C 16 214, 16 110, 64 58 Z";
  let s = `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="18" stroke-linejoin="round"/>`;
  s += `<path d="${d}" fill="none" stroke="${G1}" stroke-width="13" stroke-linejoin="round"/>`;
  s += `<path d="${d}" fill="none" stroke="${G2}" stroke-width="4" stroke-linejoin="round"/>`;
  s += `<path d="M52 66 L64 44 L76 66" fill="none" stroke="${NAVY}" stroke-width="3"/>`;
  return s;
})();
const SHACKLE = (() => {
  const body = "M40 84 C 8 150, 18 232, 64 238 C 110 232, 120 150, 88 84";
  let s = `<path d="${body}" fill="none" stroke="${NAVY}" stroke-width="12" stroke-linecap="round"/>`;
  s += `<path d="${body}" fill="none" stroke="${G2}" stroke-width="6" stroke-linecap="round"/>`;
  s += `<circle cx="40" cy="78" r="11" fill="${G2}" stroke="${NAVY}" stroke-width="2"/><circle cx="88" cy="78" r="11" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="26" y="72" width="80" height="12" rx="3" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<circle cx="22" cy="78" r="9" fill="${LB}" stroke="${NAVY}" stroke-width="2"/><circle cx="22" cy="78" r="3" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>`;
  for (let x = 96; x <= 104; x += 4) s += `<line x1="${x}" y1="72" x2="${x - 3}" y2="84" stroke="${NAVY}" stroke-width="1"/>`;
  return s;
})();
const CARABINER = (() => {
  const d = "M46 56 L82 56 Q104 56 104 80 L104 212 Q104 244 72 246 Q40 246 34 214 L28 96 Q26 56 46 56 Z";
  let s = `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="10" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${G2}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<line x1="29" y1="104" x2="33" y2="206" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/>`;
  s += `<rect x="20" y="132" width="22" height="44" rx="6" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  for (let y = 140; y <= 168; y += 7) s += `<line x1="22" y1="${y}" x2="40" y2="${y}" stroke="${NAVY}" stroke-width="1"/>`;
  return s;
})();
const SCENE_HARDWARE = `${OPEN}${BG}${title("무대장치 연결 철물")}${card(34, "A", TURNBUCKLE)}${card(182, "B", THIMBLE)}${card(330, "C", SHACKLE)}${card(478, "D", CARABINER)}</svg>`;

/* ───────────── 02 샤클 사용 상태 A·B·C ───────────── */
function shacklePanel(x: number, letter: string, mode: "ok" | "side" | "pin") {
  const cx = 94;
  let s = `<rect width="188" height="300" rx="12" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="16" y="22" width="156" height="18" fill="${G1}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="84" y="40" width="20" height="50" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
  const body = `M70 86 C 44 130, 52 182, ${cx} 186 C 136 182, 144 130, 118 86`;
  s += `<path d="${body}" fill="none" stroke="${NAVY}" stroke-width="11" stroke-linecap="round"/><path d="${body}" fill="none" stroke="${G2}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<circle cx="70" cy="80" r="10" fill="${G2}" stroke="${NAVY}" stroke-width="2"/><circle cx="118" cy="80" r="10" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
  const shift = mode === "pin" ? -16 : 0;
  s += `<rect x="${56 + shift}" y="74" width="76" height="12" rx="3" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<circle cx="${54 + shift}" cy="80" r="9" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  if (mode === "pin") for (let k = 0; k < 3; k++) s += `<line x1="${48 + k * 4}" y1="74" x2="${45 + k * 4}" y2="86" stroke="${NAVY}" stroke-width="1"/>`;
  if (mode === "side") {
    s += rope(`M${cx + 6} 186 L172 256`, 8);
    s += `<path d="M172 266 L178 250 L164 254 Z" fill="${BLUE}"/>`;
  } else {
    s += rope(`M${cx} 188 L${cx} 254`, 8);
    s += arrowDown(cx, 268);
  }
  s += `<text x="${mode === "side" ? 104 : cx + 14}" y="${mode === "side" ? 262 : 248}" font-size="14" fill="${NAVY}">하중</text>`;
  s += badge(26, 278, letter);
  return `<g transform="translate(${x} 62)">${s}</g>`;
}
const SCENE_SHACKLE = `${OPEN}${BG}${title("샤클 사용 상태")}${shacklePanel(34, "A", "ok")}${shacklePanel(226, "B", "side")}${shacklePanel(418, "C", "pin")}</svg>`;

/* ───────────── 03 와이어로프 클립 A·B·C ───────────── */
/** 클립 한 개: x 위치, 위 로프(하중 쪽) y, 아래 로프(꼬리) y, 새들이 놓인 쪽 */
function clip(x: number, yl: number, yd: number, saddle: "live" | "dead") {
  let s = "";
  if (saddle === "live") {
    s += `<path d="M${x - 9} ${yl - 10} L${x - 9} ${yd + 2} A 9 9 0 0 0 ${x + 9} ${yd + 2} L${x + 9} ${yl - 10}" fill="none" stroke="${NAVY}" stroke-width="3.5"/>`;
    s += `<rect x="${x - 15}" y="${yl - 18}" width="30" height="11" rx="3" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
    s += `<rect x="${x - 13}" y="${yl - 25}" width="8" height="7" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/><rect x="${x + 5}" y="${yl - 25}" width="8" height="7" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>`;
  } else {
    s += `<path d="M${x - 9} ${yd + 10} L${x - 9} ${yl - 2} A 9 9 0 0 1 ${x + 9} ${yl - 2} L${x + 9} ${yd + 10}" fill="none" stroke="${NAVY}" stroke-width="3.5"/>`;
    s += `<rect x="${x - 15}" y="${yd + 7}" width="30" height="11" rx="3" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
    s += `<rect x="${x - 13}" y="${yd + 18}" width="8" height="7" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/><rect x="${x + 5}" y="${yd + 18}" width="8" height="7" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>`;
  }
  return s;
}
function clipRow(yc: number, letter: string, sides: ("live" | "dead")[]) {
  const yl = yc - 10;
  const yd = yc + 10;
  let s = rope(`M596 ${yl} L150 ${yl} C 112 ${yl}, 82 ${yc - 26}, 82 ${yc} C 82 ${yc + 26}, 112 ${yd}, 150 ${yd} L388 ${yd}`, 9);
  s += `<rect x="384" y="${yd - 6}" width="10" height="12" rx="2" fill="${NAVY}"/>`;
  const th = `M100 ${yc} C 100 ${yc - 16}, 124 ${yc - 12}, 144 ${yc} C 124 ${yc + 12}, 100 ${yc + 16}, 100 ${yc} Z`;
  s += `<path d="${th}" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
  [210, 268, 326].forEach((x, i) => (s += clip(x, yl, yd, sides[i])));
  s += `<path d="M590 ${yl - 8} L606 ${yl} L590 ${yl + 8} Z" fill="${BLUE}"/><text x="556" y="${yl - 12}" font-size="14" fill="${NAVY}">하중</text>`;
  s += badge(44, yc, letter);
  return s;
}
const SCENE_CLIPS = `${OPEN}${BG}${title("와이어로프 클립 체결")}${clipRow(112, "A", ["live", "live", "live"])}${clipRow(212, "B", ["dead", "dead", "dead"])}${clipRow(312, "C", ["live", "dead", "live"])}</svg>`;

/* ───────────── 04 버니어캘리퍼스 읽기 ───────────── */
const VERNIER_MM = 10.4; // 그림의 읽음값: 부척 0이 본척 10.4 mm, 부척 4번 눈금이 본척 14 mm와 일치
const PX = 36; // 1 mm = 36 px
const MM0 = 8; // 보이는 본척 시작 눈금
const X0 = 70;
function ropeSection(cx: number, cy: number) {
  const R = 34;
  const r = 16;
  let s = `<circle cx="${cx}" cy="${cy}" r="${R - r + 2}" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>`;
  for (let k = 0; k < 6; k++) {
    const a = rad(90 + 60 * k);
    s += `<circle cx="${f(cx + R * Math.cos(a))}" cy="${f(cy - R * Math.sin(a))}" r="${r}" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
  }
  return s;
}
const SCENE_VERNIER = (() => {
  let s = `${OPEN}${BG}${title("와이어로프 지름 측정")}`;
  const ay = 132;
  // A: 마주 보는 스트랜드 꼭대기 사이 (위·아래 턱)
  s += ropeSection(190, ay);
  const crown = 34 + 16;
  s += `<rect x="150" y="${ay - crown - 12}" width="80" height="12" fill="${LB}" stroke="${NAVY}" stroke-width="2"/><rect x="150" y="${ay + crown}" width="80" height="12" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  s += badge(118, ay, "A");
  // B: 스트랜드 사이 골 쪽 (좌·우 턱)
  const bx = 450;
  s += ropeSection(bx, ay);
  const flat = 34 * Math.cos(Math.PI / 6) + 16;
  s += `<rect x="${f(bx - flat - 12)}" y="${ay - 44}" width="12" height="88" fill="${LB}" stroke="${NAVY}" stroke-width="2"/><rect x="${f(bx + flat)}" y="${ay - 44}" width="12" height="88" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  s += badge(378, ay, "B");
  // 눈금 확대
  const yb = 262; // 본척·부척 경계선
  s += `<rect x="40" y="206" width="560" height="${yb - 206}" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>`;
  for (let mm = MM0; mm <= 22; mm++) {
    const x = X0 + (mm - MM0) * PX;
    const len = mm % 10 === 0 ? 26 : mm % 5 === 0 ? 18 : 11;
    s += `<line x1="${x}" y1="${yb}" x2="${x}" y2="${yb - len}" stroke="${NAVY}" stroke-width="1.6"/>`;
    if (mm % 10 === 0) s += `<text x="${x}" y="${yb - 32}" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">${mm}</text>`;
  }
  const v0 = X0 + (VERNIER_MM - MM0) * PX;
  s += `<rect x="${f(v0 - 30)}" y="${yb}" width="${f(9 * PX + 60)}" height="64" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  for (let k = 0; k <= 10; k++) {
    const x = v0 + k * 0.9 * PX;
    const len = k % 5 === 0 ? 20 : 12;
    s += `<line x1="${f(x)}" y1="${yb}" x2="${f(x)}" y2="${yb + len}" stroke="${NAVY}" stroke-width="1.6"/>`;
    if (k % 5 === 0) s += `<text x="${f(x)}" y="${yb + 38}" font-size="14" font-weight="700" fill="${NAVY}" text-anchor="middle">${k}</text>`;
  }
  s += `<text x="48" y="352" font-size="13" fill="${NAVY}">본척 1눈금 = 1 mm · 부척 10눈금 (최소 읽음 0.1 mm) · 본척 숫자 단위 mm</text>`;
  return `${s}</svg>`;
})();

/* ───────────── 05 와이어로프 점검 ───────────── */
const SCENE_INSPECT = (() => {
  let s = `${OPEN}${BG}${title("와이어로프 점검")}`;
  s += `<circle cx="70" cy="150" r="44" fill="${G2}" stroke="${NAVY}" stroke-width="2"/><circle cx="70" cy="150" r="10" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>`;
  const d = "M70 194 L182 194 L214 168 L232 194 L576 194";
  s += `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="24" stroke-linejoin="miter"/><path d="${d}" fill="none" stroke="${G1}" stroke-width="18" stroke-linejoin="miter"/>`;
  const lay = (a: number, b: number, w = 1.4) => {
    let t = "";
    for (let x = a; x <= b; x += 13) t += `<line x1="${x}" y1="203" x2="${x + 8}" y2="185" stroke="${NAVY}" stroke-width="${w}"/>`;
    return t;
  };
  s += lay(84, 168) + lay(246, 420) + lay(432, 470, 0.8) + lay(484, 560);
  // 단선: 끊어진 소선 끝이 튀어나옴
  const wires = [
    [432, 184, 424, 162, 436, 156],
    [444, 186, 448, 164, 458, 160],
    [456, 202, 450, 224, 440, 230],
    [466, 184, 474, 166, 484, 166],
    [470, 202, 478, 222, 490, 224],
  ];
  for (const [x1, y1, cx, cy, x2, y2] of wires) s += `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="${NAVY}" stroke-width="1.8"/>`;
  s += `<path d="M576 194 L596 194 L596 236 Q596 262 572 262 Q552 262 552 244" fill="none" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/>`;
  s += `<text x="70" y="300" font-size="14" fill="${NAVY}">하중을 내린 상태에서 로프 한 가닥을 가까이에서 본 그림</text>`;
  return `${s}</svg>`;
})();

/* ───────────── 06 와이어로프 단면 ───────────── */
const SCENE_SECTION = (() => {
  let s = `${OPEN}${BG}${title("와이어로프 단면 (6 × 19 구체 구성)")}`;
  const cx = 230;
  const cy = 214;
  const Rs = 80;
  const rs = 35;
  s += `<circle cx="${cx}" cy="${cy}" r="${Rs - rs - 1}" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  const coreStrand = (x: number, y: number) => {
    let t = `<circle cx="${f(x)}" cy="${f(y)}" r="12.5" fill="${G2}" stroke="${NAVY}" stroke-width="1.2"/><circle cx="${f(x)}" cy="${f(y)}" r="4" fill="#ffffff" stroke="${NAVY}" stroke-width="0.8"/>`;
    for (let k = 0; k < 6; k++) {
      const a = (Math.PI / 3) * k;
      t += `<circle cx="${f(x + 8.2 * Math.cos(a))}" cy="${f(y + 8.2 * Math.sin(a))}" r="4" fill="#ffffff" stroke="${NAVY}" stroke-width="0.8"/>`;
    }
    return t;
  };
  s += coreStrand(cx, cy);
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k + Math.PI / 6;
    s += coreStrand(cx + 27 * Math.cos(a), cy + 27 * Math.sin(a));
  }
  // 외층 스트랜드 6개 × 소선 19개 (1 + 6 + 12)
  let wire = { x: 0, y: 0 };
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k;
    const sx = cx + Rs * Math.cos(a);
    const sy = cy + Rs * Math.sin(a);
    s += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${rs}" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
    s += `<circle cx="${f(sx)}" cy="${f(sy)}" r="5.6" fill="#ffffff" stroke="${NAVY}" stroke-width="1"/>`;
    for (let j = 0; j < 6; j++) {
      const b = (Math.PI / 3) * j;
      s += `<circle cx="${f(sx + 11.4 * Math.cos(b))}" cy="${f(sy + 11.4 * Math.sin(b))}" r="5.3" fill="#ffffff" stroke="${NAVY}" stroke-width="1"/>`;
    }
    for (let j = 0; j < 12; j++) {
      const b = (Math.PI / 6) * j + Math.PI / 12;
      const wx = sx + 24.5 * Math.cos(b);
      const wy = sy + 24.5 * Math.sin(b);
      if (k === 5 && j === 10) wire = { x: wx, y: wy };
      s += `<circle cx="${f(wx)}" cy="${f(wy)}" r="6.1" fill="#ffffff" stroke="${NAVY}" stroke-width="1"/>`;
    }
  }
  s += `<line x1="${f(wire.x)}" y1="${f(wire.y)}" x2="440" y2="110" stroke="${BLUE}" stroke-width="2"/><circle cx="${f(wire.x)}" cy="${f(wire.y)}" r="3" fill="${BLUE}"/>${tag(456, 110, "①")}`;
  const sx2 = cx + Rs + rs;
  s += `<line x1="${sx2 - 3}" y1="${cy}" x2="440" y2="214" stroke="${BLUE}" stroke-width="2"/><circle cx="${sx2 - 3}" cy="${cy}" r="3" fill="${BLUE}"/>${tag(456, 214, "②")}`;
  const ex = cx + 44 * Math.cos(Math.PI / 6);
  const ey = cy + 44 * Math.sin(Math.PI / 6);
  s += `<line x1="${f(ex)}" y1="${f(ey)}" x2="440" y2="318" stroke="${BLUE}" stroke-width="2"/><circle cx="${f(ex)}" cy="${f(ey)}" r="3" fill="${BLUE}"/>${tag(456, 318, "③")}`;
  return `${s}</svg>`;
})();

/* ───────────── 07 두 다리 슬링 ───────────── */
const SL_W = 1200;
const SL_TH = 60;
const SCENE_SLING = (() => {
  const ax = 220;
  const bx = 420;
  const y = 300;
  const hx = 320;
  const hy = y - (hx - ax) * Math.tan(rad(SL_TH));
  let s = `${OPEN}${BG}${title("두 다리 슬링으로 들어 올리기")}`;
  s += `<path d="M${hx} ${f(hy - 6)} L${hx} ${f(hy - 40)}" stroke="${NAVY}" stroke-width="6"/><path d="M${hx - 14} ${f(hy - 10)} Q${hx - 14} ${f(hy + 12)} ${hx} ${f(hy + 12)} Q${hx + 16} ${f(hy + 12)} ${hx + 16} ${f(hy - 6)}" fill="none" stroke="${NAVY}" stroke-width="6"/>`;
  s += rope(`M${ax} ${y} L${hx} ${f(hy + 8)} L${bx} ${y}`, 8);
  s += `<rect x="170" y="${y}" width="300" height="62" rx="6" fill="${LB}" stroke="${NAVY}" stroke-width="2"/><text x="320" y="${y + 38}" font-size="18" font-weight="700" fill="${NAVY}" text-anchor="middle">W = ${SL_W} N</text>`;
  s += `<circle cx="${ax}" cy="${y}" r="6" fill="${NAVY}"/><circle cx="${bx}" cy="${y}" r="6" fill="${NAVY}"/>`;
  s += `<line x1="${ax}" y1="${y}" x2="${ax + 84}" y2="${y}" stroke="${G1}" stroke-width="2" stroke-dasharray="6 4"/>`;
  const r = 46;
  const ex = ax + r * Math.cos(rad(SL_TH));
  const ey = y - r * Math.sin(rad(SL_TH));
  s += `<path d="M${ax + r} ${y} A ${r} ${r} 0 0 0 ${f(ex)} ${f(ey)}" fill="none" stroke="${BLUE}" stroke-width="2.5"/><text x="${ax + 52}" y="${y - 14}" font-size="16" font-weight="700" fill="${BLUE}">${SL_TH}°</text>`;
  s += `<text x="490" y="200" font-size="14" fill="${NAVY}">대칭 배치</text><text x="490" y="220" font-size="14" fill="${NAVY}">무게중심은 가운데</text>`;
  return `${s}</svg>`;
})();

/* ───────────── 08 카운터웨이트 계통 ───────────── */
const SCENE_CW = (() => {
  let s = `${OPEN}${BG}${title("평형추(카운터웨이트) 계통 — 객석에서 본 모습")}`;
  s += `<line x1="30" y1="362" x2="610" y2="362" stroke="${NAVY}" stroke-width="3"/><text x="40" y="380" font-size="12" fill="${NAVY}">무대 바닥</text>`;
  s += `<rect x="150" y="62" width="420" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>`;
  // 리프트라인 3가닥: 배튼 → 로프트블록 → 헤드블록
  const xs = [200, 310, 420];
  xs.forEach((x, i) => {
    s += `<line x1="${x}" y1="250" x2="${x}" y2="88" stroke="${NAVY}" stroke-width="2"/>`;
    s += `<line x1="${x + 12}" y1="${74 + i * 2}" x2="540" y2="${74 + i * 2}" stroke="${NAVY}" stroke-width="1.6"/>`;
    s += `<circle cx="${x + 12}" cy="88" r="13" fill="${G2}" stroke="${NAVY}" stroke-width="2"/><circle cx="${x + 12}" cy="88" r="3" fill="${NAVY}"/>`;
  });
  // 헤드블록
  s += `<circle cx="552" cy="96" r="24" fill="${G2}" stroke="${NAVY}" stroke-width="2.5"/><circle cx="552" cy="96" r="16" fill="none" stroke="${NAVY}" stroke-width="1"/><circle cx="552" cy="96" r="4" fill="${NAVY}"/>`;
  // 아버(평형추 틀)와 추
  s += `<line x1="566" y1="118" x2="566" y2="160" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="546" y="160" width="40" height="104" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/>`;
  for (let k = 0; k < 6; k++) s += `<rect x="550" y="${200 + k * 10}" width="32" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1"/>`;
  // 핸드라인 고리
  s += `<path d="M576 160 L576 120 L604 104 L604 340" fill="none" stroke="${BLUE}" stroke-width="2.5"/>`;
  s += `<circle cx="598" cy="346" r="9" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<path d="M592 344 L592 272 L572 264" fill="none" stroke="${BLUE}" stroke-width="2.5"/>`;
  // 로프록 (잠금 레일)
  s += `<rect x="582" y="292" width="32" height="22" rx="3" fill="${LB}" stroke="${NAVY}" stroke-width="2"/><line x1="582" y1="303" x2="560" y2="290" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`;
  // 배튼과 장치
  s += `<rect x="168" y="248" width="270" height="9" rx="4" fill="${G1}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="190" y="257" width="230" height="60" fill="${LB}" stroke="${NAVY}" stroke-width="1.5" stroke-dasharray="5 4"/><text x="305" y="293" font-size="13" fill="${NAVY}" text-anchor="middle">매단 장치</text>`;
  // 기호
  s += `<line x1="568" y1="80" x2="590" y2="58" stroke="${G1}" stroke-width="1.5"/>${tag(600, 46, "①")}`;
  s += `<line x1="322" y1="101" x2="340" y2="124" stroke="${G1}" stroke-width="1.5"/>${tag(350, 136, "②")}`;
  s += `<line x1="546" y1="210" x2="506" y2="210" stroke="${G1}" stroke-width="1.5"/>${tag(492, 210, "③")}`;
  s += `<line x1="582" y1="312" x2="542" y2="334" stroke="${G1}" stroke-width="1.5"/>${tag(530, 340, "④")}`;
  s += `<line x1="168" y1="252" x2="130" y2="252" stroke="${G1}" stroke-width="1.5"/>${tag(116, 252, "⑤")}`;
  return `${s}</svg>`;
})();

/* ───────────── 12 컨트롤 판넬 ───────────── */
const SCENE_PANEL = (() => {
  let s = `${OPEN}${BG}${title("무대기계 컨트롤 판넬 (문을 연 모습)")}`;
  s += `<rect x="36" y="64" width="372" height="300" rx="8" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/>`;
  s += `<rect x="52" y="78" width="340" height="272" fill="${G2}" stroke="${G1}" stroke-width="1.5"/>`;
  // ① 배선용 차단기 (손잡이 레버)
  s += `<rect x="72" y="100" width="76" height="118" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>`;
  for (let k = 0; k < 3; k++) s += `<circle cx="${86 + k * 24}" cy="112" r="5" fill="${G1}" stroke="${NAVY}"/><circle cx="${86 + k * 24}" cy="206" r="5" fill="${G1}" stroke="${NAVY}"/>`;
  s += `<rect x="96" y="140" width="28" height="40" rx="3" fill="${G2}" stroke="${NAVY}" stroke-width="1.5"/><rect x="102" y="136" width="16" height="22" rx="3" fill="${NAVY}"/>`;
  // ② 전자접촉기
  s += `<rect x="178" y="100" width="88" height="96" rx="5" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>`;
  for (let k = 0; k < 3; k++) s += `<circle cx="${196 + k * 26}" cy="112" r="5" fill="${G1}" stroke="${NAVY}"/><circle cx="${196 + k * 26}" cy="184" r="5" fill="${G1}" stroke="${NAVY}"/>`;
  s += `<rect x="208" y="136" width="28" height="24" rx="3" fill="${LB}" stroke="${NAVY}" stroke-width="1.5"/><rect x="216" y="142" width="12" height="12" fill="${NAVY}"/>`;
  // ③ EOCR (표시창·설정 노브)
  s += `<rect x="178" y="206" width="88" height="62" rx="5" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="188" y="216" width="44" height="22" rx="2" fill="${NAVY}"/><text x="210" y="233" font-size="14" font-weight="700" fill="${AMB}" text-anchor="middle">2.4</text>`;
  s += `<circle cx="248" cy="226" r="8" fill="${G2}" stroke="${NAVY}" stroke-width="1.5"/><line x1="248" y1="226" x2="252" y2="219" stroke="${NAVY}" stroke-width="1.5"/>`;
  s += `<circle cx="200" cy="254" r="6" fill="${G2}" stroke="${NAVY}" stroke-width="1.5"/><circle cx="222" cy="254" r="6" fill="${G2}" stroke="${NAVY}" stroke-width="1.5"/>`;
  // 단자대
  s += `<rect x="72" y="300" width="300" height="34" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>`;
  for (let k = 0; k < 15; k++) s += `<rect x="${f(76 + k * 19.6)}" y="304" width="15" height="26" fill="${LB}" stroke="${NAVY}" stroke-width="0.8"/>`;
  // 배선: 차단기 아래 → 접촉기 위, 접촉기 아래 → EOCR, EOCR → 단자대
  for (let k = 0; k < 3; k++) {
    s += `<path d="M${86 + k * 24} 211 L${86 + k * 24} ${228 + k * 8} L${158 + k * 4} ${228 + k * 8} L${158 + k * 4} ${98 - k * 4} L${196 + k * 26} ${98 - k * 4} L${196 + k * 26} 107" fill="none" stroke="${BLUE}" stroke-width="1.5"/>`;
    s += `<path d="M${196 + k * 26} 189 L${196 + k * 26} 206" fill="none" stroke="${BLUE}" stroke-width="1.5"/>`;
    s += `<path d="M${300 + k * 20} 300 L${300 + k * 20} ${238 + k * 8} L266 ${238 + k * 8}" fill="none" stroke="${BLUE}" stroke-width="1.5"/>`;
  }
  // 문 안쪽 면: 비상정지·기동·정지
  s += `<rect x="428" y="64" width="176" height="300" rx="8" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/>`;
  s += `<circle cx="516" cy="138" r="38" fill="${AMB}" stroke="${NAVY}" stroke-width="2"/><circle cx="516" cy="138" r="26" fill="${RED}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<circle cx="474" cy="246" r="18" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/><text x="474" y="284" font-size="13" fill="${NAVY}" text-anchor="middle">기동</text>`;
  s += `<circle cx="558" cy="246" r="18" fill="${G1}" stroke="${NAVY}" stroke-width="2"/><text x="558" y="284" font-size="13" fill="${NAVY}" text-anchor="middle">정지</text>`;
  s += tag(110, 90, "①") + `<line x1="266" y1="150" x2="280" y2="150" stroke="${G1}" stroke-width="1.5"/>${tag(294, 150, "②")}`;
  s += `<line x1="178" y1="258" x2="154" y2="268" stroke="${G1}" stroke-width="1.5"/>${tag(140, 272, "③")}`;
  s += `<line x1="548" y1="112" x2="574" y2="92" stroke="${G1}" stroke-width="1.5"/>${tag(586, 84, "④")}`;
  return `${s}</svg>`;
})();

const PARTS = ["샤클", "턴버클", "심블", "카라비너", "와이어로프 클립", "로프록"];
const SHACKLE_FAULT = ["문제없음", "측면(비스듬한) 하중", "핀이 끝까지 체결되지 않음"];
const CW_PARTS = ["헤드블록", "로프트블록", "아버(평형추 틀)", "로프록", "장치봉(배튼)", "텐션블록"];
const PANEL_PARTS = ["배선용 차단기", "전자접촉기", "EOCR(전자식 과전류계전기)", "비상정지 스위치", "리미트 스위치", "단자대"];

export const stageMachinery3Set: WrittenSet = {
  slug: "무대기계-3급",
  subject: "무대기계 Ⅰ",
  timeLimitSeconds: 2400,
  items: [
    {
      id: "sm3-01", area: "리깅·로프", points: 4,
      prompt: "작업대 위에 무대장치를 연결하는 철물 네 가지가 놓여 있습니다. A~D의 이름을 고르세요.",
      scene: {
        svg: SCENE_HARDWARE,
        alt: "네 칸에 금속 철물이 하나씩 있다. A는 가운데가 뚫린 틀 위아래로 나사봉이 나와 위는 고리, 아래는 갈래와 핀으로 끝난다. B는 바깥에 홈이 파인 물방울 모양 고리다. C는 U자 몸체의 두 귀를 나사 핀이 가로지른다. D는 한쪽에 잠금 슬리브가 달린 열리는 고리다",
        caption: "장면: 연결 철물 A~D",
      },
      blanks: [
        { kind: "choice", label: "A", options: PARTS, answer: [1] },
        { kind: "choice", label: "B", options: PARTS, answer: [2] },
        { kind: "choice", label: "C", options: PARTS, answer: [0] },
        { kind: "choice", label: "D", options: PARTS, answer: [3] },
      ],
      explanation: "A는 몸체를 돌려 양 끝 나사봉의 길이를 조정하는 턴버클, B는 로프 고리(아이) 안에 넣어 로프가 급하게 꺾이거나 닳지 않게 받쳐 주는 심블, C는 U자 몸체와 핀으로 연결하는 샤클, D는 게이트를 잠그는 카라비너예요. 모두 표시된 사용하중(WLL)과 사용 방향·걸기 방식 조건을 함께 확인하고 쓰며, 한 부품의 정격을 조립체 전체의 정격으로 보지 않아요.",
      basis: "2026 공지 장비(단조 섀클·턴버클·심블·카라비너) / official-stage-machinery-3 CORE 1-21 연결구 조건(WLL·하중 방향·걸기방식) · 1-25 부품과 조립체 구별",
    },
    {
      id: "sm3-02", area: "리깅·로프", points: 3,
      prompt: "같은 샤클을 세 가지 상태로 걸었습니다. 바르게 쓴 것을 고르고, 나머지 두 그림의 문제를 고르세요.",
      scene: {
        svg: SCENE_SHACKLE,
        alt: "세 그림 모두 위쪽 보에 달린 판에 샤클을 핀으로 걸고 아래로 줄을 걸었다. A는 줄이 샤클 바닥에서 수직으로 내려간다. B는 줄이 샤클 바닥에서 오른쪽 아래로 비스듬히 당겨진다. C는 줄이 수직으로 내려가지만 핀 머리가 왼쪽 귀에서 떨어져 나사산이 보인다",
        caption: "장면: 샤클 사용 상태 A·B·C",
      },
      blanks: [
        { kind: "choice", label: "바르게 쓴 것", options: ["A", "B", "C"], answer: [0] },
        { kind: "choice", label: "B의 문제", options: SHACKLE_FAULT, answer: [1] },
        { kind: "choice", label: "C의 문제", options: SHACKLE_FAULT, answer: [2] },
      ],
      explanation: "샤클은 몸체 중심선을 따라 하중이 걸리도록 쓰는 것이 기본이에요(A). B처럼 비스듬히 당기는 측면하중은 샤클의 사용하중이 줄어들 수 있어 제조사의 측면하중 조건을 확인해야 해요. C는 나사 핀이 귀까지 완전히 조여지지 않아 핀이 빠지거나 굽을 수 있어요. 핀을 끝까지 체결하고, 필요하면 풀림 방지 조치를 해요.",
      basis: "official-stage-machinery-3 CORE 1-21 '샤클 측면하중 등 형식별 조건은 별도' / source PRIMARY_INDEX SHACKLE_SCOPE(Crosby: side-loading 시 WLL 감소, 수치 미채택)",
    },
    {
      id: "sm3-03", area: "리깅·로프", points: 4,
      prompt: "심블을 넣은 와이어로프 고리를 클립 3개로 만들었습니다. 오른쪽 긴 줄이 하중을 받는 쪽이고 아래 짧은 줄이 꼬리입니다. 바르게 체결한 것과, 클립의 개수·간격·조임 토크를 정하는 근거를 고르세요.",
      scene: {
        svg: SCENE_CLIPS,
        alt: "세 줄 A·B·C 모두 왼쪽에 심블을 넣은 고리가 있고 위 줄은 오른쪽 끝까지 이어져 하중 화살표가, 아래 줄은 중간에서 끝난다. 클립은 U자 볼트와 너트가 달린 받침(새들)으로 되어 있다. A는 세 클립의 받침이 모두 위 줄 쪽, B는 모두 아래 줄 쪽, C는 위·아래·위로 번갈아 있다",
        caption: "장면: 클립 체결 A·B·C",
      },
      blanks: [
        { kind: "choice", label: "바르게 체결한 것", options: ["A", "B", "C"], answer: [0] },
        { kind: "choice", label: "개수·간격·토크의 근거", options: ["로프 지름에 맞는 제조사 설치 자료", "로프 지름과 관계없이 항상 3개", "작업자가 손으로 조일 수 있는 만큼"], answer: [0] },
      ],
      explanation: "새들(받침)은 하중을 받는 쪽 줄에, U볼트는 꼬리 쪽에 놓아요(A). U볼트는 로프를 눌러 상하게 하므로 힘을 받는 줄에 오면 강도가 떨어져요. 클립의 개수·간격·조임 토크와 재조임 여부는 로프 지름과 클립 제조사 자료를 따르고, 임의의 숫자로 정하지 않아요. 단말의 성능은 로프 자체의 강도와 따로 판단해요.",
      basis: "official-stage-machinery-3 CORE 1-19 단말 형식(클립 등), '제품명만으로 부품 수·조임 토크·재조임 주기 등을 만들어 적용하지 않는다' / 와이어로프 클립 제조사 설치 지침(새들은 live end)",
    },
    {
      id: "sm3-04", area: "리깅·로프", points: 4,
      prompt: "공칭 지름 10 mm 와이어로프를 버니어캘리퍼스로 잽니다. 올바른 측정 위치를 고르고, 아래 확대한 눈금의 읽음값을 쓰세요.",
      scene: {
        svg: SCENE_VERNIER,
        alt: "위에는 여섯 스트랜드로 된 로프 단면 두 개가 있다. A는 위아래 턱이 서로 마주 보는 스트랜드의 꼭대기에 닿고, B는 좌우 턱이 두 스트랜드씩 걸친 골 쪽에 닿는다. 아래에는 본척 8~22 mm 구간과 0~10 눈금의 부척을 크게 그린 눈금이 있다",
        caption: "장면: 측정 위치와 눈금",
      },
      blanks: [
        { kind: "choice", label: "측정 위치", options: ["A", "B"], answer: [0] },
        { kind: "number", label: "읽음값", answer: VERNIER_MM, abs: 0.05, unit: "mm" },
      ],
      showWork: true,
      explanation: "로프 지름은 마주 보는 스트랜드 꼭대기(가장 바깥) 사이를 재요(A). 골 쪽을 재면(B) 실제보다 작게 나와요. 눈금은 부척 0이 본척 10과 11 사이에 있으니 10 mm, 본척 눈금과 일직선인 부척 눈금이 4라서 0.1 × 4 = 0.4 mm → 10.4 mm예요. 공칭값과 실측값은 다를 수 있으므로 사용 초기에 같은 위치·방법으로 잰 실측값을 기록해 두고 이후 측정과 비교해요.",
      basis: "official-stage-machinery-3 CORE 1-18 공칭·실측 지름 / 1-19 지름 기록(초기 실측과 비교) / source WIRE_DIAMETER(Unirope: 공칭·실측 차이, 초기 실측 기록) / 버니어 읽기(본척+부척 일치 눈금×0.1 mm) / 측정 위치: 와이어로프 지름 측정 관행(ISO 4309, 바깥 스트랜드 꼭대기 사이)",
    },
    {
      id: "sm3-05", area: "리깅·로프", points: 3,
      prompt: "작업 전 점검에서 와이어로프 한 가닥을 살핍니다. 그림에서 손상이 보이는 곳 2곳을 표시하세요.",
      scene: {
        svg: SCENE_INSPECT,
        alt: "왼쪽 도르래 아래에서 나온 로프가 오른쪽 고리까지 수평으로 이어진다. 로프 중간 두 곳의 모양이 다른 구간과 다르다",
        caption: "장면: 로프 점검",
      },
      blanks: [{
        kind: "spot", label: "손상 위치", count: 2,
        spots: [
          { id: "kink", name: "꺾여 변형된 곳(킹크)", x: 212, y: 186, r: 40 },
          { id: "broken", name: "소선이 끊어져 튀어나온 곳(단선)", x: 458, y: 196, r: 42 },
        ],
      }],
      explanation: "왼쪽은 로프가 접히듯 꺾여 변형된 곳(킹크), 오른쪽은 끊어진 소선 끝이 튀어나온 단선이에요. 손상은 단선·마모·부식·변형 등으로 나누어 보고, 특히 단말과 시브를 지나는 구간, 감김이 겹치는 구간을 함께 살펴요. 사용 가능 여부는 적용 기준과 제품 자료로 판단하고, 한 가지 지표만으로 전체 상태를 확정하지 않아요.",
      basis: "official-stage-machinery-3 CORE 1-19 손상 유형(단선·마모·부식·변형), 확인 위치(단말·시브 통과 구간·감김 교차 구간)",
    },
    {
      id: "sm3-06", area: "리깅·로프", points: 3,
      prompt: "와이어로프 단면 그림입니다. ①~③의 이름을 고르고, 이 구체 구성의 외층 소선 수와 꼬임 방식 이름을 답하세요.",
      scene: {
        svg: SCENE_SECTION,
        alt: "가운데에 작은 스트랜드 일곱 개로 된 심이 있고, 그 둘레에 큰 원 여섯 개가 있으며 큰 원마다 작은 원 19개가 들어 있다. ①은 큰 원 안의 작은 원 하나, ②는 큰 원 하나의 바깥, ③은 가운데 심을 가리킨다",
        caption: "장면: 로프 단면",
      },
      blanks: [
        { kind: "choice", label: "①", options: ["소선", "스트랜드", "심"], answer: [0] },
        { kind: "choice", label: "②", options: ["소선", "스트랜드", "심"], answer: [1] },
        { kind: "choice", label: "③", options: ["소선", "스트랜드", "심"], answer: [2] },
        { kind: "number", label: "외층 소선 수", answer: 114, abs: 0, unit: "개" },
        { kind: "choice", label: "소선과 스트랜드의 꼬임 방향이 같은 방식", options: ["보통꼬임", "랭꼬임", "오른꼬임"], answer: [1] },
      ],
      explanation: "소선이 모여 스트랜드가 되고, 스트랜드가 심 둘레에 꼬여 로프가 돼요. 그림의 심은 작은 와이어로프로 된 독립 와이어로프심(IWRC)이에요. 외층은 6 × 19 = 114개(심 속 소선은 따로)예요. 다만 '6×19 계열'이라는 이름만으로는 정확한 소선 수를 정할 수 없어요. 소선과 스트랜드의 꼬임 방향이 같으면 랭꼬임, 반대면 보통꼬임이고, 오른꼬임·왼꼬임은 로프 전체 꼬임 방향의 다른 분류예요.",
      basis: "official-stage-machinery-3 CORE 1-18 표(소선·스트랜드·심, IWRC, 보통/랭꼬임) 및 예제 '외부6스트랜드, 각19소선 → 114개'",
    },
    {
      id: "sm3-07", area: "하중 계산", points: 4, showWork: true,
      prompt: "무게중심이 가운데인 W = 1200 N 장치를 두 다리 슬링으로 들어 올립니다. 각 다리와 수평 사이 각도가 60°일 때 다리 하나의 장력을 구하세요. 같은 장치를 수평각 30°로 걸면 장력은 얼마인가요? (대칭·정적 모델)",
      scene: {
        svg: SCENE_SLING,
        alt: "상자 위 양쪽 고리에서 두 슬링 다리가 위쪽 훅으로 모인다. 왼쪽 다리와 수평 점선 사이에 60° 표시가 있고 상자에 W = 1200 N이 적혀 있다",
        caption: "장면: 두 다리 슬링",
      },
      blanks: [
        { kind: "number", label: "수평각 60°일 때 장력", answer: 692.82, tolerance: 0.005, unit: "N" },
        { kind: "number", label: "수평각 30°일 때 장력", answer: 1200, tolerance: 0.005, unit: "N" },
      ],
      explanation: "두 다리의 수직 성분 합이 무게와 같으므로 2T sinθ = W, T = W ÷ (2 sinθ)예요. 60°: 1200 ÷ (2 × 0.866) ≈ 692.8 N, 30°: 1200 ÷ (2 × 0.5) = 1200 N이에요. 각도가 낮아지면 같은 장치라도 다리 장력이 크게 늘어요. 수평 기준 각도인지, 수직 기준이나 두 다리 사이 포함각인지 먼저 확인하고, 계산값과 슬링·샤클의 사용하중 확인은 따로 해요.",
      basis: "official-stage-machinery-3 CORE 1-21 2T sinθ=W, T=W/(2 sinθ), 수평각 작아지면 장력 증가 / 예제(1000 N 60°→577.35 N, 30°→1000 N)와 같은 식",
    },
    {
      id: "sm3-08", area: "하중 계산", points: 3,
      prompt: "평형추(카운터웨이트) 계통 그림입니다. ①~⑤의 이름을 고르세요.",
      scene: {
        svg: SCENE_CW,
        alt: "무대 위쪽 그리드에 작은 도르래 세 개가 있고, 아래 봉에서 올라온 줄 세 가닥이 각 도르래를 지나 오른쪽 벽 위의 큰 도르래로 모인다. 큰 도르래에서 줄이 내려와 추를 쌓은 틀에 연결된다. 파란 조작 줄은 틀 위에서 벽을 따라 바닥의 작은 도르래까지 내려왔다가 틀 아래로 돌아오고, 중간 높이에 레버 달린 장치가 줄을 물고 있다. ①은 큰 도르래, ②는 그리드의 작은 도르래, ③은 추를 쌓은 틀, ④는 레버 장치, ⑤는 아래 봉이다",
        caption: "장면: 평형추 계통",
      },
      blanks: [
        { kind: "choice", label: "①", options: CW_PARTS, answer: [0] },
        { kind: "choice", label: "②", options: CW_PARTS, answer: [1] },
        { kind: "choice", label: "③", options: CW_PARTS, answer: [2] },
        { kind: "choice", label: "④", options: CW_PARTS, answer: [3] },
        { kind: "choice", label: "⑤", options: CW_PARTS, answer: [4] },
      ],
      explanation: "장치봉(⑤)의 리프트라인이 로프트블록(②)을 지나 헤드블록(①)으로 모여 아버(③)에 이어져요. 아버에는 장치봉 쪽 무게와 균형을 맞추는 추를 쌓고, 조작 줄은 로프록(④)으로 위치를 붙잡아요. 로프록은 균형이 맞은 상태의 위치 유지 장치라서, 무게가 크게 어긋난 상태를 제동하는 장치로 쓰면 안 돼요.",
      basis: "official-stage-machinery-3 CORE 1-24 아버·로프록(불균형 하중 제동장치 아님) / 1-25 장치봉·로프트·헤드 블록, 하중 전달 경로 / official-stage-machinery-1 CORE 1-31 헤드블록(리프트라인을 모아 아버 측으로, 핸드라인 지지)",
    },
    {
      id: "sm3-09", area: "하중 계산", points: 4, showWork: true,
      prompt: "장치봉 25 kg에 장치 155 kg을 달았습니다(장치봉 쪽 총질량 180 kg). ① 단식(1:1) 계통에서 아버 틀이 30 kg이면 더 실어야 할 추의 질량은? ② 아버 쪽에 이동 도르래가 있는 복식(2:1) 계통에서 아버 틀이 45 kg이면 추의 질량은? ③ 복식에서 장치봉이 6 m 올라가면 아버는 몇 m 움직이나요? (마찰·줄 무게를 뺀 정적 균형 모델)",
      blanks: [
        { kind: "number", label: "① 단식 추 질량", answer: 150, abs: 0, unit: "kg" },
        { kind: "number", label: "② 복식 추 질량", answer: 315, abs: 0, unit: "kg" },
        { kind: "number", label: "③ 복식 아버 이동", answer: 3, abs: 0.01, unit: "m" },
      ],
      explanation: "단식은 아버 쪽 총질량 = 장치봉 쪽 총질량 = 180 kg이므로 추는 180 − 30 = 150 kg이에요. 복식(2:1)은 장치봉이 아버의 2배를 움직이므로 아버 쪽 총질량이 2배인 360 kg이어야 하고, 추는 360 − 45 = 315 kg이에요. 장치봉 6 m 이동에 아버는 반대 방향으로 3 m 움직여요. 아버 틀 무게를 빼먹거나 장치봉 자체 무게를 빠뜨리지 않도록 총질량부터 정리해요.",
      basis: "official-stage-machinery-3 CORE 1-24 단식 총무게 같음 / 복식 아버측 총무게 2배, 이동비 2:1 / 예제(150 kg, 틀 20 kg→130 kg; 복식 300 kg, 틀 40 kg→260 kg)",
    },
    {
      id: "sm3-10", area: "하중 계산", points: 3, showWork: true,
      prompt: "이동 블록을 포함한 총하중 1000 N을 이동 블록에 수직으로 걸린 줄 4가닥이 지지하는 도르래 장치가 있습니다. ① 마찰이 없을 때 당기는 힘, ② 하중을 0.6 m 올릴 때 당겨야 할 줄 길이, ③ 효율 0.8을 적용한 정속 견인력을 구하세요.",
      blanks: [
        { kind: "number", label: "① 이상 견인력", answer: 250, abs: 0.5, unit: "N" },
        { kind: "number", label: "② 당길 줄 길이", answer: 2.4, abs: 0.01, unit: "m" },
        { kind: "number", label: "③ 효율 0.8 견인력", answer: 312.5, abs: 0.5, unit: "N" },
      ],
      explanation: "이동 하중을 수직으로 받치는 줄이 n = 4가닥이면 이상 장력 T = W ÷ n = 250 N이에요. 힘이 1/4로 줄어든 대신 줄은 하중 이동의 4배인 2.4 m를 당겨야 해요. 효율을 넣으면 F = W ÷ (nη) = 1000 ÷ 3.2 = 312.5 N이에요. 도르래 '개수'가 아니라 움직이는 하중을 받치는 줄 수를 세고, 방향만 바꾸는 고정 도르래는 n에 넣지 않아요.",
      basis: "official-stage-machinery-3 CORE 1-22 nT=W, 견인거리 n배, F=W/(nη) / 예제(1200 N·4줄→300 N, 1 m→4 m)",
    },
    {
      id: "sm3-11", area: "하중 계산", points: 4, showWork: true,
      prompt: "길이 5 m 장치봉을 양 끝 두 점으로 매단 단순 지지 모델입니다. 장치봉 자체 무게는 60 N/m로 고르게 퍼져 있고, 왼쪽 끝에서 2 m 위치에 1000 N 장치를 달았습니다. 왼쪽·오른쪽 지지점 반력을 구하세요.",
      blanks: [
        { kind: "number", label: "왼쪽 반력", answer: 750, abs: 1, unit: "N" },
        { kind: "number", label: "오른쪽 반력", answer: 550, abs: 1, unit: "N" },
      ],
      explanation: "자체 무게 합력은 60 × 5 = 300 N이고 가운데(2.5 m)에 작용해요. 왼쪽 점 기준 모멘트: R오른쪽 × 5 = 1000 × 2 + 300 × 2.5 = 2750 → R오른쪽 = 550 N, R왼쪽 = 1300 − 550 = 750 N이에요. 하중이 왼쪽에 가까우니 왼쪽이 더 많이 받아요. 실제 여러 줄로 매단 장치봉은 줄 길이·강성에 따라 분담이 달라서, 이 모델이나 '줄 수로 나누기'로 줄별 하중을 확정하지 않아요.",
      basis: "official-stage-machinery-3 CORE 1-5 등분포 wL·중앙 작용 / 1-6 RB=Wx/L, 자체 무게 포함 예제, 다수 지지점 균등 분담 아님",
    },
    {
      id: "sm3-12", area: "전기·제어", points: 4,
      prompt: "무대기계 컨트롤 판넬을 열었습니다. ①~④의 이름을 고르고, 모터에 과부하 전류가 계속 흐를 때 이를 검출해 접촉기 코일 회로를 끊는 기기의 번호를 고르세요.",
      scene: {
        svg: SCENE_PANEL,
        alt: "판넬 안쪽 판에 위아래 단자와 가운데 손잡이 레버가 있는 기기(①), 위아래 단자 세 쌍과 가운데 작은 창이 있는 사각 기기(②), 그 아래 숫자 표시창과 설정 노브가 있는 작은 기기(③), 맨 아래 단자대가 있다. 문 안쪽에는 노란 테두리의 큰 붉은 버섯 모양 버튼(④)과 기동·정지 버튼이 있다",
        caption: "장면: 컨트롤 판넬",
      },
      blanks: [
        { kind: "choice", label: "①", options: PANEL_PARTS, answer: [0] },
        { kind: "choice", label: "②", options: PANEL_PARTS, answer: [1] },
        { kind: "choice", label: "③", options: PANEL_PARTS, answer: [2] },
        { kind: "choice", label: "④", options: PANEL_PARTS, answer: [3] },
        { kind: "choice", label: "과부하 검출 기기", options: ["①", "②", "③", "④"], answer: [2] },
      ],
      explanation: "①은 주회로를 여닫고 단락·과전류 때 차단하는 배선용 차단기, ②는 코일에 전기가 들어오면 주접점이 닫혀 모터에 전원을 주는 전자접촉기, ③은 모터 전류를 검출해 설정값을 넘는 과전류가 이어지면 접점을 동작시켜 접촉기 코일 회로를 끊는 EOCR, ④는 비상정지 스위치예요. 비상정지를 복귀해도 원인과 사람 위치를 확인한 뒤에 다시 기동해요.",
      basis: "2026 공지 장비(컨트롤 판넬의 점검 및 구성요소)·이전 공지(전자접촉기, EOCR, 배선용 전기부품) / official-stage-machinery-3 CORE 1-36 비상 정지·복귀와 재시작 / official-stage-machinery-2 CORE 1-45 과부하·단락 구별 / 일반 전기 지식(접촉기·EOCR 기능)",
    },
    {
      id: "sm3-13", area: "전기·제어", points: 3, showWork: true,
      prompt: "국내 상용 전원(60 Hz)에 4극 유도전동기를 연결했습니다. 동기속도를 구하고, 실제 회전수가 1746 rpm일 때 슬립을 %로 구하세요.",
      blanks: [
        { kind: "number", label: "동기속도", answer: 1800, abs: 0, unit: "rpm" },
        { kind: "number", label: "슬립", answer: 3, abs: 0.05, unit: "%" },
      ],
      explanation: "ns = 120f ÷ 극수 = 120 × 60 ÷ 4 = 1800 rpm이에요. 슬립 s = (ns − n) ÷ ns = (1800 − 1746) ÷ 1800 = 0.03 = 3%예요. 극수(4)와 극쌍 수(2)를 바꿔 넣으면 속도가 2배 틀려요. 인버터 주파수 명령은 동기속도를 바꾸지만 실제 회전수는 부하와 슬립에 따라 달라져요.",
      basis: "official-stage-machinery-3 CORE 1-34 ns=120f/Np, s=(ns−n)/ns / 예제(50 Hz 4극 1500 rpm, 1440 rpm→4%)",
    },
    {
      id: "sm3-14", area: "안전·도면", points: 3,
      prompt: "무대기계 운전과 정지에 관한 설명입니다. 옳은 것을 모두 고르세요.",
      blanks: [{
        kind: "choice", label: "옳은 것", multi: true,
        options: [
          "비상정지를 복귀했다고 장치가 자동으로 다시 움직이게 하면 안 된다",
          "STO는 구동기의 토크 발생을 막는 기능이며 중력 하중을 붙잡는 브레이크와 다르다",
          "속도 지령이 0이면 하중이 기계적으로 고정된 것이다",
          "로프록은 무게가 크게 어긋난 장치봉을 제동하는 장치다",
          "운전 전에는 이동 범위 안의 사람·장치와 연결 상태를 확인한다",
        ],
        answer: [0, 1, 4],
      }],
      explanation: "복귀는 다시 시작할 수 있는 조건을 회복하는 것이지 재시작 명령이 아니에요. STO는 토크 발생을 막을 뿐 전원 격리나 하중 유지가 아니에요. 속도 지령 0은 명령값일 뿐 실제 정지·브레이크 유지를 증명하지 않아요. 로프록은 균형 상태의 위치를 유지하는 장치예요. 운전 전에는 이동 범위·주변 사람·연결 상태를 그날의 조건으로 확인해요.",
      basis: "official-stage-machinery-3 CORE 1-36 정지·STO·복귀와 재시작·운전 전 확인 / 1-24 로프록",
    },
    {
      id: "sm3-15", area: "안전·도면", points: 3, showWork: true,
      prompt: "① 1:50 평면도에 폭 3.6 m 왜건을 그리면 도면 길이는 몇 mm인가요? ② 객석에서 무대를 바라볼 때 왼쪽에 놓인 장치는 무대 용어로 어느 쪽인가요?",
      blanks: [
        { kind: "number", label: "① 도면 길이", answer: 72, abs: 0.5, unit: "mm" },
        { kind: "choice", label: "② 위치", options: ["무대좌(스테이지 레프트)", "무대우(스테이지 라이트)", "다운스테이지", "업스테이지"], answer: [1] },
      ],
      explanation: "3.6 m = 3600 mm, 3600 ÷ 50 = 72 mm예요. 단위를 먼저 맞추고 축척으로 나눠요. 무대좌·무대우는 객석을 향해 선 배우 기준이라 관객이 보는 좌우와 반대예요. 관객 기준 왼쪽은 배우 기준 오른쪽, 곧 무대우예요.",
      basis: "official-stage-machinery-3 CORE 1-47 축척 도면 길이=실제/n(12 m 1:50→240 mm 예제) / 1-45 무대좌·무대우(배우 관점, 관객과 반대; 관객 왼쪽 → 무대우 예제)",
    },
    {
      id: "sm3-16", area: "하중 계산", points: 3, showWork: true,
      prompt: "수평 바닥 위 왜건이 바닥을 누르는 수직항력이 600 N입니다(다른 수직 힘 없음). 정지 마찰계수 0.35, 운동 마찰계수 0.3일 때 ① 최대 정지 마찰력, ② 수평으로 150 N을 밀었는데 왜건이 움직이지 않을 때의 마찰력, ③ 미끄러지는 동안의 운동 마찰력을 구하세요.",
      blanks: [
        { kind: "number", label: "① 최대 정지 마찰", answer: 210, abs: 0.5, unit: "N" },
        { kind: "number", label: "② 150 N일 때 마찰", answer: 150, abs: 0.5, unit: "N" },
        { kind: "number", label: "③ 운동 마찰", answer: 180, abs: 0.5, unit: "N" },
      ],
      explanation: "최대 정지 마찰은 μsN = 0.35 × 600 = 210 N이에요. 150 N은 210 N보다 작으므로 왜건은 정지하고, 정지 마찰은 미는 힘을 상쇄할 만큼인 150 N만 작용해요. 정지 상태라고 늘 최대값 210 N이 나오는 것은 아니에요. 미끄러지면 운동 계수를 써서 μkN = 0.3 × 600 = 180 N이에요. 계수는 표면 상태에 따라 달라지는 경험값이라 실제 바퀴·브레이크 성능은 해당 장치 조건으로 판단해요.",
      basis: "official-stage-machinery-3 CORE 1-7 0≤fs≤μsN, fk≈μkN, 예제(N 250, μs 0.4→100 N, 70 N 가하면 정지마찰 70 N, μk 0.3→75 N)",
    },
    {
      id: "sm3-17", area: "하중 계산", points: 3, showWork: true,
      prompt: "단면적 80 mm²인 봉에 축방향 인장력 2000 N이 걸립니다. ① 평균 축응력(MPa), ② 원래 길이 500 mm 봉이 0.4 mm 늘어났을 때 변형률(%), ③ 같은 힘에 단면적만 두 배가 되면 평균 응력은 몇 MPa인가요?",
      blanks: [
        { kind: "number", label: "① 평균 응력", answer: 25, abs: 0.05, unit: "MPa" },
        { kind: "number", label: "② 변형률", answer: 0.08, abs: 0.001, unit: "%" },
        { kind: "number", label: "③ 단면 두 배", answer: 12.5, abs: 0.05, unit: "MPa" },
      ],
      explanation: "σ = F ÷ A = 2000 ÷ 80 = 25 N/mm² = 25 MPa예요. 변형률 ε = ΔL ÷ L0 = 0.4 ÷ 500 = 0.0008 = 0.08%로, 늘어난 길이 0.4 mm 자체가 변형률은 아니에요. 단면적이 두 배면 평균 응력은 절반인 12.5 MPa예요. 평균 응력은 구멍·홈 같은 곳의 국부 최대응력과 다르고, 이 계산만으로 실제 봉·로프의 사용하중을 정하지 않아요.",
      basis: "official-stage-machinery-3 CORE 1-8 σ=F/A, ε=ΔL/L0, 예제(1200 N/60 mm²→20 MPa, 600 mm에 1.2 mm→0.2%, 단면 두 배→응력 절반)",
    },
    {
      id: "sm3-18", area: "하중 계산", points: 3, showWork: true,
      prompt: "① 렌치 손잡이를 축에서 0.3 m 떨어진 곳에서 손잡이에 수직으로 120 N으로 누를 때의 모멘트, ② 같은 위치에서 손잡이와 30°를 이루는 방향으로 120 N을 가할 때의 모멘트, ③ 크기 50 N의 우력(두 힘의 작용선 사이 거리 0.4 m)의 모멘트를 구하세요.",
      blanks: [
        { kind: "number", label: "① 수직으로 누를 때", answer: 36, abs: 0.05, unit: "N·m" },
        { kind: "number", label: "② 30° 방향", answer: 18, abs: 0.05, unit: "N·m" },
        { kind: "number", label: "③ 우력 모멘트", answer: 20, abs: 0.05, unit: "N·m" },
      ],
      explanation: "M = F × d⊥ = 120 × 0.3 = 36 N·m예요. 비스듬하면 M = rF sinθ = 0.3 × 120 × sin30° = 18 N·m로 줄어들어요. 힘을 손잡이 방향으로만 밀어 작용선이 축을 지나면 모멘트는 0이에요. 우력은 두 힘을 더하지 않고 한 힘 × 작용선 사이 거리 = 50 × 0.4 = 20 N·m예요. 합력은 0이어도 회전 효과는 남아요.",
      basis: "official-stage-machinery-3 CORE 1-4 M=Fd⊥, M=rF sinθ, 우력 예제(0.4 m×150 N→60, 0.5 m·200 N·30°→50, 80 N·0.3 m→24 N·m)",
    },
    {
      id: "sm3-19", area: "하중 계산", points: 3, showWork: true,
      prompt: "질량 20 kg인 장치를 4 m 들어 올립니다(g = 9.8 m/s²). ① 위치에너지 증가, ② 이 에너지를 8초 동안 전달할 때 평균 유효출력, ③ 효율이 70%일 때 필요한 입력출력을 구하세요.",
      blanks: [
        { kind: "number", label: "① 위치에너지", answer: 784, abs: 0.5, unit: "J" },
        { kind: "number", label: "② 유효출력", answer: 98, abs: 0.5, unit: "W" },
        { kind: "number", label: "③ 입력출력", answer: 140, abs: 0.5, unit: "W" },
      ],
      explanation: "ΔU = mgΔh = 20 × 9.8 × 4 = 784 J예요. 평균 출력은 에너지 ÷ 시간 = 784 ÷ 8 = 98 W예요. 입력은 유효출력을 효율로 나눠 98 ÷ 0.7 = 140 W예요. 효율을 곱하면(68.6 W) 방향이 반대가 돼요. 이 값은 예제에서 정한 경계의 평균값이라 가속·손실을 넣은 실제 모터 정격 선정값이 아니에요.",
      basis: "official-stage-machinery-3 CORE 1-10 ΔU=mgΔh, P=W/Δt, η=Pout/Pin, 예제(10 kg 3 m→294 J, 6초→49 W, 효율 70%→70 W)",
    },
    {
      id: "sm3-20", area: "하중 계산", points: 3, showWork: true,
      prompt: "고정축 외접 평기어에서 구동 기어 20잇수, 피동 기어 60잇수입니다. ① 감속비, ② 입력 1500 rpm일 때 출력 회전수를 구하세요. ③ 20→40→60잇수로 이어진 외접 단순 기어열에서 처음 기어와 마지막 기어의 회전 방향 관계를 고르세요.",
      blanks: [
        { kind: "number", label: "① 감속비", answer: 3, abs: 0.01, unit: "" },
        { kind: "number", label: "② 출력 회전수", answer: 500, abs: 0.5, unit: "rpm" },
        { kind: "choice", label: "③ 처음과 끝 방향", options: ["같은 방향", "반대 방향"], answer: [0] },
      ],
      explanation: "감속비 i = z피동 ÷ z구동 = 60 ÷ 20 = 3, 출력 = 1500 ÷ 3 = 500 rpm이에요. 단순 중간 기어(40잇수)는 최종 속도비에서 상쇄되어 비는 여전히 3이지만, 외접 맞물림이 두 번이라 처음과 끝은 같은 방향으로 돌아요(중간 기어만 반대). 속도비와 회전 방향은 따로 판단해요.",
      basis: "official-stage-machinery-3 CORE 1-13 i=z2/z1=n1/n2, 외접 반대·단순 중간기어 상쇄, 예제(18→54치 1200→400 rpm, 18→36→54 처음·끝 같음)",
    },
    {
      id: "sm3-21", area: "리깅·로프", points: 3, showWork: true,
      prompt: "합성섬유 슬링을 점검합니다. ① 기준길이 5 m가 같은 측정 하중에서 0.1 m 늘어났을 때 연신율(%)을 구하고, ② 옳은 설명을 모두 고르세요.",
      blanks: [
        { kind: "number", label: "① 연신율", answer: 2, abs: 0.01, unit: "%" },
        {
          kind: "choice", label: "② 옳은 것", multi: true,
          options: [
            "라운드슬링 커버 표면이 깨끗하면 하중을 받는 코어 상태와 용량도 확정된다",
            "하중 제거 직후 남은 길이를 곧바로 영구변형으로 단정하지 않고 관찰 시점을 기록한다",
            "나일론·폴리에스터도 UV·열·화학 환경에 따라 성능이 떨어질 수 있다",
            "연신이 작은 재료면 모든 사용 조건에 적합하다",
          ],
          answer: [1, 2],
        },
      ],
      explanation: "연신율 = 0.1 ÷ 5 × 100 = 2%예요. 연신은 같은 하중·기준길이·관찰 시점으로 비교하고, 즉시 회복·시간에 따른 회복·회복 후 남는 잔류 연신을 나눠요. 라운드슬링은 하중을 받는 코어와 보호 커버가 따로라서 커버만 보고 코어를 확정하지 않아요. 연신·파단강도·사용하중은 서로 다른 특성이에요.",
      basis: "official-stage-machinery-3 CORE 1-20 연신 예제(4 m에 0.08 m→2%), 탄성·지연 회복·잔류 연신, 코어와 커버, UV·열·화학 영향",
    },
    {
      id: "sm3-22", area: "리깅·로프", points: 4, showWork: true,
      prompt: "드럼 윈치에서 현재 층의 로프 중심 기준 유효 감김지름이 0.25 m이고 드럼이 24 rpm으로 돕니다(미끄럼 없는 모델). 로프 장력은 800 N입니다. ① 로프 속력, ② 드럼 토크, ③ 기계 출력을 구하고, ④ 속력 식에 넣을 지름을 고르세요.",
      blanks: [
        { kind: "number", label: "① 로프 속력", answer: 0.3142, tolerance: 0.01, unit: "m/s" },
        { kind: "number", label: "② 드럼 토크", answer: 100, abs: 0.5, unit: "N·m" },
        { kind: "number", label: "③ 기계 출력", answer: 251.3, tolerance: 0.01, unit: "W" },
        { kind: "choice", label: "④ 넣을 지름", options: ["드럼 플랜지 외경", "드럼 몸통 지름", "현재 층의 로프 중심 기준 유효 감김지름"], answer: [2] },
      ],
      explanation: "v = πDeff n ÷ 60 = π × 0.25 × 24 ÷ 60 ≈ 0.314 m/s, T = F × Deff ÷ 2 = 800 × 0.125 = 100 N·m, P = Fv ≈ 251.3 W예요. 다층으로 감기면 층마다 유효지름이 바뀌어, 같은 rpm에서는 지름이 커질수록 속력이 늘고 같은 토크에서는 견인력이 줄어요. 모터축 토크를 감속기 관계 없이 바로 장력 식에 넣지 않아요.",
      basis: "official-stage-machinery-3 CORE 1-23 v=πDeff n/60, T=F Deff/2, P=Fv, 예제(0.2 m 30 rpm→0.3142 m/s, 1000 N→100 N·m·314.16 W)",
    },
    {
      id: "sm3-23", area: "하중 계산", points: 4, showWork: true,
      prompt: "유압 피스톤 계산입니다(이상 모델, 같은 높이·비압축성·손실 없음). ① 압력 0.8 MPa가 면적 25 cm² 피스톤에 작용할 때의 힘, ② 면적 25 cm²와 75 cm² 두 피스톤에서 작은 쪽이 6 cm 이동할 때 큰 쪽 이동거리, ③ 게이지압 0.8 MPa, 기준 대기압 0.1 MPa일 때 절대압을 구하세요.",
      blanks: [
        { kind: "number", label: "① 피스톤 힘", answer: 2000, abs: 1, unit: "N" },
        { kind: "number", label: "② 큰 쪽 이동", answer: 2, abs: 0.01, unit: "cm" },
        { kind: "number", label: "③ 절대압", answer: 0.9, abs: 0.001, unit: "MPa" },
      ],
      explanation: "25 cm² = 0.0025 m², 0.8 MPa = 800 000 Pa라서 F = pA = 2000 N이에요. 체적 변화가 같으므로 25 × 6 = 75 × s → s = 2 cm, 힘이 커지는 쪽은 이동이 줄어요. 절대압 = 게이지압 + 기준압 = 0.9 MPa예요. cm²를 m²로 바꾸지 않으면 단위가 틀리고, 로드·마찰·배압이 있으면 실제 힘은 따로 따져요.",
      basis: "official-stage-machinery-3 CORE 1-29 p=F/A, F=pA, A1s1=A2s2, pabs=pgauge+pref, 예제(0.5 MPa·20 cm²→1000 N, 20/40 cm² 4 cm→2 cm, 0.5+0.1→0.6 MPa)",
    },
    {
      id: "sm3-24", area: "전기·제어", points: 3, showWork: true,
      prompt: "공압 계통입니다. ① 절대압 0.15 MPa, 체적 3 L인 닫힌 기체를 온도 일정하게 1 L로 압축하면 절대압은? ② 압력차 0.5 MPa가 유효면적 800 mm²에 걸릴 때 이상 실린더 힘은? ③ 밸브 전기 신호를 끊었을 때의 설명으로 옳은 것을 고르세요.",
      blanks: [
        { kind: "number", label: "① 압축 후 절대압", answer: 0.45, abs: 0.001, unit: "MPa" },
        { kind: "number", label: "② 실린더 힘", answer: 400, abs: 0.5, unit: "N" },
        {
          kind: "choice", label: "③ 신호를 끊으면",
          options: ["압력이 0이 되고 위치도 고정된다", "압력·하중·위치 상태는 신호와 별도로 확인해야 한다", "복동 실린더는 항상 원위치로 돌아간다"],
          answer: [1],
        },
      ],
      explanation: "같은 기체량·등온이면 pV가 일정해서 0.15 × 3 = p × 1 → 0.45 MPa(절대압)예요. 기체 상태식에는 게이지압이 아니라 절대압과 켈빈 온도를 써요. 0.5 MPa = 0.5 N/mm²라서 0.5 × 800 = 400 N이에요. 압축공기는 에너지를 저장하므로 전기 신호를 끊었다고 압력·중력 하중·위치가 안전해졌다고 보지 않아요.",
      basis: "official-stage-machinery-3 CORE 1-31 pV/T=일정(절대압·K), 압력차×유효면적, 예제(0.2 MPa 2 L→1 L 0.4 MPa, 0.4 MPa·1000 mm²→400 N), 신호 제거≠압력0·위치고정",
    },
    {
      id: "sm3-25", area: "전기·제어", points: 4, showWork: true,
      prompt: "직류 저항 회로입니다(옴성 저항 모델). ① 8 Ω 저항에 24 V를 걸 때 전류, ② 그때 전력, ③ 6 Ω과 12 Ω을 병렬로 연결한 등가저항, ④ 그 병렬 회로에 24 V를 걸 때 총전류를 구하세요.",
      blanks: [
        { kind: "number", label: "① 전류", answer: 3, abs: 0.01, unit: "A" },
        { kind: "number", label: "② 전력", answer: 72, abs: 0.1, unit: "W" },
        { kind: "number", label: "③ 병렬 등가저항", answer: 4, abs: 0.01, unit: "Ω" },
        { kind: "number", label: "④ 총전류", answer: 6, abs: 0.01, unit: "A" },
      ],
      explanation: "I = V ÷ R = 24 ÷ 8 = 3 A, P = VI = 24 × 3 = 72 W예요. 병렬은 가지 전압이 같아서 가지 전류가 24 ÷ 6 = 4 A, 24 ÷ 12 = 2 A이고 총 6 A, 등가저항은 24 ÷ 6 = 4 Ω이에요(1/R = 1/6 + 1/12). 직렬이면 같은 전류, 병렬이면 같은 전압이에요. 실제 모터·제어기를 이 저항 모델로 보거나 예제 값을 배선 정격으로 쓰지 않아요.",
      basis: "official-stage-machinery-3 CORE 1-32 V=IR, P=VI, 직렬 같은 전류·병렬 같은 전압, 예제(12 Ω 24 V→2 A 48 W, 6·3 Ω 병렬→2 Ω 12 A)",
    },
    {
      id: "sm3-26", area: "전기·제어", points: 3, showWork: true,
      prompt: "교류 기초입니다. ① 60 Hz의 주기(ms), ② 정현파 실효전압 220 V의 최대전압, ③ 단상 220 V·10 A·역률 0.9일 때 유효전력을 구하고, ④ 역률에 관한 설명으로 옳은 것을 고르세요.",
      blanks: [
        { kind: "number", label: "① 주기", answer: 16.67, abs: 0.02, unit: "ms" },
        { kind: "number", label: "② 최대전압", answer: 311.13, tolerance: 0.005, unit: "V" },
        { kind: "number", label: "③ 유효전력", answer: 1980, abs: 1, unit: "W" },
        { kind: "choice", label: "④ 역률", options: ["역률 0.9는 모터 효율 90%와 같다", "역률은 유효전력 ÷ 피상전력이고 효율과 다른 비다"], answer: [1] },
      ],
      explanation: "T = 1 ÷ f = 1 ÷ 60 ≈ 16.67 ms예요. 정현파에서 최대값 = 실효값 × √2 ≈ 311.1 V이고, 220 V를 최대값으로 읽지 않아요. 피상전력 S = 220 × 10 = 2200 VA, 유효전력 P = S × 0.9 = 1980 W예요. 역률(P/S)과 효율(출력/입력)은 다른 비라서 바꿔 쓰지 않아요. √2 관계는 정현파에만 해당해요.",
      basis: "official-stage-machinery-3 CORE 1-33 T=1/f, Vrms=Vmax/√2, S=VI·PF=P/S, 역률≠효율, 예제(50 Hz 20 ms, 100 V→141.42 V, 100 V·5 A·0.8→400 W)",
    },
    {
      id: "sm3-27", area: "안전·도면", points: 3, showWork: true,
      prompt: "추락·낙하 위험을 검토합니다. ① 질량 3 kg 공구가 5 m 내려오는 이상 모형에서 위치에너지 감소량(g = 9.8)을 구하고, ② 옳은 설명을 모두 고르세요.",
      blanks: [
        { kind: "number", label: "① 위치에너지 감소", answer: 147, abs: 0.5, unit: "J" },
        {
          kind: "choice", label: "② 옳은 것", multi: true,
          options: [
            "높이가 2 m 미만이면 발판 끝이나 개구부가 있어도 추락 방호를 검토할 필요가 없다",
            "개구부에 덮개가 놓여 있어도 움직이거나 뒤집힐 수 있으면 방호가 끝난 것이 아니다",
            "위에서 작업하고 아래로 사람이 지나가면 위 작업자의 보호구만으로 아래 위험이 해결되지 않는다",
            "147 J라는 값은 그 공구가 바닥에 주는 충격력이 147 N이라는 뜻이다",
          ],
          answer: [1, 2],
        },
      ],
      explanation: "mgh = 3 × 9.8 × 5 = 147 J예요. 이는 에너지이고 충격력은 멈추는 거리·시간·변형에 따라 달라서 N으로 바꾸지 않아요. 특정 높이 기준을 모든 추락 위험의 경계로 넓히지 않고, 덮개는 이탈·뒤집힘 방지와 표시까지 확인해요. 사람의 추락과 물체의 낙하는 다른 위험이라 위·아래 동선을 함께 봐요.",
      basis: "official-stage-machinery-3 CORE 1-41 사람의 추락·물체 낙하 구별, 2 m 미만도 실제 위험 판단, 덮개 이탈 방지, 상·하부 동시 작업, mgh 예제(2 kg 2 m→39.2 J, 충격력 아님)",
    },
    {
      id: "sm3-28", area: "안전·도면", points: 3,
      prompt: "무대기계를 정지시키고 전원을 차단한 뒤 잠금장치와 표지를 달았습니다. ① 전원을 끊은 뒤에도 남아 있을 수 있는 에너지를 2가지 쓰고, ② 수동 취급(운반)에 관한 설명으로 옳은 것을 고르세요.",
      blanks: [
        { kind: "list", label: "① 남을 수 있는 에너지", count: 2, options: [["중력", "중력 에너지", "중력 하중", "매달린 하중", "위치에너지"], ["압력", "유압", "공압", "압축공기", "유압 압력", "공기 압력"], ["전기", "잔류 전기", "잔류 전하", "저장된 전기"]] },
        {
          kind: "choice", label: "② 수동 취급",
          options: ["무게가 같으면 작은 상자와 긴 장치판의 운반 위험은 같다", "하중의 형태·무게중심·자세·거리·통로 조건을 함께 본다", "보호장갑을 끼면 날카로운 장치의 위험이 모두 없어진다"],
          answer: [1],
        },
      ],
      explanation: "잠금·표지는 오조작으로 다시 움직이는 것을 막고 상태를 알리는 관리예요. 전원이 끊겨도 매달린 하중의 중력, 유압·공압의 압력, 전기 같은 저장·외부 에너지가 남을 수 있어 각각 확인해요. 수동 취급은 무게 하나가 아니라 형태·잡는 위치·자세·거리·바닥과 통로를 함께 보고, 보호구는 남은 위험에 맞춰 더하는 대책이에요.",
      basis: "official-stage-machinery-3 CORE 1-43 잠금·표지 목적, 잔류·외부 에너지(중력·압력·전기), 하중·작업·사람·환경, 같은 kg≠같은 위험, 보호구 단독 대책 아님",
    },
    {
      id: "sm3-29", area: "안전·도면", points: 3, showWork: true,
      prompt: "위험성평가를 연습합니다. ① 가상의 3점 척도(가능성 × 피해)에서 가능성 2, 피해 3이면 위험 점수는? ② 위험성평가의 흐름을 바른 순서로 고르세요. ③ 장치 무게는 그대로인데 전환 경로가 바뀌었을 때의 판단을 고르세요.",
      blanks: [
        { kind: "number", label: "① 위험 점수", answer: 6, abs: 0, unit: "" },
        {
          kind: "choice", label: "② 흐름",
          options: ["위험요인 찾기 → 가능성·피해 판단 → 대책 실행 → 잔여 위험 확인", "대책 실행 → 위험요인 찾기 → 점수 기록 → 종료", "점수 낮춰 적기 → 보호구 지급 → 종료"],
          answer: [0],
        },
        {
          kind: "choice", label: "③ 경로가 바뀌면",
          options: ["무게가 같으니 이전 평가를 그대로 쓴다", "사람·고정 구조·다른 작업과의 간섭을 다시 확인한다"],
          answer: [1],
        },
      ],
      explanation: "가상 척도에서 2 × 3 = 6이에요. 이 점수는 교육용 모형이지 법정 통일 점수나 합격선이 아니에요. 위험요인을 찾고 가능성·피해를 판단한 뒤 대책을 실행하고 남은 위험을 현장에서 확인해요. 문서에서 점수를 낮춰 적는 것만으로 위험이 줄지 않아요. 하중이 같아도 경로·동시 작업·사람이 바뀌면 이전 판단의 조건을 다시 대조해요.",
      basis: "official-stage-machinery-3 CORE 1-44 위험요인→판단→대책 실행→잔여 위험, 가상 3점 척도 예제(3×3=9, 법정 기준 아님), 변경 관리(중량 불변≠위험 불변)",
    },
    {
      id: "sm3-30", area: "안전·도면", points: 3, showWork: true,
      prompt: "① 커튼 캐리어가 트랙을 따라 4.5 m를 일정한 0.3 m/s로 움직이는 이상 이동시간을 구하세요(가감속 제외). ② 측면을 가리는 세로 막과 ③ 상부를 가리는 가로 막의 이름을 고르세요.",
      blanks: [
        { kind: "number", label: "① 이동시간", answer: 15, abs: 0.05, unit: "초" },
        { kind: "choice", label: "② 측면 세로 막", options: ["레그", "보더", "스크림"], answer: [0] },
        { kind: "choice", label: "③ 상부 가로 막", options: ["레그", "보더", "스크림"], answer: [1] },
      ],
      explanation: "t = 거리 ÷ 속력 = 4.5 ÷ 0.3 = 15초예요. 실제로는 기동·감속·겹침 조건이 따로 있어요. 레그는 옆, 보더는 위를 가려서 관객 시선 밖 공간을 정리해요. 스크림은 빛 조건에 따라 보이는 효과가 달라지는 원단이고, 일반 무대막을 법정 방화막과 같은 것으로 보지 않아요.",
      basis: "official-stage-machinery-3 CORE 1-28 레그·보더·스크림, 무대막≠방화막, 예제(캐리어 3 m 0.25 m/s→12초)",
    },
  ],
};
