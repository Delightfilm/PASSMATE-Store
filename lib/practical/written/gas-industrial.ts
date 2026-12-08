import type { WrittenSet } from "../written-types";

/**
 * 가스산업기사 실기 답안 연습 (과목: 가스실무, 복합형 = 필답형 + 작업형)
 * 근거 원고: passmate-store-pdf/_production/jobs/no/draft (CORE·SHEET·MASTER, 사실 검수 완료본)
 * 기출 문항·시험 영상을 옮기지 않고 원고의 기준값과 기초 화학·물리·공학 계산으로 새로 구성했다.
 * 작업형 장면은 PASSMATE가 직접 그린 SVG다. 배점은 Q-Net 종목정보(필답형 60점, 작업형 40점)를 따른다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const NAVY = "#1e3a5f";

/** 배관: 남색 테두리 + 회색 속 */
const pipe = (d: string, w = 10) =>
  `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="${w + 4}" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="#cbd5e1" stroke-width="${w}" stroke-linejoin="round"/>`;

/** 서 있는 작업자 (머리 중심 x, hy / 발바닥 gy) */
const person = (x: number, hy: number, gy: number) =>
  `<rect x="${x - 15}" y="${hy + 92}" width="13" height="${gy - hy - 92}" rx="5" fill="${NAVY}"/>` +
  `<rect x="${x + 2}" y="${hy + 92}" width="13" height="${gy - hy - 92}" rx="5" fill="${NAVY}"/>` +
  `<rect x="${x - 19}" y="${hy + 18}" width="38" height="80" rx="10" fill="#2563eb" stroke="${NAVY}" stroke-width="2"/>` +
  `<circle cx="${x}" cy="${hy}" r="15" fill="#f2c9a0" stroke="${NAVY}" stroke-width="2"/>` +
  `<path d="M${x - 17} ${hy - 3} A17 17 0 0 1 ${x + 17} ${hy - 3} Z" fill="#f59e0b" stroke="${NAVY}" stroke-width="2"/>`;

/** 팔: 어깨에서 손까지 */
const arm = (x1: number, y1: number, x2: number, y2: number) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>` +
  `<circle cx="${x2}" cy="${y2}" r="6" fill="#f2c9a0" stroke="${NAVY}" stroke-width="1.5"/>`;

/** 가로 배관 위 차단밸브(나비넥타이 모양) */
const hValve = (x: number, y: number) =>
  `<polygon points="${x - 12},${y - 10} ${x - 12},${y + 10} ${x},${y}" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>` +
  `<polygon points="${x + 12},${y - 10} ${x + 12},${y + 10} ${x},${y}" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>` +
  `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 18}" stroke="${NAVY}" stroke-width="2"/>` +
  `<line x1="${x - 10}" y1="${y - 18}" x2="${x + 10}" y2="${y - 18}" stroke="${NAVY}" stroke-width="3" stroke-linecap="round"/>`;

/** 압력계 */
const gauge = (cx: number, cy: number) =>
  `<circle cx="${cx}" cy="${cy}" r="16" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>` +
  `<line x1="${cx}" y1="${cy}" x2="${cx + 8}" y2="${cy - 9}" stroke="${NAVY}" stroke-width="2" stroke-linecap="round"/>` +
  `<circle cx="${cx}" cy="${cy}" r="2.5" fill="${NAVY}"/>`;

const FRAME = `<rect width="640" height="400" fill="#ffffff"/>
<rect x="10" y="10" width="620" height="380" rx="16" fill="#f8fafc"/>`;
const FRAME_LINE = `<rect x="10" y="10" width="620" height="380" rx="16" fill="none" stroke="${NAVY}" stroke-width="2"/>`;

/** v01 2단 왕복동 압축기 */
const SCENE_COMPRESSOR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="11" y="330" width="618" height="59" fill="#e2e8f0"/>
<line x1="11" y1="330" x2="629" y2="330" stroke="#94a3b8" stroke-width="2"/>
<text x="30" y="368" font-size="16" font-weight="700" fill="${NAVY}">압축기실</text>
${pipe("M18 118 H130 V150")}
${pipe("M180 150 V96 H220")}
${pipe("M350 96 H360 V175")}
${pipe("M380 205 H604")}
<polygon points="604,195 622,205 604,215" fill="${NAVY}"/>
<polygon points="22,110 36,118 22,126" fill="${NAVY}"/>
<line x1="60" y1="112" x2="60" y2="102" stroke="${NAVY}" stroke-width="3"/>
${gauge(60, 86)}
<rect x="18" y="40" width="96" height="24" rx="6" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<text x="66" y="57" font-size="12" font-weight="700" fill="${NAVY}" text-anchor="middle">100 kPa(abs)</text>
<rect x="220" y="74" width="130" height="44" rx="22" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<line x1="238" y1="88" x2="332" y2="88" stroke="#2563eb" stroke-width="2"/>
<line x1="238" y1="96" x2="332" y2="96" stroke="#2563eb" stroke-width="2"/>
<line x1="238" y1="104" x2="332" y2="104" stroke="#2563eb" stroke-width="2"/>
<line x1="248" y1="74" x2="248" y2="48" stroke="${NAVY}" stroke-width="4"/>
<line x1="322" y1="74" x2="322" y2="48" stroke="${NAVY}" stroke-width="4"/>
<polygon points="242,52 254,52 248,62" fill="#2563eb"/>
<polygon points="316,58 328,58 322,48" fill="#2563eb"/>
<text x="285" y="44" font-size="12" fill="${NAVY}" text-anchor="middle">냉각수</text>
<text x="200" y="74" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">①</text>
<line x1="366" y1="130" x2="392" y2="130" stroke="${NAVY}" stroke-width="3"/>
${gauge(408, 130)}
<rect x="390" y="88" width="36" height="24" rx="6" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<text x="408" y="106" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">?</text>
<line x1="540" y1="199" x2="540" y2="170" stroke="${NAVY}" stroke-width="3"/>
${gauge(540, 154)}
<rect x="488" y="104" width="104" height="24" rx="6" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<text x="540" y="121" font-size="12" font-weight="700" fill="${NAVY}" text-anchor="middle">1.6 MPa(abs)</text>
<rect x="80" y="262" width="330" height="50" rx="8" fill="#cbd5e1" stroke="${NAVY}" stroke-width="2"/>
<rect x="96" y="312" width="22" height="18" fill="#94a3b8" stroke="${NAVY}" stroke-width="1.5"/>
<rect x="372" y="312" width="22" height="18" fill="#94a3b8" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="410" y1="287" x2="432" y2="287" stroke="${NAVY}" stroke-width="7"/>
<rect x="432" y="258" width="92" height="58" rx="12" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<line x1="448" y1="272" x2="508" y2="272" stroke="#94a3b8" stroke-width="2"/>
<line x1="448" y1="287" x2="508" y2="287" stroke="#94a3b8" stroke-width="2"/>
<line x1="448" y1="302" x2="508" y2="302" stroke="#94a3b8" stroke-width="2"/>
<rect x="446" y="316" width="16" height="14" fill="#94a3b8"/>
<rect x="494" y="316" width="16" height="14" fill="#94a3b8"/>
<rect x="110" y="150" width="90" height="112" rx="6" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<line x1="102" y1="172" x2="208" y2="172" stroke="#94a3b8" stroke-width="3"/>
<line x1="102" y1="190" x2="208" y2="190" stroke="#94a3b8" stroke-width="3"/>
<line x1="102" y1="236" x2="208" y2="236" stroke="#94a3b8" stroke-width="3"/>
<text x="155" y="219" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">1단</text>
<rect x="320" y="175" width="60" height="87" rx="6" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<line x1="314" y1="190" x2="386" y2="190" stroke="#94a3b8" stroke-width="3"/>
<line x1="314" y1="248" x2="386" y2="248" stroke="#94a3b8" stroke-width="3"/>
<text x="350" y="225" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">2단</text>
${FRAME_LINE}
</svg>`;

/** v02 탱크로리 이입 작업 */
const SCENE_LORRY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="11" y="318" width="618" height="71" fill="#e2e8f0"/>
<line x1="11" y1="318" x2="629" y2="318" stroke="#94a3b8" stroke-width="2"/>
<rect x="24" y="196" width="80" height="86" rx="10" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<rect x="34" y="206" width="48" height="30" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<rect x="104" y="168" width="206" height="100" rx="48" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<text x="207" y="226" font-size="22" font-weight="700" fill="${NAVY}" text-anchor="middle">LPG</text>
<rect x="24" y="268" width="296" height="14" rx="3" fill="${NAVY}"/>
<circle cx="62" cy="298" r="20" fill="${NAVY}"/><circle cx="62" cy="298" r="8" fill="#94a3b8"/>
<circle cx="164" cy="298" r="20" fill="${NAVY}"/><circle cx="164" cy="298" r="8" fill="#94a3b8"/>
<circle cx="266" cy="298" r="20" fill="${NAVY}"/><circle cx="266" cy="298" r="8" fill="#94a3b8"/>
<polygon points="204,318 230,318 230,302" fill="#f59e0b" stroke="${NAVY}" stroke-width="2"/>
<rect x="294" y="236" width="26" height="28" rx="4" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<line x1="307" y1="236" x2="307" y2="226" stroke="${NAVY}" stroke-width="2"/>
<line x1="298" y1="226" x2="316" y2="226" stroke="${NAVY}" stroke-width="3" stroke-linecap="round"/>
<path d="M314 264 C 344 316, 420 322, 472 304 S 516 276, 520 258" fill="none" stroke="${NAVY}" stroke-width="5"/>
<rect x="440" y="148" width="180" height="86" rx="43" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<rect x="462" y="234" width="24" height="84" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<rect x="574" y="234" width="24" height="84" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<rect x="512" y="234" width="16" height="24" fill="#cbd5e1" stroke="${NAVY}" stroke-width="2"/>
<rect x="550" y="266" width="12" height="52" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<line x1="544" y1="262" x2="568" y2="262" stroke="${NAVY}" stroke-width="2.5"/>
<line x1="548" y1="256" x2="564" y2="256" stroke="${NAVY}" stroke-width="2.5"/>
<line x1="552" y1="250" x2="560" y2="250" stroke="${NAVY}" stroke-width="2.5"/>
<path d="M556 272 C 540 292, 548 310, 530 312" fill="none" stroke="#f59e0b" stroke-width="4"/>
<polygon points="532,305 518,308 518,316 532,319" fill="${NAVY}"/>
${person(370, 196, 318)}
${arm(354, 228, 340, 246)}
<rect x="330" y="240" width="18" height="10" rx="3" fill="#94a3b8" stroke="${NAVY}" stroke-width="1.5"/>
<path d="M330 245 C 320 226, 302 230, 292 245 C 302 260, 320 264, 330 245 Z" fill="#f59e0b" stroke="#dc2626" stroke-width="2"/>
<path d="M326 245 C 318 236, 308 238, 302 245 C 308 252, 318 254, 326 245 Z" fill="#dc2626"/>
${FRAME_LINE}
</svg>`;

/** v03 저장탱크 안전장치·액면계 */
const SCENE_TANK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="11" y="330" width="618" height="59" fill="#e2e8f0"/>
<line x1="11" y1="330" x2="629" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="120" y="316" width="310" height="14" fill="#cbd5e1" stroke="${NAVY}" stroke-width="2"/>
<rect x="140" y="268" width="30" height="48" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<rect x="380" y="268" width="30" height="48" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<rect x="90" y="150" width="370" height="120" rx="60" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<rect x="222" y="194" width="116" height="32" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="280" y="215" font-size="14" font-weight="700" fill="${NAVY}" text-anchor="middle">내용적 20 m³</text>
<line x1="180" y1="150" x2="180" y2="134" stroke="${NAVY}" stroke-width="6"/>
<polygon points="168,110 192,110 180,122" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<polygon points="168,134 192,134 180,122" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<line x1="180" y1="122" x2="204" y2="122" stroke="${NAVY}" stroke-width="2"/>
<ellipse cx="207" cy="122" rx="4" ry="11" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<rect x="216" y="110" width="42" height="24" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="237" y="127" font-size="13" font-weight="700" fill="${NAVY}" text-anchor="middle">닫힘</text>
<line x1="180" y1="110" x2="180" y2="96" stroke="${NAVY}" stroke-width="6"/>
<rect x="166" y="70" width="28" height="26" rx="4" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<rect x="172" y="48" width="16" height="22" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<path d="M174 52 L186 56 L174 60 L186 64 L174 68" fill="none" stroke="${NAVY}" stroke-width="1.5"/>
${pipe("M194 84 H232 V24", 6)}
<text x="146" y="86" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">③</text>
<line x1="330" y1="150" x2="330" y2="132" stroke="${NAVY}" stroke-width="4"/>
${gauge(330, 116)}
<line x1="452" y1="168" x2="490" y2="168" stroke="${NAVY}" stroke-width="5"/>
<line x1="452" y1="254" x2="490" y2="254" stroke="${NAVY}" stroke-width="5"/>
<rect x="486" y="146" width="22" height="126" rx="6" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<rect x="490" y="156" width="14" height="112" rx="3" fill="#2563eb"/>
<line x1="510" y1="152" x2="518" y2="152" stroke="${NAVY}" stroke-width="2"/>
<line x1="510" y1="209" x2="516" y2="209" stroke="${NAVY}" stroke-width="2"/>
<line x1="510" y1="266" x2="518" y2="266" stroke="${NAVY}" stroke-width="2"/>
<text x="522" y="156" font-size="11" fill="${NAVY}">100</text>
<text x="522" y="270" font-size="11" fill="${NAVY}">0</text>
<rect x="528" y="104" width="92" height="34" rx="6" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<text x="574" y="127" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">액면 95 %</text>
<line x1="528" y1="128" x2="508" y2="156" stroke="${NAVY}" stroke-width="1.5"/>
${FRAME_LINE}
</svg>`;

/** v04 외부전원 전기방식 */
const SCENE_CP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="11" y="170" width="618" height="219" fill="#e2e8f0"/>
<line x1="11" y1="170" x2="629" y2="170" stroke="#94a3b8" stroke-width="2"/>
<rect x="30" y="290" width="580" height="28" rx="14" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<polygon points="468,291 476,297 484,291 494,299 504,291 512,297 512,317 502,311 492,317 482,311 472,317 468,311" fill="#94a3b8" stroke="${NAVY}" stroke-width="1.5"/>
<circle cx="480" cy="304" r="2.5" fill="${NAVY}"/><circle cx="494" cy="308" r="2.5" fill="${NAVY}"/><circle cx="503" cy="302" r="2.5" fill="${NAVY}"/>
<rect x="60" y="66" width="122" height="88" rx="8" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<rect x="84" y="78" width="74" height="26" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="121" y="96" font-size="14" font-weight="700" fill="${NAVY}" text-anchor="middle">DC</text>
<text x="90" y="132" font-size="18" font-weight="700" fill="${NAVY}" text-anchor="middle">+</text>
<text x="150" y="132" font-size="18" font-weight="700" fill="${NAVY}" text-anchor="middle">−</text>
<circle cx="90" cy="148" r="6" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<circle cx="150" cy="148" r="6" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="40" y="76" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">①</text>
<path d="M90 154 V290" fill="none" stroke="${NAVY}" stroke-width="3"/>
<circle cx="90" cy="290" r="4" fill="${NAVY}"/>
<path d="M150 154 V208 H270 V222" fill="none" stroke="${NAVY}" stroke-width="3"/>
<rect x="260" y="222" width="20" height="44" rx="4" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<text x="300" y="250" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">③</text>
<rect x="372" y="118" width="16" height="52" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<rect x="350" y="82" width="60" height="38" rx="6" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="380" y="108" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">V</text>
<text x="428" y="98" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">②</text>
<path d="M380 170 V290" fill="none" stroke="${NAVY}" stroke-width="2.5"/>
<circle cx="380" cy="290" r="4" fill="${NAVY}"/>
<path d="M410 110 H440 V192" fill="none" stroke="${NAVY}" stroke-width="2.5"/>
<rect x="433" y="192" width="14" height="34" rx="4" fill="#f59e0b" stroke="${NAVY}" stroke-width="2"/>
<text x="466" y="216" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">④</text>
${FRAME_LINE}
</svg>`;

/** v05 정압기실 (두 계통) */
const govLine = (y: number, label: string, tag: string, mark: boolean) => `
${pipe(`M70 ${y} H570`)}
${hValve(120, y)}
<rect x="166" y="${y - 16}" width="40" height="32" rx="4" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<line x1="176" y1="${y - 12}" x2="176" y2="${y + 12}" stroke="#2563eb" stroke-width="1.5"/>
<line x1="186" y1="${y - 12}" x2="186" y2="${y + 12}" stroke="#2563eb" stroke-width="1.5"/>
<line x1="196" y1="${y - 12}" x2="196" y2="${y + 12}" stroke="#2563eb" stroke-width="1.5"/>
<ellipse cx="300" cy="${y}" rx="26" ry="17" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<line x1="300" y1="${y - 17}" x2="300" y2="${y - 30}" stroke="${NAVY}" stroke-width="3"/>
<path d="M268 ${y - 30} A32 16 0 0 1 332 ${y - 30} Z" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<path d="M360 ${y - 66} H300 V${y - 46}" fill="none" stroke="#2563eb" stroke-width="2.5"/>
<path d="M450 ${y - 6} V${y - 66} H392" fill="none" stroke="#2563eb" stroke-width="2.5"/>
<rect x="360" y="${y - 78}" width="32" height="24" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<path d="M368 ${y - 78} V${y - 86} M376 ${y - 78} V${y - 86} M384 ${y - 78} V${y - 86}" stroke="${NAVY}" stroke-width="2"/>
${hValve(510, y)}
<rect x="226" y="${y + 14}" width="44" height="22" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>
<text x="248" y="${y + 30}" font-size="12" font-weight="700" fill="${NAVY}" text-anchor="middle">${tag}</text>
<text x="46" y="${y + 6}" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">${label}</text>
${mark ? `<text x="412" y="${y - 60}" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">②</text><text x="470" y="${y - 28}" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">③</text>` : ""}`;

const SCENE_GOVERNOR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="11" y="336" width="618" height="53" fill="#e2e8f0"/>
<line x1="11" y1="336" x2="629" y2="336" stroke="#94a3b8" stroke-width="2"/>
<text x="30" y="372" font-size="16" font-weight="700" fill="${NAVY}">정압기실</text>
<rect x="520" y="24" width="84" height="30" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<line x1="530" y1="32" x2="594" y2="32" stroke="#94a3b8" stroke-width="2"/>
<line x1="530" y1="39" x2="594" y2="39" stroke="#94a3b8" stroke-width="2"/>
<line x1="530" y1="46" x2="594" y2="46" stroke="#94a3b8" stroke-width="2"/>
${pipe("M14 205 H70 M70 140 V270 M570 140 V270 M570 205 H626")}
<text x="34" y="196" font-size="12" fill="${NAVY}" text-anchor="middle">입구</text>
<text x="606" y="196" font-size="12" fill="${NAVY}" text-anchor="middle">출구</text>
${govLine(140, "A", "운전", true)}
${govLine(270, "B", "대기", false)}
${FRAME_LINE}
</svg>`;

/** v06 건물 외벽의 가스계량기 */
const SCENE_METER = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<line x1="11" y1="70" x2="629" y2="70" stroke="#e2e8f0" stroke-width="2"/>
<line x1="11" y1="130" x2="629" y2="130" stroke="#e2e8f0" stroke-width="2"/>
<line x1="11" y1="270" x2="629" y2="270" stroke="#e2e8f0" stroke-width="2"/>
<rect x="11" y="330" width="618" height="59" fill="#e2e8f0"/>
<line x1="11" y1="330" x2="629" y2="330" stroke="#94a3b8" stroke-width="2"/>
${pipe("M292 150 V100 H196", 8)}
<rect x="188" y="92" width="8" height="16" fill="${NAVY}"/>
${pipe("M338 150 V108", 8)}
<rect x="330" y="100" width="16" height="8" fill="${NAVY}"/>
<rect x="280" y="150" width="70" height="80" rx="8" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<rect x="291" y="162" width="48" height="22" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>
<text x="315" y="178" font-size="11" fill="${NAVY}" text-anchor="middle">00123</text>
<rect x="390" y="150" width="50" height="80" rx="6" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<circle cx="415" cy="182" r="14" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<line x1="405" y1="182" x2="425" y2="182" stroke="${NAVY}" stroke-width="1.5"/>
<rect x="404" y="206" width="22" height="10" rx="2" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="350" y1="138" x2="390" y2="138" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="350" y1="132" x2="350" y2="144" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="390" y1="132" x2="390" y2="144" stroke="${NAVY}" stroke-width="1.5"/>
<text x="370" y="128" font-size="12" font-weight="700" fill="${NAVY}" text-anchor="middle">40 cm</text>
<rect x="196" y="174" width="30" height="32" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<circle cx="205" cy="190" r="3" fill="${NAVY}"/><circle cx="217" cy="190" r="3" fill="${NAVY}"/>
<line x1="226" y1="200" x2="280" y2="200" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="226" y1="194" x2="226" y2="206" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="280" y1="194" x2="280" y2="206" stroke="${NAVY}" stroke-width="1.5"/>
<text x="253" y="191" font-size="12" font-weight="700" fill="${NAVY}" text-anchor="middle">35 cm</text>
<circle cx="268" cy="250" r="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<circle cx="476" cy="250" r="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<line x1="272" y1="250" x2="300" y2="250" stroke="${NAVY}" stroke-width="4"/>
<line x1="300" y1="250" x2="360" y2="250" stroke="#f59e0b" stroke-width="3"/>
<line x1="360" y1="250" x2="472" y2="250" stroke="${NAVY}" stroke-width="4"/>
<line x1="352" y1="230" x2="352" y2="250" stroke="${NAVY}" stroke-width="1.5"/>
<text x="356" y="268" font-size="12" font-weight="700" fill="${NAVY}">10 cm</text>
<line x1="246" y1="230" x2="246" y2="330" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="240" y1="230" x2="276" y2="230" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="240" y1="330" x2="252" y2="330" stroke="${NAVY}" stroke-width="1.5"/>
<text x="238" y="294" font-size="12" font-weight="700" fill="${NAVY}" text-anchor="end">1.8 m</text>
<line x1="350" y1="300" x2="520" y2="300" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="350" y1="294" x2="350" y2="306" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="520" y1="294" x2="520" y2="306" stroke="${NAVY}" stroke-width="1.5"/>
<text x="435" y="292" font-size="12" font-weight="700" fill="${NAVY}" text-anchor="middle">1.2 m</text>
<rect x="522" y="282" width="58" height="48" rx="4" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<line x1="522" y1="298" x2="580" y2="298" stroke="${NAVY}" stroke-width="1.5"/>
<path d="M530 282 C 524 262, 540 258, 538 240 C 548 252, 552 262, 548 282 Z" fill="#f59e0b" stroke="#dc2626" stroke-width="2"/>
<path d="M550 282 C 548 262, 562 252, 560 232 C 574 248, 576 266, 570 282 Z" fill="#f59e0b" stroke="#dc2626" stroke-width="2"/>
${FRAME_LINE}
</svg>`;

/** v07 펌프실 방폭 전기기기 */
const SCENE_PUMPROOM = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="11" y="330" width="618" height="59" fill="#e2e8f0"/>
<line x1="11" y1="330" x2="629" y2="330" stroke="#94a3b8" stroke-width="2"/>
<text x="30" y="368" font-size="16" font-weight="700" fill="${NAVY}">펌프실</text>
${pipe("M14 270 H190")}
${pipe("M220 238 V120 H626")}
<path d="M90 172 V320 H300" fill="none" stroke="#94a3b8" stroke-width="5"/>
<rect x="150" y="304" width="300" height="26" rx="4" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<circle cx="220" cy="270" r="34" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<circle cx="220" cy="270" r="10" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<rect x="254" y="262" width="38" height="16" fill="#cbd5e1" stroke="${NAVY}" stroke-width="2"/>
<rect x="292" y="238" width="128" height="66" rx="12" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<line x1="306" y1="248" x2="306" y2="294" stroke="#94a3b8" stroke-width="2"/>
<line x1="318" y1="248" x2="318" y2="294" stroke="#94a3b8" stroke-width="2"/>
<line x1="396" y1="248" x2="396" y2="294" stroke="#94a3b8" stroke-width="2"/>
<line x1="408" y1="248" x2="408" y2="294" stroke="#94a3b8" stroke-width="2"/>
<rect x="330" y="256" width="56" height="28" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="358" y="276" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">Ex e</text>
<text x="440" y="250" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">①</text>
<rect x="56" y="104" width="70" height="68" rx="6" fill="#e2e8f0" stroke="${NAVY}" stroke-width="3"/>
<circle cx="64" cy="112" r="3" fill="${NAVY}"/><circle cx="118" cy="112" r="3" fill="${NAVY}"/>
<circle cx="64" cy="164" r="3" fill="${NAVY}"/><circle cx="118" cy="164" r="3" fill="${NAVY}"/>
<rect x="68" y="124" width="46" height="26" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="91" y="143" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">Ex d</text>
<text x="146" y="118" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">②</text>
<line x1="350" y1="114" x2="350" y2="98" stroke="${NAVY}" stroke-width="4"/>
<rect x="322" y="58" width="56" height="40" rx="6" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="350" y="84" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">Ex i</text>
<text x="398" y="74" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="middle">③</text>
<rect x="566" y="288" width="34" height="28" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<circle cx="583" cy="302" r="5" fill="#2563eb"/>
${FRAME_LINE}
</svg>`;

/** v08 압축도시가스 자동차 충전 */
const SCENE_CNG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="11" y="330" width="618" height="59" fill="#e2e8f0"/>
<line x1="11" y1="330" x2="629" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="24" y="30" width="592" height="30" rx="6" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<rect x="24" y="60" width="14" height="270" fill="#cbd5e1" stroke="${NAVY}" stroke-width="2"/>
<rect x="602" y="60" width="14" height="270" fill="#cbd5e1" stroke="${NAVY}" stroke-width="2"/>
<rect x="360" y="150" width="60" height="180" rx="8" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<rect x="372" y="166" width="36" height="28" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="390" y="185" font-size="11" font-weight="700" fill="${NAVY}" text-anchor="middle">CNG</text>
<path d="M140 240 L166 202 L262 202 L290 240 Z" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<line x1="214" y1="202" x2="214" y2="240" stroke="${NAVY}" stroke-width="2"/>
<rect x="92" y="238" width="222" height="70" rx="18" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<rect x="80" y="294" width="14" height="8" rx="2" fill="#94a3b8" stroke="${NAVY}" stroke-width="1.5"/>
<circle cx="66" cy="292" r="8" fill="#94a3b8" opacity="0.8"/>
<circle cx="52" cy="276" r="10" fill="#94a3b8" opacity="0.7"/>
<circle cx="62" cy="256" r="9" fill="#94a3b8" opacity="0.6"/>
<circle cx="136" cy="310" r="20" fill="${NAVY}"/><circle cx="136" cy="310" r="8" fill="#94a3b8"/>
<circle cx="268" cy="310" r="20" fill="${NAVY}"/><circle cx="268" cy="310" r="8" fill="#94a3b8"/>
<circle cx="300" cy="262" r="6" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<path d="M366 226 C 340 230, 330 262, 306 262" fill="none" stroke="${NAVY}" stroke-width="5"/>
${person(476, 170, 330)}
${arm(460, 204, 456, 184)}
<rect x="436" y="180" width="16" height="6" rx="1.5" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>
<rect x="432" y="180" width="5" height="6" rx="1.5" fill="#dc2626"/>
<path d="M434 176 C 426 166, 440 160, 432 148 C 426 140, 436 134, 432 126" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
<rect x="556" y="222" width="10" height="108" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<rect x="540" y="190" width="42" height="34" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<circle cx="561" cy="207" r="9" fill="#dc2626" stroke="${NAVY}" stroke-width="1.5"/>
<text x="530" y="200" font-size="20" font-weight="700" fill="${NAVY}" text-anchor="end">②</text>
${FRAME_LINE}
</svg>`;

export const gasIndustrialSet: WrittenSet = {
  slug: "가스산업기사",
  subject: "가스실무",
  timeLimitSeconds: 9000,
  parts: [
    { id: "written", name: "필답형", seconds: 5400, points: 60 },
    { id: "video", name: "작업형", seconds: 3600, points: 40 },
  ],
  items: [
    // ───────────── 필답형 ─────────────
    {
      id: "gi-w01",
      part: "written",
      area: "기체 상태 환산",
      points: 5,
      prompt:
        "내용적 50 L인 압축가스 용기의 압력계가 게이지압력 14.7 MPa를 가리키고, 현지 대기압은 0.1 MPa, 가스 온도는 35 ℃이다. 압축계수는 이 상태에서 Z₁ = 0.95, 기준상태(0 ℃, 101.325 kPa)에서 Z₂ = 1.00으로 주어졌고 T(K) = t(℃) + 273.15로 한다. (1) 용기 안의 절대압력을 구하시오. (2) 같은 가스량을 기준상태로 환산한 부피를 구하시오. (3) 압축계수를 무시(Z₁ = Z₂ = 1)하면 환산 부피가 얼마로 계산되는지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 절대압력", answer: 14.8, tolerance: 0.005, unit: "MPa" },
        { kind: "number", label: "(2) 기준상태 부피", answer: 6.8145, tolerance: 0.01, unit: "m³" },
        { kind: "number", label: "(3) Z를 무시한 부피", answer: 6.4737, tolerance: 0.01, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "절대압력은 게이지압력에 현지 대기압을 더해 14.7 + 0.1 = 14.8 MPa = 14,800 kPa이다. 가스량이 같으므로 V₂ = V₁(P₁/P₂)(T₂/T₁)(Z₂/Z₁) = 0.05 × (14,800/101.325) × (273.15/308.15) × (1.00/0.95) ≈ 6.81 m³이다. Z를 무시하면 0.05 × 146.06 × 0.8864 ≈ 6.47 m³로 약 5 % 작게 나온다. 압력비에는 절대압력, 온도비에는 K를 넣고, Z는 문제에서 주어진 값만 쓰며 임의로 가정하지 않는다.",
      basis: "CORE 1-1(5-21행) Pabs=Pg+Patm, T=t+273.15, 기준상태 조건 확인; CORE 1-2(32행) V₂=V₁(P₁/P₂)(T₂/T₁)(Z₂/Z₁); SHEET 2-1·2-2",
    },
    {
      id: "gi-w02",
      part: "written",
      area: "혼합가스 물성",
      points: 5,
      prompt:
        "몰분율이 메탄(CH₄) 0.85, 에탄(C₂H₆) 0.10, 질소(N₂) 0.05인 혼합가스가 있다. 원자량은 C 12, H 1, N 14, 공기의 평균 분자량은 29로 하고, 이상기체(Z = 1, Ru = 8.314 kJ/(kmol·K))로 본다. (1) 혼합가스의 평균 분자량 (2) 공기 대비 비중 (3) 400 kPa(abs), 20 ℃(293.15 K)에서의 밀도 (4) 같은 조건에서 에탄의 분압을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 평균 분자량", answer: 18, tolerance: 0.005, unit: "kg/kmol" },
        { kind: "number", label: "(2) 공기 대비 비중", answer: 0.6207, tolerance: 0.01 },
        { kind: "number", label: "(3) 밀도", answer: 2.9542, tolerance: 0.01, unit: "kg/m³" },
        { kind: "number", label: "(4) 에탄의 분압", answer: 40, tolerance: 0.005, unit: "kPa" },
      ],
      showWork: true,
      explanation:
        "분자량은 CH₄ 16, C₂H₆ 30, N₂ 28이므로 Mmix = ΣyiMi = 0.85×16 + 0.10×30 + 0.05×28 = 13.6 + 3.0 + 1.4 = 18.0 kg/kmol이다. 이상기체 근사의 공기 대비 비중은 18/29 ≈ 0.621로 공기보다 가볍다. 밀도는 ρ = PM/(ZRuT) = 400×18/(8.314×293.15) ≈ 2.95 kg/m³이다. 분압은 pi = yiP이므로 에탄은 0.10 × 400 = 40 kPa이다. 질소는 타지 않지만 평균 분자량과 비중에는 포함된다.",
      basis: "CORE 1-3(41-57행) pi=yiP, Mmix=ΣyiMi, ρ=PM/(ZRuT), 공기 기준 비중 Mgas/Mair; SHEET 2-3",
    },
    {
      id: "gi-w03",
      part: "written",
      area: "연소·폭발 범위",
      points: 5,
      prompt:
        "가연성 성분이 메탄 80 vol%, 에탄 15 vol%, 프로판 5 vol%인 혼합가스가 있다. 이 문제에서는 공기 중 폭발범위를 메탄 5~15 vol%, 에탄 3~12.4 vol%, 프로판 2.1~9.5 vol%로 하고, 르샤틀리에 식을 적용할 수 있는 혼합물로 본다. (1) 혼합가스의 폭발하한 (2) 폭발상한 (3) 혼합가스의 위험도 H를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 폭발하한", answer: 4.277, tolerance: 0.01, unit: "vol%" },
        { kind: "number", label: "(2) 폭발상한", answer: 14.146, tolerance: 0.01, unit: "vol%" },
        { kind: "number", label: "(3) 위험도 H", answer: 2.307, tolerance: 0.01 },
      ],
      showWork: true,
      explanation:
        "르샤틀리에 식 100/L = Σ(Vi/Li)에서 하한은 100/(80/5 + 15/3 + 5/2.1) = 100/23.381 ≈ 4.28 vol%, 상한은 100/(80/15 + 15/12.4 + 5/9.5) = 100/7.069 ≈ 14.15 vol%이다. 위험도는 H = (U − L)/L = (14.15 − 4.28)/4.28 ≈ 2.31이다. 혼합물의 하한·상한은 성분 값 사이에 들어와야 하므로 크기로 검산한다. 폭발범위는 온도·압력·산화제·시험조건에 따라 달라지므로 문제가 준 값을 같은 단위로 쓴다.",
      basis: "르샤틀리에 혼합 규칙·위험도 H=(U−L)/L(표준 연소 공식, 값은 문제 제시); CORE 1-11(195행) 하한·상한은 가스·온도·압력·시험조건에 따라 달라짐; SHEET 2-11",
    },
    {
      id: "gi-w04",
      part: "written",
      area: "연소 계산",
      points: 5,
      prompt:
        "부피 조성이 메탄 90 %, 에탄 10 %인 연료가스 1 m³를 완전연소시킨다. 연료와 공기는 같은 상태의 이상기체로 보고, 공기 중 산소는 21 vol%로 한다. (1) 이론산소량 (2) 이론공기량 (3) 과잉공기율 15 %로 공급할 때의 실제 공기량을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 이론산소량", answer: 2.15, tolerance: 0.005, unit: "m³" },
        { kind: "number", label: "(2) 이론공기량", answer: 10.2381, tolerance: 0.01, unit: "m³" },
        { kind: "number", label: "(3) 실제 공기량", answer: 11.7738, tolerance: 0.01, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "CxHy의 이론산소량은 x + y/4이므로 CH₄ + 2O₂ → CO₂ + 2H₂O에서 2, C₂H₆ + 3.5O₂ → 2CO₂ + 3H₂O에서 3.5이다. 이론산소량 = 0.9×2 + 0.1×3.5 = 2.15 m³, 이론공기량 A₀ = 2.15/0.21 ≈ 10.24 m³이다. 과잉공기율 15 %는 공기비 λ = 1.15이므로 실제 공기량 = 1.15 × 10.24 ≈ 11.77 m³이다. 부피비 계산은 연료와 공기가 같은 상태라는 전제가 있어야 성립한다.",
      basis: "CORE 1-9(157-158행) 이론산소 x+y/4, A₀=O₀/0.21, λ=A/A₀, 과잉공기율=(λ−1)×100%; SHEET 2-9",
    },
    {
      id: "gi-w05",
      part: "written",
      area: "압축기",
      points: 5,
      prompt:
        "흡입 압력 100 kPa(abs)의 기체를 최종 2.7 MPa(abs)까지 압축한다. 이상기체, 각 단 흡입온도 300 K(완전 중간냉각), 각 단 같은 압축비, 압력손실 무시, 비열비 k = 1.4인 가역 단열 압축으로 가정한다. 3단 압축으로 할 때 (1) 각 단의 압축비 (2) 2단 토출 압력 (3) 각 단의 토출온도를 구하고, (4) 같은 압력까지 1단으로 압축할 때의 토출온도를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 각 단 압축비", answer: 3, tolerance: 0.005 },
        { kind: "number", label: "(2) 2단 토출 압력", answer: 900, tolerance: 0.005, unit: "kPa(abs)" },
        { kind: "number", label: "(3) 각 단 토출온도", answer: 410.62, tolerance: 0.005, unit: "K" },
        { kind: "number", label: "(4) 1단 압축 토출온도", answer: 769.27, tolerance: 0.005, unit: "K" },
      ],
      showWork: true,
      explanation:
        "전체 압축비는 2,700/100 = 27이고 같은 단계비로 나누면 27^(1/3) = 3이다. 1단 토출 300 kPa, 2단 토출 900 kPa, 3단 토출 2,700 kPa(abs)가 된다. 가역 단열에서 T₂ = T₁(P₂/P₁)^((k−1)/k) = 300 × 3^0.2857 ≈ 410.6 K이고, 한 번에 27배로 압축하면 300 × 27^0.2857 ≈ 769.3 K이다. 단을 나누어 중간냉각하면 토출온도와 일을 줄일 수 있다. 압축비에는 절대압력을 쓰며, 이 값은 이상 모형이지 실제 설비의 토출온도 제한값이 아니다.",
      basis: "CORE 1-7(120-124행) T₂/T₁=(P₂/P₁)^((k−1)/k), 다단·중간냉각; CORE 1-17(328·334행) 같은 단계비·단계비는 절대압; SHEET 2-7·2-17",
    },
    {
      id: "gi-w06",
      part: "written",
      area: "펌프",
      points: 5,
      prompt:
        "밀도 500 kg/m³인 액체를 원심펌프로 36 m³/h 이송한다. 토출 측과 흡입 측의 압력차는 0.294 MPa이고 두 측정점의 높이차와 속도차는 무시한다. g = 9.8 m/s², 펌프 효율은 70 %이다. (1) 펌프 양정 (2) 수력동력 (3) 축동력을 구하시오. (4) 캐비테이션을 피하려면 가용 NPSH와 필요 NPSH 중 어느 쪽이 적정 여유를 두고 더 커야 하는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 양정", answer: 60, tolerance: 0.005, unit: "m" },
        { kind: "number", label: "(2) 수력동력", answer: 2.94, tolerance: 0.005, unit: "kW" },
        { kind: "number", label: "(3) 축동력", answer: 4.2, tolerance: 0.005, unit: "kW" },
        { kind: "text", label: "(4) 더 커야 하는 쪽", accept: ["가용NPSH", "가용", "NPSHa", "NPSHav", "NPSHA", "유효NPSH", "이용가능NPSH", "가용유효흡입수두", "유효흡입수두"] },
      ],
      showWork: true,
      explanation:
        "압력차를 수두로 바꾸면 H = ΔP/(ρg) = 294,000/(500 × 9.8) = 60 m이다. Pa 단위의 압력차를 m로 그대로 쓰지 않는다. 유량은 36/3,600 = 0.01 m³/s이므로 수력동력 = ρgQH = 500 × 9.8 × 0.01 × 60 = 2,940 W = 2.94 kW, 축동력 = 2.94/0.70 = 4.2 kW이다. 캐비테이션은 흡입 쪽 국부 압력이 액체 증기압 아래로 내려가 기포가 생기고 무너지는 현상이므로, 설비가 주는 가용 NPSH가 펌프의 필요 NPSH보다 적정 여유만큼 커야 한다.",
      basis: "CORE 1-17(329·331행) 수력동력 ρgQH, 축동력=수력/η, 캐비테이션·가용 NPSH와 필요 NPSH 비교, Pa를 m로 대입 금지; SHEET 2-17",
    },
    {
      id: "gi-w07",
      part: "written",
      area: "배관 유체 계산",
      points: 5,
      prompt:
        "내경 50 mm, 길이 120 m인 직관으로 밀도 800 kg/m³인 액체를 7.2 m³/h 보낸다. Darcy 마찰계수 fD = 0.02, 관로 국부손실계수의 합 K = 3.5, g = 9.8 m/s²이며 밀도가 일정한 정상 유동으로 본다. (1) 평균유속 (2) 직관의 손실수두 (3) 직관과 국부손실을 합한 손실압력을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 평균유속", answer: 1.0186, tolerance: 0.01, unit: "m/s" },
        { kind: "number", label: "(2) 직관 손실수두", answer: 2.5409, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(3) 전체 손실압력", answer: 21.373, tolerance: 0.01, unit: "kPa" },
      ],
      showWork: true,
      explanation:
        "Q = 7.2/3,600 = 0.002 m³/s, A = π × 0.05²/4 ≈ 0.0019635 m²이므로 v = Q/A ≈ 1.019 m/s이다. 속도수두 v²/(2g) ≈ 0.05294 m이고, 직관 손실수두 hL = fD(L/D)v²/(2g) = 0.02 × 2,400 × 0.05294 ≈ 2.54 m, 국부 손실수두 hK = 3.5 × 0.05294 ≈ 0.185 m이다. 손실압력 = ρg(hL + hK) = 800 × 9.8 × 2.726 ≈ 21,370 Pa ≈ 21.4 kPa이다. 밀도가 크게 바뀌는 가스 관로 전체에는 이 식을 그대로 쓰지 않는다.",
      basis: "CORE 1-21(405·409행) ṁ=ρAv, hL=fD(L/D)v²/(2g), hK=Kv²/(2g), 손실압력 ρgh, 압축성 가스 전 구간 적용 금지; SHEET 2-21",
    },
    {
      id: "gi-w08",
      part: "written",
      area: "LPG 충전 기준",
      points: 5,
      prompt:
        "액화석유가스 안전관리 및 사업법 시행규칙의 충전 기준을 적용한다. 용기 충전 질량은 G = V/C (G: kg, V: 내용적 L)이고 C는 프로판 2.35, 부탄 2.05이다. (1) 내용적 20 L 부탄 용기 (2) 내용적 118 L 프로판 용기의 최대 충전 질량을 구하시오. (3) 내용적 2.6 m³인 소형저장탱크에 상용온도에서 충전할 수 있는 액상 가스 용량의 상한을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 부탄 용기", answer: 9.7561, tolerance: 0.005, unit: "kg" },
        { kind: "number", label: "(2) 프로판 용기", answer: 50.2128, tolerance: 0.005, unit: "kg" },
        { kind: "number", label: "(3) 소형저장탱크 액상 용량 상한", answer: 2.21, tolerance: 0.005, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "용기는 질량 산식으로 제한한다. 부탄 용기는 20/2.05 ≈ 9.76 kg, 프로판 용기는 118/2.35 ≈ 50.21 kg이다. 탱크는 상용온도에서 액상 가스의 용량이 저장탱크는 내용적의 90 %, 소형저장탱크는 85 %를 넘지 않게 하므로 2.6 × 0.85 = 2.21 m³가 상한이다. 탱크의 액상 충전 비율과 용기의 질량 산식을 서로 바꾸어 쓰지 않고, 각인된 충전가스와 용기 종류의 적합도 함께 확인한다.",
      basis: "CORE 1-26(530행) 저장탱크 90%·소형저장탱크 85%(상용온도 액상 용량/탱크 내용적), 용기 G≤V/C, C 프로판 2.35·부탄 2.05(LPG법 시행규칙); SHEET 2-26",
    },
    {
      id: "gi-w09",
      part: "written",
      area: "부식·전기방식",
      points: 5,
      prompt:
        "피복된 매설 강관에서 피복 손상으로 흙과 접촉하는 강재 면적이 모두 15 m²로 조사되었다. 이 학습 모형에서는 필요한 평균 방식 전류밀도를 20 mA/m²로 가정한다. (1) 필요한 방식 전류를 구하시오. (2) 전기방식의 두 가지 방식을 쓰시오. (3) 전류를 흘리는 중에 측정한 통전(ON) 전위에 포함될 수 있어 전류 차단 직후(instant-OFF) 전위와 구별해야 하는 성분을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 필요 전류", answer: 300, tolerance: 0.005, unit: "mA" },
        {
          kind: "list",
          label: "(2) 전기방식 2가지",
          count: 2,
          options: [
            ["희생양극법", "희생양극", "희생양극방식", "유전양극법", "유전양극방식", "유전양극"],
            ["외부전원법", "외부전원", "외부전원방식", "외부전원식"],
          ],
        },
        { kind: "text", label: "(3) 구별할 성분", accept: ["IR전압강하", "IR강하", "IR드롭", "IRdrop", "전해질의IR전압강하", "IR", "전압강하", "IR전압강하분"] },
      ],
      showWork: true,
      explanation:
        "단순 전류 모형 I = jA에서 20 mA/m² × 15 m² = 300 mA이다. 피복 손상이 늘어 노출 면적이 커지면 필요한 전류도 커진다. 전기방식은 보호할 금속을 음극으로 만드는 방식으로, 더 쉽게 소모되는 양극과의 전위차를 쓰는 희생양극법과 외부 직류 전원을 쓰는 외부전원법이 있다. 통전 중 전위에는 전해질의 IR 전압강하가 포함될 수 있으므로 차단 직후의 instant-OFF 전위와 구별해 판정한다. 가정한 전류밀도는 모든 토양·설비의 설계값이 아니다.",
      basis: "CORE 1-22(429·433·434행) 희생양극법·외부전원법, I=jA 단순 모형(가정 j), ON 전위의 IR전압강하와 instant-OFF 구별; SHEET 2-22",
    },
    {
      id: "gi-w10",
      part: "written",
      area: "유량 계측",
      points: 5,
      prompt:
        "오리피스 차압식 유량계의 차압 측정범위 0~25 kPa가 유량 0~400 m³/h에 대응한다(같은 유체 밀도·계수 조건). 차압 전송기는 0~25 kPa를 4~20 mA로 직선 변환해 내보내고, 현재 차압은 9 kPa이다. (1) 현재 유량 (2) 전송기 출력 전류를 구하시오. (3) 제어장치가 이 전류를 유량에 직선 비례하는 신호(4~20 mA = 0~400 m³/h)로 잘못 읽으면 표시 유량이 얼마가 되는지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 현재 유량", answer: 240, tolerance: 0.005, unit: "m³/h" },
        { kind: "number", label: "(2) 출력 전류", answer: 9.76, tolerance: 0.005, unit: "mA" },
        { kind: "number", label: "(3) 잘못 읽은 유량", answer: 144, tolerance: 0.005, unit: "m³/h" },
      ],
      showWork: true,
      explanation:
        "같은 장치·밀도 조건에서 Q ∝ √ΔP이므로 Q = 400 × √(9/25) = 400 × 0.6 = 240 m³/h이다. 전송기는 차압에 직선이므로 출력 = 4 + 16 × (9/25) = 4 + 5.76 = 9.76 mA이다. 이 신호를 유량 신호로 읽으면 0.36 × 400 = 144 m³/h로 실제보다 작게 표시된다. 제곱근 연산은 전송기와 제어장치 중 한 곳에서 한 번만 하도록 확인하고, 가스는 압력·온도 상태 보정을 별도로 한다.",
      basis: "CORE 1-14(262-263·268-269행) Q∝√ΔP, 제곱근 연산 위치 확인·두 번 금지, 선형 4–20 mA 환산; SHEET 2-14",
    },
    {
      id: "gi-w11",
      part: "written",
      area: "열역학·열전달",
      points: 4,
      prompt:
        "어떤 순수 액체 4 kg을 일정 압력에서 가열한다. 이 문제에서는 액체의 비열을 2.5 kJ/(kg·K)로 일정하게 보고, 해당 조건의 기화 잠열을 350 kJ/kg로 가정한다(특정 가스의 물성값이 아니다). (1) 액체 상태로 온도를 15 K 올리는 데 필요한 현열 (2) 그 뒤 같은 압력에서 전량 기화시키는 데 필요한 잠열 (3) 두 열량의 합계를 구하시오. (4) 이보다 높은 온도의 순수 기체는 압력만 높여서는 액체로 만들 수 없는 온도를 무엇이라 하는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 현열", answer: 150, tolerance: 0.005, unit: "kJ" },
        { kind: "number", label: "(2) 잠열", answer: 1400, tolerance: 0.005, unit: "kJ" },
        { kind: "number", label: "(3) 합계", answer: 1550, tolerance: 0.005, unit: "kJ" },
        { kind: "text", label: "(4) 온도 이름", accept: ["임계온도", "임계점온도", "criticaltemperature"] },
      ],
      showWork: true,
      explanation:
        "한 상의 온도 변화에는 현열 Q = mcΔT = 4 × 2.5 × 15 = 150 kJ, 상변화에는 잠열 Q = mL = 4 × 350 = 1,400 kJ가 필요하므로 합계는 1,550 kJ이다. 순수물질이 일정 압력에서 기화하는 동안에는 상의 비율이 변해도 온도가 일정할 수 있다. 임계온도보다 높은 순수 기체는 압력만 높여 액화할 수 없고, 임계점은 삼중점과 다른 점이다. 가정한 비열·잠열은 연습용 값이므로 실제 계산에는 그 온도·압력에 맞는 물성값을 쓴다.",
      basis: "CORE 1-4(67-68행) Q=mcΔT·Q=mL, 임계온도 위 압력만으로 액화 불가, 임계점≠삼중점, 자체 열량 모형; SHEET 2-4",
    },
    {
      id: "gi-w12",
      part: "written",
      area: "열역학·열전달",
      points: 5,
      prompt:
        "다음을 각각 구하시오(운동·위치에너지 변화와 다른 손실은 무시한다). (1) 닫힌계의 기체가 외부로 열 30 kJ를 잃는 동안 외부가 기체에 압축 일 90 kJ를 했을 때 내부에너지 변화 (2) 열기관이 고온 열원에서 1,200 kJ를 받아 저온 열원에 840 kJ를 버릴 때의 열효율 (3) 냉동기가 저온측에서 18 kW를 제거하고 일 4 kW를 받을 때의 냉동 성적계수 (4) 같은 경계를 히트펌프로 볼 때의 성적계수 (5) 227 ℃와 27 ℃의 두 열원 사이에서 작동하는 가역 열기관의 효율 한계(T(K) = t(℃) + 273.15).",
      blanks: [
        { kind: "number", label: "(1) 내부에너지 변화", answer: 60, tolerance: 0.005, unit: "kJ" },
        { kind: "number", label: "(2) 열효율", answer: 30, tolerance: 0.005, unit: "%" },
        { kind: "number", label: "(3) 냉동 COP", answer: 4.5, tolerance: 0.005 },
        { kind: "number", label: "(4) 히트펌프 COP", answer: 5.5, tolerance: 0.005 },
        { kind: "number", label: "(5) 가역 효율 한계", answer: 40, tolerance: 0.01, unit: "%" },
      ],
      showWork: true,
      explanation:
        "유입 열을 양, 계가 한 일을 양으로 두면 ΔU = Q − Wout이다. 열을 잃었으므로 Q = −30 kJ, 외부가 일을 했으므로 Wout = −90 kJ이고 ΔU = −30 − (−90) = 60 kJ이다. 열기관의 순환 일은 1,200 − 840 = 360 kJ, 효율 η = 360/1,200 = 30 %이다. 냉동기는 제거한 열이 목적이므로 COPR = 18/4 = 4.5, 같은 경계의 방열 QH = 18 + 4 = 22 kW이므로 COPHP = 22/4 = 5.5 = COPR + 1이다. 카르노 한계는 ηC = 1 − TL/TH = 1 − 300.15/500.15 ≈ 40 %이며 온도는 반드시 K로 넣는다. 냉동 COP가 1보다 큰 것은 열을 옮기기 때문이며 에너지 보존 위반이 아니다.",
      basis: "CORE 1-5(83-84행) ΔU=Q−Wout 부호 규약·압축 시 Wout 음수; CORE 1-8(136·138-139행) η=Wout/QH, COPR=QL/Win, COPHP=QH/Win=COPR+1, ηC=1−TL/TH(K); SHEET 2-5·2-8",
    },
    {
      id: "gi-w13",
      part: "written",
      area: "열역학·열전달",
      points: 4,
      prompt:
        "저온 배관실 벽의 단열층을 정상 1차원 평판으로 본다. 열전도율 k = 0.05 W/(m·K), 면적 3 m², 두께 0.06 m이고 바깥 면 25 ℃, 안쪽 면 −15 ℃로 유지된다(표면 대류·복사·열교는 무시). (1) 단열층을 통과하는 열전달률 (2) 이 상태가 3시간 유지될 때 전달되는 열량 (3) 다른 조건은 같고 두께만 0.12 m로 늘렸을 때의 열전달률을 구하시오. (4) 대류 열전달 모형 Qdot = hAΔT에서 대류 열전달계수 h의 단위를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 열전달률", answer: 100, tolerance: 0.005, unit: "W" },
        { kind: "number", label: "(2) 3시간 열량", answer: 1080, tolerance: 0.005, unit: "kJ" },
        { kind: "number", label: "(3) 두께 0.12 m일 때", answer: 50, tolerance: 0.005, unit: "W" },
        { kind: "text", label: "(4) h의 단위", accept: ["W/(m²·K)", "W/m²K", "W/m²·K", "W/(m²K)", "W/m²℃", "W/(m²·℃)", "W/(m2K)", "W/m2K"] },
      ],
      showWork: true,
      explanation:
        "평판 전도식 Qdot = kA(Th − Tc)/L에서 온도차는 25 − (−15) = 40 K이므로 Qdot = 0.05 × 3 × 40/0.06 = 100 W이다. W는 J/s이므로 3시간(10,800 s)의 열량은 100 × 10,800 = 1,080,000 J = 1,080 kJ이다. 두께가 두 배이면 이 모형에서 열전달률은 절반인 50 W가 된다. 대류계수 h는 W/(m²·K)이고 열전도율 k의 W/(m·K)와 다르다. 실제 단열 성능은 열교·습윤·접촉 상태에 따라 달라지므로 두께만으로 설비 전체 성능을 단정하지 않는다.",
      basis: "CORE 1-6(100·103-104행) Qdot=kA(Th−Tc)/L, W=J/s·Q=Qdot×시간, h 단위 W/(m²·K)와 k의 W/(m·K) 구별, 열교·습윤 한계; SHEET 2-6",
    },
    {
      id: "gi-w14",
      part: "written",
      area: "화염·연소기",
      points: 3,
      prompt:
        "버너 화염에 관한 다음 현상의 이름을 쓰시오. (1) 연료와 산화제를 미리 섞은 혼합물을 태우는 연소 형태 (2) (1)의 화염이 상류의 혼합부(혼합관 안쪽)로 진행해 들어오는 현상 (3) 화염의 뿌리가 버너 출구에서 떠서 떨어지는 현상 (4) 화염이 출구에서 떨어지는 것을 넘어 완전히 꺼지는 현상",
      blanks: [
        { kind: "text", label: "(1) 연소 형태", accept: ["예혼합연소", "예혼합", "예혼합식연소", "예혼합화염", "premixedcombustion"] },
        { kind: "text", label: "(2) 상류로 진행", accept: ["역화", "역화현상", "플래시백", "flashback", "백파이어", "backfire"] },
        { kind: "text", label: "(3) 출구에서 떠서 떨어짐", accept: ["리프팅", "리프팅현상", "선화", "선화현상", "lifting", "liftoff", "리프트"] },
        { kind: "text", label: "(4) 완전히 꺼짐", accept: ["블로오프", "블로우오프", "blowoff", "blowout", "블로아웃"] },
      ],
      explanation:
        "예혼합 연소는 미리 섞은 혼합물을 태우고, 확산 연소는 연료와 산화제가 접촉·혼합하면서 반응한다. 단순한 예혼합 버너 모형에서 혼합물 유출이 화염의 연소보다 지나치게 느리면 화염이 혼합부로 들어가는 역화, 지나치게 빠르면 화염이 출구에서 떨어지는 리프팅이 생길 수 있다. 리프팅과 완전 소화인 블로오프는 구별한다. 연소속도는 배관의 가스 평균유속과 같은 양이 아니며, 실제 화염 안정은 유속 분포·벽면·온도·조성·형상의 영향을 함께 받으므로 임의 압력·공기 조절로 이상을 덮지 않는다.",
      basis: "CORE 1-10(176·178·180행) 예혼합·확산 연소, 역화·리프팅·블로오프 구별, 속도 비교는 개념 모형·연소속도≠가스유속; SHEET 2-10",
    },
    {
      id: "gi-w15",
      part: "written",
      area: "가스 성질·분석",
      points: 4,
      prompt:
        "도시가스 성분을 가스크로마토그래피(GC)로 분석한다. (1) 같은 분석조건의 표준물질과 비교해 성분을 확인하는 데 쓰는 값 (2) 교정을 거쳐 정량에 쓰는 피크의 값을 쓰시오. (3) 수소 불꽃 속에서 탄화수소가 이온화해 생기는 전류를 읽는 검출기 (4) 운반가스와 시료의 열전도도 차를 전기 신호로 읽는 검출기의 이름(또는 약칭)을 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 성분 확인", accept: ["머무름시간", "머무름 시간", "보유시간", "체류시간", "retentiontime", "유지시간"] },
        { kind: "text", label: "(2) 정량", accept: ["피크면적", "피크의면적", "피크 면적", "peakarea", "면적"] },
        { kind: "text", label: "(3) 탄화수소 이온화 전류", accept: ["FID", "불꽃이온화검출기", "수소불꽃이온화검출기", "불꽃이온화검출기(FID)", "수소염이온화검출기"] },
        { kind: "text", label: "(4) 열전도도 차", accept: ["TCD", "열전도도검출기", "열전도형검출기", "열전도검출기", "열전도도검출기(TCD)", "열전도도형검출기"] },
      ],
      explanation:
        "GC는 운반가스(이동상)에 실린 시료가 고정상과 상호작용하는 차이로 성분을 분리한다. 같은 조건의 표준물질과 비교한 머무름시간으로 성분을 확인하고, 교정한 피크 면적으로 정량한다. 분리 뒤 검출 원리는 따로 있어 FID는 수소 불꽃에서 탄화수소의 이온화 전류, TCD는 열전도도 차, FPD는 황 함유 성분 등의 여기 발광을 이용한다. GC(분리)와 검출기(검출)를 같은 단계로 혼동하지 않고, 피크 높이 하나를 모든 성분의 농도로 읽지 않는다.",
      basis: "CORE 1-12(228-229행) GC 분리 원리, 머무름시간=성분 확인·교정한 피크 면적=정량, TCD·FID·FPD 검출 원리 구별; SHEET 2-12",
    },
    {
      id: "gi-w16",
      part: "written",
      area: "계측·제어",
      points: 4,
      prompt:
        "참조압력 250 kPa를 가한 상태에서 압력계가 245 kPa를 지시했다. 오차는 '지시값 − 참조값', 상대오차는 참조값 기준으로 정의한다. (1) 오차 (2) 보정값 (3) 상대오차(부호 포함)를 구하시오. (4) 서로 다른 두 금속 접점의 온도 차로 생기는 열기전력을 이용하는 열전대에 필요한 보상을 쓰시오. (5) 비례(P) 동작만으로 제어할 때 남을 수 있어 적분(I) 동작으로 제거를 돕는 편차의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 오차", answer: -5, tolerance: 0.005, unit: "kPa" },
        { kind: "number", label: "(2) 보정값", answer: 5, tolerance: 0.005, unit: "kPa" },
        { kind: "number", label: "(3) 상대오차", answer: -2, tolerance: 0.005, unit: "%" },
        { kind: "text", label: "(4) 열전대 보상", accept: ["기준접점보상", "기준접점 보상", "냉접점보상", "기준접점온도보상", "냉접점온도보상", "기준접점온도보정", "기준접점보정"] },
        { kind: "text", label: "(5) 남는 편차", accept: ["정상상태편차", "잔류편차", "오프셋", "offset", "정상편차", "정상상태오차", "잔류오차", "정상편차(오프셋)"] },
      ],
      showWork: true,
      explanation:
        "오차 = 245 − 250 = −5 kPa이고 보정값은 그 반대 부호인 +5 kPa, 참조값 기준 상대오차는 −5/250 × 100 = −2 %이다. 이 값은 이 계기의 가정 사례이지 모든 계기의 허용오차가 2 %라는 뜻이 아니다. 열전대는 접점 온도 차의 열기전력을 쓰므로 기준접점 보상이 필요하다. P 동작은 현재 편차에 비례해 반응하며 단독 사용 시 정상상태 편차(오프셋)가 남을 수 있고, I 동작은 편차의 누적을 반영해 이를 없애는 데 도움을 준다. D 동작은 변화율을 반영한다.",
      basis: "CORE 1-13(245-246행) 열전대 기준접점 보상, 오차=지시−참조·보정은 반대 부호, 상대오차 분모 확인; CORE 1-16(306행) P 단독 정상상태 편차·I 오프셋 제거·D 변화율; SHEET 2-13·2-16",
    },
    {
      id: "gi-w17",
      part: "written",
      area: "계측·제어",
      points: 5,
      prompt:
        "다음을 구하시오. (1) 상부가 대기에 열린 탱크의 바닥 측정점과 액면 사이 압력차가 12.74 kPa이고 액체 밀도를 520 kg/m³(일정), g = 9.8 m/s²로 볼 때 측정점에서 액면까지의 높이 (2) 같은 온도에서 수증기 분압 1.2 kPa, 포화수증기압 4.0 kPa일 때의 상대습도 (3) 손실과 장치 축열을 무시한 이상적인 물 가열 열량계에서 물 3 kg(비열 4.2 kJ/(kg·K))의 온도가 8 K 올랐을 때 가스가 준 열량 (4) 그때 태운 가스가 기준상태 0.0028 m³라면 체적발열량 (모든 값은 연습용 가정값이다)",
      blanks: [
        { kind: "number", label: "(1) 액면 높이", answer: 2.5, tolerance: 0.005, unit: "m" },
        { kind: "number", label: "(2) 상대습도", answer: 30, tolerance: 0.005, unit: "%" },
        { kind: "number", label: "(3) 가스가 준 열량", answer: 100.8, tolerance: 0.005, unit: "kJ" },
        { kind: "number", label: "(4) 체적발열량", answer: 36, tolerance: 0.01, unit: "MJ/m³" },
      ],
      showWork: true,
      explanation:
        "정수압 ΔP = ρgh에서 h = 12,740/(520 × 9.8) = 12,740/5,096 = 2.5 m이다. 밀폐 탱크라면 바닥압에서 액면 위 기체압을 따로 빼야 하고, 밀도·온도가 바뀌면 같은 압력차의 환산 높이도 달라진다. 상대습도는 같은 온도에서 수증기 분압/포화수증기압 × 100 = 1.2/4.0 × 100 = 30 %이다. 이상 열수지에서 Q = mwcwΔTw = 3 × 4.2 × 8 = 100.8 kJ이고 체적발열량 = 100.8 kJ/0.0028 m³ = 36,000 kJ/m³ = 36 MJ/m³이다. 실제 열량계는 열손실·유량·수분 응축·기준상태를 보정한다.",
      basis: "CORE 1-15(282-283·286·288행) ΔP=ρgh·상부압 보상, RH=수증기 분압/포화수증기압×100%, 이상 열수지 Q=mwcwΔTw·체적발열량 Q/V(가정·무손실); SHEET 2-15",
    },
    {
      id: "gi-w18",
      part: "written",
      area: "냉동·액화분리",
      points: 4,
      prompt:
        "증기압축 냉동장치의 정상 운전 모형에서 증발기 흡열은 30 kW, 압축기 입력은 7.5 kW이고 다른 열손실은 무시한다. (1) 응축기와 증발기 사이에서 냉매의 압력을 낮추는 장치 (2) 응축기 방열량 (3) 냉동 성적계수를 구하시오. (4) 저온 공기분리 장치의 전처리에서 저온부에 얼어 막힘을 일으키지 않도록 제거하는 성분 2가지를 쓰시오. (5) 감온식 팽창밸브가 냉매 공급량을 조절하는 근거가 되는 증발기 출구의 값을 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 압력을 낮추는 장치", accept: ["팽창밸브", "팽창장치", "팽창변", "감온식팽창밸브", "expansionvalve"] },
        { kind: "number", label: "(2) 응축기 방열", answer: 37.5, tolerance: 0.005, unit: "kW" },
        { kind: "number", label: "(3) 냉동 COP", answer: 4, tolerance: 0.005 },
        {
          kind: "list",
          label: "(4) 전처리 제거 성분 2가지",
          count: 2,
          options: [
            ["수분", "물", "수증기", "H₂O"],
            ["이산화탄소", "CO₂", "탄산가스"],
          ],
        },
        { kind: "text", label: "(5) 조절 근거", accept: ["과열도", "과열", "흡입과열도", "증발기출구과열도", "superheat"] },
      ],
      showWork: true,
      explanation:
        "기본 순서는 압축기 → 응축기 → 팽창장치 → 증발기이며 팽창장치가 압력을 낮춘다. 압축기 입력 일과 증발기 흡열은 응축기 방열로 함께 나가므로 방열 = 30 + 7.5 = 37.5 kW, COP = 30/7.5 = 4이다. 냉동 COP는 열기관 효율처럼 1 미만으로 제한되지 않는다. 공기분리의 분자체 흡착 전처리는 수분과 CO₂를 제거해 저온부의 고체 생성·막힘을 막으며, 분리탑의 기액평형 분리와는 다른 단계다. 감온식 팽창밸브는 증발기 출구의 온도와 압력에 따른 과열도를 바탕으로 공급량을 조절한다.",
      basis: "CORE 1-18(347-348·350·352행) 압축→응축→팽창→증발, 감온식 팽창밸브 과열도, 응축기 방열=흡열+입력, 분자체 전처리 수분·CO₂ 제거, 자체 냉동 모형; SHEET 2-18",
    },
    {
      id: "gi-w19",
      part: "written",
      area: "재료·비파괴시험",
      points: 4,
      prompt:
        "가스설비 재료와 비파괴시험에 관해 답하시오. (1) 표면에 열린 결함을 찾는 비파괴시험 (2) 자화할 수 있는 재료에서 결함 부위의 자속 누설을 이용하는 비파괴시험의 이름(또는 약칭)을 쓰시오. (3) 인장시험편의 원표점거리가 50 mm이고 파단 후 표점거리가 61 mm일 때 연신율을 구하시오. (4) FP111 기준에서 동 및 동함유량 62 % 초과 합금을 배관재료로 쓰지 않도록 하는, 내부 유체에 함유된 가스를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 표면 개구 결함", accept: ["PT", "침투탐상시험", "침투탐상", "침투탐상검사", "액체침투탐상시험", "침투비파괴검사"] },
        { kind: "text", label: "(2) 자속 누설", accept: ["MT", "자분탐상시험", "자분탐상", "자분탐상검사", "자기탐상시험", "자기비파괴검사", "자분검사"] },
        { kind: "number", label: "(3) 연신율", answer: 22, tolerance: 0.005, unit: "%" },
        { kind: "text", label: "(4) 가스", accept: ["아세틸렌", "C₂H₂", "아세틸렌가스"] },
      ],
      showWork: true,
      explanation:
        "PT는 표면에 열린 결함, MT는 자화 가능한 재료의 자속 누설을 이용하므로 비자성 재료나 닫힌 내부 결함에는 맞지 않는다. 내부 결함은 RT(방사선 투과)·UT(초음파) 등을 재료·두께·결함 방향과 접근성에 맞게 고른다. 연신율 = (파단 후 표점거리 − 원표점거리)/원표점거리 × 100 = (61 − 50)/50 × 100 = 22 %이다. 강도·저온인성·가스와의 반응성은 각각 적합해야 하며, FP111은 동 및 동함유량 62 % 초과 합금을 아세틸렌이 함유된 배관재료로 쓰지 않도록 한다. 결함 지시의 검출과 기준에 따른 합격 판정은 별개다.",
      basis: "CORE 1-23(451·453·455행) PT·MT·RT·UT 원리와 선택, 연신율=표점거리 증가/원표점거리×100%, FP111 동함유량 62% 초과 합금·아세틸렌 제한; SHEET 2-23",
    },
    {
      id: "gi-w20",
      part: "written",
      area: "수소",
      points: 4,
      prompt:
        "고압가스 품질 고시의 연료전지용 수소 품질 기준을 적용한다. (1) 연료전지용 수소의 순도 하한 (2) 가정용 연료전지용 수소의 순도 하한을 쓰시오. (3) 순도 99.98몰%, 수분 7 μmol/mol, 일산화탄소 0.1 μmol/mol, 총황 0.002 μmol/mol인 연료전지용 수소 시료가 이 기준에 적합한지 판정하고, (4) 판정을 가른 성분을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 연료전지용 순도", answer: 99.97, abs: 0, unit: "몰% 이상" },
        { kind: "number", label: "(2) 가정용 연료전지용 순도", answer: 99.9, abs: 0, unit: "몰% 이상" },
        { kind: "text", label: "(3) 판정", accept: ["부적합", "불합격", "기준미달", "부적격"] },
        { kind: "text", label: "(4) 판정을 가른 성분", accept: ["수분", "물", "H₂O", "수분함량"] },
      ],
      explanation:
        "연료전지용 수소는 순도 99.97몰% 이상, 가정용 연료전지용은 99.9몰% 이상으로 구분한다. 미량 불순물은 수분 5 μmol/mol 이하, 일산화탄소 0.2 μmol/mol 이하, 총황 0.004 μmol/mol 이하, 입자 1 mg/kg 이하처럼 따로 관리한다. 이 시료는 순도와 CO·총황은 기준 안이지만 수분 7 μmol/mol이 5 μmol/mol을 넘으므로 부적합이다. 총순도만으로 합격을 판정하지 않으며, 청정수소 인증은 배출 특성에 관한 것이어서 연료 품질 판정을 대신하지 않는다.",
      basis: "CORE 1-28(577행) 고압가스 품질 고시 별표2 연료전지용 99.97몰%·가정용 99.9몰%, 수분 5·CO 0.2·총황 0.004 μmol/mol, 입자 1 mg/kg, 총순도만으로 판정 금지; CORE 1-28(575행) 청정수소 인증과 품질 구별; SHEET 2-28",
    },
    {
      id: "gi-w21",
      part: "written",
      area: "저장·운반 안전관리",
      points: 4,
      prompt:
        "고압가스 저장·사용 기준에 관해 쓰시오. 특정고압가스를 사용하는 경우 (1) 액화가스 저장설비와 (2) 압축가스 저장설비가 사용신고 대상이 되는 저장능력 기준, (3) 사용신고서의 제출 기한(사용개시 며칠 전까지인지)을 쓰시오. (4) 가연성가스·산소 저장설비의 외면과 화기 사이에 두어야 하는 우회거리 기준을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 액화가스", answer: 500, abs: 0, unit: "kg 이상" },
        { kind: "number", label: "(2) 압축가스", answer: 50, abs: 0, unit: "m³ 이상" },
        { kind: "number", label: "(3) 제출 기한", answer: 7, abs: 0, unit: "일 전까지" },
        { kind: "number", label: "(4) 우회거리", answer: 8, abs: 0, unit: "m 이상" },
      ],
      explanation:
        "특정고압가스를 쓰는 액화가스 저장설비 500 kg 이상, 압축가스 저장설비 50 m³ 이상은 사용신고 대상이며 사용개시 7일 전까지 신고한다. 다만 천연가스 제외 배관 공급, 지정 가스의 사용, 자동차 연료 공급 등은 별도 신고 항목이고 예외도 있으므로 저장량 미만이라는 이유만으로 신고 면제라고 단정하지 않는다. 저장설비 외면과 화기의 우회거리는 일반 2 m, 가연성가스·산소는 8 m이며 내부 화기 제외와 가스 유동 방지 대책을 함께 본다.",
      basis: "CORE 1-29(603행) 특정고압가스 사용신고 액화 500 kg·압축 50 m³ 이상, 별도 신고 항목·예외, 사용개시 7일 전; CORE 1-29(604행) 우회거리 일반 2 m·가연성·산소 8 m; SHEET 2-29",
    },
    {
      id: "gi-w22",
      part: "written",
      area: "사고·위험성평가",
      points: 5,
      prompt:
        "(1) 연소가 계속되는 조건을 끊는 소화의 기본 원리 3가지를 쓰시오. 서로 독립인 두 원인 A, B의 발생확률이 P(A) = 0.05, P(B) = 0.04일 때 (2) 두 원인이 모두 있어야 사고가 나는 경우(AND)와 (3) 어느 하나만 있어도 사고가 나는 경우(OR)의 확률을 구하시오. (4) 초기사건 빈도가 0.5/년이고 그 조건에서 방호장치의 실패확률이 0.04일 때 단순 한 분기의 사고 빈도를 구하시오. (5) 설정한 사고에서 출발해 원인의 조합을 연역적으로 분석하는 정량 기법의 약칭을 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 소화 원리 3가지",
          count: 3,
          options: [
            ["냉각소화", "냉각"],
            ["제거소화", "제거"],
            ["질식소화", "질식"],
          ],
        },
        { kind: "number", label: "(2) AND 확률", answer: 0.002, tolerance: 0.005 },
        { kind: "number", label: "(3) OR 확률", answer: 0.088, tolerance: 0.005 },
        { kind: "number", label: "(4) 사고 빈도", answer: 0.02, tolerance: 0.005, unit: "/년" },
        { kind: "text", label: "(5) 기법", accept: ["FTA", "결함수분석", "결함수분석법", "고장수목분석", "FaultTreeAnalysis", "결함나무분석"] },
      ],
      showWork: true,
      explanation:
        "냉각은 열을 빼앗고, 제거는 연료 공급을 없애며, 질식은 산소 공급을 제한한다. 계속 누출하는 가스의 화염만 끄면 미연가스가 쌓여 재점화·폭발 위험이 생기므로 공급차단·대피·전문 대응과 함께 판단한다. 독립 조건에서 AND는 P(A)P(B) = 0.05 × 0.04 = 0.002, OR는 P(A) + P(B) − P(A∩B) = 0.05 + 0.04 − 0.002 = 0.088이다. ETA의 한 분기 빈도는 0.5/년 × 0.04 = 0.02/년이며 빈도(/년)와 무차원 확률을 구분한다. 공통원인으로 함께 실패할 수 있으면 독립 곱셈을 그대로 쓰지 않는다. 사고에서 원인으로 거슬러 가는 것은 FTA, 초기사건에서 결과로 전개하는 것은 ETA다.",
      basis: "CORE 1-31(647행) 냉각·제거·질식, 누출 화염만 소화 시 미연가스 축적; CORE 1-32(664-665·670-671행) FTA 연역·ETA 초기사건, AND=P(A)P(B)·OR=P(A)+P(B)−P(A∩B), 독립 가정 한계, 빈도×조건부확률; SHEET 2-31·2-32",
    },

    // ───────────── 작업형 ─────────────
    {
      id: "gi-v01",
      part: "video",
      area: "압축기",
      points: 12,
      prompt:
        "2단 왕복동 압축기 계통 장면이다. 흡입 압력계는 100 kPa(abs), 최종 토출 압력계는 1.6 MPa(abs)를 가리킨다. (1) 1단과 2단 사이에서 냉각수가 드나드는 ① 장치의 이름을 쓰시오. (2) 이상기체·완전 중간냉각·압력손실 무시 조건에서 두 단의 압축비를 같게 할 때 각 단의 압축비를 구하시오. (3) 그때 '?'로 표시된 압력계가 가리킬 중간 압력을 구하시오. (4) 피스톤으로 일정 공간의 부피를 줄이는 이 압축기는 용적형과 동력형 중 어느 형식인지 쓰시오.",
      scene: {
        svg: SCENE_COMPRESSOR,
        alt: "왼쪽에서 들어온 흡입관이 1단 실린더로 들어가고, 1단 위쪽 관이 냉각수 관 두 개가 달린 ① 장치를 지나 2단 실린더로 이어진다. 흡입 압력계에 100 kPa(abs), 중간 압력계에 물음표, 오른쪽 토출 압력계에 1.6 MPa(abs)가 표시되고 아래에 구동 전동기가 있는 장면",
        caption: "장면: 2단 압축기 계통",
      },
      blanks: [
        { kind: "text", label: "(1) ① 장치", accept: ["중간냉각기", "인터쿨러", "intercooler", "중간냉각장치", "단간냉각기", "중간냉각기(인터쿨러)"] },
        { kind: "number", label: "(2) 각 단 압축비", answer: 4, tolerance: 0.005 },
        { kind: "number", label: "(3) 중간 압력", answer: 400, tolerance: 0.005, unit: "kPa(abs)" },
        { kind: "text", label: "(4) 형식", accept: ["용적형", "용적식", "용적형압축기", "왕복동용적형", "positivedisplacement"] },
      ],
      showWork: true,
      explanation:
        "① 장치는 1단에서 압축되며 온도가 오른 기체를 2단에 들어가기 전에 식히는 중간냉각기다. 전체 압축비 1,600/100 = 16을 두 단에 같게 나누면 각 단 √16 = 4이고, 중간 압력은 100 × 4 = 400 kPa(abs)이다(√(100 × 1,600)과 같다). 압축비는 반드시 절대압력으로 계산한다. 왕복동식은 피스톤으로 일정 공간의 부피를 줄이는 용적형이고, 임펠러로 속도에너지를 주어 압력으로 바꾸는 원심식이 동력형이다. 실제 최적 중간 압력은 효율·압력손실 등 조건에 따라 달라진다.",
      basis: "CORE 1-17(327-328·334행) 왕복동=용적형·원심=동력형, 다단·중간냉각, 2단 같은 단계비 예; CORE 1-7(121행) 압축 중 냉각; SHEET 2-17",
    },
    {
      id: "gi-v02",
      part: "video",
      area: "충전·이입 작업",
      points: 13,
      prompt:
        "LPG 탱크로리에서 저장탱크로 액화가스를 옮겨 넣는(이입) 작업 장면이다. (1) 장면에서 잘못된 곳 3군데를 찾아 표시하시오. (2) 얼어붙은 밸브나 충전용 지관을 물로 가열해야 할 때 그 물의 온도 상한을 쓰시오. (3) 이입 중 차량 바퀴에 받쳐 차량의 이동을 막는 기구의 이름을 쓰시오.",
      scene: {
        svg: SCENE_LORRY,
        alt: "왼쪽에 LPG라고 쓰인 탱크로리가 있고 뒤쪽 밸브에서 호스가 오른쪽 저장탱크로 이어진다. 작업자가 불꽃이 나오는 토치를 탱크로리 밸브에 대고 있다. 탱크로리 바퀴들 사이 땅에 노란 쐐기 모양 물건이 놓여 있고, 저장탱크 받침대 사이의 기둥에서 나온 노란 케이블 끝의 집게가 땅바닥에 놓여 있는 장면",
        caption: "장면: 탱크로리 이입 작업",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못된 곳 3군데",
          count: 3,
          spots: [
            { id: "chock", name: "고임목을 바퀴에 받치지 않고 떨어진 곳에 둠(차량 고정 안 됨)", x: 238, y: 298, r: 40 },
            { id: "torch", name: "토치 불꽃으로 밸브를 가열함", x: 314, y: 244, r: 32 },
            { id: "earth", name: "정전기 접지 집게를 탱크로리에 연결하지 않음", x: 540, y: 298, r: 30 },
          ],
        },
        { kind: "number", label: "(2) 물의 온도 상한", answer: 40, abs: 0, unit: "℃ 이하" },
        { kind: "text", label: "(3) 이동 방지 기구", accept: ["고임목", "바퀴고임목", "차륜고임목", "고임목(쐐기)", "쐐기", "바퀴고정목", "차바퀴고임목", "휠초크", "wheelchock"] },
      ],
      explanation:
        "이송 중에는 차량이 움직이지 않게 고정해야 하는데, 장면의 고임목은 바퀴에 받쳐 있지 않고 땅에 떨어져 있다. 밸브·충전용 지관을 가열할 때는 따뜻한 젖은 천이나 40 ℃ 이하의 물을 쓰며 가스 화염으로 가열하지 않는다. 접속 작업에서는 정전기 대책이 필요하므로 접지 집게를 차량에 연결해 전하가 쌓이지 않게 한다. 이 밖에 접속부 누출과 충전 중임을 알리는 표시도 확인한다.",
      basis: "CORE 1-26(531행) 이송 차량 고정, 접속부 누출·정전기 대책, 충전 중 표시, 밸브·충전지관 가열은 따뜻한 젖은 천 또는 40℃ 이하 물·화염 가열 금지; CORE 1-25(503-504행) 40℃ 이하 물, 내용적 2천 L 이상 차량 고정탱크 충전·이입 중 고임목; CORE 1-11(198·203행) 접지·본딩",
    },
    {
      id: "gi-v03",
      part: "video",
      area: "저장탱크 계측·안전장치",
      points: 13,
      prompt:
        "LPG 저장탱크(내용적 20 m³)의 상부 안전장치와 액면계를 점검하는 장면이다. (1) 정상 운전 상태로 둘 수 없는 곳 2군데를 찾아 표시하시오. (2) 이 저장탱크에 상용온도에서 충전할 수 있는 액상 가스 용량의 상한을 구하시오. (3) 탱크 위 ③ 장치의 이름을 쓰시오.",
      scene: {
        svg: SCENE_TANK,
        alt: "받침대 위 가로형 저장탱크에 내용적 20 m³ 표지가 있다. 탱크 위의 관에 닫힘 표찰이 달린 밸브가 있고 그 위에 스프링이 든 ③ 장치와 위로 뻗은 방출관이 있다. 탱크 위에 압력계, 오른쪽 끝에 유리관 액면계와 액면 95 %를 표시한 화면이 있는 장면",
        caption: "장면: 저장탱크 상부와 액면계",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못된 곳 2군데",
          count: 2,
          spots: [
            { id: "stop", name: "안전밸브 아래 스톱밸브가 닫혀 있음", x: 198, y: 122, r: 34 },
            { id: "level", name: "액면이 95 %로 저장탱크 충전 한도(90 %) 초과", x: 560, y: 128, r: 40 },
          ],
        },
        { kind: "number", label: "(2) 액상 용량 상한", answer: 18, tolerance: 0.005, unit: "m³" },
        { kind: "text", label: "(3) ③ 장치", accept: ["안전밸브", "스프링식안전밸브", "안전변", "릴리프밸브", "과압안전밸브"] },
      ],
      showWork: true,
      explanation:
        "③은 이상 압력 때 가스를 방출하는 안전밸브다. 안전밸브·방출밸브 아래의 스톱밸브는 특별한 수리 등의 경우가 아니면 완전 개방 상태로 유지해야 하므로 닫혀 있으면 과압 보호가 작동하지 못한다. 저장탱크는 상용온도에서 액상 가스 용량이 내용적의 90 %를 넘지 않게 충전하므로 20 × 0.9 = 18 m³가 상한이고, 액면 95 %는 과충전이다. 과충전된 탱크는 액체 열팽창으로 기상 공간이 줄어 위험하다.",
      basis: "CORE 1-26(530-531행) 저장탱크 90%(소형 85%) 상용온도 액상 용량, 안전밸브/방출밸브 스톱밸브 완전 개방 유지; CORE 1-24(471행) 기체·증기의 안전밸브; CORE 1-19(371행) 갇힌 액체 열팽창 과압",
    },
    {
      id: "gi-v04",
      part: "video",
      area: "전기방식",
      points: 12,
      prompt:
        "매설 강관에 직류 전원 장치 ①을 이용한 전기방식을 설치한 장면이다. ③은 땅속에 묻은 양극(애노드), ②는 전위 측정용 터미널이다. (1) 방식 효과를 떨어뜨리거나 부식을 촉진할 문제 2곳을 찾아 표시하시오. (2) 이 전기방식의 이름을 쓰시오. (3) 구조물 전위 측정을 위해 배관과 같은 흙에 접촉시켜 둔 ④ 전극의 이름을 쓰시오. (4) ① 출력 회로의 션트 저항 0.05 Ω 양단 전압이 40 mV일 때 방식 전류를 구하시오.",
      scene: {
        svg: SCENE_CP,
        alt: "지면 위에 DC라고 쓰인 상자 ①이 있고 +와 − 단자가 있다. + 단자의 전선은 땅속 배관에, − 단자의 전선은 땅속 ③에 연결되어 있다. 배관 오른쪽에 피복이 벗겨진 듯한 거친 부분이 있고, 가운데 V라고 쓰인 측정 상자 ②가 배관과 땅속 ④에 연결된 장면",
        caption: "장면: 매설배관 전기방식",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 문제 2곳",
          count: 2,
          spots: [
            { id: "polarity", name: "배관이 전원의 + 단자에 연결됨(극성 반대)", x: 92, y: 160, r: 32 },
            { id: "coating", name: "배관 피복 손상 부위", x: 490, y: 304, r: 32 },
          ],
        },
        { kind: "text", label: "(2) 방식 이름", accept: ["외부전원법", "외부전원방식", "외부전원식", "외부전원", "외부전원전기방식"] },
        { kind: "text", label: "(3) ④ 전극", accept: ["기준전극", "참조전극", "기준전극(참조전극)", "포화황산동전극", "황산동기준전극", "referenceelectrode"] },
        { kind: "number", label: "(4) 방식 전류", answer: 0.8, tolerance: 0.005, unit: "A" },
      ],
      showWork: true,
      explanation:
        "외부전원법은 외부 직류 전원의 음극(−)에 보호할 배관을, 양극(+)에 애노드를 연결한다. 장면처럼 바꾸어 연결하면 배관이 양극이 되어 오히려 부식이 촉진된다. 피복 손상 부위는 노출 면적을 늘려 필요한 전류를 키우고 국부 부식의 시작점이 되므로 조사·보수한다. 구조물 전위는 고입력저항 전압계로 같은 전해질에 접촉한 기준전극과의 사이를 측정한다. 션트 전류는 I = V/R = 0.040/0.05 = 0.8 A이다.",
      basis: "CORE 1-22(429·431·434행) 외부전원법 구조물=음극·양극=전원 양극, 연결 반대 시 부식 촉진, 기준전극 전위 측정, 션트 I=V/R; CORE 1-22(428·433행) 피복 손상·노출 면적과 전류",
    },
    {
      id: "gi-v05",
      part: "video",
      area: "정압기",
      points: 12,
      prompt:
        "도시가스 정압기실 내부 장면이다. 입구와 출구 사이에 A, B 두 계통이 나란히 설치되어 있고 A가 운전 중이다. (1) A가 분해점검이나 고장일 때 기능을 넘겨받는 B 계통의 이름을 쓰시오. (2) 주밸브 위에서 하류 압력 변화를 감지해 주밸브 구동압을 바꾸는 작은 장치 ②의 이름을 쓰시오. (3) 하류 배관의 압력을 ②로 전달하는 가는 관 ③의 이름을 쓰시오. (4) A와 B를 함께 두는 이유와 그 기능이 안전밸브·경보와 어떻게 다른지 쓰시오.",
      scene: {
        svg: SCENE_GOVERNOR,
        alt: "입구와 출구 사이에 A와 B 두 줄의 배관이 나란히 있고 각각 차단밸브, 필터, 위에 둥근 막 덮개가 있는 주밸브, 다시 차단밸브가 있다. A 계통에는 운전, B 계통에는 대기 표찰이 있다. A 주밸브 위의 작은 상자 ②가 가는 관으로 주밸브 덮개와 이어지고, 하류 배관에서 올라온 가는 관 ③이 ②에 연결된 장면",
        caption: "장면: 정압기실 내부",
      },
      blanks: [
        { kind: "text", label: "(1) B 계통", accept: ["예비정압기", "예비정압기계통", "예비라인", "예비계통", "예비정압설비", "예비용정압기", "스탠바이정압기"] },
        { kind: "text", label: "(2) ② 장치", accept: ["파일럿", "파일럿밸브", "파일럿정압기", "파일럿장치", "pilot", "파일럿레귤레이터", "파일럿조정기"] },
        { kind: "text", label: "(3) ③ 관", accept: ["감지배관", "감지관", "감압배관", "임펄스관", "임펄스라인", "센싱라인", "sensingline", "검출관", "감지라인"] },
        {
          kind: "self",
          label: "(4) 두 계통을 두는 이유와 기능 차이",
          model: "분해점검·고장 때 예비정압기로 자동 전환해 가스 공급을 계속하기 위해서다. 이것은 정상 감압 기능을 이어 가는 것이고, 안전밸브·방출관과 누출·이상압력 경보는 이상 상태에서 설비를 보호하거나 알리는 별개의 기능이므로 서로 대신하지 않는다",
        },
      ],
      explanation:
        "일반도시가스 정압기는 분해점검과 고장에 대비해 예비정압기를 두고 자동으로 기능이 전환되게 한다. 파일럿식은 하류 압력 변화를 감지한 파일럿이 구동압을 바꾸어 주밸브를 움직이는 구조이며, 감지배관이 막히거나 새면 감지와 제어가 방해된다. 정상 감압, 예비 전환, 이상 압력 때의 안전밸브 방출과 경보는 각각 다른 기능이므로 하나가 정상이라고 다른 기능을 생략하지 않는다.",
      basis: "CORE 1-20(388·390·391행) 감지 배관 막힘, 파일럿이 하류 압력 감지·구동압 변경, 예비정압기 자동 기능 전환, 안전밸브·방출관·경보는 별도 기능; SHEET 2-20",
    },
    {
      id: "gi-v06",
      part: "video",
      area: "계량기 설치",
      points: 13,
      prompt:
        "도시가스 사용시설의 건물 외벽에 설치한 가스계량기(최대 유량 30 m³/h 미만) 주변이다. 표시된 치수는 계량기로부터의 거리 또는 높이이며, 오른쪽 불은 이 계량기의 가스를 쓰지 않는 화기다. (1) 이격 기준에 맞지 않는 곳 3군데를 찾아 표시하시오. (2) 계량기와 전기계량기 사이의 이격 기준을 쓰시오. (3) 이 계량기처럼 막으로 나눈 계량실에 가스를 번갈아 채우고 비우는 방식의 가스미터 이름을 쓰시오.",
      scene: {
        svg: SCENE_METER,
        alt: "외벽에 가스계량기가 있고 바닥에서 계량기까지 1.8 m로 표시되어 있다. 왼쪽 콘센트까지 35 cm, 오른쪽 전기계량기까지 40 cm, 계량기 아래를 지나는 전선 중 피복이 없는 노란 부분까지 10 cm, 오른쪽 바닥의 불 피운 통까지 1.2 m로 표시된 장면",
        caption: "장면: 외벽의 가스계량기",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 기준에 맞지 않는 곳 3군데",
          count: 3,
          spots: [
            { id: "elec", name: "전기계량기와 40 cm(60 cm 이상 필요)", x: 370, y: 160, r: 28 },
            { id: "wire", name: "비절연 전선과 10 cm(15 cm 이상 필요)", x: 330, y: 250, r: 28 },
            { id: "fire", name: "화기와 1.2 m(2 m 이상 필요)", x: 550, y: 290, r: 40 },
          ],
        },
        { kind: "number", label: "(2) 전기계량기와의 이격", answer: 60, abs: 0, unit: "cm 이상" },
        { kind: "text", label: "(3) 가스미터 방식", accept: ["막식", "막식가스미터", "막식계량기", "다이어프램식", "막식미터", "격막식"] },
      ],
      explanation:
        "가스계량기는 화기와 2 m 이상 떨어져야 하므로 1.2 m는 부적합하다. 전기계량기·전기개폐기와는 60 cm 이상, 전기 접점부(점멸기·콘센트 등)와는 30 cm 이상, 절연 조치하지 않은 전선과는 15 cm 이상 떨어뜨린다. 따라서 콘센트 35 cm는 적합하고 전기계량기 40 cm와 비절연 전선 10 cm는 부적합하다. 30 m³/h 미만 계량기의 설치 높이 1.6~2.0 m에 1.8 m는 들어간다. 막식은 막으로 나눈 계량실을 번갈아 채우고 비우는 용적식이다.",
      basis: "CORE 1-27(553행) 계량기 화기 2 m 이상(자체 사용 화기 예외), 30 m³/h 미만 높이 1.6–2.0 m, 전기계량기·개폐기 60 cm, 전기 접점부 30 cm, 비절연 전선 15 cm; CORE 1-14(265행) 막식 원리",
    },
    {
      id: "gi-v07",
      part: "video",
      area: "방폭",
      points: 12,
      prompt:
        "LPG 이송 펌프실에 설치된 전기기기들이다. 각 기기의 명판에 방폭구조 기호가 적혀 있다. (1) 전동기 ①(Ex e) (2) 스위치 상자 ②(Ex d) (3) 압력 전송기 ③(Ex i)의 방폭구조 이름을 각각 쓰시오. (4) 정상 운전 중 폭발성 분위기가 때때로 존재하는 위험장소의 종별을 쓰시오.",
      scene: {
        svg: SCENE_PUMPROOM,
        alt: "펌프실 바닥 받침 위에 원심펌프와 전동기 ①이 있고 전동기 명판에 Ex e가 적혀 있다. 왼쪽 벽에 볼트로 조인 두꺼운 스위치 상자 ②의 명판에 Ex d, 펌프 토출관 위 압력 전송기 ③의 명판에 Ex i가 적혀 있고, 오른쪽 벽 아래쪽에 작은 검지기가 있는 장면",
        caption: "장면: 펌프실 방폭 기기",
      },
      blanks: [
        { kind: "text", label: "(1) ① Ex e", accept: ["안전증방폭구조", "안전증방폭", "안전증", "안전증방폭형", "안전증가방폭구조", "안전증구조"] },
        { kind: "text", label: "(2) ② Ex d", accept: ["내압방폭구조", "내압방폭", "내압", "내압방폭형", "내압구조", "flameproof"] },
        { kind: "text", label: "(3) ③ Ex i", accept: ["본질안전방폭구조", "본질안전방폭", "본질안전", "본질안전방폭형", "본질안전구조", "본안방폭구조"] },
        { kind: "text", label: "(4) 위험장소 종별", accept: ["1종", "1종장소", "제1종", "제1종장소", "1종위험장소", "제1종위험장소", "1종위험지역"] },
      ],
      explanation:
        "d(내압방폭)는 용기 안에서 폭발이 일어나도 견디고 외부 폭발성 분위기로 화염이 전파되지 않게 한다. i(본질안전)는 기기와 연결 회로의 전기·열 에너지를 점화가 불가능한 수준으로 제한한다. e(안전증)는 아크·불꽃·과열 같은 점화원이 생기지 않도록 접속·절연 등에 추가 대책을 둔 구조다. 폭발성 분위기가 계속 있으면 0종, 정상 운전 중 때때로 있으면 1종, 가능성이 낮고 짧으면 2종이다. 기호만 보지 말고 장소 종별·가스군·온도등급·인증 조건을 함께 맞춘다.",
      basis: "CORE 1-11(196·197·201행) 0·1·2종 장소, 내압방폭d·안전증e·본질안전i 기능, 명칭만으로 적합 판정 금지; SHEET 2-11",
    },
    {
      id: "gi-v08",
      part: "video",
      area: "충전소 설비",
      points: 13,
      prompt:
        "고정식 압축도시가스(CNG) 충전소에서 자동차에 충전하는 장면이다. (1) 장면에서 위험한 곳 2군데를 찾아 표시하시오. (2) 충전설비 근처와 함께, 충전설비에서 일정 거리 이상 떨어진 위치에 ②와 같은 긴급 누출 차단 조치를 둔다. 그 거리 기준을 쓰시오. (3) 충전할 때 엔진 정지와 함께 자동차에 해야 할 조치를 쓰시오.",
      scene: {
        svg: SCENE_CNG,
        alt: "지붕 아래 CNG 충전기에서 호스가 자동차 주입구로 연결되어 있다. 자동차 뒤쪽 배기구에서 회색 연기가 나오고, 충전기 오른쪽에 선 사람이 입 가까이에 담배를 들고 있으며, 오른쪽 기둥 위에 빨간 버튼 상자 ②가 있는 장면",
        caption: "장면: 압축도시가스 충전",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험한 곳 2군데",
          count: 2,
          spots: [
            { id: "engine", name: "엔진을 켠 채 충전함(배기가스)", x: 62, y: 280, r: 34 },
            { id: "smoke", name: "충전기 옆 흡연(점화원)", x: 440, y: 170, r: 32 },
          ],
        },
        { kind: "number", label: "(2) 거리 기준", answer: 5, abs: 0, unit: "m 이상" },
        { kind: "text", label: "(3) 자동차 조치", accept: ["주차브레이크", "주차브레이크를채운다", "주차브레이크체결", "사이드브레이크", "사이드브레이크를채운다", "핸드브레이크", "주차제동", "파킹브레이크"] },
      ],
      explanation:
        "압축도시가스를 자동차에 충전할 때는 엔진을 정지하고 주차브레이크를 채운다. 배기가스가 나오는 것은 엔진이 켜진 채 충전하는 상태다. 충전기 옆 담배 불씨는 누출 가스의 점화원이 될 수 있다. 긴급 누출 차단 조치는 충전설비 근처와 충전설비에서 5 m 이상 떨어진 위치에 둔다. 충전이 끝나 분리할 때는 충전호스 안의 가스를 제거하며, 오발진으로 충전기·호스가 파손되지 않도록 방호한다.",
      basis: "CORE 1-27(556-557행) 엔진 정지·주차브레이크, 충전 뒤 호스 내 가스 제거, 충전설비 근처와 5 m 이상 떨어진 위치의 긴급 누출 차단, 오발진 방지; CORE 1-11(197행) 불꽃 점화원",
    },
  ],
};
