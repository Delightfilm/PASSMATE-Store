import type { WrittenSet } from "../written-types";

/**
 * 가스기능장 실기 답안 연습 (과목: 가스 실무, 복합형 = 필답형 + 작업형)
 * 근거 원고: passmate-store-pdf/_production/jobs/fs/draft (CORE·SHEET·CHECK·MASTER, 사실 검수 완료본)
 * 기출 문항·시험 영상을 옮기지 않고 원고의 기준값과 검증 가능한 공식으로 새로 구성했다.
 * 작업형 장면은 PASSMATE가 직접 그린 SVG다. 필답형·작업형의 배점 비율은 공개되지 않아 표시하지 않는다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;

/** v01 사용시설 지하 배관 매설 현장 */
const SCENE_TRENCH = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="150" width="608" height="234" fill="#e2e8f0"/>
<path d="M100 150 L114 266 L386 266 L400 150 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
<rect x="114" y="250" width="272" height="16" fill="#dbeafe"/>
<line x1="16" y1="150" x2="624" y2="150" stroke="#1e3a5f" stroke-width="2"/>
<rect x="16" y="234" width="454" height="16" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<rect x="462" y="94" width="16" height="156" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<rect x="462" y="94" width="86" height="16" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<rect x="463" y="235" width="14" height="14" fill="#f59e0b"/>
<rect x="463" y="95" width="14" height="14" fill="#f59e0b"/>
<rect x="540" y="38" width="76" height="112" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<text x="578" y="62" font-size="14" font-weight="700" fill="#1e3a5f" text-anchor="middle">건물</text>
<rect x="548" y="80" width="46" height="46" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="556" y="90" width="30" height="12" rx="2" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="571" y="120" font-size="11" fill="#1e3a5f" text-anchor="middle">계량기</text>
<rect x="196" y="150" width="10" height="84" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="196" y1="170" x2="202" y2="170" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="196" y1="191" x2="202" y2="191" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="196" y1="212" x2="202" y2="212" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M188 150 L214 150 M188 234 L214 234" stroke="#2563eb" stroke-width="2"/>
<rect x="214" y="178" width="50" height="26" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
<text x="239" y="197" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">0.4 m</text>
<rect x="44" y="105" width="22" height="45" rx="4" fill="#1e3a5f"/>
<rect x="38" y="62" width="34" height="48" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="55" cy="46" r="13" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M41 44 Q55 26 69 44 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="72" y="72" width="22" height="28" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="76" y1="81" x2="90" y2="81" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="76" y1="88" x2="90" y2="88" stroke="#94a3b8" stroke-width="1.5"/>
<path d="M412 150 L424 116 L436 150 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M418 134 L430 134" stroke="#ffffff" stroke-width="3"/>
<path d="M66 150 L78 116 L90 150 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M72 134 L84 134" stroke="#ffffff" stroke-width="3"/>
<text x="250" y="292" font-size="13" fill="#1e3a5f" text-anchor="middle">되메우기 전 굴착부</text>
</svg>`;

/** v02 PE관 맞대기 융착 */
const SCENE_FUSION = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="320" width="608" height="64" fill="#e2e8f0"/>
<line x1="16" y1="320" x2="624" y2="320" stroke="#94a3b8" stroke-width="2"/>
<rect x="34" y="292" width="118" height="28" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<path d="M132 320 Q160 276 200 320 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<ellipse cx="152" cy="306" rx="6" ry="14" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="150" cy="300" r="4" fill="#94a3b8"/>
<circle cx="154" cy="311" r="3.5" fill="#94a3b8"/>
<circle cx="146" cy="306" r="3" fill="#94a3b8"/>
<circle cx="141" cy="296" r="2.5" fill="#94a3b8"/>
<rect x="196" y="258" width="250" height="32" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="208" y="290" width="12" height="30" fill="#1e3a5f"/>
<rect x="422" y="290" width="12" height="30" fill="#1e3a5f"/>
<rect x="244" y="180" width="30" height="78" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="368" y="180" width="30" height="78" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="180" y="198" width="138" height="28" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<rect x="322" y="212" width="138" height="28" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<rect x="240" y="190" width="38" height="10" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="240" y="224" width="38" height="10" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="364" y="204" width="38" height="10" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="364" y="238" width="38" height="10" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="296" y="66" width="48" height="70" rx="20" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="314" y="40" width="12" height="28" rx="4" fill="#1e3a5f"/>
<text x="320" y="106" font-size="12" fill="#1e3a5f" text-anchor="middle">가열판</text>
<rect x="470" y="268" width="96" height="30" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="478" y="298" width="10" height="22" fill="#1e3a5f"/>
<rect x="548" y="298" width="10" height="22" fill="#1e3a5f"/>
<rect x="480" y="274" width="54" height="20" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="507" y="289" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">냉각 중</text>
<rect x="484" y="250" width="16" height="18" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="540" y="250" width="16" height="18" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M470 254 L566 206 L576 226 L480 274 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<path d="M514 234 L520 230 L530 248 L524 252 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="578" y="196" width="28" height="72" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="580" y="266" width="10" height="54" rx="4" fill="#1e3a5f"/>
<rect x="594" y="266" width="10" height="54" rx="4" fill="#1e3a5f"/>
<circle cx="592" cy="178" r="14" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M577 175 Q592 156 607 175 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M584 210 L570 214" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/>
<circle cx="568" cy="215" r="6" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="1.5"/>
</svg>`;

/** v03 용접부 비파괴시험 네 가지 */
const SCENE_NDT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="26" y="26" width="288" height="170" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
<rect x="326" y="26" width="288" height="170" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
<rect x="26" y="206" width="288" height="170" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
<rect x="326" y="206" width="288" height="170" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
<circle cx="48" cy="48" r="13" fill="#1e3a5f"/><text x="48" y="53" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle">A</text>
<circle cx="348" cy="48" r="13" fill="#1e3a5f"/><text x="348" y="53" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle">B</text>
<circle cx="48" cy="228" r="13" fill="#1e3a5f"/><text x="48" y="233" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle">C</text>
<circle cx="348" cy="228" r="13" fill="#1e3a5f"/><text x="348" y="233" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle">D</text>
<rect x="60" y="126" width="220" height="24" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M150 126 Q170 110 190 126 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="70" y="158" width="200" height="12" rx="2" fill="#1e3a5f"/>
<rect x="148" y="44" width="44" height="30" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="170" cy="59" r="3" fill="#1e3a5f"/>
<path d="M170 59 L162 49 A12 12 0 0 1 178 49 Z" fill="#1e3a5f"/>
<path d="M170 59 L182 63 A12 12 0 0 1 174 70 Z" fill="#1e3a5f"/>
<path d="M170 59 L166 70 A12 12 0 0 1 158 63 Z" fill="#1e3a5f"/>
<line x1="170" y1="74" x2="80" y2="156" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="170" y1="74" x2="260" y2="156" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="170" y1="74" x2="170" y2="156" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4"/>
<rect x="360" y="126" width="220" height="24" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M450 126 Q470 110 490 126 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="386" y="104" width="30" height="22" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<path d="M401 104 C 401 80, 470 92, 482 76" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<line x1="408" y1="128" x2="462" y2="148" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4"/>
<rect x="482" y="44" width="102" height="62" rx="8" fill="#1e3a5f"/>
<polyline points="490,96 504,96 507,60 510,96 540,96 543,76 546,96 576,96" fill="none" stroke="#dbeafe" stroke-width="2"/>
<rect x="60" y="306" width="220" height="24" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M150 306 Q170 290 190 306 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<path d="M112 306 L112 256 Q112 240 128 240 L212 240 Q228 240 228 256 L228 306" fill="none" stroke="#2563eb" stroke-width="12" stroke-linejoin="round"/>
<rect x="104" y="300" width="16" height="8" fill="#1e3a5f"/>
<rect x="220" y="300" width="16" height="8" fill="#1e3a5f"/>
<rect x="160" y="224" width="20" height="18" rx="3" fill="#1e3a5f"/>
<path d="M170 224 C 170 210, 190 214, 200 222" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<circle cx="140" cy="312" r="1.8" fill="#1e3a5f"/><circle cx="146" cy="316" r="1.8" fill="#1e3a5f"/>
<circle cx="200" cy="314" r="1.8" fill="#1e3a5f"/><circle cx="208" cy="320" r="1.8" fill="#1e3a5f"/>
<circle cx="160" cy="312" r="2" fill="#1e3a5f"/><circle cx="164" cy="314" r="2" fill="#1e3a5f"/>
<circle cx="168" cy="316" r="2" fill="#1e3a5f"/><circle cx="172" cy="317" r="2" fill="#1e3a5f"/>
<circle cx="176" cy="319" r="2" fill="#1e3a5f"/><circle cx="180" cy="320" r="2" fill="#1e3a5f"/>
<circle cx="166" cy="319" r="1.6" fill="#1e3a5f"/><circle cx="174" cy="314" r="1.6" fill="#1e3a5f"/>
<rect x="360" y="306" width="220" height="24" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M450 306 Q470 290 490 306 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M462 312 L470 316 L476 314 L484 320" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
<g transform="rotate(45 392 262)">
<rect x="378" y="240" width="28" height="56" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="386" y="230" width="12" height="12" rx="2" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
</g>
<line x1="420" y1="246" x2="446" y2="296" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
<line x1="424" y1="242" x2="466" y2="294" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
<line x1="428" y1="238" x2="486" y2="290" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
</svg>`;

/** v04 외부 전원 방식의 배관 전기방식 */
const SCENE_CP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="170" width="608" height="214" fill="#e2e8f0"/>
<line x1="16" y1="170" x2="624" y2="170" stroke="#1e3a5f" stroke-width="2"/>
<rect x="60" y="44" width="130" height="116" rx="8" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="72" y="56" width="106" height="52" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="125" y="76" font-size="12" fill="#1e3a5f" text-anchor="middle">션트 0.01 Ω</text>
<text x="125" y="100" font-size="17" font-weight="700" fill="#2563eb" text-anchor="middle">20 mV</text>
<text x="90" y="136" font-size="18" font-weight="700" fill="#1e3a5f" text-anchor="middle">+</text>
<text x="160" y="136" font-size="18" font-weight="700" fill="#1e3a5f" text-anchor="middle">−</text>
<circle cx="90" cy="150" r="7" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="160" cy="150" r="7" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="190" y="150" width="8" height="20" fill="#1e3a5f"/>
<rect x="52" y="160" width="8" height="10" fill="#1e3a5f"/>
<path d="M90 157 L90 266" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<circle cx="90" cy="268" r="5" fill="#1e3a5f"/>
<path d="M160 157 L160 206 L500 206 L500 222" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<rect x="30" y="268" width="380" height="26" rx="13" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<text x="250" y="318" font-size="14" fill="#1e3a5f" text-anchor="middle">매설 가스 배관</text>
<rect x="470" y="222" width="64" height="120" rx="10" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2" stroke-dasharray="6 4"/>
<rect x="484" y="234" width="12" height="96" rx="4" fill="#1e3a5f"/>
<rect x="508" y="234" width="12" height="96" rx="4" fill="#1e3a5f"/>
<circle cx="560" cy="250" r="14" fill="#1e3a5f"/>
<text x="560" y="255" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle">①</text>
<line x1="420" y1="170" x2="420" y2="120" stroke="#1e3a5f" stroke-width="3"/>
<rect x="396" y="92" width="48" height="30" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="402" y1="102" x2="438" y2="102" stroke="#94a3b8" stroke-width="2"/>
<line x1="402" y1="112" x2="430" y2="112" stroke="#94a3b8" stroke-width="2"/>
</svg>`;

/** v05 압축가스 용기 충전장 */
const SCENE_FILLING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="624" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="32" y="150" width="8" height="180" fill="#1e3a5f"/>
<rect x="292" y="150" width="8" height="180" fill="#1e3a5f"/>
<rect x="48" y="180" width="44" height="150" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="58" y="160" width="24" height="24" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="56" y="232" width="28" height="26" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="60" y1="241" x2="80" y2="241" stroke="#2563eb" stroke-width="2"/><line x1="60" y1="249" x2="76" y2="249" stroke="#2563eb" stroke-width="2"/>
<rect x="108" y="180" width="44" height="150" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<path d="M153 268 Q126 286 153 304 Z" fill="#f8fafc"/>
<path d="M152 268 Q126 286 152 304" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<path d="M146 276 Q136 286 146 296" stroke="#94a3b8" stroke-width="3" fill="none"/>
<rect x="118" y="160" width="24" height="24" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="116" y="232" width="28" height="26" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="120" y1="241" x2="140" y2="241" stroke="#2563eb" stroke-width="2"/><line x1="120" y1="249" x2="136" y2="249" stroke="#2563eb" stroke-width="2"/>
<rect x="168" y="180" width="44" height="150" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="178" y="160" width="24" height="24" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="176" y="232" width="28" height="26" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="180" y1="241" x2="200" y2="241" stroke="#2563eb" stroke-width="2"/><line x1="180" y1="249" x2="196" y2="249" stroke="#2563eb" stroke-width="2"/>
<rect x="228" y="180" width="44" height="150" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="238" y="160" width="24" height="24" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M236 232 L264 232 L264 240 L258 246 L264 252 L256 258 L236 258 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M240 238 L252 252 M246 236 L258 250 M240 248 L248 256" stroke="#94a3b8" stroke-width="2"/>
<line x1="36" y1="214" x2="296" y2="214" stroke="#1e3a5f" stroke-width="3" stroke-dasharray="8 4"/>
<rect x="330" y="98" width="270" height="14" rx="5" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="340" y="80" width="10" height="20" fill="#1e3a5f"/>
<line x1="390" y1="112" x2="390" y2="168" stroke="#1e3a5f" stroke-width="4"/>
<line x1="470" y1="112" x2="470" y2="128" stroke="#1e3a5f" stroke-width="4"/>
<rect x="460" y="128" width="20" height="16" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<line x1="470" y1="144" x2="470" y2="168" stroke="#1e3a5f" stroke-width="4"/>
<path d="M456 126 l6 -6 M484 126 l-6 -6 M454 146 l7 4 M486 146 l-7 4" stroke="#2563eb" stroke-width="2"/>
<rect x="368" y="180" width="44" height="150" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="378" y="160" width="24" height="24" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="448" y="180" width="44" height="150" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="458" y="160" width="24" height="24" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<text x="470" y="72" font-size="13" fill="#1e3a5f" text-anchor="middle">충전용 지관</text>
<path d="M486 140 C 492 126, 506 130, 500 140 C 508 136, 512 148, 500 150 C 494 152, 486 148, 486 140 Z" fill="#dc2626"/>
<rect x="506" y="136" width="46" height="8" rx="3" fill="#1e3a5f" transform="rotate(12 506 140)"/>
<rect x="566" y="170" width="30" height="80" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="568" y="248" width="11" height="82" rx="4" fill="#1e3a5f"/>
<rect x="583" y="248" width="11" height="82" rx="4" fill="#1e3a5f"/>
<circle cx="581" cy="150" r="15" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M565 147 Q581 127 597 147 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M570 182 L556 152" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/>
<circle cx="553" cy="148" r="6" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="1.5"/>
</svg>`;

/** v06 수리한 공급관 구간의 압력 시험 */
const SCENE_LEAKTEST = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="624" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="150" y="30" width="420" height="92" rx="10" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="150" y="30" width="420" height="28" rx="10" fill="#2563eb"/>
<rect x="150" y="48" width="420" height="10" fill="#2563eb"/>
<text x="200" y="49" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle">시각</text>
<text x="350" y="49" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle">압력계 (게이지)</text>
<text x="500" y="49" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle">배관 온도</text>
<text x="200" y="82" font-size="15" fill="#1e3a5f" text-anchor="middle">10:00</text>
<text x="350" y="82" font-size="15" fill="#1e3a5f" text-anchor="middle">0.500 MPa</text>
<text x="500" y="82" font-size="15" fill="#1e3a5f" text-anchor="middle">15 ℃</text>
<line x1="160" y1="92" x2="560" y2="92" stroke="#e2e8f0" stroke-width="2"/>
<text x="200" y="112" font-size="15" fill="#1e3a5f" text-anchor="middle">16:00</text>
<text x="350" y="112" font-size="15" fill="#1e3a5f" text-anchor="middle">0.480 MPa</text>
<text x="500" y="112" font-size="15" fill="#1e3a5f" text-anchor="middle">5 ℃</text>
<rect x="130" y="230" width="400" height="26" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="120" y="214" width="12" height="58" rx="2" fill="#1e3a5f"/>
<rect x="528" y="214" width="12" height="58" rx="2" fill="#1e3a5f"/>
<rect x="200" y="256" width="10" height="74" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="450" y="256" width="10" height="74" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="34" y="170" width="46" height="160" rx="18" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<text x="57" y="262" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">N₂</text>
<rect x="45" y="150" width="24" height="24" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M69 160 C 110 160, 150 170, 160 196" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<rect x="152" y="196" width="16" height="34" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M146 200 L174 214 L174 200 L146 214 Z" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="296" y="180" width="10" height="50" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<circle cx="301" cy="164" r="24" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.5"/>
<line x1="301" y1="164" x2="288" y2="150" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
<circle cx="301" cy="164" r="3" fill="#1e3a5f"/>
<rect x="408" y="160" width="10" height="70" rx="5" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="411" y="196" width="4" height="32" fill="#2563eb"/>
<circle cx="413" cy="230" r="8" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
</svg>`;

/** v07 가연성 액화가스 저장·이송 설비의 위험장소와 방폭기기 */
const SCENE_ZONE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="624" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="56" y="60" width="140" height="262" rx="34" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.5"/>
<path d="M58 170 L194 170 L194 288 Q194 320 162 320 L90 320 Q58 320 58 288 Z" fill="#dbeafe"/>
<line x1="58" y1="170" x2="194" y2="170" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>
<rect x="56" y="60" width="140" height="262" rx="34" fill="none" stroke="#1e3a5f" stroke-width="2.5"/>
<circle cx="126" cy="118" r="17" fill="#1e3a5f"/>
<text x="126" y="124" font-size="17" font-weight="700" fill="#ffffff" text-anchor="middle">A</text>
<rect x="118" y="44" width="16" height="18" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M126 44 L126 34 L290 34 L290 74" stroke="#94a3b8" stroke-width="8" fill="none"/>
<path d="M278 74 L302 86 L302 74 L278 86 Z" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="285" y="86" width="10" height="20" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<circle cx="290" cy="96" r="52" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="7 5"/>
<circle cx="356" cy="70" r="17" fill="#1e3a5f"/>
<text x="356" y="76" font-size="17" font-weight="700" fill="#ffffff" text-anchor="middle">B</text>
<path d="M196 296 L372 296" stroke="#94a3b8" stroke-width="10"/>
<rect x="236" y="246" width="40" height="34" rx="5" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="252" y="280" width="8" height="12" fill="#1e3a5f"/>
<rect x="240" y="226" width="32" height="18" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="256" y="240" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">Ex i</text>
<circle cx="396" cy="294" r="26" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="396" cy="294" r="8" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M396 268 L396 240 L600 240" stroke="#94a3b8" stroke-width="8" fill="none"/>
<rect x="430" y="276" width="92" height="40" rx="8" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="452" y="284" width="44" height="22" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="474" y="300" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">Ex d</text>
<rect x="374" y="316" width="160" height="14" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<ellipse cx="452" cy="296" rx="112" ry="58" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="7 5"/>
<circle cx="584" cy="282" r="17" fill="#1e3a5f"/>
<text x="584" y="288" font-size="17" font-weight="700" fill="#ffffff" text-anchor="middle">C</text>
</svg>`;

/** v08 가스계량기 설치 상태 확인 */
const SCENE_METER = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="624" y2="330" stroke="#1e3a5f" stroke-width="2"/>
<line x1="40" y1="78" x2="440" y2="78" stroke="#1e3a5f" stroke-width="3"/>
<text x="450" y="83" font-size="13" fill="#1e3a5f">절연조치 없는 전선</text>
<rect x="166" y="130" width="10" height="200" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="214" y="24" width="10" height="106" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="150" y="120" width="90" height="70" rx="8" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="166" y="134" width="58" height="22" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="195" y="178" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">가스계량기</text>
<line x1="186" y1="80" x2="186" y2="118" stroke="#2563eb" stroke-width="2"/>
<path d="M180 86 L186 80 L192 86 M180 112 L186 118 L192 112" stroke="#2563eb" stroke-width="2" fill="none"/>
<rect x="128" y="88" width="52" height="22" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
<text x="154" y="104" font-size="13" font-weight="700" fill="#1e3a5f" text-anchor="middle">10 cm</text>
<rect x="320" y="120" width="70" height="70" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="355" cy="148" r="14" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="355" y="208" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">전기계량기</text>
<line x1="242" y1="155" x2="318" y2="155" stroke="#2563eb" stroke-width="2"/>
<path d="M248 149 L242 155 L248 161 M312 149 L318 155 L312 161" stroke="#2563eb" stroke-width="2" fill="none"/>
<rect x="254" y="128" width="52" height="22" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
<text x="280" y="144" font-size="13" font-weight="700" fill="#1e3a5f" text-anchor="middle">45 cm</text>
<rect x="44" y="140" width="30" height="34" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="54" cy="157" r="2.5" fill="#1e3a5f"/><circle cx="64" cy="157" r="2.5" fill="#1e3a5f"/>
<text x="59" y="192" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">콘센트</text>
<line x1="76" y1="216" x2="148" y2="216" stroke="#2563eb" stroke-width="2"/>
<line x1="76" y1="158" x2="76" y2="222" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/>
<line x1="148" y1="190" x2="148" y2="222" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/>
<path d="M82 210 L76 216 L82 222 M142 210 L148 216 L142 222" stroke="#2563eb" stroke-width="2" fill="none"/>
<rect x="86" y="224" width="52" height="22" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
<text x="112" y="240" font-size="13" font-weight="700" fill="#1e3a5f" text-anchor="middle">35 cm</text>
<line x1="262" y1="192" x2="262" y2="328" stroke="#2563eb" stroke-width="2"/>
<line x1="242" y1="190" x2="268" y2="190" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/>
<path d="M256 198 L262 192 L268 198 M256 322 L262 328 L268 322" stroke="#2563eb" stroke-width="2" fill="none"/>
<rect x="270" y="250" width="50" height="22" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
<text x="295" y="266" font-size="13" font-weight="700" fill="#1e3a5f" text-anchor="middle">1.8 m</text>
<text x="590" y="360" font-size="12" fill="#1e3a5f" text-anchor="end">바닥</text>
</svg>`;

export const gasMasterSet: WrittenSet = {
  slug: "가스기능장",
  subject: "가스 실무",
  timeLimitSeconds: 10800,
  parts: [
    { id: "written", name: "필답형", seconds: 5400 },
    { id: "video", name: "작업형", seconds: 5400 },
  ],
  items: [
    // ───────────── 필답형 ─────────────
    {
      id: "gm-w01",
      part: "written",
      area: "배관 강도",
      points: 5,
      prompt:
        "배관 설계 검토에서 박육 원통 학습 모형으로 응력의 크기를 개략 비교한다. 내외 차압 ΔP = 4 MPa, 평균지름 D = 300 mm, 두께 t = 12 mm이고 끝이 닫힌 원통으로 본다. (1) 원주 방향 응력을 구하시오. (2) 축 방향 응력을 구하시오. (3) 이 계산 결과만으로 해당 배관의 규정 두께 적합 여부를 판정할 수 있는지 쓰시오(있다/없다).",
      blanks: [
        { kind: "number", label: "(1) 원주 방향 응력", answer: 50, tolerance: 0.01, unit: "MPa" },
        { kind: "number", label: "(2) 축 방향 응력", answer: 25, tolerance: 0.01, unit: "MPa" },
        { kind: "text", label: "(3) 판정 가능 여부", accept: ["없다", "판정할수없다", "할수없다", "불가", "불가능", "판정불가", "아니오", "없음"] },
      ],
      showWork: true,
      explanation:
        "원주응력은 절반 원통에 걸리는 압력 힘과 양쪽 벽의 인장력이 평형을 이룬다는 데서 σθ = ΔP·D/(2t) = 4 × 300/(2 × 12) = 50 MPa이다. 끝이 닫힌 원통의 축 방향 응력은 σz = ΔP·D/(4t) = 25 MPa로 원주응력의 절반이다. 실제 두께는 적용 설계기준의 설계압력·온도, 허용응력, 이음효율, 부식여유, 제조공차, 외력과 피로를 반영해 정하므로 이 학습 모형만으로 규정 적합을 판정하지 않는다.",
      basis: "CORE 1-21 단순 응력 모형 σθ≈ΔPD/(2t)·σz≈ΔPD/(4t), 설계 경계(허용응력·이음효율·부식여유 등), 두께식의 구별(FP111)",
    },
    {
      id: "gm-w02",
      part: "written",
      area: "공업경영",
      points: 5,
      prompt:
        "소형 용기의 충전 질량을 관리하려고 크기 n = 4인 부분군으로 X̄–R 관리도를 작성하였다. X̿ = 10.00 kg, R̄ = 0.30 kg이고 관리도 계수는 A₂ = 0.729, D₃ = 0, D₄ = 2.282로 한다. (1) X̄ 관리도의 관리상한(UCL)을 구하시오. (2) X̄ 관리도의 관리하한(LCL)을 구하시오. (3) R 관리도의 관리상한을 구하시오. (4) 어느 부분군의 평균이 10.25 kg이었다. 이 점은 X̄ 관리도의 관리한계 안인지 밖인지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) X̄ 관리도 UCL", answer: 10.2187, tolerance: 0.001, unit: "kg" },
        { kind: "number", label: "(2) X̄ 관리도 LCL", answer: 9.7813, tolerance: 0.001, unit: "kg" },
        { kind: "number", label: "(3) R 관리도 UCL", answer: 0.6846, tolerance: 0.005, unit: "kg" },
        { kind: "text", label: "(4) 관리한계 안/밖", accept: ["밖", "관리한계밖", "한계밖", "벗어남", "관리한계를벗어남", "이탈", "관리이탈", "UCL초과", "관리상한초과", "상한초과"] },
      ],
      showWork: true,
      explanation:
        "X̄ 관리도의 한계는 X̿ ± A₂R̄ = 10.00 ± 0.729 × 0.30 = 10.00 ± 0.2187이므로 UCL 10.2187 kg, LCL 9.7813 kg이다. R 관리도는 UCL = D₄R̄ = 2.282 × 0.30 = 0.6846 kg, LCL = D₃R̄ = 0이다. 평균 10.25 kg은 UCL을 넘으므로 관리한계 밖이며 이상 원인을 조사할 신호다. 관리한계는 공정 변동의 통계적 경계이고 규격한계는 제품 요구이므로, 한계 안이라고 모든 제품이 합격이라는 뜻은 아니며 불편한 점을 삭제하거나 한계를 넓히지 않는다.",
      basis: "CORE 1-42 X̄한계=X̿±A₂R̄, R한계=D₃R̄·D₄R̄(계수는 문제 지정), 관리한계와 규격한계 구별, 이탈은 원인 조사 신호",
    },
    {
      id: "gm-w03",
      part: "written",
      area: "압축기와 펌프",
      points: 5,
      prompt:
        "가스 압축 설비와 냉각수 펌프를 검토한다. 압축은 흡입 0.1 MPa(절대압력)에서 토출 2.5 MPa(절대압력)까지 2단으로 하며, 이상기체·완전 중간냉각·압력손실 무시 조건에서 각 단의 압축비를 같게 둔다. (1) 각 단의 압축비를 구하시오. (2) 중간압력을 절대압력으로 구하시오. 냉각수 펌프는 ρ = 1,000 kg/m³, g = 9.8 m/s², 유량 Q = 0.025 m³/s, 전양정 H = 32 m이다. (3) 수력동력을 구하시오. (4) 펌프 효율이 0.80일 때 축동력을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 각 단 압축비", answer: 5, tolerance: 0.01 },
        { kind: "number", label: "(2) 중간압력", answer: 0.5, tolerance: 0.01, unit: "MPa(절대)" },
        { kind: "number", label: "(3) 수력동력", answer: 7.84, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(4) 축동력", answer: 9.8, tolerance: 0.01, unit: "kW" },
      ],
      showWork: true,
      explanation:
        "전체 압축비는 절대압력의 비로 2.5/0.1 = 25이고, 2단에서 각 단을 같게 하면 √25 = 5이다. 중간압력은 0.1 × 5 = 0.5 MPa(절대)이다. 게이지압력을 그대로 나누면 압축비가 달라지므로 반드시 절대압력을 쓴다. 펌프의 수력동력은 ρgQH = 1,000 × 9.8 × 0.025 × 32 = 7,840 W = 7.84 kW이고, 축동력은 이를 효율로 나누어 7.84/0.80 = 9.8 kW이다. 실제 단 압력 분배는 조건에 따라 달라지며 이 값은 이상 모형의 결과다.",
      basis: "CORE 1-17 다단·냉각(같은 단계 압축비, 단계비는 절대압, 자체 이상모형 100→900 kPa), 펌프 수력동력 ρgQH·축동력 ÷η; CORE 1-1 절대압",
    },
    {
      id: "gm-w04",
      part: "written",
      area: "공업경영",
      points: 5,
      prompt:
        "정해진 표준 방법으로 용기 밸브 교체 작업을 반복 관측했더니 평균 관측시간이 5.0분이었다. 작업자의 레이팅 계수는 120 %(1.2)로 평가하였다. (1) 정상시간을 구하시오. (2) 여유율 10 %가 정상시간 기준일 때 표준시간을 구하시오. (3) 같은 10 %가 표준시간 중 여유가 차지하는 비율로 정의된 경우의 표준시간을 구하시오. (4) 시간을 재기 전에 작업의 목적·순서·수단을 검토해 안전하고 낭비가 적은 방법을 정하는 연구의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 정상시간", answer: 6.0, tolerance: 0.01, unit: "분" },
        { kind: "number", label: "(2) 표준시간(정상시간 기준 여유)", answer: 6.6, tolerance: 0.01, unit: "분" },
        { kind: "number", label: "(3) 표준시간(표준시간 중 여유 비율)", answer: 6.6667, tolerance: 0.005, unit: "분" },
        { kind: "text", label: "(4) 연구 이름", accept: ["방법연구", "작업방법연구", "methodstudy", "메소드스터디"] },
      ],
      showWork: true,
      explanation:
        "정상시간 = 관측시간 × 레이팅 계수 = 5.0 × 1.2 = 6.0분이다. 여유율이 정상시간 기준이면 표준시간 = 정상시간 × (1 + 0.10) = 6.6분이다. 여유가 표준시간 중의 비율이면 표준시간 = 정상시간/(1 − 0.10) = 6.0/0.9 ≈ 6.667분이다. 두 경우는 분모의 정의가 다르므로 여유율의 기준을 먼저 확인한다. 방법연구로 작업 방법과 조건을 정한 뒤 시간을 재며, 가장 빠른 한 번의 기록이나 무리한 속도로 얻은 시간을 표준으로 쓰지 않는다.",
      basis: "CORE 1-43 방법연구(목적/순서/장소/수단 검토), 정상시간=관측×레이팅, 정상시간 기준 여유 ×(1+a)·표준시간 중 여유 ÷(1−a)",
    },
    {
      id: "gm-w05",
      part: "written",
      area: "배관 유동",
      points: 5,
      prompt:
        "설비의 냉각수 배관(물, 밀도 일정, 정상 유동)을 검토한다. ρ = 1,000 kg/m³, g = 9.8 m/s²로 한다. (1) 내경 80 mm 구간의 평균유속이 1.5 m/s일 때, 같은 유량이 흐르는 내경 40 mm 구간의 평균유속을 구하시오. (2) 내경 80 mm, 길이 60 m인 직관에서 Darcy 마찰계수 fD = 0.025, 평균유속 1.5 m/s일 때 마찰 손실수두를 구하시오. (3) (2)의 손실수두를 압력 손실로 환산하시오.",
      blanks: [
        { kind: "number", label: "(1) 내경 40 mm 구간 평균유속", answer: 6.0, tolerance: 0.01, unit: "m/s" },
        { kind: "number", label: "(2) 마찰 손실수두", answer: 2.1524, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(3) 압력 손실", answer: 21.094, tolerance: 0.01, unit: "kPa" },
      ],
      showWork: true,
      explanation:
        "밀도가 일정하면 Q = A₁v₁ = A₂v₂이고 면적은 지름의 제곱에 비례하므로 v₂ = 1.5 × (80/40)² = 6.0 m/s이다. 직관 손실수두는 hL = fD(L/D)·v²/(2g) = 0.025 × (60/0.08) × 1.5²/(2 × 9.8) ≈ 2.152 m이다. 압력 손실은 ρghL = 1,000 × 9.8 × 2.152 ≈ 21,094 Pa ≈ 21.09 kPa이다. 이 식은 밀도 일정한 정상 관 유동 모형이므로 밀도 변화가 큰 가스 배관 전 구간에 그대로 쓰지 않으며, 마찰계수의 정의와 유동영역을 먼저 확인한다.",
      basis: "CORE 1-21 연속 관계 ṁ=ρAv·지름 절반→면적1/4·유속4배, 손실수두 hL=fD(L/D)v²/(2g)·손실압력 ρgh(밀도 일정 모형); CORE 1-14 Q=Av",
    },
    {
      id: "gm-w06",
      part: "written",
      area: "부식과 방식",
      points: 4,
      prompt:
        "매설 강관의 전기방식을 검토한다. 이 문제에서는 보호해야 할 노출 면적 A에 평균 필요 전류밀도 j = 5 mA/m²를 곱하는 단순 모형(I = jA)을 쓴다. (1) 피복 손상으로 노출된 면적이 8 m²일 때 필요한 전류를 구하시오. (2) 추가 조사에서 노출 면적이 20 m²로 늘어난 것이 확인되었다. 같은 전류밀도에서 필요한 전류를 구하시오. (3) 배관보다 더 쉽게 소모되는 금속을 연결해 재료 사이의 자연 전위차로 배관을 보호하는 방식의 이름을 쓰시오. (4) 서로 다른 금속이 전해질 안에서 전기적으로 접촉할 때 전위 차 때문에 생기는 부식의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 노출 8 m²의 필요 전류", answer: 40, tolerance: 0.01, unit: "mA" },
        { kind: "number", label: "(2) 노출 20 m²의 필요 전류", answer: 100, tolerance: 0.01, unit: "mA" },
        { kind: "text", label: "(3) 방식의 이름", accept: ["희생양극법", "희생양극방식", "유전양극법", "유전양극방식", "희생양극식"] },
        { kind: "text", label: "(4) 부식의 이름", accept: ["갈바닉부식", "이종금속부식", "이종금속접촉부식", "갈바니부식", "전지부식", "galvaniccorrosion"] },
      ],
      showWork: true,
      explanation:
        "I = jA이므로 8 m²에서는 5 × 8 = 40 mA, 20 m²에서는 5 × 20 = 100 mA이다. 피복 손상이 커지면 보호해야 할 노출 면적이 늘어 필요한 전류도 달라진다. 다만 j는 이 문제의 가정값이며 모든 토양 설비의 공통 설계값이 아니고, 실제 설계는 양극의 공급 가능 전류·수명과 회로 저항을 함께 검토한다. 희생양극법은 자연 전위차를, 외부전원법은 외부 직류 전원을 이용한다. 이종금속 접촉에 의한 갈바닉 부식은 틈새부식·공식·응력부식균열과 구별한다.",
      basis: "CORE 1-22 방식 설계의 전류 모형 I=jA(가정 j, 자체 예 10 m²·5 mA/m²→50 mA), 전기방식(희생양극·외부전원), 국부부식의 조건(갈바닉 부식)",
    },
    {
      id: "gm-w07",
      part: "written",
      area: "위험성평가",
      points: 5,
      prompt:
        "가스 공급 설비의 사고 시나리오를 분석한다. 서로 독립인 기본 원인 A, B의 발생 확률이 P(A) = 0.05, P(B) = 0.04이다. (1) A와 B가 모두 일어나야 사고가 나는 AND 조건의 확률을 구하시오. (2) A와 B 중 어느 하나만 일어나도 사고가 나는 OR 조건의 확률을 구하시오. (3) 초기사건의 빈도가 0.4/년이고, 그 조건에서 방호설비가 실패할 확률이 0.05일 때 해당 분기의 사고 빈도를 구하시오. (4) 정해 둔 사고에서 출발해 그 원인과 실수의 조합을 연역적으로 분석하는 정량 기법의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) AND 조건 확률", answer: 0.002, tolerance: 0.01 },
        { kind: "number", label: "(2) OR 조건 확률", answer: 0.088, tolerance: 0.01 },
        { kind: "number", label: "(3) 분기의 사고 빈도", answer: 0.02, tolerance: 0.01, unit: "/년" },
        { kind: "text", label: "(4) 기법 이름", accept: ["FTA", "결함수분석", "결함수분석법", "결함나무분석", "고장나무분석", "FaultTreeAnalysis", "결함수법"] },
      ],
      showWork: true,
      explanation:
        "독립인 두 원인이 모두 필요하면 P(A∩B) = 0.05 × 0.04 = 0.002이다. 어느 하나면 P(A∪B) = 0.05 + 0.04 − 0.002 = 0.088이며 겹친 부분을 한 번 빼야 한다. ETA의 한 분기 빈도는 초기사건 빈도 × 조건부 실패확률 = 0.4 × 0.05 = 0.02/년이다. 사고에서 원인으로 거슬러 가는 기법은 FTA, 초기사건에서 결과로 전개하는 기법은 ETA다. 공통원인으로 함께 실패할 수 있으면 독립 곱셈을 그대로 쓰지 않고, 빈도와 무차원 확률의 단위를 구분한다.",
      basis: "CORE 1-32 정량 기법(FTA 사고→원인 연역, ETA 초기사건→결과), 확률 조건 AND=P(A)P(B)·OR=P(A)+P(B)−P(A∩B), 자체 ETA 예(빈도×조건부 확률)",
    },
    {
      id: "gm-w08",
      part: "written",
      area: "고압가스 법령",
      points: 4,
      prompt:
        "고압가스 안전관리법령에 대하여 빈칸의 수치를 쓰시오. (1) 안전관리자가 해임되거나 퇴직하면 원칙적으로 (  )일 이내에 다른 안전관리자를 선임한다. (2) 특정고압가스 사용신고 대상에는 저장능력 (  ) kg 이상인 액화가스 저장설비를 갖춘 경우가 포함된다. (3) 같은 사용신고 대상에는 저장능력 (  ) m³ 이상인 압축가스 저장설비를 갖춘 경우가 포함된다. (4) 특정고압가스 사용신고는 사용 개시 (  )일 전까지 한다.",
      blanks: [
        { kind: "number", label: "(1) 안전관리자 선임 기한", answer: 30, abs: 0, unit: "일 이내" },
        { kind: "number", label: "(2) 액화가스 저장능력", answer: 500, abs: 0, unit: "kg 이상" },
        { kind: "number", label: "(3) 압축가스 저장능력", answer: 50, abs: 0, unit: "m³ 이상" },
        { kind: "number", label: "(4) 사용신고 기한", answer: 7, abs: 0, unit: "일 전까지" },
      ],
      explanation:
        "안전관리자가 해임·퇴직하면 원칙적으로 30일 이내에 다른 안전관리자를 선임하며, 기간 연장은 관할 승인 조건이고 공백 동안 대리자 지정과 직무 수행을 생략하지 않는다. 특정고압가스 사용신고는 액화가스 저장설비 500 kg 이상, 압축가스 저장설비 50 m³ 이상뿐 아니라 천연가스를 제외한 배관 공급, 지정 가스의 사용, 자동차 연료 공급 등도 별도 항목이므로 저장량이 기준 미만이라고 전부 면제라고 단정하지 않는다. 신고는 사용 개시 7일 전까지 한다.",
      basis: "CORE 1-25 안전관리자 해임·퇴직 시 30일 이내 선임; CORE 1-29 특정고압가스 사용신고(액화 500 kg·압축 50 m³ 이상, 배관 공급·지정 가스·자동차 연료 별도 항목, 사용개시 7일 전)",
    },
    {
      id: "gm-w09",
      part: "written",
      area: "LPG 충전",
      points: 5,
      prompt:
        "LPG 저장탱크와 용기의 충전 한도를 확인한다. 액화석유가스 안전관리법 시행규칙의 기준을 적용한다. (1) 내용적 30 m³인 저장탱크에 상용 온도에서 채울 수 있는 액상 가스의 최대 용량을 구하시오. (2) 내용적 3 m³인 소형저장탱크의 경우를 구하시오. (3) 내용적 41 L인 용기에 부탄을 충전할 때 최대 충전 질량을 G = V/C (G: kg, V: L)로 구하시오. 부탄의 C는 시행규칙 수치를 쓴다.",
      blanks: [
        { kind: "number", label: "(1) 저장탱크 최대 액상 용량", answer: 27, tolerance: 0.01, unit: "m³" },
        { kind: "number", label: "(2) 소형저장탱크 최대 액상 용량", answer: 2.55, tolerance: 0.01, unit: "m³" },
        { kind: "number", label: "(3) 부탄 용기 최대 충전 질량", answer: 20, tolerance: 0.01, unit: "kg" },
      ],
      showWork: true,
      explanation:
        "저장탱크는 상용 온도에서 액상 가스의 용량이 내용적의 90 %를 넘지 않게 하므로 30 × 0.90 = 27 m³, 소형저장탱크는 85 %이므로 3 × 0.85 = 2.55 m³이다. 용기는 질량 산식 G = V/C를 쓰며 C는 프로판 2.35, 부탄 2.05이므로 41/2.05 = 20 kg이다. 탱크의 액상 충전 비율과 용기의 질량 산식을 서로 바꾸어 쓰지 않고, 충전가스와 용기 종류가 실제로 맞는지도 함께 확인한다.",
      basis: "CORE 1-26 LPG 탱크·용기 충전량(저장탱크 90 %·소형저장탱크 85 %, G≤V/C, C 프로판 2.35·부탄 2.05 시행규칙 수치)",
    },
    {
      id: "gm-w10",
      part: "written",
      area: "계측",
      points: 5,
      prompt:
        "가스 설비의 계기를 점검한다. (1) 같은 장치·유체 밀도·계수 조건의 차압식 유량계에서 최대유량은 300 m³/h이다. 차압이 기준 최댓값의 49 %일 때 유량을 구하시오. (2) 참조압력 800 kPa에서 압력계가 792 kPa를 지시하였다. 오차를 '지시값 − 참조값'으로 정의할 때 오차를 구하시오. (3) (2)의 보정값을 구하시오. (4) 선형 4–20 mA 신호가 0–1,000 kPa를 나타낼 때 16 mA에 해당하는 압력을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 유량", answer: 210, tolerance: 0.01, unit: "m³/h" },
        { kind: "number", label: "(2) 오차", answer: -8, tolerance: 0.01, unit: "kPa" },
        { kind: "number", label: "(3) 보정값", answer: 8, tolerance: 0.01, unit: "kPa" },
        { kind: "number", label: "(4) 16 mA의 압력", answer: 750, tolerance: 0.01, unit: "kPa" },
      ],
      showWork: true,
      explanation:
        "차압식은 같은 조건에서 Q ∝ √ΔP이므로 Q = 300 × √0.49 = 300 × 0.7 = 210 m³/h이다. 차압 비율을 그대로 곱해 147 m³/h로 하면 틀린다. 오차 = 지시값 − 참조값 = 792 − 800 = −8 kPa이고, 보정값은 반대 부호인 +8 kPa이다. 4–20 mA 선형 신호는 (16 − 4)/(20 − 4) = 0.75이므로 0.75 × 1,000 = 750 kPa이다. 이미 유량으로 변환된 신호에 제곱근을 다시 취하지 않으며, 가스 유량은 압력·온도 상태 보정을 별도로 한다.",
      basis: "CORE 1-14 차압식 Q∝√ΔP(25 %→50 % 예), 4–20 mA 선형 신호(12 mA→50 kPa 예), 제곱근 한 번; CORE 1-13 오차=지시−참조·보정값 반대 부호",
    },
    {
      id: "gm-w11",
      part: "written",
      area: "가스 성질과 혼합",
      points: 4,
      prompt:
        "서로 반응하지 않는 이상기체 혼합물로 메탄과 프로판을 섞었다. 몰분율은 메탄 0.7, 프로판 0.3이고, 몰질량은 메탄 16 kg/kmol, 프로판 44 kg/kmol, 공기 29 kg/kmol로 한다. 총압은 400 kPa(절대압력)이다. (1) 혼합물의 평균 몰질량을 구하시오. (2) 메탄의 분압을 구하시오. (3) 프로판의 분압을 구하시오. (4) 이상기체 근사에서 이 혼합가스의 공기 기준 비중을 구하시오. (5) 같은 온도·압력의 이상기체 혼합물에서 부피분율은 무엇과 같은지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 평균 몰질량", answer: 24.4, tolerance: 0.01, unit: "kg/kmol" },
        { kind: "number", label: "(2) 메탄 분압", answer: 280, tolerance: 0.01, unit: "kPa(절대)" },
        { kind: "number", label: "(3) 프로판 분압", answer: 120, tolerance: 0.01, unit: "kPa(절대)" },
        { kind: "number", label: "(4) 공기 기준 비중", answer: 0.8414, tolerance: 0.01 },
        { kind: "text", label: "(5) 부피분율과 같은 것", accept: ["몰분율", "몰비", "몰분률", "molefraction"] },
      ],
      showWork: true,
      explanation:
        "평균 몰질량은 Mmix = ΣyiMi = 0.7 × 16 + 0.3 × 44 = 11.2 + 13.2 = 24.4 kg/kmol이다. 분압은 pi = yiP이므로 메탄 0.7 × 400 = 280 kPa, 프로판 0.3 × 400 = 120 kPa이고 두 분압의 합이 총압이다. 공기 기준 비중은 같은 기준상태의 밀도비이며 이상기체 근사에서 Mgas/Mair = 24.4/29 ≈ 0.841로 무차원이다. 같은 온도·압력의 이상기체에서는 부피분율과 몰분율이 같지만, 질량분율은 다르므로 바꾸어 쓰지 않는다.",
      basis: "CORE 1-3 몰분율·분압(pi=yiP, 총압=분압의 합), 혼합물 분자량 Mmix=ΣyiMi, 같은 T·P 이상기체에서 부피분율=몰분율, 비중=Mgas/Mair(이상기체 근사, 무차원)",
    },
    {
      id: "gm-w12",
      part: "written",
      area: "열역학",
      points: 5,
      prompt:
        "열역학 기초 관계를 확인한다. 운동·위치에너지 변화는 무시한다. (1) 닫힌계가 열 150 kJ를 받고 외부에 일 40 kJ를 했다. 내부에너지 변화를 구하시오. (2) 어떤 기체의 비열을 cv = 0.72 kJ/(kg·K), cp = 1.00 kJ/(kg·K)로 가정할 때 질량 기준 기체상수 Rs를 구하시오. (3) (2)의 비열비 k를 구하시오. (4) 정상 1차원 평판 단열재에서 열전도율 k = 0.05 W/(m·K), 면적 4 m², 두께 0.08 m, 양면 온도차 40 K일 때 열전달률을 구하시오. (5) (4)의 상태가 1시간 유지될 때 전달되는 열량을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 내부에너지 변화", answer: 110, tolerance: 0.01, unit: "kJ" },
        { kind: "number", label: "(2) 기체상수 Rs", answer: 0.28, tolerance: 0.01, unit: "kJ/(kg·K)" },
        { kind: "number", label: "(3) 비열비 k", answer: 1.3889, tolerance: 0.01 },
        { kind: "number", label: "(4) 열전달률", answer: 100, tolerance: 0.01, unit: "W" },
        { kind: "number", label: "(5) 1시간 전달 열량", answer: 360, tolerance: 0.01, unit: "kJ" },
      ],
      showWork: true,
      explanation:
        "유입 열을 양, 계가 외부에 한 일을 양으로 두면 ΔU = Q − Wout = 150 − 40 = 110 kJ이다. 같은 질량 기준에서 cp − cv = Rs이므로 Rs = 1.00 − 0.72 = 0.28 kJ/(kg·K)이고, 비열비 k = cp/cv = 1.00/0.72 ≈ 1.389이다. 평판 전도는 Q̇ = kA(Th − Tc)/L = 0.05 × 4 × 40/0.08 = 100 W이다. W는 J/s이므로 1시간(3,600 s) 동안의 열량은 100 × 3,600 = 360,000 J = 360 kJ이다. 열전달률(W)과 열량(J)을 구분하며, 비열 값은 문제의 가정이고 표면 대류·복사·열교는 생략한 모형이다.",
      basis: "CORE 1-5 제1법칙 ΔU=Q−Wout(자체 예 120−35=85 kJ), cp−cv=Rs·k=cp/cv(자체 예 0.70/1.00); CORE 1-6 평판 전도 Q̇=kA(Th−Tc)/L, W=J/s·Q=Q̇×시간(자체 예 40 W·1시간 144 kJ)",
    },
    {
      id: "gm-w13",
      part: "written",
      area: "압축기와 펌프",
      points: 4,
      prompt:
        "고정 질량의 이상기체를 P₁ = 100 kPa(절대압력), V₁ = 2 m³에서 P₂ = 500 kPa(절대압력)까지 압축하는 두 가지 이상 과정을 비교한다. (1) 가역 등온 압축 후의 부피를 구하시오. (2) 가역 등온 압축에 필요한 일의 크기를 구하시오. (3) 같은 압축비에서 T₁ = 300 K, k = 1.4인 가역 단열(등엔트로피) 압축 후의 온도를 구하시오. (4) 압축비를 계산할 때 사용하는 압력의 종류를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 등온 압축 후 부피", answer: 0.4, tolerance: 0.01, unit: "m³" },
        { kind: "number", label: "(2) 등온 압축 일", answer: 321.89, tolerance: 0.01, unit: "kJ" },
        { kind: "number", label: "(3) 단열 압축 후 온도", answer: 475.15, tolerance: 0.01, unit: "K" },
        { kind: "text", label: "(4) 압력의 종류", accept: ["절대압력", "절대압", "절대압력의비", "절대압의비"] },
      ],
      showWork: true,
      explanation:
        "등온이면 PV가 일정하므로 V₂ = P₁V₁/P₂ = 100 × 2/500 = 0.4 m³이다. 가역 등온 압축 일의 크기는 mRsT ln(P₂/P₁) = P₁V₁ ln(P₂/P₁) = 100 × 2 × ln5 ≈ 321.9 kJ이다. 가역 단열·이상기체·비열 일정 조건에서는 T₂ = T₁(P₂/P₁)^((k−1)/k) = 300 × 5^(0.4/1.4) ≈ 475.1 K이다. 압축비는 두 절대압의 비로 계산한다. 같은 최종 압력이어도 단열과 등온은 필요한 일과 최종 온도가 다르며, 이 값은 이상 모형의 결과이고 실제 설비의 토출온도 제한값이 아니다.",
      basis: "CORE 1-7 등온 PV 일정·가역 등온 압축 일 mRsT ln(P₂/P₁)(자체 예 100→400 kPa, ln4), 가역 단열 T₂/T₁=(P₂/P₁)^((k−1)/k)(자체 예 445.80 K), 압축비는 절대압의 비",
    },
    {
      id: "gm-w14",
      part: "written",
      area: "열역학",
      points: 4,
      prompt:
        "순환 장치의 성능을 비교한다. 같은 경계와 같은 시간 기준으로 계산한다. (1) 열기관이 고온 열원에서 900 kJ를 받고 저온 열원에 630 kJ를 버릴 때 열효율을 구하시오. (2) TH = 500 K, TL = 300 K인 두 열원 사이 가역 열기관의 효율 한계를 구하시오. (3) 증기압축 냉동기의 증발기 흡열이 15 kW, 압축기 입력이 5 kW이고 다른 열손실이 없을 때 응축기 방열을 구하시오. (4) (3)의 냉동 성적계수 COPR을 구하시오. (5) 같은 경계에서 히트펌프로 볼 때 성적계수 COPHP를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 열효율", answer: 30, tolerance: 0.01, unit: "%" },
        { kind: "number", label: "(2) 가역 효율 한계", answer: 40, tolerance: 0.01, unit: "%" },
        { kind: "number", label: "(3) 응축기 방열", answer: 20, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(4) COPR", answer: 3, tolerance: 0.01 },
        { kind: "number", label: "(5) COPHP", answer: 4, tolerance: 0.01 },
      ],
      showWork: true,
      explanation:
        "순환 일은 QH − QL = 900 − 630 = 270 kJ이고 효율은 270/900 = 0.30, 즉 30 %이다. 가역 열기관 한계는 ηC = 1 − TL/TH = 1 − 300/500 = 0.40(40 %)이며 온도는 K로 넣는다. 냉동장치의 열수지에서 압축기 입력과 증발기 흡열이 응축기로 함께 나가므로 방열은 15 + 5 = 20 kW이다. COPR = QL/Win = 15/5 = 3, COPHP = QH/Win = 20/5 = 4로 COPHP = COPR + 1이다. 냉동 COP가 1보다 큰 것은 열을 이동시키기 때문이며 에너지 보존 위반이 아니다. 실제 설비의 성능값이 아닌 가정 모형이다.",
      basis: "CORE 1-8 열기관 η=Wout/QH·Wout=QH−QL, 카르노 한계 1−TL/TH(K), COPR=QL/Win·COPHP=QH/Win=COPR+1; CORE 1-18 증기압축 냉동 열수지(응축기 방열=흡열+입력, 자체 예 12+4=16 kW·COP 3)",
    },
    {
      id: "gm-w15",
      part: "written",
      area: "연소와 폭발",
      points: 5,
      prompt:
        "프로판 연소 설비를 검토한다. 완전연소이며 건조공기의 산소 몰분율은 0.21로 가정한다. (1) 프로판 C₃H₈ 1 mol의 이론산소량을 구하시오. (2) 이론공기량을 구하시오. (3) 공기비 λ = 1.3일 때 실제공기량을 구하시오. 같은 기준상태의 가스유량 27 m³/h, 저위발열량 40 MJ/m³인 연소기에 대하여 (4) 열입력을 kW로 구하시오. (5) 연소실 체적이 1.2 m³일 때 체적연소부하를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 이론산소량", answer: 5, tolerance: 0.01, unit: "mol" },
        { kind: "number", label: "(2) 이론공기량", answer: 23.81, tolerance: 0.01, unit: "mol" },
        { kind: "number", label: "(3) 실제공기량", answer: 30.95, tolerance: 0.01, unit: "mol" },
        { kind: "number", label: "(4) 열입력", answer: 300, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(5) 체적연소부하", answer: 250, tolerance: 0.01, unit: "kW/m³" },
      ],
      showWork: true,
      explanation:
        "CxHy의 이론산소량은 x + y/4이므로 프로판은 3 + 8/4 = 5 mol이고 반응식은 C₃H₈ + 5O₂ → 3CO₂ + 4H₂O이다. 이론공기량 A₀ = 5/0.21 ≈ 23.81 mol, 실제공기량 = λA₀ = 1.3 × 23.81 ≈ 30.95 mol이며 과잉공기율은 30 %이다. 열입력은 QN × HN = 27 × 40 = 1,080 MJ/h이고 1 kW = 3.6 MJ/h이므로 300 kW이다. 체적연소부하 qV = 300/1.2 = 250 kW/m³이다. 발열량은 HHV/LHV와 기준상태를 맞추고, 체적부하와 면적열부하를 바꿔 쓰지 않는다. 공기량 계산이 맞아도 혼합·체류시간·화염안정이 충족된 것은 아니며 이 공기비는 권장값이 아니다.",
      basis: "CORE 1-9 이론산소 x+y/4·C₃H₈+5O₂→3CO₂+4H₂O, A₀=이론산소/0.21, λ=A/A₀(자체 메탄 예); CORE 1-39 열입력 Q̇in=QN·HN, 체적연소부하 qV=Q̇in/Vc(자체 예 36 m³/h·40 MJ/m³→400 kW, 2 m³→200 kW/m³)",
    },
    {
      id: "gm-w16",
      part: "written",
      area: "연소와 폭발",
      points: 4,
      prompt:
        "연소기 이상과 폭발 예방에 관한 용어와 관계를 확인한다. (1) 예혼합 화염이 상류의 혼합부로 진행하는 현상의 이름을 쓰시오. (2) 화염의 뿌리가 버너 출구에서 떠서 떨어지는 현상의 이름을 쓰시오. (3) 미반응 매질의 음속보다 빠른 반응 전파를 무엇이라 하는지 쓰시오. (4) 같은 온도·압력의 Graham 모형에서 몰질량을 H₂ = 2, O₂ = 32 g/mol로 둘 때 작은 구멍을 통한 분출 속도의 비 rH₂/rO₂를 구하시오. (5) 도전성 물체 사이를 전기적으로 연결해 전위차를 줄이는 정전기 대책의 이름을 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 상류로 진행", accept: ["역화", "역화현상", "플래시백", "flashback"] },
        { kind: "text", label: "(2) 출구에서 뜸", accept: ["리프팅", "리프팅현상", "선화", "선화현상", "lifting", "화염들뜸"] },
        { kind: "text", label: "(3) 음속보다 빠른 반응 전파", accept: ["폭굉", "데토네이션", "detonation", "폭굉현상"] },
        { kind: "number", label: "(4) 분출 속도비 rH₂/rO₂", answer: 4, tolerance: 0.01 },
        { kind: "text", label: "(5) 정전기 대책", accept: ["본딩", "본딩접속", "bonding", "등전위본딩"] },
      ],
      explanation:
        "예혼합 화염이 혼합부 쪽으로 들어오는 것은 역화, 화염이 출구에서 떠서 떨어지는 것은 리프팅이며 완전히 꺼지는 블로오프와 구별한다. 연소속도와 배관 가스유속은 같은 양이 아니다. 폭연은 미반응 매질의 음속보다 느린, 폭굉은 그보다 빠른 반응 전파다. Graham 모형에서 rA/rB = √(MB/MA) = √(32/2) = √16 = 4이며, 이 비를 실제 누출량·위험반경 공식으로 쓰지 않는다. 본딩은 도전성 물체 사이의 전위차를, 접지는 대지로 전하를 흘려보내는 기능이며 어느 것도 누출 자체를 막는 장치는 아니다.",
      basis: "CORE 1-10 역화·리프팅(블로오프와 구별), 연소속도≠가스유속; CORE 1-11 폭연·폭굉(미반응 매질 음속 기준), Graham rA/rB=√(MB/MA)(자체 H₂/N₂ 예, 누출량 공식 아님), 본딩·접지의 기능",
    },
    {
      id: "gm-w17",
      part: "written",
      area: "가스 품질과 분석",
      points: 4,
      prompt:
        "연료전지용 수소의 품질을 가스크로마토그래피 등으로 확인한다. (1) 운반가스와 시료의 열전도도 차를 전기적 신호로 읽는 GC 검출기의 약칭을 쓰시오. (2) 수소 불꽃에서 탄화수소의 이온화 전류를 이용하는 검출기의 약칭을 쓰시오. 고압가스 품질 고시 별표2의 연료전지용 수소(가정용 연료전지용 제외)에 대하여 (3) 수소 순도 하한(몰%)과 (4) 일산화탄소 상한(μmol/mol)을 쓰시오. (5) 순도가 정확히 하한값일 때 수소 이외 성분의 합을 μmol/mol로 환산하시오.",
      blanks: [
        { kind: "text", label: "(1) 열전도도 차 검출기", accept: ["TCD", "열전도도검출기", "열전도검출기", "열전도도형검출기"] },
        { kind: "text", label: "(2) 이온화 전류 검출기", accept: ["FID", "불꽃이온화검출기", "수소불꽃이온화검출기"] },
        { kind: "number", label: "(3) 수소 순도 하한", answer: 99.97, abs: 0, unit: "몰% 이상" },
        { kind: "number", label: "(4) 일산화탄소 상한", answer: 0.2, abs: 0, unit: "μmol/mol 이하" },
        { kind: "number", label: "(5) 수소 이외 성분 합", answer: 300, tolerance: 0.01, unit: "μmol/mol" },
      ],
      showWork: true,
      explanation:
        "TCD는 열전도도 차, FID는 수소 불꽃의 이온화 전류, FPD는 황 함유 성분의 여기 발광을 이용한다. GC는 분리 방법이고 TCD/FID/FPD는 검출 원리이므로 같은 단계로 혼동하지 않는다. 연료전지용 수소 순도는 99.97몰% 이상(가정용 연료전지용은 99.9몰% 이상으로 구분)이며 일산화탄소는 0.2 μmol/mol 이하다. 100 − 99.97 = 0.03몰%이고 1몰% = 10,000 μmol/mol이므로 0.03몰% = 300 μmol/mol이다. 그 안에서도 수분 5, 일산화탄소 0.2, 총황 0.004 μmol/mol 이하 등 개별 상한을 넘을 수 있으므로 총순도만으로 합격을 판정하지 않는다.",
      basis: "CORE 1-12 GC 분리·검출기(TCD 열전도도, FID 이온화 전류, FPD 여기 발광); CORE 1-28 연료전지용 수소 품질(별표2: 99.97몰% 이상·가정용 99.9몰%, 수분 5·CO 0.2·총황 0.004 μmol/mol 이하, 몰%와 μmol/mol 배율 구별, 총순도만으로 판정 금지)",
    },
    {
      id: "gm-w18",
      part: "written",
      area: "계측",
      points: 4,
      prompt:
        "가스 설비의 계측값을 해석한다. (1) 같은 온도에서 수증기 분압 2.4 kPa, 포화수증기압 3.2 kPa로 주어질 때 상대습도를 구하시오. (2) 상부가 대기에 열린 탱크에서 밀도 800 kg/m³인 액체의 바닥과 액면 사이 압력차가 23.52 kPa로 측정되었다. g = 9.8 m/s²일 때 액면 높이를 구하시오. (3) 손실과 장치 축열을 무시한 물 가열 학습모형에서 물 3 kg, 비열 4.2 kJ/(kg·K), 온도상승 6 K일 때 가스가 준 열량을 구하시오. (4) (3)의 가스 체적이 기준상태 0.0018 m³일 때 체적발열량을 구하시오. (5) 제어기에서 편차의 누적을 반영해 정상상태 편차(오프셋) 제거를 돕는 동작의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 상대습도", answer: 75, tolerance: 0.01, unit: "%" },
        { kind: "number", label: "(2) 액면 높이", answer: 3.0, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(3) 가스가 준 열량", answer: 75.6, tolerance: 0.01, unit: "kJ" },
        { kind: "number", label: "(4) 체적발열량", answer: 42, tolerance: 0.01, unit: "MJ/m³" },
        { kind: "text", label: "(5) 제어 동작", accept: ["적분동작", "적분", "I동작", "I", "적분제어", "적분제어동작"] },
      ],
      showWork: true,
      explanation:
        "상대습도는 같은 온도에서 수증기 분압/포화수증기압 × 100 = 2.4/3.2 × 100 = 75 %이다. 정수압 차 ΔP = ρgh에서 h = 23,520/(800 × 9.8) = 3.0 m이며, 상부압이 변하는 밀폐 탱크라면 액면 위 기체압을 따로 보정해야 한다. 열수지는 Q = mwcwΔTw = 3 × 4.2 × 6 = 75.6 kJ이고, 체적발열량은 75.6 kJ/0.0018 m³ = 42,000 kJ/m³ = 42 MJ/m³이다. 실제 장치는 열손실·유량·수분 응축과 기준상태를 보정한다. P는 현재 편차, I는 편차의 누적, D는 변화율을 반영하며 I가 오프셋 제거를 돕는다.",
      basis: "CORE 1-15 상대습도=수증기분압/포화수증기압×100(자체 예 1.5/3.0→50 %), 정수압 액면 ΔP=ρgh·상부압 보상, 이상 물 가열 열수지 Q=mwcwΔTw·체적발열량 Q/V(자체 예 84 kJ·42 MJ/m³); CORE 1-16 P·I·D(I는 누적, 오프셋 제거)",
    },
    {
      id: "gm-w19",
      part: "written",
      area: "배관 유동",
      points: 5,
      prompt:
        "물(ρ = 1,000 kg/m³, g = 9.81 m/s²)의 정지·정상 유동을 검토한다. (1) 표면 게이지압이 0인 정지한 물에서 깊이 3 m 지점의 게이지압을 구하시오. (2) 마찰과 펌프가 없고 높이가 같은 관로에서 유속이 1 m/s에서 3 m/s로 커질 때 압력 강하 p₁ − p₂를 구하시오. (3) 두 큰 개방수조의 수면 높이차가 8 m, 배관 손실수두가 1.5 m이고 끝단 유속수두를 무시할 때 필요한 펌프수두를 구하시오. (4) (3)에서 유량 0.02 m³/s, 펌프효율 0.75일 때 펌프 축입력을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 깊이 3 m 게이지압", answer: 29.43, tolerance: 0.01, unit: "kPa" },
        { kind: "number", label: "(2) 압력 강하", answer: 4, tolerance: 0.01, unit: "kPa" },
        { kind: "number", label: "(3) 펌프수두", answer: 9.5, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(4) 펌프 축입력", answer: 2.4852, tolerance: 0.01, unit: "kW" },
      ],
      showWork: true,
      explanation:
        "밀도가 일정한 정지유체에서 Δp = ρgh = 1,000 × 9.81 × 3 = 29,430 Pa = 29.43 kPa이다. 같은 높이의 이상 베르누이식에서 p₁ − p₂ = ρ(v₂² − v₁²)/2 = 1,000 × (9 − 1)/2 = 4,000 Pa = 4 kPa이다. 확장 수두식에서 펌프수두는 높이차와 손실수두의 합 8 + 1.5 = 9.5 m이다. 유체동력 Ph = ρgQhp = 1,000 × 9.81 × 0.02 × 9.5 ≈ 1,864 W이고, 축입력 = Ph/ηp = 1.864/0.75 ≈ 2.485 kW이다. 모터 전기입력은 모터효율을 따로 적용하며, 밀도 변화가 큰 기체에는 이 액체식을 그대로 쓰지 않는다.",
      basis: "CORE 1-33 정수압 Δp=ρgh(자체 예 2 m→19.62 kPa); CORE 1-35 이상 베르누이식 p₁−p₂=ρ(v₂²−v₁²)/2(자체 예 2→4 m/s·6 kPa), 확장 수두식 hp=높이차+hL, Ph=ρgQhp·축입력=Ph/ηp(자체 예 10 m+2 m)",
    },
    {
      id: "gm-w20",
      part: "written",
      area: "압축성 유동",
      points: 4,
      prompt:
        "열량적으로 완전한 이상기체의 압축성 유동을 학습 모형으로 계산한다. γ = 1.4, Rs = 287 J/(kg·K)로 한다. (1) T = 250 K에서 국소 음속을 구하시오. (2) 같은 지점의 유속이 200 m/s일 때 마하수를 구하시오. (3) 단열·가역 노즐의 목에서 M = 1일 때 임계 정압비 p*/p₀를 구하시오. (4) 정지한 수직충격파의 상류 마하수가 M₁ = 1.5일 때 정압비 p₂/p₁을 구하시오. (5) 수직충격파를 지나면서 감소하는 양을 보기에서 고르시오.",
      blanks: [
        { kind: "number", label: "(1) 음속", answer: 316.94, tolerance: 0.01, unit: "m/s" },
        { kind: "number", label: "(2) 마하수", answer: 0.631, tolerance: 0.01 },
        { kind: "number", label: "(3) 임계 정압비", answer: 0.5283, tolerance: 0.01 },
        { kind: "number", label: "(4) 충격파 정압비", answer: 2.4583, tolerance: 0.01 },
        { kind: "choice", label: "(5) 충격파 뒤 감소하는 양", options: ["정압", "온도", "밀도", "정체압"], answer: [3] },
      ],
      showWork: true,
      explanation:
        "음속은 a = √(γRsT) = √(1.4 × 287 × 250) ≈ 316.9 m/s이고 M = v/a = 200/316.9 ≈ 0.631이다. 임계 정압비는 p*/p₀ = (2/(γ + 1))^(γ/(γ−1)) = (2/2.4)^3.5 ≈ 0.5283이다. 정지 수직충격파의 정압비는 p₂/p₁ = 1 + 2γ(M₁² − 1)/(γ + 1) = 1 + 2.8 × 1.25/2.4 ≈ 2.458이다. 충격파를 지나면 정압·온도·밀도는 상승하고 정체압은 감소하며 엔트로피가 증가한다. 이 값들은 이상 모형의 학습 계산이며 안전밸브 설정압·누출량·폭발 설계값이 아니다.",
      basis: "CORE 1-38 음속 a=√(γRsT)·M=v/a(자체 예 300 K→347.19 m/s), 임계 정압비 (2/(γ+1))^(γ/(γ−1))≈0.5283, 수직충격파 p₂/p₁=1+2γ(M₁²−1)/(γ+1)(자체 예 M₁=2→4.5), 충격파 후 정압·온도·밀도 상승·정체압 감소",
    },
    {
      id: "gm-w21",
      part: "written",
      area: "반응과 평형",
      points: 5,
      prompt:
        "반응속도와 평형을 구별해 계산한다. (1) 일정 부피에서 A의 1차 반응이고 k = 0.005 s⁻¹, [A] = 0.30 mol/L일 때 반응속도를 구하시오. (2) Arrhenius 모형에서 A와 Ea = 60,000 J/mol이 일정하고 R = 8.314 J/(mol·K)일 때 온도가 300 K에서 320 K로 오르면 k₂/k₁을 구하시오. (3) 같은 온도·기준에서 A ⇌ B의 평형상수 K = [B]/[A] = 5로 주어졌고 현재 [A] = 0.20 mol/L, [B] = 0.50 mol/L이다. 반응지수 Q를 구하시오. (4) (3)에서 반응이 평형에 접근하는 방향을 쓰시오(정방향/역방향). (5) 촉매가 평형 도달 속도를 바꾸어도 바꾸지 않는 양을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 반응속도", answer: 0.0015, tolerance: 0.01, unit: "mol/(L·s)" },
        { kind: "number", label: "(2) k₂/k₁", answer: 4.497, tolerance: 0.01 },
        { kind: "number", label: "(3) 반응지수 Q", answer: 2.5, tolerance: 0.01 },
        { kind: "text", label: "(4) 진행 방향", accept: ["정방향", "정반응", "정반응방향", "정방향진행", "오른쪽", "생성물쪽"] },
        { kind: "text", label: "(5) 촉매가 바꾸지 않는 양", accept: ["평형상수", "K", "평형상수K"] },
      ],
      showWork: true,
      explanation:
        "1차 반응의 속도식은 v = k[A] = 0.005 × 0.30 = 0.0015 mol/(L·s)이다. ln(k₂/k₁) = Ea/R × (1/T₁ − 1/T₂) = 60,000/8.314 × (1/300 − 1/320) ≈ 1.5035이므로 k₂/k₁ ≈ e^1.5035 ≈ 4.50이다. Q = [B]/[A] = 0.50/0.20 = 2.5이고 Q < K이므로 정방향으로 평형에 접근한다. 촉매는 평형 도달 속도를 바꾸지만 평형상수 K를 바꾸지 않는다. 평형은 반응이 정지하거나 농도가 같아진 상태가 아니라 정·역반응 속도가 같은 상태이며, 반응차수는 양론계수가 아니라 실험으로 정한다. 모든 반응이 같은 온도 간격에 같은 비율로 빨라진다고 하지 않는다.",
      basis: "CORE 1-45 속도식 v=k[A]^α(자체 1차 예 0.002 s⁻¹), Arrhenius ln(k₂/k₁)=Ea/R(1/T₁−1/T₂)(자체 예 50,000 J/mol·300→330 K), Qc와 K 비교(Q<K 정방향, 자체 A⇌B 예 K=4), 촉매는 K 불변",
    },
    {
      id: "gm-w22",
      part: "written",
      area: "공업경영",
      points: 4,
      prompt:
        "현장 품질·원가 자료를 정리한다. (1) 관측값 46, 50, 52, 48, 54 mm의 평균을 구하시오. (2) 같은 자료의 표본분산을 구하시오. (3) 문제가 정한 단일 샘플링 계획 n = 50, c = 2에서 표본의 불합격품이 3개였다. 로트의 판정(수락/거부)을 쓰시오. (4) 단일 제품 선형 모형에서 고정비 1,200,000원, 판매단가 8,000원, 단위 변동비 5,000원일 때 손익분기 수량을 구하시오. (5) 양품 600개를 투입인시 48시간으로 생산했을 때 부분 생산성을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 평균", answer: 50, tolerance: 0.01, unit: "mm" },
        { kind: "number", label: "(2) 표본분산", answer: 10, tolerance: 0.01, unit: "mm²" },
        { kind: "text", label: "(3) 로트 판정", accept: ["거부", "로트거부", "불합격", "불합격판정", "reject"] },
        { kind: "number", label: "(4) 손익분기 수량", answer: 400, tolerance: 0.01, unit: "개" },
        { kind: "number", label: "(5) 부분 생산성", answer: 12.5, tolerance: 0.01, unit: "개/인시" },
      ],
      showWork: true,
      explanation:
        "평균은 250/5 = 50 mm이다. 편차는 −4, 0, 2, −2, 4이고 편차제곱합은 16 + 0 + 4 + 4 + 16 = 40이므로 표본분산은 40/(5 − 1) = 10 mm²이며 모분산의 분모 n과 구별한다. 단일 샘플링에서 불합격품 d ≤ c이면 수락, 초과면 거부이므로 3 > 2는 거부다. 손익분기 수량은 고정비/(단가 − 단위 변동비) = 1,200,000/3,000 = 400개이며 그때 매출 3,200,000원이 총비용과 같다. 생산성은 산출/투입 = 600/48 = 12.5개/인시로 정의한 투입만의 부분 생산성이다. 이 샘플링 계획은 실제 표준의 권장값이 아니고, 손익분기 계산은 명시한 가정의 산술 예다.",
      basis: "CORE 1-41 평균·표본분산(분모 n−1, 자체 예 8·10·12 mm→4 mm²), 단일 샘플링(n,c) d≤c 수락·초과 거부(자체 예 n=20·c=1); CORE 1-44 손익분기 Q=고정비/(단가−단위 변동비)(자체 예 300개), 생산성=산출/투입(자체 예 480/40)",
    },

    // ───────────── 작업형 ─────────────
    {
      id: "gm-v01",
      part: "video",
      area: "배관 매설 시공",
      points: 13,
      prompt:
        "건물에 가스를 공급하는 도시가스 사용시설의 지하 배관 공사를 감리하는 장면이다. 배관은 가스용 PE관이며 하천·차도 등 별도 조건이 없는 일반 부지다. 깊이 표시는 지면에서 배관 윗면까지 잰 값이다. (1) 장면에서 기준에 맞지 않는 곳 2군데를 찾아 표시하시오. (2) 이 지하 배관의 매설 깊이 원칙을 쓰시오. (3) PE관을 지상 배관과 연결하기 위해 예외적으로 노출할 때 보호에 쓰는 관의 종류와 (4) 그때 지면에서 노출할 수 있는 높이 한도를 쓰시오.",
      scene: {
        svg: SCENE_TRENCH,
        alt: "단면으로 본 공사 현장. 지면 아래 굴착부를 가로지르는 노란 PE 배관이 오른쪽에서 지상으로 올라와 건물 벽의 계량기에 연결된다. 굴착부에는 지면에서 배관 윗면까지 0.4 m로 표시된 측정자가 있고, 왼쪽 지상에 서류를 든 감리원과 라바콘이 있는 장면",
        caption: "장면: 사용시설 지하 배관 매설 현장",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 기준에 맞지 않는 곳 2군데",
          count: 2,
          spots: [
            { id: "depth", name: "매설 깊이 0.4 m (0.6 m 미만)", x: 226, y: 192, r: 40 },
            { id: "riser", name: "보호 없이 지상으로 길게 노출된 PE관", x: 470, y: 124, r: 34 },
          ],
        },
        { kind: "number", label: "(2) 매설 깊이 원칙", answer: 0.6, abs: 0, unit: "m 이상" },
        { kind: "text", label: "(3) 보호에 쓰는 관", accept: ["금속관", "금속제관", "금속보호관", "금속제보호관", "강관", "금속관보호"] },
        { kind: "number", label: "(4) 노출 높이 한도", answer: 30, abs: 0, unit: "cm 이하" },
      ],
      explanation:
        "도시가스 사용시설의 지하 배관은 원칙적으로 지면 아래 0.6 m 이상의 깊이를 유지하므로 0.4 m는 부족하다. 가스용 PE관은 노출 배관으로 쓰지 않는 것이 원칙이고, 지상 배관과 연결하기 위해 금속관으로 보호하여 지면에서 30 cm 이하로 노출하는 경우만 예외로 한다. 장면의 PE관은 보호 없이 높게 올라와 계량기까지 노출되어 있다. 하천·차도 등 다른 조건의 깊이 기준과 공급시설 기준은 따로 확인한다.",
      basis: "CORE 1-27 매립·PE·차단(사용시설 별표7: 지하 배관 원칙 지면 아래 0.6 m 이상, PE관 노출 금지·금속관 보호 30 cm 이하 노출 예외); MASTER NO_N27 check",
    },
    {
      id: "gm-v02",
      part: "video",
      area: "PE관 융착",
      points: 12,
      prompt:
        "가스용 PE관을 접합하는 작업장이다. 가운데 장비는 관 두 개를 고정하고 가열판으로 관 끝면을 녹여 맞대어 붙이는 장비이고, 오른쪽 장비는 방금 접합을 마친 관이다. (1) 접합 품질을 해칠 수 있는 잘못된 곳 3군데를 찾아 표시하시오. (2) 가운데 장비가 하는 접합 방식의 이름을 쓰시오. (3) 이음관 안에 내장된 발열선으로 관과 이음관의 접촉부를 녹여 접합하는 방식의 이름을 쓰시오.",
      scene: {
        svg: SCENE_FUSION,
        alt: "왼쪽 바닥에 끝이 흙더미에 묻힌 노란 관 한 개, 가운데에 두 관을 고정한 접합 장비와 그 위의 가열판, 오른쪽에 냉각 중이라고 표시된 장비에서 작업자가 접합된 관을 들어 올리는 장면",
        caption: "장면: PE관 접합 작업장",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못된 곳 3군데",
          count: 3,
          spots: [
            { id: "dirt", name: "관 끝면이 흙에 오염됨", x: 154, y: 302, r: 32 },
            { id: "align", name: "고정된 두 관의 축이 어긋남(정렬 불량)", x: 320, y: 219, r: 32 },
            { id: "cool", name: "냉각 중인 접합부를 들어 움직임", x: 524, y: 238, r: 38 },
          ],
        },
        { kind: "text", label: "(2) 가운데 장비의 접합 방식", accept: ["맞대기융착", "맞대기융착접합", "버트융착", "버트퓨전", "buttfusion", "맞대기열융착"] },
        { kind: "text", label: "(3) 발열선 내장 방식", accept: ["전기융착", "전기융착접합", "전기융착식", "EF융착", "electrofusion", "일렉트로퓨전"] },
      ],
      explanation:
        "맞대기 융착은 관 끝의 오염을 제거하고 고정·면 가공·정렬을 한 뒤 가열판으로 접합면을 녹여 눌러 붙이고, 움직이지 않게 냉각한다. 관 끝이 흙에 묻어 있으면 접합면이 오염되고, 두 관의 축이 어긋나면 원형·정렬 조건을 만족하지 못한다. 냉각이 끝나기 전에 관을 들어 움직이면 접합부가 손상될 수 있다. 전기융착은 이음관의 내장 발열선을 쓰는 다른 방식이며, 가열 완료 표시만으로 냉각·검사까지 끝났다고 보지 않는다. 온도·압력·시간은 해당 절차와 제품 조건을 따른다.",
      basis: "CORE 1-21 금속 용접과 PE 융착(맞대기: 오염 제거·고정·면 가공·정렬→가열판→압착→움직이지 않게 냉각, 전기융착: 내장 발열선), 융착의 품질 조건(원형·정렬·청결, 냉각 완료까지 고정); CHECK 1-21 전기융착 냉각",
    },
    {
      id: "gm-v03",
      part: "video",
      area: "비파괴시험",
      points: 13,
      prompt:
        "배관 용접부에 적용하는 비파괴시험 네 가지를 A~D로 보여 주는 장면이다. (1)~(4) A, B, C, D 각 시험법의 이름을 쓰시오. (5) 비자성 재료로 만든 배관 용접부의 표면 균열을 찾는 데 적합하지 않은 시험을 A~D 중에서 고르시오.",
      scene: {
        svg: SCENE_NDT,
        alt: "네 칸 그림. A는 용접한 판 위의 선원 상자에서 점선이 판을 지나 아래의 검은 필름으로 향한다. B는 판 위에 댄 탐촉자가 케이블로 파형 화면에 연결되어 있다. C는 판 위에 U자형 장치를 걸쳐 놓았고 용접부 근처에 작은 입자들이 줄지어 모여 있다. D는 분무기로 판에 무언가를 뿌렸고 흰 표면에 붉은 선이 나타나 있다",
        caption: "장면: 용접부 비파괴시험",
      },
      blanks: [
        { kind: "text", label: "(1) A", accept: ["방사선투과시험", "방사선투과검사", "방사선투과", "RT", "방사선시험", "방사선검사"] },
        { kind: "text", label: "(2) B", accept: ["초음파탐상시험", "초음파탐상검사", "초음파탐상", "초음파시험", "초음파검사", "UT"] },
        { kind: "text", label: "(3) C", accept: ["자분탐상시험", "자분탐상검사", "자분탐상", "자기탐상시험", "자기탐상", "MT", "자분시험"] },
        { kind: "text", label: "(4) D", accept: ["침투탐상시험", "침투탐상검사", "침투탐상", "액체침투탐상시험", "액체침투탐상", "PT", "침투시험"] },
        { kind: "text", label: "(5) 비자성 재료에 부적합한 시험", accept: ["C", "C시험", "자분탐상", "자분탐상시험", "MT"] },
      ],
      explanation:
        "A는 방사선을 투과시켜 필름에 상을 얻는 RT, B는 탐촉자로 초음파를 보내 반사 신호를 보는 UT로, 둘 다 내부 상태를 평가할 수 있다. C는 자화 가능한 재료에서 결함부의 자속 누설에 모인 자분을 보는 MT, D는 표면에 열린 결함에 스며든 침투액을 현상해 보는 PT다. MT는 자화가 가능한 재료에만 쓰므로 비자성 재료에는 맞지 않는다. 시험법은 재료·형상·두께·결함 방향과 접근성에 맞춰 고르며, 결함 지시를 찾는 일과 기준에 따른 합격 판정은 별개다.",
      basis: "CORE 1-23 방법의 차이(VT 시각, PT 표면 개구, MT 자화 가능 재료의 자속 누설, RT 방사선 투과, UT 초음파, ET 전자기), 방법 비교(비자성 재료에 MT 부적절), 검출과 합격은 별도",
    },
    {
      id: "gm-v04",
      part: "video",
      area: "전기방식",
      points: 12,
      prompt:
        "외부 직류 전원 장치로 매설 가스 배관을 보호하는 시설을 시공 후 점검하는 장면이다. ①은 땅속에 묻은 전극이다. 전원 장치 화면은 출력 회로에 넣은 션트의 저항과 그 양단 전압이다. (1) 이 전기방식의 이름을 쓰시오. (2) 배선이 잘못 연결된 곳 1군데를 찾아 표시하시오. (3) 보호할 배관을 연결해야 하는 전원 단자를 쓰시오(양극/음극). (4) 화면 값으로 출력 전류를 구하시오.",
      scene: {
        svg: SCENE_CP,
        alt: "지상의 전원 장치에 + 단자와 − 단자가 있다. + 단자에서 나온 전선은 땅속의 가스 배관에, − 단자에서 나온 전선은 오른쪽 땅속의 전극 ①에 연결되어 있다. 장치 화면에 션트 0.01 Ω과 20 mV가 표시되어 있고 오른쪽 지상에 측정함이 있는 장면",
        caption: "장면: 배관 전기방식 시설 점검",
      },
      blanks: [
        { kind: "text", label: "(1) 방식의 이름", accept: ["외부전원법", "외부전원방식", "외부전원식"] },
        {
          kind: "spot",
          label: "(2) 잘못 연결된 곳",
          count: 1,
          spots: [{ id: "pole", name: "배관이 전원의 + 단자에 연결됨", x: 90, y: 160, r: 32 }],
        },
        { kind: "text", label: "(3) 배관을 연결할 단자", accept: ["음극", "−극", "마이너스", "마이너스극", "음극단자", "마이너스단자"] },
        { kind: "number", label: "(4) 출력 전류", answer: 2, tolerance: 0.01, unit: "A" },
      ],
      showWork: true,
      explanation:
        "외부 직류 전원을 쓰는 방식은 외부전원법이다. 보호할 구조물은 직류 전원의 음극(−)에, 땅속 전극은 전원의 양극(+)에 연결해야 배관이 음극이 되어 보호된다. 장면처럼 배관을 + 단자에 연결하면 배관이 양극이 되어 오히려 부식이 촉진될 수 있다. 션트의 저항과 양단 전압을 알면 I = V/R = 0.020 V/0.01 Ω = 2 A이다. 전류 값 하나로 보호 상태를 판정하지 않고 접속·피복·전위 측정 기록과 함께 본다.",
      basis: "CORE 1-22 전원 연결과 보호(구조물은 직류 전원의 음극, 양극은 전원의 양극, 반대로 연결하면 부식 촉진), 구조물 전위·전류 측정(션트 I=V/R, 자체 예 0.1 Ω·10 mV→0.1 A)",
    },
    {
      id: "gm-v05",
      part: "video",
      area: "용기 검사와 충전",
      points: 13,
      prompt:
        "이음매 없는 용기에 압축가스를 충전하기 전에 용기와 충전 설비를 점검하는 장면이다. (1) 이대로 충전하면 안 되는 위험한 곳 3군데를 찾아 표시하시오. (2) 얼어붙은 충전용 밸브나 충전용 지관을 녹일 때 쓰는 물의 온도 한도를 쓰시오. (3) 장면에서 볼 수 있는 손상·표시 문제 외에 용기 재검사 사유 2가지를 쓰시오. (4) 이 용기들에 충전하기 전에 하는 검사로, 불량이면 내부 점검으로 이어지는 검사의 이름을 쓰시오.",
      scene: {
        svg: SCENE_FILLING,
        alt: "왼쪽에 체인으로 묶어 세운 용기 네 개가 있고 각 용기에 표시 라벨이 붙어 있다. 두 번째 용기의 옆면은 안쪽으로 패여 있고 네 번째 용기의 라벨은 찢기고 긁혀 있다. 오른쪽에는 충전용 지관 아래 용기 두 개가 있고, 작업자가 지관의 밸브에 토치 불꽃을 대고 있는 장면",
        caption: "장면: 용기 충전 전 점검",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험한 곳 3군데",
          count: 3,
          spots: [
            { id: "dent", name: "옆면이 패인(손상된) 용기", x: 140, y: 286, r: 30 },
            { id: "label", name: "합격표시가 훼손된 용기", x: 250, y: 246, r: 30 },
            { id: "torch", name: "밸브·지관을 토치 불꽃으로 가열", x: 494, y: 140, r: 36 },
          ],
        },
        { kind: "number", label: "(2) 가열에 쓰는 물의 온도", answer: 40, abs: 0, unit: "℃ 이하" },
        {
          kind: "list",
          label: "(3) 다른 재검사 사유 2가지",
          count: 2,
          options: [
            ["기간경과", "재검사기간경과", "정해진기간경과", "검사주기경과", "재검사주기경과", "검사기간경과"],
            ["충전가스종류변경", "충전가스의종류변경", "가스종류변경", "충전가스변경", "충전할가스의종류변경"],
          ],
        },
        { kind: "text", label: "(4) 충전 전 검사", accept: ["음향검사", "음향시험", "타음검사", "해머링검사"] },
      ],
      explanation:
        "패인 용기는 손상, 찢긴 라벨은 합격표시 훼손으로 둘 다 재검사 사유이며, 검사·재검사를 받아야 하는데 받지 않은 용기에는 충전하지 않는다. 다른 재검사 사유로 정해진 기간 경과와 충전 가스 종류 변경이 있다. 충전용 밸브·지관을 가열할 때는 따뜻한 젖은 천이나 40 ℃ 이하의 물을 쓰고 불꽃으로 가열하지 않는다. 아세틸렌을 제외한 압축가스를 이음매 없는 용기에 충전할 때는 음향검사를 하고 불량이면 내부를 점검하며, 내부 부식·이물질이 있으면 사용하지 않는다.",
      basis: "CORE 1-24 재검사와 사용 제한(기간 경과·손상·합격표시 훼손·충전 가스 종류 변경, 미검사 용기 충전 금지); CORE 1-25 충전가스·가열 제한(따뜻한 젖은 천 또는 40℃ 이하 물), 충전 전 용기(별표4 음향검사·불량 시 내부점검)",
    },
    {
      id: "gm-v06",
      part: "video",
      area: "기밀시험",
      points: 12,
      prompt:
        "수리를 마친 공급관 구간을 양 끝 맹판으로 격리하고 질소로 가압한 뒤 압력과 배관 온도를 기록한 장면이다. 구간의 내용적은 일정하고 질소는 이상기체로 보며, 대기압은 101.3 kPa, 절대온도는 ℃ + 273.15로 한다. (1) 압력 경계의 강도가 아니라 누출 여부를 확인하는 이 시험의 이름을 쓰시오. (2) 10:00 이후 온도만 변했다면 16:00에 예상되는 압력계(게이지) 지시값을 kPa로 구하시오. (3) 기록된 압력 강하의 주된 원인을 쓰시오. (4) 시험을 마친 뒤 운전을 재개하기 전에 확인할 사항을 쓰시오.",
      scene: {
        svg: SCENE_LEAKTEST,
        alt: "위쪽 기록표에 10:00 압력계 0.500 MPa·배관 온도 15 ℃, 16:00 압력계 0.480 MPa·배관 온도 5 ℃가 적혀 있다. 아래에는 양 끝을 막은 배관, 왼쪽의 N₂ 용기와 연결 밸브, 배관 위의 압력계와 온도계가 있는 장면",
        caption: "장면: 수리 후 공급관 압력 시험",
      },
      blanks: [
        { kind: "text", label: "(1) 시험 이름", accept: ["기밀시험", "기밀검사", "기밀", "누설시험", "누출시험"] },
        { kind: "number", label: "(2) 예상 게이지압력", answer: 479.13, tolerance: 0.001, unit: "kPa" },
        { kind: "text", label: "(3) 압력 강하의 주된 원인", accept: ["온도저하", "온도강하", "온도하강", "온도감소", "온도변화", "온도가내려감", "온도가낮아짐", "배관온도저하", "기온저하", "냉각"] },
        { kind: "self", label: "(4) 운전 재개 전 확인 사항", model: "시험용 맹판과 표시를 제거하고 밸브를 정상 위치로 돌려놓으며, 계기와 안전장치가 정상으로 복귀했는지, 강도 저하 우려 부분의 검사와 기밀 결과가 기록되었는지 확인한다. 질소가 남은 구간은 산소결핍 위험이 있으므로 보호 없이 들어가지 않는다" },
      ],
      showWork: true,
      explanation:
        "기밀시험은 누출 여부를, 내압시험은 압력 경계의 강도를 확인하는 서로 다른 시험이다. 내용적이 일정하면 P/T가 일정하므로 절대압력과 절대온도로 계산한다. P₁ = 500 + 101.3 = 601.3 kPa, T₁ = 288.15 K, T₂ = 278.15 K이므로 P₂ = 601.3 × 278.15/288.15 ≈ 580.43 kPa, 게이지로 약 479.1 kPa이다. 기록값 480 kPa와 거의 같으므로 강하는 온도 저하로 설명된다. 실제 합격 판정은 해당 기준의 유지시간·계기 정밀도·허용 변동을 따른다. 재개 전에는 맹판·밸브 위치·계기·안전장치 복귀를 확인한다.",
      basis: "CORE 1-30 내압·기밀·기능(기밀은 누출 여부, 목적이 다름); CORE 1-2 정해진 물질량 일정 부피에서 P/T 일정; CORE 1-1 Pabs=Pg+Patm, T=t+273.15; CORE 1-29 개방·수리(격리·밸브조작 금지 표시), 복구 확인(기밀·계기·밸브 위치·맹판·안전장치), 불활성 치환 공간 산소결핍",
    },
    {
      id: "gm-v07",
      part: "video",
      area: "방폭과 위험장소",
      points: 13,
      prompt:
        "가연성 액화가스 저장탱크와 이송 펌프 주변의 위험장소를 검토하는 장면이다. A는 폭발성 분위기가 계속 또는 장시간 존재하는 탱크 내부 기상부, B는 정상 운전 중 시료를 채취할 때 때때로 폭발성 분위기가 생기는 시료 채취구 주변, C는 정상 운전 중에는 생길 가능성이 낮고 이상 시에만 짧게 생길 수 있는 펌프 주변이다. (1)~(3) A, B, C의 위험장소 구분을 쓰시오. (4) 전동기 명판의 'Ex d'와 (5) 전송기 명판의 'Ex i'가 뜻하는 방폭구조의 이름을 쓰시오.",
      scene: {
        svg: SCENE_ZONE,
        alt: "왼쪽에 세운 저장탱크가 있고 액면 위 기상부에 A 표시가 있다. 탱크 위 배관의 시료 채취 밸브 둘레에 점선 원과 B 표시가 있다. 탱크 아래 배관에 Ex i 명판이 붙은 전송기가 있고, 오른쪽 펌프와 Ex d 명판이 붙은 전동기 둘레에 점선 타원과 C 표시가 있는 장면",
        caption: "장면: 저장탱크·펌프 주변 위험장소",
      },
      blanks: [
        { kind: "text", label: "(1) A", accept: ["0종", "0종장소", "0종위험장소", "zone0", "제0종", "제0종장소"] },
        { kind: "text", label: "(2) B", accept: ["1종", "1종장소", "1종위험장소", "zone1", "제1종", "제1종장소"] },
        { kind: "text", label: "(3) C", accept: ["2종", "2종장소", "2종위험장소", "zone2", "제2종", "제2종장소"] },
        { kind: "text", label: "(4) Ex d", accept: ["내압방폭구조", "내압방폭", "내압방폭형", "내압"] },
        { kind: "text", label: "(5) Ex i", accept: ["본질안전방폭구조", "본질안전방폭", "본질안전", "본질안전구조", "본질안전형"] },
      ],
      explanation:
        "폭발성 분위기가 계속 또는 장시간 존재하면 0종, 정상 운전 중 때때로 존재하면 1종, 정상 운전 중 가능성이 낮고 생겨도 짧으면 2종이다. 위험장소는 누출원의 방출 형태·빈도·지속시간과 환기를 검토해 정하며 고정 반경 하나로 분류하지 않는다. 내압방폭(d)은 용기 안의 폭발을 견디고 외부로 화염이 전파되지 않게 하는 구조, 본질안전방폭(i)은 기기와 회로의 전기·열 에너지를 점화할 수 없는 수준으로 제한하는 구조다. 기호만으로 정하지 않고 장소·가스군·온도 등급·인증 조건을 함께 맞춘다.",
      basis: "CORE 1-11 위험장소(0종 계속·장시간, 1종 정상운전 중 때때로, 2종 가능성 낮고 짧음, 빈도·시간·환기), 방폭구조의 기능 비교(내압방폭 d, 본질안전 i), 점화원·방폭(장소·가스군·온도 등급·인증)",
    },
    {
      id: "gm-v08",
      part: "video",
      area: "계량기 설치",
      points: 12,
      prompt:
        "도시가스 사용시설에 최대 유량 30 m³/h 미만인 가스계량기를 설치한 벽면을 시공 감리하는 장면이다. 집합상자 안이나 지정 보일러실 등 예외 장소가 아니며, 치수는 계량기에서 각 대상까지의 거리다. (1) 이격 거리 기준에 맞지 않는 곳 2군데를 찾아 표시하시오. (2) 가스계량기와 전기계량기 사이의 이격 거리 기준과 (3) 절연조치를 하지 않은 전선과의 이격 거리 기준을 쓰시오. (4) 가스계량기 설치 장소로 피해야 할 위험을 1가지 쓰시오.",
      scene: {
        svg: SCENE_METER,
        alt: "벽면 정면도. 가운데 가스계량기가 있고 위쪽에 절연조치 없는 전선이 지나가며 그 사이 거리가 10 cm로 표시되어 있다. 오른쪽 전기계량기까지 45 cm, 왼쪽 콘센트까지 35 cm, 바닥에서 계량기까지 1.8 m로 표시된 장면",
        caption: "장면: 가스계량기 설치 확인",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 맞지 않는 곳 2군데",
          count: 2,
          spots: [
            { id: "emeter", name: "전기계량기와 45 cm (60 cm 미만)", x: 280, y: 148, r: 34 },
            { id: "wire", name: "절연조치 없는 전선과 10 cm (15 cm 미만)", x: 166, y: 96, r: 32 },
          ],
        },
        { kind: "number", label: "(2) 전기계량기와의 이격", answer: 60, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(3) 절연조치 없는 전선과의 이격", answer: 15, abs: 0, unit: "cm 이상" },
        {
          kind: "list",
          label: "(4) 피해야 할 위험",
          count: 1,
          options: [
            ["침수", "침수위험", "물에잠김", "침수우려"],
            ["충격", "충격위험", "외부충격", "충돌", "충격우려"],
          ],
        },
      ],
      explanation:
        "가스계량기는 전기계량기·전기개폐기와 60 cm 이상, 전기 접점부(콘센트 등)와 30 cm 이상, 절연조치를 하지 않은 전선과 15 cm 이상 떨어져야 한다. 장면의 전기계량기 45 cm와 비절연 전선 10 cm는 기준에 못 미치고, 콘센트 35 cm는 30 cm 이상이므로 맞다. 30 m³/h 미만 계량기의 설치 높이는 바닥에서 1.6~2.0 m이므로 1.8 m는 범위 안이다. 계량기는 유지관리와 환기가 가능하고 침수·충격 위험을 피하는 장소에 두며, 이격 대상마다 기준이 다르므로 한 숫자로 묶지 않는다.",
      basis: "CORE 1-27 도시가스 계량기·배관 설치(사용시설 별표7: 유지관리·환기, 침수·충격 회피, 화기 2 m, 30 m³/h 미만 높이 1.6–2.0 m, 전기계량기·개폐기 60 cm, 전기 접점부 30 cm, 비절연 전선 15 cm)",
    },
  ],
};
