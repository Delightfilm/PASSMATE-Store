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
      points: 4,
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
      points: 4,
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
      points: 4,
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
      points: 4,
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
      points: 4,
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
      points: 4,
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
      points: 4,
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
      points: 4,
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
      points: 4,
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
      points: 3,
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
      points: 4,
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
      points: 3,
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
    {
      id: "pt-13",
      part: "work",
      area: "적용 범위",
      points: 3,
      prompt:
        "수직 원형 관의 단순 모세관 모델 h = 2γcosθ/(ρgr)로 침투 원리를 확인한다(메니스커스 보정 무시). 표면장력 γ = 0.024 N/m, 밀도 ρ = 800 kg/m³, g = 10 m/s²(계산용 가정), 관의 지름 0.30 mm이다. (1) 접촉각 θ = 0°일 때 상승 높이를 mm로 구하시오. (2) 같은 조건에서 θ = 60°이면 상승 높이는 몇 mm인지 구하시오. (3) 표면장력 0.024 N/m를 mN/m로 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) θ = 0°의 높이", answer: 40, abs: 0.5, unit: "mm" },
        { kind: "number", label: "(2) θ = 60°의 높이", answer: 20, abs: 0.5, unit: "mm" },
        { kind: "number", label: "(3) 표면장력", answer: 24, abs: 0, unit: "mN/m" },
      ],
      showWork: true,
      explanation:
        "식의 r은 반지름이므로 지름 0.30 mm를 r = 0.15 mm = 0.00015 m로 먼저 바꾼다. h = 2 × 0.024 × cos0° ÷ (800 × 10 × 0.00015) = 0.048 ÷ 1.2 = 0.040 m = 40 mm이다. θ = 60°이면 cos60° = 0.5이므로 20 mm로 줄어든다. 지름을 그대로 r에 넣으면 20 mm가 나와 계수 오류가 된다. 0.024 N/m는 길이당 힘이라 24 mN/m로 쓰며, 이 계산은 원리 확인용 가정으로 침투제 성능이나 검사 규격 수치가 아니다.",
      basis: "bq CORE 1-6 h=2γcosθ/(ρgr), r=d/2 먼저 적용, 가정 γ=0.030·ρ=1000·g=10·r=0.0001 → 60 mm, θ=60° → 30 mm; CORE 1-5 N/m ↔ mN/m 환산, 작은 접촉각이 적심에 유리",
    },
    {
      id: "pt-14",
      part: "work",
      area: "적용 범위",
      points: 3,
      prompt:
        "침투액의 점도 μ = 4 mPa·s, 밀도 0.8 g/cm³로 가정한다. (1) 점도를 Pa·s로 쓰시오. (2) 동점도 ν = μ/ρ를 mm²/s로 구하시오. (3) 점도와 침투 성능에 대한 설명으로 옳은 것을 고르시오.",
      blanks: [
        { kind: "number", label: "(1) 점도", answer: 0.004, abs: 0.00001, unit: "Pa·s" },
        { kind: "number", label: "(2) 동점도", answer: 5, abs: 0.05, unit: "mm²/s" },
        {
          kind: "choice",
          label: "(3) 옳은 설명",
          options: [
            "점도만 낮추면 침투 감도가 반드시 좋아진다",
            "온도가 낮으면 일반적으로 액체의 점도가 커지므로 제품과 검사 온도 범위를 확인한다",
            "침투시간은 점도 하나만으로 계산해 정한다",
          ],
          answer: [1],
        },
      ],
      showWork: true,
      explanation:
        "4 mPa·s = 0.004 Pa·s이고 밀도 0.8 g/cm³ = 800 kg/m³이다. ν = 0.004 ÷ 800 = 0.000005 m²/s = 5 mm²/s이다. 밀도를 g/cm³ 그대로 0.8로 나누면 단위가 섞인다. 점도가 크면 좁은 불연속으로 들어가는 속도가 느려질 수 있고, 너무 낮으면 표면에서 쉽게 흘러내릴 수 있다. 낮은 온도에서는 일반적으로 점도가 커지므로 검증된 온도 범위를 확인한다. 침투시간은 재질·표면·불연속·탐상제 조합·절차를 함께 고려해 정하며 점도만으로 산정하지 않는다.",
      basis: "bq CORE 1-7 점도 Pa·s·동점도 ν=μ/ρ(가정 0.003 Pa·s·1000 kg/m³ → 3 mm²/s), kg/m³↔g/cm³ 혼용 금지, 낮은 온도 점도 증가, 점도만으로 감도·침투시간 단정 금지",
    },
    {
      id: "pt-15",
      part: "work",
      area: "탐상 공정",
      points: 3,
      prompt:
        "침투액 적용 단계에 대한 문항이다. (1) 침투액이 불연속 입구로 들어가도록 확보하는 시간의 이름을 쓰시오. (2) 이 시간을 정할 때 고려할 요소 3가지를 쓰시오. (3) 침투시간 동안 표면의 과잉 침투액을 흘려 보내는 배액이 입구 속 침투액까지 씻어 내는 과정인지 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 시간의 이름", accept: ["침투시간", "침투 시간", "드웰타임", "dwelltime", "침투유지시간"] },
        {
          kind: "list",
          label: "(2) 고려할 요소 3가지",
          count: 3,
          options: [
            ["재질", "시험체 재질", "재료"],
            ["예상 불연속의 형태와 크기", "불연속 종류", "결함 종류", "불연속의 크기", "예상 불연속"],
            ["온도", "표면 온도", "침투액 온도", "시험체 온도"],
            ["사용 제품", "탐상제", "침투액 종류", "탐상제 조합"],
            ["적용 절차", "절차서", "적용 규격"],
          ],
        },
        { kind: "choice", label: "(3) 배액의 의미", options: ["입구 속 침투액까지 씻어 내는 과정이다", "표면의 과잉액만 흘려 보내는 관리다"], answer: [1] },
      ],
      explanation:
        "침투시간은 침투액이 입구로 들어가도록 확보하는 시간으로, 예상 불연속의 형태와 크기, 재질, 표면과 침투액의 온도, 사용 제품, 적용 절차를 고려해 정한다. 조건이 달라지면 같은 숫자를 자동으로 쓰지 않는다. 유화 시간이나 현상 시간과는 목적이 다르다. 배액은 표면의 과잉액을 흘려 보내 다음 제거 공정을 안정적으로 하는 관리이지 입구 속 액을 씻어 내는 단계가 아니다. 침투액이 말라 버렸다면 임의로 현상으로 넘어가지 않는다.",
      basis: "bq CORE 1-11 침투시간 정의·고려 요소(재질·불연속·온도·약품), 유화·관찰 시간과 구별, 배액 = 표면 과잉액, 미도포·건조 시 절차 확인; CORE 1-7 침투시간 점도만으로 산정 금지",
    },
    {
      id: "pt-16",
      part: "work",
      area: "탐상 공정",
      points: 3,
      prompt:
        "연한 알루미늄 부품의 표면을 깨끗하게 하려고 거친 연마와 블라스팅을 한 뒤 바로 침투탐상을 했더니 지시가 나오지 않았다. (1) 이 전처리가 결과에 줄 수 있는 문제를 쓰시오. (2) 세척 뒤 표면에 물기가 남아 있을 때의 조치를 쓰시오. (3) 오염된 상태에서 현상 시간을 늘리면 문제가 해결되는지 고르시오.",
      blanks: [
        { kind: "self", label: "(1) 전처리의 문제", model: "기계적 전처리로 표면 금속이 밀려 미세한 불연속 입구가 눌려 막힐 수 있어, 침투액이 들어가지 못해 지시가 나오지 않을 수 있다. 깨끗해 보인다고 적합하다고 단정하지 않는다" },
        { kind: "text", label: "(2) 물기가 남았을 때", accept: ["건조", "건조후침투", "충분히건조", "건조처리", "수분제거", "물기제거후건조"] },
        { kind: "choice", label: "(3) 현상 시간 연장으로 해결?", options: ["해결된다", "해결되지 않는다(막힌 입구 문제는 그대로다)"], answer: [1] },
      ],
      explanation:
        "연삭·블라스팅 같은 기계적 세척은 오염을 없애는 데 쓸 수 있지만 연한 재질에서는 표면 금속이 밀려 미세한 입구를 가릴 수 있다. 이 경우 표면이 깨끗해 보여도 침투액이 들어가지 못해 무지시가 될 수 있다. 세척 뒤 남은 수분·용제는 입구를 차지하거나 약품 성능에 영향을 주므로 침투액 적용 전에 건조한다. 오염이나 막힌 입구 문제는 현상 시간을 늘려도 해결되지 않으며 전처리부터 다시 한다.",
      basis: "bq CORE 1-10 연삭·블라스팅 입구 막힘(연한 금속), 수분·세척 잔류물 → 건조, 오염 상태에서 현상 시간 연장 무효; CORE 1-36 전처리 오류와 재검사",
    },
    {
      id: "pt-17",
      part: "work",
      area: "제거처리",
      points: 3,
      prompt:
        "잉여 침투액 제거 방식에 대한 문항이다. (1) 과잉 침투액을 물로 직접 씻어 제거하는 방식, (2) 침투시간 뒤 유화제를 적용한 다음 물로 제거하는 방식, (3) 천과 용제로 닦아 제거하는 방식의 이름을 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 물로 직접 제거", accept: ["수세성", "수세성검사", "수세성침투탐상", "수세식", "수세법", "물세척성"] },
        { kind: "text", label: "(2) 유화제 후 물 제거", accept: ["후유화성", "후유화성검사", "후유화성침투탐상", "후유화식", "후유화법"] },
        { kind: "text", label: "(3) 천과 용제", accept: ["용제제거성", "용제제거성검사", "용제제거성침투탐상", "용제제거식", "용제제거법", "용제세척성"] },
      ],
      explanation:
        "수세성은 침투액 자체가 물로 제거되도록 되어 있어 과잉액을 물로 바로 씻는다. 후유화성은 침투시간이 끝난 뒤 유화제를 별도로 적용해 표면 과잉액이 물로 제거되게 한 뒤 수세한다. 용제제거성은 깨끗한 천으로 닦은 뒤 용제를 적신 천으로 닦아 내며, 용제를 시험면에 직접 뿌리지 않는다. 어느 방식이든 표면 배경은 줄이고 입구 속 침투액은 남기는 것이 목적이라 과세척·과유화와 제거 부족을 모두 관리한다.",
      basis: "bq CORE 1-19 수세성 = 물로 직접 제거, 과세척; CORE 1-20 후유화성 = 침투 뒤 유화 단계, 과유화; CORE 1-18 용제제거성 깨끗한 천 → 용제 적신 천; CORE 1-12 표면 액 줄이고 입구 액 남김",
    },
    {
      id: "pt-18",
      part: "work",
      area: "제거처리",
      points: 3,
      prompt:
        "후유화성 검사에서 유화제를 다룬다. (1) 침투액 쪽으로 확산해 제거를 돕고 일반적으로 공급 상태 그대로 쓰는 유화제, (2) 세정 작용으로 제거를 돕고 제품 조건에 맞춰 물로 희석해 쓰는 유화제의 종류를 쓰시오. (3) 유화 시간을 지나치게 길게 하면 생길 수 있는 문제를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 공급 상태로 사용", accept: ["친유성", "친유성유화제", "유성유화제", "리포필릭", "lipophilic"] },
        { kind: "text", label: "(2) 물로 희석해 사용", accept: ["친수성", "친수성유화제", "수성유화제", "하이드로필릭", "hydrophilic"] },
        { kind: "self", label: "(3) 과유화의 문제", model: "입구 속 침투액까지 유화되어 수세 때 씻겨 나가 지시가 약해지거나 사라질 수 있다(감도 저하)" },
      ],
      explanation:
        "친유성 유화제는 침투액 쪽으로 확산해 제거를 돕고 일반적으로 공급 상태로 쓰며, 친수성 유화제는 세정 작용으로 제거를 돕고 제품 조건에 맞춰 물로 희석한다. 친수성 침지 계통에서는 과잉액을 먼저 줄이는 예비 세척 단계가 있다. 유화 시간은 길수록 좋은 것이 아니라 과유화되면 입구 속 침투액까지 손실되어 감도가 떨어진다. 유화가 부족하면 배경이 남으므로 승인된 농도·시간 조건으로 관리하고, 유화 시간을 침투시간과 혼동하지 않는다.",
      basis: "bq CORE 1-21 친유성(확산, 공급 상태)·친수성(세정 작용, 물로 희석), 예비 세척, 접촉 시간 길수록 좋지 않음; CORE 1-20 과유화로 감도 저하·입구 속 침투액 손실, 유화 부족 배경 잔류",
    },
    {
      id: "pt-19",
      part: "work",
      area: "현상처리",
      points: 3,
      prompt:
        "현상제의 종류를 구별한다. (1) 분말 상태로 적용하는 현상제, (2) 물에 성분이 녹아 있는 습식 현상제, (3) 물에 입자가 분산되어 침강·분산 상태를 관리해야 하는 습식 현상제, (4) 휘발성 운반액에 분말을 분산한 현상제의 이름을 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 분말 적용", accept: ["건식현상제", "건식", "건식현상법", "건식분말현상제"] },
        { kind: "text", label: "(2) 물에 녹은 성분", accept: ["수용성현상제", "수용성", "수용성습식현상제", "수용성습식"] },
        { kind: "text", label: "(3) 물에 분산된 입자", accept: ["수현탁성현상제", "수현탁성", "수현탁성습식현상제", "수현탁성습식", "현탁성현상제"] },
        { kind: "text", label: "(4) 휘발성 운반액", accept: ["속건식현상제", "속건식", "속건식현상법"] },
      ],
      explanation:
        "건식 현상제는 분말을 건조한 면에 고르게 적용한다. 습식 가운데 수용성은 성분이 물에 녹아 있고, 수현탁성은 입자가 물에 분산되어 있어 침강과 분산 상태를 관리한다. 수용성을 입자 침강으로 설명하면 수현탁성과 혼동한 것이다. 속건식 현상제는 휘발성 운반액에 분말을 분산한 것으로 혼합 상태를 유지하며 얇고 균일하게 적용한다. 현상제는 침투액이 표면으로 나와 지시가 보이게 돕는 것이지 불연속을 새로 만드는 것이 아니다.",
      basis: "bq CORE 1-14 현상 역할, 건식·수용성 습식·수현탁성 습식·속건식 정의, 용해와 현탁 구별, 너무 두꺼운 층 금지",
    },
    {
      id: "pt-20",
      part: "work",
      area: "현상처리",
      points: 3,
      prompt:
        "현상제 종류에 따른 처리 순서를 고르시오. (1) 건식 현상, (2) 수성 습식 현상, (3) 속건식 현상에 맞는 순서를 보기에서 각각 고르시오. (4) 현상 직후 지시가 보이지 않을 때 곧바로 무지시로 기록하면 안 되는 이유를 쓰시오.",
      blanks: [
        { kind: "choice", label: "(1) 건식", options: ["제거 → 건조 → 분말 적용 → 관찰", "제거 → 현상액 적용 → 건조 → 관찰", "제거 → 건조 → 현상액 적용 → 자연 건조 → 관찰"], answer: [0] },
        { kind: "choice", label: "(2) 수성 습식", options: ["제거 → 건조 → 분말 적용 → 관찰", "제거 → 현상액 적용 → 건조 → 관찰", "제거 → 건조 → 현상액 적용 → 자연 건조 → 관찰"], answer: [1] },
        { kind: "choice", label: "(3) 속건식", options: ["제거 → 건조 → 분말 적용 → 관찰", "제거 → 현상액 적용 → 건조 → 관찰", "제거 → 건조 → 현상액 적용 → 자연 건조 → 관찰"], answer: [2] },
        { kind: "self", label: "(4) 이유", model: "현상 시간은 입구 속 침투액이 나와 지시가 형성되는 시간이라 현상 직후에는 아직 지시가 형성되지 않았을 수 있다. 적용 기준의 관찰 시점을 확보해 관찰한다" },
      ],
      explanation:
        "건식은 제거 뒤 건조한 면에 분말을 적용하고, 수성 습식은 제거 뒤 바로 현상액을 적용한 다음 건조하며, 속건식은 제거 뒤 건조하고 현상액을 적용해 운반액을 자연 건조한 뒤 관찰한다. 수성 습식에 건식 순서를 그대로 쓰지 않는다. 현상 시간은 입구 속 침투액이 표면으로 나와 지시가 생기는 시간이므로 너무 이른 관찰은 무지시로 잘못 볼 수 있고, 너무 늦으면 지시가 퍼져 모양이 바뀔 수 있어 관찰 시점도 기록한다.",
      basis: "bq CORE 1-15 건식·수성 습식·속건식 순서, 현상 시간·관찰 시점, 현상 직후 무지시·장시간 뒤 퍼짐; CORE 1-19 수세 후 수성 습식은 현상액 뒤 건조",
    },
    {
      id: "pt-21",
      part: "work",
      area: "관찰 조건",
      points: 3,
      prompt:
        "형광 침투탐상 관찰 중의 행동이다. 옳은 것을 모두 고르시오.",
      blanks: [
        {
          kind: "choice",
          label: "옳은 행동 (여러 개)",
          multi: true,
          options: [
            "지시를 더 잘 보려고 자외선 광원을 눈으로 직접 들여다본다",
            "필터가 깨진 자외선 광원은 그대로 쓰지 않고 점검받는다",
            "주변을 어둡게 할 때 바닥의 장애물과 이동 경로도 함께 관리한다",
            "형광 침투액을 골랐으므로 백색광 아래에서만 관찰한다",
            "램프의 뜨거운 부분에 손이 닿지 않게 취급한다",
          ],
          answer: [1, 2, 4],
        },
      ],
      explanation:
        "자외선은 검사 면을 비추는 빛이지 눈에 직접 향할 빛이 아니며, 관찰용이라고 무해하다고 단정하지 않는다. 필터가 깨진 광원은 불필요한 빛이 새어 대비와 안전에 모두 영향을 주므로 쓰지 않는다. 형광 검사는 어두운 환경에서 자외선으로 관찰하므로 백색광만 쓰면 관찰 조건이 빠진 것이고, 주변을 어둡게 하면서 이동 동선과 장애물도 관리한다. 램프 발열부와의 접촉도 피한다.",
      basis: "bq CORE 1-35 자외선 직접 응시 금지, 필터·광원 점검(깨진 필터 사용 금지), 발열, 어두운 공간의 동선; CORE 1-22 형광 선택 후 백색광만 사용 = 관찰 조건 누락; CORE 1-16",
    },
    {
      id: "pt-22",
      part: "work",
      area: "대비시험편",
      points: 3,
      prompt:
        "작업 중인 침투액의 성능이 의심된다. (1) 겉모습은 새 액과 같지만 대비시험편 비교 지시가 약하게 나왔다. 이 결과를 어떻게 판단해야 하는지 쓰시오. (2) 건식 현상제 분말에 형광 침투액이 묻어 있을 때 생길 수 있는 문제를 쓰시오. (3) 비교 기준이 되는 기준 재료를 보관할 때 주의할 점을 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 판단", model: "성능이 저하되었을 수 있으므로 외관만으로 적합하다고 확정하지 않고, 기준 재료와 같은 조건에서 비교해 사용 여부를 판단한다" },
        { kind: "self", label: "(2) 문제", model: "오염된 분말이 배경을 밝게 하거나 의사 지시를 만들 수 있다" },
        { kind: "self", label: "(3) 기준 재료 보관", model: "밀폐해 오염을 막고 제품 조건대로 보관하며, 사용 재료와 구별해 식별한다. 기준 재료를 열어 두면 비교 기준 자체가 변할 수 있다" },
      ],
      explanation:
        "침투액은 지시의 밝기·색·세척성 변화를 기준 재료와 비교해 관리하며, 외관이 같아도 비교 지시가 약하면 성능 저하를 의심한다. 건식 현상제에 형광 잔류물이 있으면 배경이나 의사 지시가 생길 수 있다. 증발한 작업액에 임의 성분을 보충하지 않고 지정된 절차를 따른다. 기준 재료도 개방해 방치하면 변할 수 있으므로 밀폐해 보관하고 사용 재료와 구별한다. 비교할 때는 공정 조건을 같게 둔다.",
      basis: "bq CORE 1-25 침투액 기준 재료 비교, 외관만으로 적합 확정 금지, 건식 분말 형광 잔류 → 배경·의사 지시, 임의 보충 금지, 기준 재료 보관; CORE 1-24 재료 비교는 조건 같게",
    },
    {
      id: "pt-23",
      part: "work",
      area: "탐상 방법과 기호",
      points: 3,
      prompt:
        "침투탐상의 검사계를 조합한다. (1) 검사계를 나누는 세 가지 축(무엇을 기준으로 나누는지)을 쓰시오. (2) 같은 제조사 제품이면 침투액·제거제·현상제를 임의로 섞어 써도 되는지 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 세 가지 축",
          count: 3,
          options: [
            ["표시 방식", "형광과 염색", "형광 염색 구분", "관찰 방식", "색소 종류", "침투액 종류"],
            ["제거 방식", "잉여 침투액 제거 방법", "수세 후유화 용제 제거", "제거 방법"],
            ["현상 방식", "현상제 종류", "현상 방법", "건식 습식 속건식"],
          ],
        },
        { kind: "self", label: "(2) 임의 혼합 여부", model: "안 된다. 시험·승인된 재료 계통인지 확인해야 하며, 같은 제조사라도 맞지 않는 조합은 검사계 성능을 보장하지 못한다" },
      ],
      explanation:
        "검사계는 표시 방식(형광·염색), 잉여 침투액 제거 방식(수세·후유화·용제 제거), 현상 방식(건식·수성 습식·속건식 등)의 조합으로 정한다. 색소 축과 제거 축은 서로 별개라서 예를 들어 VC-S는 염색·용제 제거·속건식 현상의 조합이다. 조합은 시험·승인된 재료 계통이어야 하며 같은 제조사라도 임의로 섞지 않는다. 고감도 침투액에 맞지 않는 제거제를 쓰면 검사계 성능이 보장되지 않고, 거친 표면에서는 감도와 배경을 함께 판단한다.",
      basis: "bq CORE 1-22 표시·제거·현상 방식의 조합, 조합 적합성(같은 제조사라도 임의 혼합 금지), 감도와 배경; CORE 1-8 색소 축과 제거 축 별개; 공개 실기문제 VC-S",
    },
    {
      id: "pt-24",
      part: "work",
      area: "지시 해석",
      points: 3,
      prompt:
        "지시를 해석하고 판정하는 단계에 대한 설명이다. 옳은 것을 모두 고르시오.",
      blanks: [
        {
          kind: "choice",
          label: "옳은 설명 (여러 개)",
          multi: true,
          options: [
            "KS 모양 분류(선상·원형상 등)에 넣었다면 그것으로 제품의 합부 판정까지 끝난 것이다",
            "합부 평가는 적용 문서의 허용 기준과 지시의 유형·크기·위치·방향·수량 등을 비교해 한다",
            "허용 기준이 불명확하면 검사자가 다른 제품의 허용 크기를 빌려 쓴다",
            "보수한 뒤에는 요구된 검사를 다시 해서 지시를 재확인한다",
          ],
          answer: [1, 3],
        },
      ],
      explanation:
        "판정은 검사 유효성 확인, 지시 해석(관련 여부와 원인), 지시 분류, 허용 기준과의 비교로 이어진다. 모양 분류는 분류 단계일 뿐 제품의 합격 기준은 별도이며, 일반 침투탐상 방법 규격만으로는 허용 기준이 정해지지 않는다. 기준이 불명확하면 적용 문서와 권한을 확인하고 검사자가 임의 허용값을 만들거나 다른 제품 기준을 쓰지 않는다. 보수 뒤에는 요구 검사를 다시 하며 보수 전 반응만으로 완료로 판단하지 않는다.",
      basis: "bq CORE 1-30 검사 유효성·해석·분류·합부 평가, KS 모양 분류 ≠ 합격 기준, 임의 허용값 금지, 다른 제품 기준 사용 금지, 보수 뒤 재확인; CORE 1-28 분류 ≠ 판정",
    },
    {
      id: "pt-25",
      part: "work",
      area: "지시 해석",
      points: 3,
      prompt:
        "검사 공정에서 문제가 생긴 상황이다. 각 상황에 대한 바른 판단을 쓰시오. (1) 수세 후 지시가 사라졌다. (2) 관찰할 때 필요한 자외선이 부족했고 그때는 지시가 보이지 않았다. (3) 지시가 보였지만 이를 닦아 지운 뒤 합격으로 처리하려 한다.",
      blanks: [
        { kind: "self", label: "(1) 수세 후 지시 사라짐", model: "실제 불연속이 없어졌다고 단정하지 않고 과세척으로 입구 속 침투액이 유실되었을 가능성을 검토해 재검사한다" },
        { kind: "self", label: "(2) 자외선 부족 중 무지시", model: "유효하지 않은 관찰 조건이므로 그때의 무지시를 합격으로 올리지 않고, 공정 상태를 확인해 재관찰·재검사한다" },
        { kind: "self", label: "(3) 지시를 지우고 합격 처리", model: "안 된다. 재검사는 원인과 적용 절차에 따라 공정을 다시 수행하는 것이며, 지시만 지운 뒤 합격으로 바꾸지 않는다" },
      ],
      explanation:
        "과세척은 지시를 약하게 하고 제거 부족은 배경을 키우므로, 세척 후 지시가 사라졌다면 입구 속 침투액 유실을 먼저 검토한다. 관찰 조건(자외선·밝기·시점·암순응)이 벗어난 상태의 무지시는 유효한 합격 근거가 아니다. 재검사는 원인을 없앤 뒤 적용 절차에 따라 공정을 다시 수행하는 것이며 지시를 지우는 것이 아니다. 형상이 모호한 지시도 추측 판정으로 끝내지 않고 기록·확인한다.",
      basis: "bq CORE 1-36 제거 오류(과세척 지시 약화), 세척 후 지시 사라짐 ≠ 불연속 소멸, 자외선 부족 무지시 ≠ 합격, 재검사는 공정 재수행·지시만 지우기 금지, 모호한 지시 기록",
    },
    {
      id: "pt-26",
      part: "work",
      area: "적용 범위",
      points: 3,
      prompt:
        "검사 대상에 맞는 방법을 고른다. (1) 알루미늄 합금 부품의 표면 균열을 찾을 때 자분탐상 대신 침투탐상을 검토하는 이유를 쓰시오. (2) 강자성 강재의 표면 부근(표면 바로 아래 포함) 불연속을 찾을 때 검토할 수 있는 방법과 그 조건을 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 알루미늄에 침투탐상을 검토하는 이유", model: "알루미늄은 강자성이 아니어서 자분탐상의 기본 적용 조건과 맞지 않고, 침투탐상은 재료의 자성과 관계없이 표면으로 열린 불연속을 검출할 수 있기 때문이다" },
        { kind: "self", label: "(2) 방법과 조건", model: "자분탐상을 검토할 수 있다. 강자성 재료를 적절히 자화하고 자계가 결함을 가로지르도록 방향을 정해야 하며, 한 방향 무지시면 다른 방향도 확인한다" },
      ],
      explanation:
        "침투탐상은 표면으로 열린 불연속을 대상으로 하며 재료의 자성 조건이 필요 없고, 자분탐상은 강자성 재료를 자화해 누설자속에 자분을 모으므로 알루미늄의 표면 균열에는 기본 조건이 맞지 않는다. 반대로 강자성 강재의 표면 부근 불연속은 자분탐상을 검토할 수 있는데, 자계를 가로지르는 결함이 유리하고 자계와 평행한 결함은 불리하므로 자화 방향을 정하고 필요하면 다른 방향도 적용한다. 표면이 열리지 않은 내부 불연속은 두 방법 모두 기본 대상이 아니다.",
      basis: "bq CORE 1-2 PT는 표면 개구·MT는 자기적 조건, 알루미늄 표면 균열은 MT 조건 불일치 → PT 검토, 강자성 표면 부근 MT, 자계 직각·평행, 한 방향 무지시; CORE 1-4 표면 개구 대상",
    },
    {
      id: "pt-27",
      part: "work",
      area: "탐상 공정",
      points: 3,
      prompt:
        "형상이 복잡한 부품에 침투액을 분무했다. 확인해 보니 오목한 안쪽 면 일부가 젖지 않았다. (1) 이 상태로 계속 진행해도 되는지와 그 이유를 쓰시오. (2) 침투액을 적용하는 방법 3가지를 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 진행 여부와 이유", model: "안 된다. 요구 검사 면 전체를 빠짐없이 적셔야 하므로 젖지 않은 면은 검사 조건을 충족하지 못한다. 시간을 지켜도 미도포가 있으면 결과를 믿을 수 없다" },
        {
          kind: "list",
          label: "(2) 적용 방법 3가지",
          count: 3,
          options: [
            ["분무", "스프레이", "분무법", "에어로졸 분무"],
            ["침지", "담금", "침적", "침지법", "침적법"],
            ["붓칠", "붓", "솔칠", "브러시", "붓도포"],
          ],
        },
      ],
      explanation:
        "침투액은 요구 검사 면 전체에 도달해야 하며, 분무했다는 사실보다 빠짐없이 적셨는지가 중요하다. 틈·가려진 면·음영부는 형상에 맞춰 도포 상태를 확인한다. 침투시간을 지켰어도 미도포가 있으면 그 부분은 검사하지 않은 것과 같다. 적용 방법에는 침지·분무·붓칠 등이 있으며 제품·형상·절차에 맞춰 고른다.",
      basis: "bq CORE 1-11 도포 범위(요구 면 전체·음영·복잡 형상), 도포 방법 침지·분무·붓칠, 시간 관리와 표면 상태 관리 함께; CORE 1-23 분무·침적·기타 적용 기구",
    },
    {
      id: "pt-28",
      part: "work",
      area: "적용 범위",
      points: 3,
      prompt:
        "침투액의 적심성에 대한 설명이다. 옳은 것을 모두 고르시오.",
      blanks: [
        {
          kind: "choice",
          label: "옳은 설명 (여러 개)",
          multi: true,
          options: [
            "다른 조건이 같다면 접촉각이 작을수록 액체가 고체를 잘 적신다",
            "표면장력이 큰 액체일수록 항상 침투력이 크다",
            "같은 액체라도 깨끗한 표면과 기름으로 오염된 표면에서 퍼지는 정도가 다를 수 있다",
            "방울이 퍼지지 않고 모이면 적심성이 부족할 가능성이 있다",
          ],
          answer: [0, 2, 3],
        },
      ],
      explanation:
        "작은 접촉각은 액체가 고체를 잘 적시는 상태다. 단순 모세관 모델에서는 표면장력과 접촉각의 코사인이 함께 들어가므로 표면장력이 크다고 침투력이 크다고 확정할 수 없고, 표면장력이 낮아도 적심이 좋아져 유리할 수 있다. 적심성은 액체만의 고정된 성질이 아니라 고체와 표면 상태에 따라 달라지므로, 방울이 모이면 액체·표면 조합과 오염을 확인한다. 전처리가 중요한 이유이기도 하다.",
      basis: "bq CORE 1-5 접촉각 작을수록 적심 유리, 높은 γ만으로 우수 단정 불가, 오염에 따라 접촉각 변화, 방울이 모임 → 적심성 부족 가능; CORE 1-6 γcosθ",
    },
    {
      id: "pt-29",
      part: "work",
      area: "지시 기록",
      points: 3,
      prompt:
        "같은 직선상에 놓인 두 지시의 길이가 4 mm와 5 mm이고, 둘 사이 간격은 1.5 mm이다. 이 연습에서는 KS의 연속 지시 조건(거의 같은 직선상, 간격 조건 충족)을 만족한다고 본다. (1) 연속 지시로 합산한 길이를 구하시오. (2) 이 연속 지시를 기록할 때 함께 적어야 할 것 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 합산 길이", answer: 10.5, abs: 0, unit: "mm" },
        {
          kind: "list",
          label: "(2) 함께 적을 것 2가지",
          count: 2,
          options: [
            ["기준점에서의 위치", "위치", "기준점", "기준점과 방향", "기준점으로부터 거리"],
            ["방향", "지시의 방향", "배열 방향"],
            ["폭", "지시 폭"],
            ["분류", "지시 분류", "연속 지시로 분류"],
          ],
        },
      ],
      showWork: true,
      explanation:
        "연속 지시는 거의 같은 직선상에 있는 지시들을 간격까지 포함해 하나로 합산하므로 4 + 1.5 + 5 = 10.5 mm이다. 간격을 빼고 9 mm로 적으면 조건의 정의와 다르다. 기록에는 감독위원이 정한 기준점에서의 위치와 방향, 길이·폭, 분류 결과를 함께 적어 다시 찾을 수 있게 한다. 분류는 판정이 아니므로 합격 여부는 적용 기준으로 따로 평가한다.",
      basis: "bq CORE 1-28 KS 연속 지시: 거의 같은 직선상·간격 포함 합산(예 3+2+4=9 mm), 분류 ≠ 판정; CORE 1-31 기준점·방향·거리, 길이·폭·위치 기록; CONTENT_REVIEW 근접 일렬 간격 2 mm 이하 합산(문제는 조건 충족을 전제로 명시)",
    },
    {
      id: "pt-30",
      part: "work",
      area: "안전·후처리",
      points: 3,
      prompt:
        "침투탐상 작업장의 전기·작업 환경 안전에 대한 문항이다. (1) 자외선 등 전기 장치가 젖거나 손상되었을 때의 조치를 쓰시오. (2) 약품을 밀폐된 공간에서 써야 할 때 단순한 암실 작업과 달리 확인할 현장 절차 2가지를 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 젖거나 손상된 전기 장치", model: "작업을 중단하고 적절한 점검을 받는다. 통전된 장비를 임의로 분해하거나 수리하지 않는다" },
        {
          kind: "list",
          label: "(2) 확인할 절차 2가지",
          count: 2,
          options: [
            ["환기", "환기 확인", "환기 조건"],
            ["진입 절차", "출입 절차", "밀폐공간 진입 절차", "진입 허가"],
            ["비상 대응", "비상 대응 절차", "응급 대응", "구조 대응"],
          ],
        },
      ],
      explanation:
        "전원선·접속부 등 전기 설비는 젖은 환경과 약품 사용 조건을 고려해 점검하고, 젖거나 손상되면 작업을 멈추고 적절한 점검을 받으며 통전 상태에서 임의로 분해·수리하지 않는다. 약품을 밀폐된 공간에서 쓰는 것은 단순한 암실 작업과 위험이 다르므로 진입·환기·비상 대응 같은 현장 절차를 확인한다. 형광 검사를 한다는 이유로 약품·전기·밀폐 환경의 다른 위험을 배제하지 않는다.",
      basis: "bq CORE 1-35 전기 점검, 젖거나 손상된 장치 → 작업 중단·점검·임의 분해 금지, 밀폐 공간 약품 사용 → 진입·환기·비상 대응 절차, 다른 위험 배제 금지",
    },
  ],
};
