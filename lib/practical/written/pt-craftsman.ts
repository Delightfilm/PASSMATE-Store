import type { WrittenSet } from "../written-types";

/**
 * 침투비파괴검사기능사 실기 판독 연습 (과목: 침투비파괴검사 실무, 작업형 100점, 시험시간 30분)
 * 근거: 공개 실기문제(침투탐상작업, KS B 0816 VC-S 방법 지정, 시험시간 30분, 수험자 유의사항·실격 사항)와
 *       passmate-store-pdf/_production/jobs/bq/draft 원고(CORE·SHEET·CHECK·CONTENT_REVIEW, 사실 검수 완료본).
 * 실제 시험은 시험편을 직접 탐상해 답안지를 쓰는 작업형이므로, 이 세트는 그 과정의 판단(방법 기호·공정 순서·
 * 제거와 현상의 잘못·지시 분류·위치 기록·거짓 지시·대비시험편·관찰 조건)을 그림으로 연습하게 만든 것이다.
 * 장면은 모두 PASSMATE가 직접 그린 SVG이며 공개 문제 문장·KS 표·도해를 옮기지 않았다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const OPEN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>`;
const BG = `<rect width="640" height="400" fill="#ffffff"/><rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>`;
/** 염색 침투액(적색) 지시 */
const DYE = "#dc2626";

/** 모눈: 왼쪽 위 (x0, y0), 가로 nx칸·세로 ny칸, 한 칸 step px, major칸마다 진한 선 */
function grid(x0: number, y0: number, nx: number, ny: number, step: number, major: number) {
  let s = `<rect x="${x0}" y="${y0}" width="${nx * step}" height="${ny * step}" fill="#ffffff"/>`;
  for (let i = 0; i <= nx; i++) {
    const x = x0 + i * step;
    const m = i % major === 0;
    s += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + ny * step}" stroke="${m ? "#94a3b8" : "#e2e8f0"}" stroke-width="${m ? 1.5 : 1}"/>`;
  }
  for (let j = 0; j <= ny; j++) {
    const y = y0 + j * step;
    const m = j % major === 0;
    s += `<line x1="${x0}" y1="${y}" x2="${x0 + nx * step}" y2="${y}" stroke="${m ? "#94a3b8" : "#e2e8f0"}" stroke-width="${m ? 1.5 : 1}"/>`;
  }
  return s + `<rect x="${x0}" y="${y0}" width="${nx * step}" height="${ny * step}" fill="none" stroke="#1e3a5f" stroke-width="2"/>`;
}

/** 모눈 위 지시: 모눈 원점 (x0, y0), 한 칸 step px, 왼쪽 위 (xm, ym) mm, 가로 wm·세로 hm mm. 양 끝이 둥근 막대 */
function indication(x0: number, y0: number, step: number, xm: number, ym: number, wm: number, hm: number) {
  const w = wm * step;
  const h = hm * step;
  return `<rect x="${x0 + xm * step}" y="${y0 + ym * step}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}" fill="${DYE}" fill-opacity="0.85"/>`;
}

/** 흰 바탕 이름표 (중립 기호) */
function tag(x: number, y: number, t: string) {
  return `<rect x="${x - 12}" y="${y - 17}" width="24" height="23" rx="5" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/><text x="${x}" y="${y}" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">${t}</text>`;
}

/** 스프레이 캔(측면 분사): 몸통 왼쪽 위 (x, y), 분사 버튼 색 cap, 분무 입자 색 mist */
function sprayCan(x: number, y: number, cap: string, mist: string) {
  let s = `<rect x="${x}" y="${y}" width="24" height="48" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>`;
  s += `<rect x="${x + 4}" y="${y - 10}" width="16" height="10" rx="2" fill="${cap}" stroke="#1e3a5f" stroke-width="2"/>`;
  s += `<rect x="${x + 20}" y="${y - 8}" width="6" height="5" fill="#1e3a5f"/>`;
  for (let k = 1; k <= 9; k++) {
    const t = k / 9;
    const bx = x + 30 + 70 * t;
    const by = y - 6 + 52 * t;
    const sp = 3 + 9 * t;
    s += `<circle cx="${bx.toFixed(1)}" cy="${(by - sp).toFixed(1)}" r="2.6" fill="${mist}"/><circle cx="${(bx + 3).toFixed(1)}" cy="${(by + sp).toFixed(1)}" r="2.6" fill="${mist}"/>`;
  }
  return s;
}

/** 공정 카드 (180×155): 왼쪽 위 (x, y), 기호, 그림 */
function card(x: number, y: number, letter: string, body: string) {
  return `<g transform="translate(${x} ${y})"><rect width="180" height="155" rx="12" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><circle cx="22" cy="22" r="14" fill="#1e3a5f"/><text x="22" y="28" font-size="16" font-weight="700" fill="#ffffff" text-anchor="middle">${letter}</text>${body}</g>`;
}
const PLATE = (fill: string) => `<rect x="40" y="108" width="120" height="30" rx="4" fill="${fill}" stroke="#1e3a5f" stroke-width="2"/>`;
const GLOVE_PAPER = (smear: string) =>
  `<rect x="92" y="70" width="60" height="36" rx="12" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/><rect x="100" y="84" width="46" height="20" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/><rect x="104" y="96" width="38" height="5" rx="2" fill="${smear}"/>`;
const ARROW_LEFT = `<path d="M150 58 L108 58" stroke="#2563eb" stroke-width="3"/><path d="M108 52 L98 58 L108 64 Z" fill="#2563eb"/>`;

/* ───────────── 장면 ───────────── */

/** 01 탐상 방법 기호 카드 */
const SCENE_CODE = `${OPEN}${BG}
<text x="40" y="56" font-size="20" font-weight="700" fill="#1e3a5f">탐상 방법 기호</text>
<rect x="90" y="84" width="460" height="152" rx="14" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<text x="200" y="194" font-size="84" font-weight="700" fill="#1e3a5f" text-anchor="middle">V</text>
<text x="292" y="194" font-size="84" font-weight="700" fill="#1e3a5f" text-anchor="middle">C</text>
<rect x="352" y="152" width="34" height="9" rx="3" fill="#1e3a5f"/>
<text x="448" y="194" font-size="84" font-weight="700" fill="#2563eb" text-anchor="middle">S</text>
<line x1="200" y1="212" x2="200" y2="262" stroke="#94a3b8" stroke-width="2"/>
<line x1="292" y1="212" x2="292" y2="262" stroke="#94a3b8" stroke-width="2"/>
<line x1="448" y1="212" x2="448" y2="262" stroke="#94a3b8" stroke-width="2"/>
<circle cx="200" cy="286" r="22" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/><text x="200" y="295" font-size="24" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<circle cx="292" cy="286" r="22" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/><text x="292" y="295" font-size="24" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<circle cx="448" cy="286" r="22" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/><text x="448" y="295" font-size="24" font-weight="700" fill="#1e3a5f" text-anchor="middle">③</text>
<rect x="160" y="326" width="320" height="38" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
<rect x="176" y="338" width="60" height="14" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="250" y="351" font-size="15" fill="#1e3a5f">시험편 1조 · 탐상 후 답안지 작성</text>
</svg>`;

/** 02 공정 카드 A~F (A 현상, B 전처리, C 관찰, D 제거, E 후처리, F 침투) */
const CARD_A = card(30, 40, "A",
  PLATE("#ffffff") +
  `<circle cx="62" cy="118" r="1.6" fill="#94a3b8"/><circle cx="90" cy="128" r="1.6" fill="#94a3b8"/><circle cx="120" cy="116" r="1.6" fill="#94a3b8"/><circle cx="146" cy="128" r="1.6" fill="#94a3b8"/>` +
  sprayCan(22, 46, "#ffffff", "#94a3b8"));
const CARD_B = card(230, 40, "B",
  PLATE("#e2e8f0") +
  `<ellipse cx="70" cy="121" rx="11" ry="5" fill="#475569" fill-opacity="0.55"/><ellipse cx="106" cy="127" rx="13" ry="5" fill="#475569" fill-opacity="0.55"/><ellipse cx="140" cy="117" rx="9" ry="4" fill="#475569" fill-opacity="0.55"/>` +
  sprayCan(22, 46, "#60a5fa", "#60a5fa"));
const CARD_C = card(430, 40, "C",
  PLATE("#ffffff") +
  `<polyline points="58,118 84,125 104,120 128,129 146,126" fill="none" stroke="${DYE}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M40 62 Q66 38 92 62 Q66 86 40 62 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><circle cx="66" cy="62" r="9" fill="#2563eb"/><circle cx="66" cy="62" r="3.5" fill="#1e3a5f"/>` +
  `<circle cx="128" cy="62" r="19" fill="#dbeafe" fill-opacity="0.6" stroke="#1e3a5f" stroke-width="3"/><line x1="141" y1="76" x2="158" y2="94" stroke="#1e3a5f" stroke-width="6" stroke-linecap="round"/>`);
const CARD_D = card(30, 215, "D",
  `<rect x="40" y="108" width="120" height="30" rx="4" fill="#fee2e2" stroke="#1e3a5f" stroke-width="2"/><rect x="41" y="109" width="54" height="28" rx="3" fill="${DYE}" fill-opacity="0.85"/>` +
  GLOVE_PAPER(DYE) + ARROW_LEFT);
const CARD_E = card(230, 215, "E",
  `<rect x="40" y="108" width="120" height="30" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><rect x="41" y="109" width="60" height="28" rx="3" fill="#e2e8f0"/>` +
  `<line x1="54" y1="132" x2="64" y2="114" stroke="#ffffff" stroke-width="3"/><line x1="70" y1="132" x2="80" y2="114" stroke="#ffffff" stroke-width="3"/>` +
  `<polyline points="110,120 128,126 146,122" fill="none" stroke="${DYE}" stroke-width="2.5" stroke-opacity="0.8"/>` +
  GLOVE_PAPER("#cbd5e1") + ARROW_LEFT);
const CARD_F = card(430, 215, "F",
  `<rect x="40" y="108" width="120" height="30" rx="4" fill="${DYE}" fill-opacity="0.85" stroke="#1e3a5f" stroke-width="2"/>` +
  sprayCan(22, 46, DYE, DYE));
const SCENE_STEPS = `${OPEN}${BG}${CARD_A}${CARD_B}${CARD_C}${CARD_D}${CARD_E}${CARD_F}</svg>`;

/** 03 제거처리 작업대 (위험 3: 세척제 직접 분사, 열풍 가열, 불꽃) */
let mist03 = "";
for (let k = 1; k <= 10; k++) {
  const t = k / 10;
  const bx = 130 + 105 * t;
  const by = 100 + 40 * t;
  const sp = 3 + 22 * t;
  mist03 += `<circle cx="${bx.toFixed(1)}" cy="${(by - sp).toFixed(1)}" r="3" fill="#60a5fa"/><circle cx="${(bx + 4).toFixed(1)}" cy="${by.toFixed(1)}" r="3" fill="#60a5fa"/><circle cx="${(bx + 2).toFixed(1)}" cy="${(by + sp).toFixed(1)}" r="3" fill="#60a5fa"/>`;
}
const SCENE_REMOVAL = `${OPEN}${BG}
<path d="M16 300 H624 V370 Q624 384 610 384 H30 Q16 384 16 370 Z" fill="#e2e8f0"/>
<line x1="16" y1="300" x2="624" y2="300" stroke="#94a3b8" stroke-width="2"/>
<path d="M300 265 L340 265 L350 300 L290 300 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="230" y="100" width="180" height="165" rx="6" fill="#fee2e2" stroke="#1e3a5f" stroke-width="2"/>
<rect x="232" y="102" width="98" height="161" rx="4" fill="${DYE}" fill-opacity="0.82"/>
<path d="M250 132 q4 20 -2 40 t2 50" fill="none" stroke="#bfdbfe" stroke-width="5" stroke-linecap="round"/>
<path d="M272 128 q-4 24 2 44 t-2 60" fill="none" stroke="#bfdbfe" stroke-width="5" stroke-linecap="round"/>
<path d="M294 136 q4 18 -2 36 t2 44" fill="none" stroke="#bfdbfe" stroke-width="5" stroke-linecap="round"/>
<rect x="340" y="196" width="60" height="44" rx="13" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="348" y="210" width="50" height="26" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M360 180 L392 180" stroke="#2563eb" stroke-width="3"/><path d="M360 174 L350 180 L360 186 Z" fill="#2563eb"/>
<rect x="98" y="106" width="30" height="80" rx="8" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="104" y="92" width="18" height="14" rx="2" fill="#60a5fa" stroke="#1e3a5f" stroke-width="2"/>
<rect x="122" y="95" width="7" height="6" fill="#1e3a5f"/>
<rect x="84" y="146" width="56" height="34" rx="12" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
${mist03}
<rect x="488" y="116" width="112" height="40" rx="14" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="452" y="124" width="38" height="24" rx="4" fill="#64748b" stroke="#1e3a5f" stroke-width="2"/>
<rect x="548" y="150" width="26" height="66" rx="8" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<path d="M561 216 C561 248 600 244 608 270" fill="none" stroke="#1e3a5f" stroke-width="3"/>
<path d="M448 128 q-6 -6 -12 0 t-12 0 t-10 0" fill="none" stroke="${DYE}" stroke-width="2.5"/>
<path d="M448 137 q-6 -6 -12 0 t-12 0 t-10 0" fill="none" stroke="${DYE}" stroke-width="2.5"/>
<path d="M448 146 q-6 -6 -12 0 t-12 0 t-10 0" fill="none" stroke="${DYE}" stroke-width="2.5"/>
<rect x="38" y="255" width="34" height="45" rx="6" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="49" y="238" width="12" height="17" fill="#64748b" stroke="#1e3a5f" stroke-width="2"/>
<path d="M55 236 C42 222 49 206 55 192 C61 206 68 222 55 236 Z" fill="${DYE}"/>
<path d="M55 232 C50 224 52 216 55 208 C58 216 60 224 55 232 Z" fill="#f59e0b"/>
<rect x="440" y="290" width="90" height="10" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="444" y="280" width="90" height="10" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="440" y="270" width="90" height="10" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="578" y="240" width="28" height="60" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="584" y="228" width="16" height="12" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<text x="34" y="46" font-size="16" font-weight="700" fill="#1e3a5f">제거처리 작업대</text>
</svg>`;

/** 04 현상층 비교 ① 얇고 균일 ② 두껍게 뭉침·흘러내림 ③ 얼룩져 바탕 노출 */
let lumps = "";
const lumpPts: [number, number, number][] = [
  [262, 112, 18], [300, 104, 16], [344, 116, 20], [380, 108, 15], [270, 158, 20], [318, 150, 17], [362, 164, 19],
  [256, 210, 16], [300, 200, 21], [348, 214, 18], [384, 198, 14], [276, 256, 19], [322, 262, 17], [368, 250, 20],
];
for (const [cx, cy, r] of lumpPts) lumps += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>`;
const SCENE_DEVELOPER = `${OPEN}${BG}
<rect x="40" y="90" width="160" height="200" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="66" cy="120" r="1.5" fill="#cbd5e1"/><circle cx="150" cy="112" r="1.5" fill="#cbd5e1"/><circle cx="96" cy="250" r="1.5" fill="#cbd5e1"/><circle cx="170" cy="230" r="1.5" fill="#cbd5e1"/><circle cx="70" cy="200" r="1.5" fill="#cbd5e1"/>
<polyline points="76,140 98,158 112,154 132,178 150,186 162,214" fill="none" stroke="${DYE}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="240" y="90" width="160" height="200" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
${lumps}
<path d="M266 290 q2 14 -2 22 q8 4 8 -4 q-2 -10 2 -18 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
<path d="M330 290 q3 18 -2 28 q9 4 9 -5 q-2 -12 2 -23 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
<path d="M372 290 q2 10 -1 16 q7 3 7 -3 q-1 -7 1 -13 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
<rect x="440" y="90" width="160" height="200" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="482" cy="128" rx="34" ry="24" fill="#ffffff"/>
<ellipse cx="560" cy="150" rx="30" ry="34" fill="#ffffff"/>
<ellipse cx="500" cy="232" rx="42" ry="30" fill="#ffffff"/>
<ellipse cx="572" cy="262" rx="20" ry="16" fill="#ffffff"/>
<polyline points="476,140 498,158 512,154" fill="none" stroke="${DYE}" stroke-width="3.5" stroke-linecap="round"/>
<polyline points="512,154 532,178 550,186" fill="none" stroke="${DYE}" stroke-width="3" stroke-opacity="0.3" stroke-linecap="round"/>
<polyline points="550,186 562,214" fill="none" stroke="${DYE}" stroke-width="3.5" stroke-linecap="round"/>
<rect x="440" y="90" width="160" height="200" rx="6" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<text x="120" y="348" font-size="26" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<text x="320" y="348" font-size="26" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<text x="520" y="348" font-size="26" font-weight="700" fill="#1e3a5f" text-anchor="middle">③</text>
<text x="34" y="62" font-size="16" font-weight="700" fill="#1e3a5f">현상 처리 후의 시험편</text>
</svg>`;

/** 05 모눈 지시 분류: 원점 (40, 80), 1칸 = 20 px = 1 mm. A 8×2 mm, B 5×2 mm, C 2×6 mm(세로) */
const G5 = { x0: 40, y0: 80, step: 20 };
const SCENE_SHAPES = `${OPEN}${BG}
<text x="40" y="60" font-size="16" font-weight="700" fill="#1e3a5f">확대 모눈 (균열 아님으로 확인된 지시)</text>
<text x="600" y="60" font-size="15" fill="#1e3a5f" text-anchor="end">1눈금 = 1 mm</text>
${grid(G5.x0, G5.y0, 28, 13, G5.step, 5)}
${indication(G5.x0, G5.y0, G5.step, 2, 2, 8, 2)}
${indication(G5.x0, G5.y0, G5.step, 14, 3, 5, 2)}
${indication(G5.x0, G5.y0, G5.step, 20, 6, 2, 6)}
${tag(160, 112, "A")}
${tag(370, 132, "B")}
${tag(508, 268, "C")}
</svg>`;

/** 06 일렬 지시: 원점 (40, 140), 1칸 = 16 px = 1 mm. A 4~8 mm, B 10~15 mm, C 20~23 mm, 폭 1 mm */
const G6 = { x0: 40, y0: 140, step: 16 };
let ruler6 = "";
for (let i = 0; i <= 35; i += 5) ruler6 += `<text x="${G6.x0 + i * G6.step}" y="${G6.y0 + 8 * G6.step + 22}" font-size="13" fill="#1e3a5f" text-anchor="middle">${i}</text>`;
const SCENE_LINE = `${OPEN}${BG}
<text x="40" y="70" font-size="16" font-weight="700" fill="#1e3a5f">거의 같은 직선 위의 지시 (모두 균열 아님)</text>
<text x="600" y="122" font-size="15" fill="#1e3a5f" text-anchor="end">1눈금 = 1 mm</text>
${grid(G6.x0, G6.y0, 35, 8, G6.step, 5)}
${indication(G6.x0, G6.y0, G6.step, 4, 3.5, 4, 1)}
${indication(G6.x0, G6.y0, G6.step, 10, 3.5, 5, 1)}
${indication(G6.x0, G6.y0, G6.step, 20, 3.5, 3, 1)}
${tag(136, 186, "A")}
${tag(240, 186, "B")}
${tag(384, 186, "C")}
${ruler6}
<text x="600" y="312" font-size="13" fill="#1e3a5f" text-anchor="end">(mm)</text>
</svg>`;

/** 07 기준점과 지시 위치: 시험편 x 60~600 = 0~135 mm (4 px/mm). 지시 25~35 mm(아래), 45~60 mm(비드 위), 90~93 mm(위) */
const MM7 = 4;
let ruler7 = `<line x1="60" y1="112" x2="600" y2="112" stroke="#1e3a5f" stroke-width="2"/>`;
for (let mm = 0; mm <= 135; mm += 5) {
  const x = 60 + mm * MM7;
  const big = mm % 10 === 0;
  ruler7 += `<line x1="${x}" y1="${big ? 100 : 105}" x2="${x}" y2="112" stroke="#1e3a5f" stroke-width="${big ? 2 : 1.5}"/>`;
  if (mm % 20 === 0) ruler7 += `<text x="${x}" y="94" font-size="13" fill="#1e3a5f" text-anchor="middle">${mm}</text>`;
}
let ripples7 = "";
for (let x = 70; x < 600; x += 18) ripples7 += `<path d="M${x} 202 q8 13 0 26" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`;
const SCENE_POSITION = `${OPEN}${BG}
${ruler7}
<text x="600" y="62" font-size="13" fill="#1e3a5f" text-anchor="end">눈금 단위 mm</text>
<rect x="60" y="130" width="540" height="170" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="60" y="200" width="540" height="30" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
${ripples7}
<rect x="${60 + 25 * MM7}" y="258" width="${10 * MM7}" height="${2 * MM7}" rx="4" fill="${DYE}" fill-opacity="0.85"/>
<rect x="${60 + 45 * MM7}" y="211" width="${15 * MM7}" height="${2 * MM7}" rx="4" fill="${DYE}" fill-opacity="0.85"/>
<circle cx="${60 + 91.5 * MM7}" cy="162" r="${1.5 * MM7}" fill="${DYE}" fill-opacity="0.85"/>
<line x1="60" y1="124" x2="60" y2="306" stroke="#2563eb" stroke-width="5"/>
<path d="M60 312 L52 326 L68 326 Z" fill="#2563eb"/>
<text x="76" y="344" font-size="15" font-weight="700" fill="#2563eb">기준점(감독위원 지정)</text>
<text x="600" y="344" font-size="13" fill="#1e3a5f" text-anchor="end">회색 띠: 용접 비드</text>
</svg>`;

/** 08 거짓 지시 (지문 얼룩·보풀 섬유) */
const SCENE_FALSE = `${OPEN}${BG}
<rect x="30" y="66" width="580" height="306" rx="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
<rect x="150" y="90" width="340" height="210" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="240,165 262,175 281,170 300,186 322,190 338,204" fill="none" stroke="${DYE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="185" cy="270" rx="18" ry="22" fill="none" stroke="${DYE}" stroke-opacity="0.55" stroke-width="2"/>
<ellipse cx="185" cy="270" rx="13" ry="16" fill="none" stroke="${DYE}" stroke-opacity="0.55" stroke-width="2"/>
<ellipse cx="185" cy="270" rx="8" ry="10" fill="none" stroke="${DYE}" stroke-opacity="0.55" stroke-width="2"/>
<ellipse cx="185" cy="270" rx="3" ry="4" fill="none" stroke="${DYE}" stroke-opacity="0.55" stroke-width="2"/>
<path d="M424 112 q6 -6 12 0 t12 0" fill="none" stroke="${DYE}" stroke-opacity="0.6" stroke-width="1.8"/>
<path d="M428 124 q5 6 10 0 t10 0 t10 0" fill="none" stroke="${DYE}" stroke-opacity="0.6" stroke-width="1.8"/>
<path d="M420 136 q6 -5 12 0 t12 0" fill="none" stroke="${DYE}" stroke-opacity="0.6" stroke-width="1.8"/>
<path d="M440 140 q4 5 8 0 t8 0" fill="none" stroke="${DYE}" stroke-opacity="0.6" stroke-width="1.8"/>
<path d="M512 88 q22 -12 44 -2 q28 6 46 -4 q6 26 -10 44 q-30 12 -60 4 q-24 -8 -20 -42 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M530 102 q20 -6 40 4 q10 12 -6 20 q-22 4 -34 -8 Z" fill="${DYE}" fill-opacity="0.65"/>
<rect x="56" y="326" width="56" height="44" rx="12" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="58" y="300" width="10" height="30" rx="5" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="71" y="294" width="10" height="36" rx="5" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="84" y="294" width="10" height="36" rx="5" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="97" y="300" width="10" height="30" rx="5" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="58" y="300" width="10" height="9" rx="4" fill="${DYE}" fill-opacity="0.75"/>
<rect x="71" y="294" width="10" height="9" rx="4" fill="${DYE}" fill-opacity="0.75"/>
<rect x="84" y="294" width="10" height="9" rx="4" fill="${DYE}" fill-opacity="0.75"/>
<text x="34" y="46" font-size="16" font-weight="700" fill="#1e3a5f">현상 후 관찰 중인 시험편</text>
</svg>`;

/** 09 대비시험편 두 가지 */
const SCENE_REFERENCE = `${OPEN}${BG}
<text x="180" y="98" font-size="24" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<rect x="70" y="114" width="220" height="132" rx="4" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="92,140 118,152 136,146 160,166 182,158" fill="none" stroke="${DYE}" stroke-width="2"/>
<polyline points="118,152 112,182 130,206 124,232" fill="none" stroke="${DYE}" stroke-width="2"/>
<polyline points="160,166 166,196 190,210 214,204" fill="none" stroke="${DYE}" stroke-width="2"/>
<polyline points="196,132 214,150 240,146 262,164 272,190" fill="none" stroke="${DYE}" stroke-width="2"/>
<polyline points="240,146 236,176 254,206 248,234" fill="none" stroke="${DYE}" stroke-width="2"/>
<polyline points="130,206 160,222 190,210" fill="none" stroke="${DYE}" stroke-width="2"/>
<text x="180" y="280" font-size="16" fill="#1e3a5f" text-anchor="middle">재질: 알루미늄 합금</text>
<text x="470" y="98" font-size="24" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<rect x="360" y="136" width="220" height="46" rx="3" fill="#fcd34d" fill-opacity="0.55" stroke="#1e3a5f" stroke-width="2"/>
<rect x="361" y="137" width="218" height="8" fill="#e2e8f0"/>
<line x1="386" y1="137" x2="386" y2="152" stroke="${DYE}" stroke-width="2"/>
<line x1="408" y1="137" x2="408" y2="149" stroke="${DYE}" stroke-width="2"/>
<line x1="430" y1="137" x2="430" y2="154" stroke="${DYE}" stroke-width="2"/>
<line x1="452" y1="137" x2="452" y2="150" stroke="${DYE}" stroke-width="2"/>
<line x1="474" y1="137" x2="474" y2="153" stroke="${DYE}" stroke-width="2"/>
<line x1="496" y1="137" x2="496" y2="149" stroke="${DYE}" stroke-width="2"/>
<line x1="518" y1="137" x2="518" y2="152" stroke="${DYE}" stroke-width="2"/>
<line x1="540" y1="137" x2="540" y2="150" stroke="${DYE}" stroke-width="2"/>
<line x1="562" y1="137" x2="562" y2="153" stroke="${DYE}" stroke-width="2"/>
<rect x="400" y="208" width="140" height="44" fill="#fcd34d" fill-opacity="0.55" stroke="#1e3a5f" stroke-width="2"/>
<rect x="401" y="209" width="138" height="10" fill="#e2e8f0"/>
<line x1="400" y1="219" x2="540" y2="219" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M452 209 L455 219 L458 209 Z" fill="#1e3a5f"/><path d="M490 209 L493 219 L496 209 Z" fill="#1e3a5f"/>
<text x="548" y="218" font-size="13" fill="#1e3a5f">도금층</text>
<text x="548" y="244" font-size="13" fill="#1e3a5f">바탕</text>
<text x="400" y="200" font-size="12" fill="#1e3a5f">단면 확대</text>
<text x="470" y="280" font-size="16" fill="#1e3a5f" text-anchor="middle">재질: 황동계 바탕 + 도금</text>
<text x="34" y="46" font-size="16" font-weight="700" fill="#1e3a5f">대비시험편 두 종류</text>
</svg>`;

/** 10 측정기 두 가지 */
const METER = (x: number, unit: string, head: string, size: number) =>
  `<circle cx="${x + 70}" cy="104" r="20" fill="${head}" stroke="#1e3a5f" stroke-width="2"/><rect x="${x + 62}" y="120" width="16" height="12" fill="#94a3b8"/>` +
  `<rect x="${x}" y="130" width="140" height="180" rx="18" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>` +
  `<rect x="${x + 16}" y="150" width="108" height="58" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>` +
  `<text x="${x + 46}" y="188" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">- - -</text>` +
  `<text x="${x + 116}" y="200" font-size="${size}" fill="#1e3a5f" text-anchor="end">${unit}</text>` +
  `<circle cx="${x + 46}" cy="250" r="12" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><circle cx="${x + 94}" cy="250" r="12" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>`;
const SCENE_METERS = `${OPEN}${BG}
${METER(110, "lx", "#ffffff", 18)}
${METER(390, "μW/cm²", "#1e3a5f", 13)}
<text x="180" y="350" font-size="26" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<text x="460" y="350" font-size="26" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<text x="34" y="46" font-size="16" font-weight="700" fill="#1e3a5f">관찰 조건 측정기</text>
</svg>`;

/** 11 시험체 단면: 표면 열린 균열(x≈150), 내부 기공(280,235), 표면 열린 구멍(380), 표면 아래 개재물(490,182) */
let hatch11 = "";
for (let x = -80; x < 580; x += 22) {
  // 아래 (x, 300)에서 위 (x + 140, 160)으로 가는 45° 빗금을 단면 x 60~580 안으로 자른다
  const x1 = Math.max(x, 60);
  const y1 = 300 - (x1 - x);
  const x2 = Math.min(x + 140, 580);
  const y2 = 300 - (x2 - x);
  if (x2 > x1) hatch11 += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#cbd5e1" stroke-width="1"/>`;
}
const SCENE_SECTION = `${OPEN}${BG}
<rect x="60" y="160" width="520" height="140" fill="#e2e8f0"/>
${hatch11}
<path d="M146 160 L154 160 L158 186 L151 214 L153 188 Z" fill="#1e3a5f"/>
<circle cx="280" cy="235" r="14" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M366 160 A14 14 0 0 0 394 160 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="490" cy="183" rx="22" ry="7" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<line x1="60" y1="160" x2="146" y2="160" stroke="#1e3a5f" stroke-width="3"/>
<line x1="154" y1="160" x2="366" y2="160" stroke="#1e3a5f" stroke-width="3"/>
<line x1="394" y1="160" x2="580" y2="160" stroke="#1e3a5f" stroke-width="3"/>
<path d="M60 160 L60 300 L580 300 L580 160" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<text x="60" y="140" font-size="15" font-weight="700" fill="#2563eb">검사면(위쪽 표면) ↓</text>
<text x="34" y="46" font-size="16" font-weight="700" fill="#1e3a5f">시험체 단면</text>
</svg>`;

export const ptCraftsmanSet: WrittenSet = {
  slug: "침투비파괴검사기능사",
  subject: "침투비파괴검사 실무",
  timeLimitSeconds: 1800,
  parts: [{ id: "work", name: "작업형", seconds: 1800, points: 100 }],
  items: [
    {
      id: "pt-01",
      part: "work",
      area: "탐상 방법과 기호",
      points: 8,
      prompt:
        "시험에서 지정하는 탐상 방법 기호를 보여 주는 장면이다. 기호는 침투액의 종류, 잉여(과잉) 침투액의 제거 방법, 현상 방법을 차례로 나타낸다. ①, ②, ③이 각각 무엇을 뜻하는지 쓰시오.",
      scene: {
        svg: SCENE_CODE,
        alt: "카드에 큰 글자로 V, C, 짧은 가로줄, S가 쓰여 있고 V 아래에 ①, C 아래에 ②, S 아래에 ③ 표시가 있다. 아래에는 시험편 1조와 답안지 작성 안내가 있다",
        caption: "장면: 탐상 방법 기호",
      },
      blanks: [
        { kind: "text", label: "(1) ① V (침투액의 종류)", accept: ["염색침투액", "염색침투", "염색", "염색침투제", "염색형침투액", "염료침투액", "가시광염색침투액", "적색염색침투액", "염색성침투액", "착색침투액"] },
        { kind: "text", label: "(2) ② C (제거 방법)", accept: ["용제제거성", "용제제거", "용제제거법", "용제제거성침투액", "용제에의한제거", "용제로제거", "용제제거방법", "용제제거성방법", "용제세척", "용제제거처리", "솔벤트제거"] },
        { kind: "text", label: "(3) ③ S (현상 방법)", accept: ["속건식현상", "속건식현상법", "속건식현상제", "속건식", "속건성현상", "속건식현상방법", "속건식현상처리"] },
      ],
      explanation:
        "탐상 방법 기호는 침투액의 종류, 잉여 침투액의 제거 방법, 하이픈 뒤 현상 방법의 순서다. V는 염색 침투액(형광 침투액은 F), C는 용제 제거성, S는 속건식 현상법이다. 따라서 VC-S는 가시광 아래 색 대비로 관찰하는 염색 침투액을 쓰고, 과잉 침투액을 마른 천이나 종이로 먼저 닦은 뒤 세척제를 적신 천으로 닦아 내며, 휘발성 운반액에 분말이 분산된 속건식 현상제를 얇게 뿌리는 방법이다. 표시 방식(염색·형광)과 제거 방식(수세·후유화·용제)은 서로 다른 분류 축이다. 공개 문제는 VC-S로 탐상하도록 정하며 요구한 방법으로 탐상하지 않으면 실격이다.",
      basis: "공개 실기문제(pt.pdf) 요구사항: KS B 0816의 VC-S 방법, 실격 다) 요구 탐상방법 미준수; 기호 의미: source/QUESTIONS.jsonl 456(속건식·용제제거성·염색=VC-S), 1466(형광=FC-S), 1171·515(C=용제 제거), 1356(S=속건식현상법), 1961·2494(VC-S 잉여 침투액 용제 제거) — 원고에 기호표는 없음; CORE 1-8(237행 색소 축과 제거 축 별개), 1-14(401·413행 속건식=휘발성 운반액에 분말 분산), 1-18(514~515행 깨끗한 천 → 용제 적신 천)",
    },
    {
      id: "pt-02",
      part: "work",
      area: "탐상 공정",
      points: 10,
      prompt:
        "VC-S 침투탐상의 각 공정을 그림 카드 A~F로 나타냈다. (1) 탐상 순서대로 카드 기호를 쓰시오(예: A→B→C→D→E→F). (2) 표면의 과잉 침투액은 줄이고 불연속 입구 속의 침투액은 남겨야 하는 공정의 카드 기호를 쓰시오.",
      scene: {
        svg: SCENE_STEPS,
        alt: "여섯 장의 카드. A는 흰 분무를 뿌린 흰 판, B는 기름 얼룩이 있는 회색 판에 파란 분무, C는 눈과 돋보기로 흰 판 위의 붉은 선을 보는 그림, D는 장갑 낀 손이 종이로 붉은 판을 닦는 그림, E는 장갑 낀 손이 흰 층을 닦아 금속면이 드러나는 그림, F는 붉은 분무를 뿌린 붉은 판이다",
        caption: "장면: 공정 카드 A~F",
      },
      blanks: [
        { kind: "text", label: "(1) 탐상 순서", accept: ["BFDACE", "B→F→D→A→C→E", "B➝F➝D➝A➝C➝E", "B⇒F⇒D⇒A⇒C⇒E", "B➔F➔D➔A➔C➔E"] },
        { kind: "text", label: "(2) 해당 카드", accept: ["D", "D카드", "카드D"] },
      ],
      explanation:
        "순서는 전처리(B: 기름 등 오염 제거, 입구 보존, 침투 전 건조) → 침투처리(F: 검사면 전체를 적시고 침투 시간 확보) → 제거처리(D: 마른 천·종이로 먼저 닦고 세척제를 적신 천으로 배경 제거) → 현상처리(A: 자연 건조된 면에 속건식 현상제를 얇고 고르게 분무) → 관찰(C: 지시 확인과 기록) → 후처리(E: 관찰·기록 뒤 현상제 등 잔류물 제거)다. 제거처리는 표면 배경은 줄이되 입구 속 침투액은 남기는 단계다. 용제 제거 뒤 건조는 가열하지 않는다. 공개 문제는 공정 순서가 바뀌면 실격으로 하고, 탐상 뒤 장비 후처리와 청결 유지를 요구한다.",
      basis: "CORE 1-15 428행(속건식: 제거 뒤 건조·현상액 적용·자연 건조·관찰), 1-12 360행(표면의 액은 줄이고 입구의 액은 남김), 1-17 498·505행(관찰·기록 후 잔류물 제거), 1-10 302행, 1-13 385행(용제 제거 후 가열 금지); 공개 실기문제 유의사항 3)·실격 라); source/QUESTIONS.jsonl 1828(VC-S 순서)",
    },
    {
      id: "pt-03",
      part: "work",
      area: "제거처리",
      points: 10,
      prompt:
        "VC-S의 제거처리 단계를 진행하는 작업대 장면이다. (1) 장면에서 잘못된 작업이나 위험한 곳 3군데를 찾아 표시하시오. (2) 과잉 침투액을 제거할 때 세척제를 쓰기 전에 먼저 무엇으로 닦는지 쓰시오. (3) 세척제를 시험면에 직접 뿌려 불연속 속의 침투액까지 씻겨 나가는 잘못을 무엇이라 하는지 쓰시오.",
      scene: {
        svg: SCENE_REMOVAL,
        alt: "받침대에 세운 시험판의 왼쪽은 붉은 침투액이 덮여 있고 오른쪽은 닦여 있다. 왼쪽에서 장갑 낀 손이 파란 캔을 시험판 쪽으로 분사하고, 오른쪽 위에는 노즐을 시험판에 겨눈 기구가 있다. 장갑 낀 손이 종이로 시험판 오른쪽을 닦고 있고, 작업대 왼쪽 끝에는 불꽃이 있는 소형 기구, 오른쪽에는 종이 묶음과 흰 캔이 있다",
        caption: "장면: 제거처리 작업대",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못된 곳 3군데",
          count: 3,
          spots: [
            { id: "r1", name: "세척제를 시험면에 직접 분사(과세척)", x: 178, y: 128, r: 42 },
            { id: "r2", name: "열풍기로 시험면 가열 건조", x: 438, y: 137, r: 38 },
            { id: "r3", name: "약품 옆에서 켜 둔 불꽃(점화원)", x: 55, y: 220, r: 32 },
          ],
        },
        { kind: "text", label: "(2) 먼저 닦는 것", accept: ["마른천", "깨끗한천", "깨끗한마른천", "마른헝겊", "종이", "마른종이", "흡수지", "깨끗한종이", "마른걸레", "천", "헝겊", "걸레", "휴지", "종이타월", "페이퍼타월", "마른천이나종이", "천이나종이", "보풀없는천"] },
        { kind: "text", label: "(3) 잘못의 이름", accept: ["과세척", "과잉세척", "과도한세척", "과잉제거", "과제거", "과도한제거", "과세정", "과잉세정", "오버워시", "overwash", "overwashing"] },
      ],
      explanation:
        "용제 제거성의 과잉 침투액 제거는 먼저 깨끗한 마른 천이나 종이로 닦고, 남은 배경은 세척제를 적신 천으로 닦는다. 세척제를 시험면에 직접 뿌리면 입구 속 침투액까지 빠져 지시가 약해지거나 사라지는 과세척이 된다. 용제 제거 뒤에는 자연 건조나 마른 천으로 닦는 조건을 쓰고 건조를 위해 가열하지 않으므로 열풍기 가열은 잘못이다. 침투제·세척제 등 가연성 약품 주변의 불꽃은 점화원이므로 없애야 한다. 종이로 닦는 손, 묶어 둔 종이, 닫힌 현상제 캔은 정상이다.",
      basis: "CORE 1-18 514~515·521·527행(깨끗한 천 → 용제 적신 천, 직접 분사 시 침투액 유실), 529행·1-13 385행(KS 용제 제거 뒤 자연 건조·마른 천, 가열 금지), 1-36 1058행(과세척); CORE 1-34 982·997행(가연성 증기와 점화원 관리); 공개 실기문제 지급재료(종이: 기름·솔벤트 흡수용)",
    },
    {
      id: "pt-04",
      part: "work",
      area: "현상처리",
      points: 8,
      prompt:
        "속건식 현상제를 분무한 뒤 세 시험편의 현상층을 비교한 장면이다. 세 시험편에는 같은 불연속이 있다. (1) 현상층이 알맞게 형성된 시험편의 번호를 쓰시오. (2) 속건식 현상제는 시험면이 어떤 상태일 때 분무하는지 쓰시오. (3) ②와 ③의 문제점과 그 영향을 쓰시오.",
      scene: {
        svg: SCENE_DEVELOPER,
        alt: "세 시험편. ①은 얇고 고른 흰 층 위에 붉은 선이 선명하다. ②는 흰 현상제가 덩어리져 두껍게 쌓이고 아래로 흘러내렸으며 붉은 선이 보이지 않는다. ③은 흰 층이 얼룩져 금속 바탕이 드러나고 붉은 선이 군데군데 끊겨 보인다",
        caption: "장면: 현상 처리 후 시험편 ①~③",
      },
      blanks: [
        { kind: "text", label: "(1) 알맞은 시험편", accept: ["①", "1", "1번", "1번시험편", "시험편1"] },
        { kind: "text", label: "(2) 분무 전 시험면 상태", accept: ["건조된면", "건조면", "마른면", "건조된시험면", "건조된상태", "건조상태", "마른상태", "건조한면", "건조된표면", "마른표면", "건조한상태", "건조"] },
        {
          kind: "self",
          label: "(3) ②·③의 문제점과 영향",
          model: "② 현상층이 너무 두껍게 뭉치고 흘러내렸다: 미세한 지시를 덮어 가려 놓칠 수 있다 / ③ 현상층이 고르지 않아 바탕이 드러났다: 지시가 일부만 나타나거나 대비가 고르지 않아 길이·모양을 잘못 판단할 수 있다",
        },
      ],
      explanation:
        "속건식 현상제는 휘발성 운반액에 분말이 분산된 현상제로, 제거처리 뒤 자연 건조된 시험면에 얇고 고르게 분무하고 운반액이 증발하도록 둔다. 흰 현상층은 붉은 지시와의 색 대비를 돕지만 두껍게 덮으면 미세 지시를 가린다(②). 얼룩진 층은 지시가 끊겨 보이거나 일부만 나타나 길이와 모양 판단을 그르친다(③). 현상제를 더 많이 뿌려 배경을 숨기는 것은 보정이 아니다. 분무 제품은 혼합 상태를 확인해 균일한 층을 만든다.",
      basis: "CORE 1-13 371·384행(속건식: 건조된 면에 적용 뒤 운반액 증발), 1-14 401·406·411·413행(얇고 균일한 층, 두꺼운 층은 미세 지시를 가림, 혼합 상태 관리), 1-12 356행(현상제를 두껍게 덮어 배경을 숨기는 것은 보정 아님), 1-36 1045행(현상 오류: 과도한 두께·불균일)",
    },
    {
      id: "pt-05",
      part: "work",
      area: "지시 분류",
      points: 9,
      prompt:
        "VC-S로 탐상한 시험편의 지시 세 개를 확대 모눈 위에 옮겨 그렸다(1눈금 = 1 mm). 세 지시는 모두 균열이 아닌 것으로 확인되었다. 모눈에서 길이 L과 폭 W를 읽어 KS B 0816의 모양 분류(선상 또는 원형상)를 (1)~(3)에 쓰고, (4) 지시 C의 L/W 값을 쓰시오.",
      scene: {
        svg: SCENE_SHAPES,
        alt: "1 mm 모눈 위에 양 끝이 둥근 붉은 지시 세 개가 있다. A는 가로로 길고, B는 가로로 조금 짧으며, C는 세로로 놓여 있다",
        caption: "장면: 확대 모눈 위 지시 A·B·C",
      },
      blanks: [
        { kind: "text", label: "(1) 지시 A", accept: ["선상", "선상지시", "선상침투지시", "선상침투지시모양", "선상지시모양", "선형", "선형지시"] },
        { kind: "text", label: "(2) 지시 B", accept: ["원형상", "원형상지시", "원형상침투지시", "원형상침투지시모양", "원형상지시모양", "원형", "원형지시"] },
        { kind: "text", label: "(3) 지시 C", accept: ["선상", "선상지시", "선상침투지시", "선상침투지시모양", "선상지시모양", "선형", "선형지시"] },
        { kind: "number", label: "(4) 지시 C의 L/W", answer: 3, abs: 0 },
      ],
      showWork: true,
      explanation:
        "KS 분류는 균열로 확인한 지시를 먼저 구별하고, 균열 이외의 지시는 길이 L이 폭 W의 3배 이상(L ≥ 3W)이면 선상, 그렇지 않으면 원형상으로 나눈다. A는 L = 8 mm, W = 2 mm로 L/W = 4이므로 선상이다. B는 L = 5 mm, W = 2 mm로 L/W = 2.5이므로 원형상이다. C는 세로로 놓였지만 긴 쪽이 길이이므로 L = 6 mm, W = 2 mm, L/W = 3이며 경계값을 포함하므로 선상이다. 다른 기준의 'L > 3W' 같은 표현과 섞지 않는다. 모양 분류는 원인 확정이나 합격 판정이 아니다.",
      basis: "CORE 1-28 805~807·813~814·819~820행(균열 우선, 비균열 L ≥ 3W 선상, 6/2=3 경계 포함, 5/2=2.5 원형상, 분류≠판정); 그림: 모눈 20 px = 1 mm, A 8×2, B 5×2, C 2×6(세로) mm",
    },
    {
      id: "pt-06",
      part: "work",
      area: "지시 분류",
      points: 9,
      prompt:
        "거의 같은 직선 위에 놓인 지시 A, B, C를 모눈 위에 옮겨 그렸다(1눈금 = 1 mm, 세 지시 모두 균열 아님). KS B 0816의 분류를 적용하여 (1) 서로 이어진 하나의 지시로 보아야 하는 두 지시의 길이를 간격까지 포함해 합산하시오(1 mm 단위). (2) 그렇게 하나로 보는 지시의 명칭을 쓰시오. (3) 다른 지시와 떨어져 홀로 있는 C의 명칭을 쓰시오.",
      scene: {
        svg: SCENE_LINE,
        alt: "가로 35 mm, 세로 8 mm 모눈의 같은 높이에 폭이 좁은 붉은 지시 세 개가 왼쪽부터 A, B, C 순서로 놓여 있고, 아래에 0부터 35까지 5 mm 간격 눈금 숫자가 있다",
        caption: "장면: 일렬로 놓인 지시 A·B·C",
      },
      blanks: [
        { kind: "number", label: "(1) 합산 길이", answer: 11, abs: 0.5, unit: "mm" },
        { kind: "text", label: "(2) 하나로 보는 지시의 명칭", accept: ["연속지시", "연속침투지시", "연속침투지시모양", "연속지시모양", "연속"] },
        { kind: "text", label: "(3) C의 명칭", accept: ["독립지시", "독립침투지시", "독립침투지시모양", "독립지시모양", "독립"] },
      ],
      showWork: true,
      explanation:
        "모눈에서 A는 4~8 mm(길이 4 mm), B는 10~15 mm(5 mm), C는 20~23 mm(3 mm)이다. A와 B 사이 간격은 2 mm, B와 C 사이 간격은 5 mm다. KS의 연속 지시는 여러 지시가 거의 같은 직선 위에 있고 서로의 간격이 2 mm 이하인 경우로, 길이는 간격을 포함해 합산한다. 따라서 A와 B는 연속 지시이며 길이는 4 + 2 + 5 = 11 mm다. C는 간격이 2 mm를 넘어 따로 떨어진 독립 지시이고, 모양은 L = 3 mm, W = 1 mm로 선상이다. 존재 상태(독립·연속·분산)와 모양(선상·원형상)은 다른 관점이다.",
      basis: "CORE 1-28 808·815·821~822행(연속 지시: 거의 같은 직선상, 간격 포함 합산 3+2+4=9 예, 독립·연속·분산 존재 상태), CONTENT_REVIEW.md 140행(근접 일렬 간격 2 mm 이하 합산); 그림: 16 px = 1 mm, A 4~8, B 10~15, C 20~23 mm",
    },
    {
      id: "pt-07",
      part: "work",
      area: "지시 기록",
      points: 9,
      prompt:
        "감독위원이 시험편 왼쪽 끝을 기준점으로 지정했다. 지시 번호는 기준점에서 가로 방향(눈금 방향)으로 가까운 지시부터 차례로 매기고, 위치는 기준점에서 각 지시의 기준점 쪽 끝까지의 거리로 기록한다. 세 지시는 모두 균열이 아니며 기준점에서 가장 가까운 지시의 폭은 2 mm로 측정되었다. (1) 1번으로 기록할 지시를 표시하시오. (2) 1번 지시의 위치를 쓰시오. (3) 1번 지시의 모양 분류(선상 또는 원형상)를 쓰시오.",
      scene: {
        svg: SCENE_POSITION,
        alt: "위쪽에 0부터 120까지 mm 눈금자가 있고 그 아래 가로로 긴 시험편 가운데에 회색 용접 비드가 지나간다. 시험편 왼쪽 끝이 파란 선으로 기준점 표시되어 있다. 붉은 지시가 비드 아래쪽, 비드 위, 시험편 위쪽 오른편에 하나씩 있다",
        caption: "장면: 기준점과 지시 위치",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 1번 지시",
          count: 1,
          spots: [{ id: "n1", name: "기준점에서 25 mm부터 시작하는 비드 아래쪽 지시", x: 180, y: 262, r: 32 }],
        },
        { kind: "number", label: "(2) 1번 지시의 위치", answer: 25, abs: 1, unit: "mm" },
        { kind: "text", label: "(3) 1번 지시의 모양", accept: ["선상", "선상지시", "선상침투지시", "선상침투지시모양", "선상지시모양", "선형", "선형지시"] },
      ],
      showWork: true,
      explanation:
        "눈금 방향으로 각 지시의 기준점 쪽 끝을 읽으면 비드 아래쪽 지시는 25 mm, 비드 위 지시는 45 mm, 위쪽 둥근 지시는 90 mm에서 시작한다. 세로 위치와 관계없이 가로 거리가 가장 짧은 비드 아래쪽 지시가 1번(25 mm)이고, 다음이 2번(45 mm), 3번(90 mm)이다. 1번 지시는 25~35 mm로 길이 10 mm, 폭 2 mm이므로 L/W = 5로 선상이다. 공개 문제는 지시 위치를 감독위원이 지정한 기준으로부터 재고, 지시 순번을 기준점으로부터 차례로 기입하지 않으면 실격으로 한다. 왼쪽·위쪽 같은 말 대신 기준점과 거리로 기록해야 같은 지시를 다시 찾을 수 있다.",
      basis: "공개 실기문제 유의사항 4)(지시 위치는 감독위원 지정 기준으로부터 측정)·5)나)(기준점으로부터 순차 기입하지 않으면 실격); CORE 1-31 895·900·907행(기준점과 방향·거리, 길이·폭·위치 기록), 1-28 806행(L ≥ 3W 선상); 그림: 4 px/mm, 지시 25~35·45~60·90~93 mm. 측정점(기준점 쪽 끝)은 연습용 약속으로 문제에 명시",
    },
    {
      id: "pt-08",
      part: "work",
      area: "지시 해석",
      points: 8,
      prompt:
        "현상 후 관찰 중인 시험편과 작업대 장면이다. (1) 불연속이 아니라 오염 때문에 생겼을 가능성이 커서 원인을 먼저 확인해야 하는 지시 2곳을 찾아 표시하시오. (2) 불연속 없이 침투액 오염 등으로 나타난 지시를 무엇이라 하는지 쓰시오.",
      scene: {
        svg: SCENE_FALSE,
        alt: "흰 현상층의 시험편에 지그재그 붉은 선이 하나 있고, 왼쪽 아래 모서리에는 동심 고리 모양의 연한 붉은 얼룩, 오른쪽 위에는 가는 물결 모양의 붉은 섬유 자국이 있다. 작업대 왼쪽에는 손가락 끝이 붉게 물든 장갑, 오른쪽 위에는 붉게 젖은 천이 놓여 있다",
        caption: "장면: 관찰 중인 시험편",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 원인 확인이 필요한 지시 2곳",
          count: 2,
          spots: [
            { id: "f1", name: "장갑 손끝이 닿은 지문 모양 얼룩", x: 185, y: 270, r: 34 },
            { id: "f2", name: "오염된 천의 보풀 섬유 자국", x: 438, y: 126, r: 34 },
          ],
        },
        { kind: "text", label: "(2) 지시의 명칭", accept: ["거짓지시", "의사지시", "허위지시", "가짜지시", "거짓지시모양", "의사지시모양", "거짓침투지시", "의사침투지시"] },
      ],
      explanation:
        "지문 모양 고리는 침투액이 묻은 장갑 손끝이 닿은 자리와 모양이 같고, 가는 물결 자국은 붉게 젖은 천의 보풀이 옮겨 붙은 모양이다. 이처럼 불연속 없이 오염 등으로 나타난 지시를 거짓(의사) 지시라 하며, 형상·구조 때문에 생기는 비관련 지시와 구별한다. 다만 모양만으로 바로 지우지 않고 원인을 확인하며, 불명확하면 정해진 절차로 재검사한다. 가운데 지그재그 선은 오염 흔적과 관계없는 관련 지시 후보로 기록·평가한다. 장갑·천·작업대의 청결 관리가 거짓 지시를 줄인다.",
      basis: "CORE 1-29 834·837·847행(거짓 지시: 잔류 침투액·오염, 손·천·작업대 교차 오염), 850~851행(모양만으로 배제 금지, 재검사), 1-18 528행(천의 보풀과 오염은 의사 지시를 만들 수 있음)",
    },
    {
      id: "pt-09",
      part: "work",
      area: "대비시험편",
      points: 8,
      prompt:
        "침투탐상 대비시험편 두 종류를 보여 주는 장면이다. (1) ①의 대비시험편 종류를 쓰시오. (2) ②의 대비시험편 종류를 쓰시오. (3) 대비시험편으로 두 탐상제의 성능을 비교할 때 서로 같게 유지해야 하는 것을 쓰시오.",
      scene: {
        svg: SCENE_REFERENCE,
        alt: "①은 알루미늄 합금 재질의 두꺼운 판으로 표면에 그물 모양의 붉은 균열 지시가 있다. ②는 황동계 바탕에 도금한 얇은 띠로 도금층에 가는 균열이 일정한 간격으로 있으며, 아래에 단면 확대 그림이 있다",
        caption: "장면: 대비시험편 ①·②",
      },
      blanks: [
        { kind: "text", label: "(1) ①의 종류", accept: ["A형", "A", "A형대비시험편", "A형시험편", "에이형"] },
        { kind: "text", label: "(2) ②의 종류", accept: ["B형", "B", "B형대비시험편", "B형시험편", "비형"] },
        { kind: "text", label: "(3) 같게 유지할 것", accept: ["공정조건", "탐상조건", "처리조건", "시험조건", "작업조건", "검사조건", "탐상공정조건", "공정"] },
      ],
      explanation:
        "KS의 대비시험편은 알루미늄 합금의 균열을 이용하는 A형과 황동계 바탕의 도금 균열을 이용하는 B형으로 구분한다. 탐상제의 성능을 비교할 때는 공정 조건을 같게 두고 비교할 탐상제만 바꾸며, 공정 조건을 비교할 때는 같은 탐상제를 쓴다. 재료와 조건을 동시에 바꾸면 무엇 때문에 지시가 달라졌는지 알 수 없다. 대비시험편의 결과는 실제 부품의 합격 기준이나 균열 깊이를 뜻하지 않는다. 공개 문제는 탐상 과정에 대비시험편 사용 공정을 포함하며 공정 순서가 바뀌면 실격으로 한다.",
      basis: "CORE 1-24 687~688·700~702·704·708행(A형 알루미늄 합금 균열, B형 황동계 도금 균열, 재료 비교는 조건 같게·조건 비교는 재료 같게, 합격 기준 아님); 공개 실기문제 실격 라)(대비시험편 사용 공정 포함)",
    },
    {
      id: "pt-10",
      part: "work",
      area: "관찰 조건",
      points: 7,
      prompt:
        "관찰 조건을 확인하는 두 측정기의 표시 단위를 보여 주는 장면이다. (1) VC-S 탐상의 관찰 조건을 확인할 때 쓰는 측정기의 번호를 쓰시오. (2) 그 측정기가 재는 물리량의 이름을 쓰시오. (3) 다른 측정기는 어떤 침투액을 쓰는 탐상의 관찰 조건 확인에 쓰는지 쓰시오.",
      scene: {
        svg: SCENE_METERS,
        alt: "두 개의 휴대용 측정기. ①은 흰 수광부가 있고 표시창 단위가 lx이다. ②는 어두운 색 수광부가 있고 표시창 단위가 μW/cm²이다",
        caption: "장면: 측정기 ①·②",
      },
      blanks: [
        { kind: "text", label: "(1) 측정기 번호", accept: ["①", "1", "1번", "측정기1"] },
        { kind: "text", label: "(2) 물리량", accept: ["조도", "가시광조도", "조도lx", "밝기", "가시광선조도", "조명도"] },
        { kind: "text", label: "(3) 침투액의 종류", accept: ["형광침투액", "형광", "형광침투", "형광침투탐상", "형광침투탐상검사", "형광탐상", "형광검사", "형광침투제", "F"] },
      ],
      explanation:
        "VC-S의 V는 염색 침투액으로, 밝은 가시광 아래에서 흰 현상층과 붉은 지시의 색 대비로 관찰하므로 검사면의 조도를 lx 단위의 조도계(①)로 확인한다. ②의 μW/cm²는 자외선 방사조도의 단위로, 자외선으로 형광을 일으켜 보는 형광 침투탐상의 관찰 조건에 쓴다. 두 측정량은 대상이 다르므로 서로 바꾸어 읽거나 하나의 환산 상수로 바꾸지 않는다. 형광 관찰은 자외선뿐 아니라 주변 가시광과 암순응도 관리한다. 램프 정격보다 실제 검사면에서 잰 값이 판단 근거다.",
      basis: "CORE 1-16 455~458·468~470·472·476행(염색: 가시광 조도 lx, 형광: 자외선 방사조도 μW/cm²·주변광, 계기 혼동 금지), 1-8 220~221행; 원고에 VC-S 관찰 조도 수치가 없어 수치는 묻지 않음",
    },
    {
      id: "pt-11",
      part: "work",
      area: "적용 범위",
      points: 8,
      prompt:
        "시험체 단면에 네 가지 불연속을 그렸다. 위쪽 표면이 검사면이다. (1) 침투탐상으로 검출할 수 있는 불연속 2곳을 찾아 표시하시오. (2) 표면으로 열려 있지 않은 나머지 불연속을 조사하려면 침투탐상 대신 어떤 비파괴검사 방법을 검토하는지 1가지 쓰시오.",
      scene: {
        svg: SCENE_SECTION,
        alt: "금속 시험체 단면. 왼쪽에 표면에서 아래로 뻗은 좁은 틈, 가운데 아래쪽 내부에 둥근 빈 구멍, 오른쪽 가운데에 표면에 반원 모양으로 파인 구멍, 오른쪽 끝 표면 바로 아래에 납작한 회색 덩어리가 있다",
        caption: "장면: 시험체 단면",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 검출 가능한 불연속 2곳",
          count: 2,
          spots: [
            { id: "s1", name: "표면으로 열린 균열", x: 152, y: 186, r: 34 },
            { id: "s2", name: "표면으로 열린 구멍(기공)", x: 380, y: 164, r: 30 },
          ],
        },
        {
          kind: "list",
          label: "(2) 검토할 방법 1가지",
          count: 1,
          options: [
            ["초음파탐상", "초음파", "UT", "초음파탐상검사", "초음파검사", "초음파탐상시험", "초음파탐상법"],
            ["방사선투과", "방사선", "RT", "방사선투과검사", "방사선투과시험", "방사선검사", "방사선투과법"],
          ],
        },
      ],
      explanation:
        "침투탐상은 표면으로 열린 불연속에 침투액이 들어갔다가 현상 때 나와 지시를 만드는 검사라서, 표면에 입구가 있는 균열과 표면으로 열린 구멍만 대상이 된다. 내부에 갇힌 기공과 표면 바로 아래의 개재물은 침투 경로가 없어 침투탐상으로 직접 검출할 수 없으므로 초음파탐상(UT)이나 방사선투과(RT) 등의 적용 조건을 검토한다. 무지시는 해당 공정에서 지시가 없다는 뜻일 뿐 내부 불연속이 없다는 보증이 아니다. 검사면의 오염이나 도막이 입구를 막아도 침투가 제한된다.",
      basis: "CORE 1-4 96·100·111행(표면 개구 대상, 내부에 갇힌 기공은 직접 검출 대상 아님), 1-3 80행(표면 개구 없는 내부 불연속은 UT·RT 등 검토), 1-27 793행(무지시의 의미)",
    },
    {
      id: "pt-12",
      part: "work",
      area: "안전·후처리",
      points: 6,
      prompt:
        "VC-S 작업에서는 침투제·세척제·현상제를 스프레이 캔으로 사용한다. (1) 이 약품을 다룰 때 지켜야 할 안전 조치를 2가지 쓰시오. (2) 관찰과 기록을 마친 뒤 시험편에 남은 현상제 등을 제거하는 공정의 이름을 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 안전 조치 2가지",
          count: 2,
          options: [
            ["환기", "충분한환기", "환기한다", "환기실시", "환기를한다", "통풍", "환기유지", "국소배기"],
            ["화기금지", "화기엄금", "점화원제거", "점화원관리", "불꽃금지", "화기제거", "화기사용금지", "불씨제거", "점화원차단"],
            ["보호장갑착용", "보호장갑", "장갑착용", "장갑", "화학물질용장갑", "일회용장갑착용", "내화학장갑", "일회용장갑"],
            ["보안경착용", "보안경", "보호안경", "눈보호구", "보호안경착용", "보안경을쓴다"],
            ["SDS확인", "MSDS확인", "물질안전보건자료확인", "SDS", "MSDS", "물질안전보건자료"],
          ],
        },
        { kind: "text", label: "(2) 공정 이름", accept: ["후처리", "후처리공정", "후세척", "후처리작업", "후처리세척"] },
      ],
      explanation:
        "침투탐상 약품은 제품별 표시와 물질안전보건자료(SDS)로 위험을 확인하고, 분무로 생기는 증기와 미스트를 줄이도록 환기하며, 가연성 증기 근처의 화기·불꽃 같은 점화원을 없앤다. 피부와 눈 보호를 위해 약품에 맞는 장갑과 보안경을 쓰며, 보호구를 썼다고 환기와 점화원 관리를 생략하지 않는다. 관찰과 기록을 마친 뒤에는 잔류 현상제·침투액이 부식이나 다음 작업에 영향을 주지 않도록 후처리한다. 후처리는 합격 판정과 별개이며, 공개 문제도 탐상이 끝난 뒤 장비 후처리와 청결 유지를 요구한다.",
      basis: "CORE 1-34 980~984·996~998행(SDS, 노출 저감·환기, 점화원 관리, 맞는 보호구), 1-17 484~488·497~498·505행(관찰·기록 후 잔류물 제거, 합격 판정과 별도); 공개 실기문제 유의사항 3)(탐상 완료 후 장비 후처리·청결), 지급재료(일회용 장갑)",
    },
  ],
};
