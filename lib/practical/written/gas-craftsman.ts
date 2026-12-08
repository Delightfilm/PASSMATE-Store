import type { WrittenSet } from "../written-types";

/**
 * 가스기능사 실기 답안 연습 (과목: 가스 실무, 복합형 = 필답형 + 동영상)
 * 근거 원고: passmate-store-pdf/가스기능사/2026-v1.0/manuscript (CORE·SHEET, 사실 검수 완료본)
 * 기출 문항·시험 영상을 옮기지 않고 원고의 기준값과 기초 화학·물리로 새로 구성했다.
 * 동영상 장면은 PASSMATE가 직접 그린 SVG다. 필답형·동영상의 공식 배점 비율은 공개되지 않아 표시하지 않는다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;

/** v01 LPG 용기 보관실 */
const SCENE_STORAGE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="624" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<text x="34" y="46" font-size="18" font-weight="700" fill="#1e3a5f">보관실</text>
<rect x="540" y="36" width="64" height="44" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<line x1="548" y1="48" x2="596" y2="48" stroke="#1e3a5f" stroke-width="2"/>
<line x1="548" y1="58" x2="596" y2="58" stroke="#1e3a5f" stroke-width="2"/>
<line x1="548" y1="68" x2="596" y2="68" stroke="#1e3a5f" stroke-width="2"/>
<rect x="28" y="150" width="72" height="180" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="88" cy="245" r="4" fill="#1e3a5f"/>
<rect x="104" y="246" width="13" height="84" rx="5" fill="#1e3a5f"/>
<rect x="121" y="246" width="13" height="84" rx="5" fill="#1e3a5f"/>
<rect x="100" y="168" width="38" height="82" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="119" cy="150" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M134 182 L158 198" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<circle cx="161" cy="200" r="6" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="166" y="195" width="22" height="8" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<circle cx="190" cy="199" r="5" fill="#dc2626"/>
<path d="M188 192 C 196 182, 182 174, 192 162 C 200 152, 190 146, 196 136" stroke="#94a3b8" stroke-width="2" fill="none"/>
<rect x="183" y="236" width="8" height="18" rx="2" fill="#1e3a5f"/>
<rect x="305" y="236" width="8" height="18" rx="2" fill="#1e3a5f"/>
<rect x="194" y="205" width="52" height="125" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="203" y="184" width="34" height="26" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="215" y="174" width="10" height="11" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="249" y="205" width="52" height="125" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="258" y="184" width="34" height="26" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="270" y="174" width="10" height="11" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="187" y1="245" x2="309" y2="245" stroke="#1e3a5f" stroke-width="4" stroke-dasharray="7 4"/>
<rect x="330" y="284" width="130" height="46" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="457" y="295" width="22" height="24" rx="5" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="478" y="302" width="9" height="10" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="503" y="240" width="50" height="82" rx="8" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="511" y="252" width="34" height="7" rx="3" fill="#dc2626"/>
<rect x="511" y="268" width="34" height="7" rx="3" fill="#dc2626"/>
<rect x="511" y="284" width="34" height="7" rx="3" fill="#dc2626"/>
<rect x="509" y="322" width="8" height="8" fill="#1e3a5f"/>
<rect x="539" y="322" width="8" height="8" fill="#1e3a5f"/>
<path d="M555 256 q4 -5 0 -10 q-4 -5 0 -10" stroke="#dc2626" stroke-width="2" fill="none"/>
<path d="M560 286 q4 -5 0 -10 q-4 -5 0 -10" stroke="#dc2626" stroke-width="2" fill="none"/>
<rect x="566" y="205" width="52" height="125" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="575" y="184" width="34" height="26" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="587" y="174" width="10" height="11" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
</svg>`;

/** v02 누출 점검 */
const SCENE_LEAK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="624" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<rect x="260" y="50" width="120" height="80" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<line x1="320" y1="50" x2="320" y2="130" stroke="#1e3a5f" stroke-width="2"/>
<rect x="64" y="205" width="52" height="125" rx="20" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="73" y="184" width="34" height="26" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="85" y="170" width="10" height="16" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="94" y="172" width="10" height="7" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<ellipse cx="114" cy="175" rx="12" ry="10" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<text x="30" y="146" font-size="22" font-weight="700" fill="#1e3a5f">①</text>
<line x1="52" y1="146" x2="104" y2="168" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M124 180 C 170 230, 260 240, 400 232" stroke="#1e3a5f" stroke-width="4" fill="none"/>
<rect x="206" y="244" width="13" height="86" rx="5" fill="#1e3a5f"/>
<rect x="223" y="244" width="13" height="86" rx="5" fill="#1e3a5f"/>
<rect x="202" y="166" width="38" height="82" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="221" cy="148" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M204 182 L160 184" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<circle cx="156" cy="184" r="6" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="140" y="178" width="11" height="17" rx="2" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M145 176 C 136 168, 140 158, 146 150 C 150 160, 156 166, 145 176 Z" fill="#f97316" stroke="#dc2626" stroke-width="1.5"/>
<rect x="390" y="240" width="170" height="90" rx="4" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="406" y="222" width="138" height="18" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="442" cy="222" rx="18" ry="5" fill="#1e3a5f"/>
<ellipse cx="508" cy="222" rx="18" ry="5" fill="#1e3a5f"/>
<rect x="588" y="244" width="13" height="86" rx="5" fill="#1e3a5f"/>
<rect x="571" y="244" width="13" height="86" rx="5" fill="#1e3a5f"/>
<rect x="567" y="166" width="38" height="82" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="586" cy="148" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="528" y="176" width="22" height="32" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="535" y="182" width="8" height="10" rx="2" fill="#94a3b8"/>
<path d="M570 182 L552 194" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<circle cx="548" cy="195" r="6" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M522 174 L512 166 M520 190 L508 190 M522 206 L512 214" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;

/** v03 밀폐공간 출입 전 측정 */
const SCENE_CONFINED = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="250" width="316" height="136" rx="0" fill="#e2e8f0"/>
<line x1="14" y1="250" x2="330" y2="250" stroke="#1e3a5f" stroke-width="2"/>
<rect x="90" y="250" width="90" height="136" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<line x1="106" y1="256" x2="106" y2="380" stroke="#94a3b8" stroke-width="3"/>
<line x1="124" y1="256" x2="124" y2="380" stroke="#94a3b8" stroke-width="3"/>
<line x1="106" y1="275" x2="124" y2="275" stroke="#94a3b8" stroke-width="3"/>
<line x1="106" y1="300" x2="124" y2="300" stroke="#94a3b8" stroke-width="3"/>
<line x1="106" y1="325" x2="124" y2="325" stroke="#94a3b8" stroke-width="3"/>
<line x1="106" y1="350" x2="124" y2="350" stroke="#94a3b8" stroke-width="3"/>
<line x1="106" y1="375" x2="124" y2="375" stroke="#94a3b8" stroke-width="3"/>
<ellipse cx="135" cy="250" rx="47" ry="7" fill="#1e3a5f"/>
<ellipse cx="50" cy="245" rx="30" ry="7" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="222" y="215" width="13" height="36" rx="5" fill="#1e3a5f"/>
<rect x="239" y="215" width="13" height="36" rx="5" fill="#1e3a5f"/>
<rect x="218" y="151" width="38" height="68" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="237" cy="134" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M219 134 A18 18 0 0 1 255 134 Z" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<path d="M221 166 L204 186" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<rect x="184" y="176" width="24" height="34" rx="4" fill="#1e3a5f"/>
<rect x="188" y="181" width="16" height="12" rx="2" fill="#dbeafe"/>
<path d="M194 210 C 180 232, 150 236, 146 300" stroke="#94a3b8" stroke-width="3" fill="none"/>
<line x1="208" y1="180" x2="340" y2="80" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 5"/>
<line x1="208" y1="208" x2="340" y2="340" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 5"/>
<rect x="340" y="40" width="270" height="320" rx="18" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M358 40 H592 A18 18 0 0 1 610 58 V84 H340 V58 A18 18 0 0 1 358 40 Z" fill="#1e3a5f"/>
<text x="475" y="69" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle">측정기 화면</text>
<rect x="355" y="100" width="115" height="120" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
<rect x="480" y="100" width="115" height="120" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
<rect x="355" y="230" width="115" height="120" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
<rect x="480" y="230" width="115" height="120" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
<text x="412" y="132" font-size="20" font-weight="700" fill="#1e3a5f" text-anchor="middle">O₂</text>
<text x="412" y="178" font-size="32" font-weight="700" fill="#1e3a5f" text-anchor="middle">16.5</text>
<text x="412" y="204" font-size="16" fill="#1e3a5f" text-anchor="middle">%</text>
<text x="537" y="132" font-size="20" font-weight="700" fill="#1e3a5f" text-anchor="middle">CO₂</text>
<text x="537" y="178" font-size="32" font-weight="700" fill="#1e3a5f" text-anchor="middle">0.8</text>
<text x="537" y="204" font-size="16" fill="#1e3a5f" text-anchor="middle">%</text>
<text x="412" y="262" font-size="20" font-weight="700" fill="#1e3a5f" text-anchor="middle">CO</text>
<text x="412" y="308" font-size="32" font-weight="700" fill="#1e3a5f" text-anchor="middle">12</text>
<text x="412" y="334" font-size="16" fill="#1e3a5f" text-anchor="middle">ppm</text>
<text x="537" y="262" font-size="20" font-weight="700" fill="#1e3a5f" text-anchor="middle">H₂S</text>
<text x="537" y="308" font-size="32" font-weight="700" fill="#1e3a5f" text-anchor="middle">14</text>
<text x="537" y="334" font-size="16" fill="#1e3a5f" text-anchor="middle">ppm</text>
</svg>`;

/** v04 산소·아세틸렌 용접 준비 */
const SCENE_WELDING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="340" width="608" height="44" fill="#e2e8f0"/>
<line x1="16" y1="340" x2="624" y2="340" stroke="#94a3b8" stroke-width="2"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<rect x="56" y="120" width="56" height="220" rx="22" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<text x="84" y="220" font-size="20" font-weight="700" fill="#1e3a5f" text-anchor="middle">산</text>
<text x="84" y="246" font-size="20" font-weight="700" fill="#1e3a5f" text-anchor="middle">소</text>
<rect x="78" y="100" width="12" height="22" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="88" y="100" width="16" height="12" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<circle cx="112" cy="98" r="11" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="112" y1="98" x2="117" y2="92" stroke="#1e3a5f" stroke-width="1.5"/>
<ellipse cx="104" cy="112" rx="6" ry="4" fill="#475569"/>
<ellipse cx="96" cy="106" rx="4" ry="3" fill="#475569"/>
<path d="M104 116 C 190 30, 380 120, 470 204" stroke="#2563eb" stroke-width="4" fill="none"/>
<rect x="128" y="84" width="66" height="24" rx="6" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<rect x="118" y="90" width="12" height="12" rx="2" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="161" y="101" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">그리스</text>
<rect x="214" y="226" width="13" height="114" rx="5" fill="#1e3a5f"/>
<rect x="231" y="226" width="13" height="114" rx="5" fill="#1e3a5f"/>
<rect x="210" y="130" width="38" height="100" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="229" cy="112" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M212 144 L198 100" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<circle cx="197" cy="97" r="6" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="262" y="294" width="150" height="46" rx="20" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<text x="334" y="323" font-size="17" font-weight="700" fill="#1e3a5f" text-anchor="middle">아세틸렌</text>
<rect x="410" y="306" width="12" height="20" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<circle cx="432" cy="304" r="10" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="432" y1="304" x2="436" y2="298" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M440 312 C 462 300, 452 236, 470 226" stroke="#475569" stroke-width="4" fill="none"/>
<rect x="470" y="198" width="30" height="13" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="470" y="219" width="30" height="13" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<path d="M500 204 L520 212 M500 225 L520 218" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<rect x="520" y="208" width="66" height="14" rx="6" fill="#1e3a5f"/>
<path d="M586 215 L612 206" stroke="#1e3a5f" stroke-width="4" stroke-linecap="round"/>
<text x="474" y="178" font-size="22" font-weight="700" fill="#1e3a5f">①</text>
<line x1="486" y1="182" x2="486" y2="196" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="470" y="236" width="150" height="12" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="482" y="248" width="10" height="92" fill="#94a3b8"/>
<rect x="598" y="248" width="10" height="92" fill="#94a3b8"/>
</svg>`;

/** v05 도시가스 공급 배관의 압력 조정 설비 */
const SCENE_GOVERNOR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="20" y="34" width="600" height="336" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<rect x="0" y="242" width="640" height="16" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<path d="M30 300 H70 M62 293 L70 300 L62 307" stroke="#2563eb" stroke-width="3" fill="none"/>
<path d="M570 300 H610 M602 293 L610 300 L602 307" stroke="#2563eb" stroke-width="3" fill="none"/>
<text x="50" y="330" font-size="16" fill="#1e3a5f" text-anchor="middle">입구</text>
<text x="590" y="330" font-size="16" fill="#1e3a5f" text-anchor="middle">출구</text>
<path d="M76 236 L100 264 L100 236 L76 264 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="88" y1="250" x2="88" y2="222" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="88" cy="220" rx="12" ry="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M546 236 L570 264 L570 236 L546 264 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="558" y1="250" x2="558" y2="222" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="558" cy="220" rx="12" ry="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="118" y="226" width="58" height="48" rx="8" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<path d="M126 234 L168 266 M126 250 L148 266 M146 234 L168 250 M168 234 L126 266 M148 234 L126 250 M168 250 L146 266" stroke="#2563eb" stroke-width="1.5"/>
<rect x="139" y="274" width="16" height="14" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="147" y="212" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<line x1="206" y1="242" x2="206" y2="220" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="206" cy="206" r="14" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="206" y1="206" x2="214" y2="199" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="300" cy="250" rx="42" ry="27" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<line x1="300" y1="223" x2="300" y2="206" stroke="#1e3a5f" stroke-width="3"/>
<path d="M248 200 Q300 174 352 200 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M248 200 Q300 220 352 200 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="288" y="132" width="24" height="56" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="300,140 293,146 307,152 293,158 307,164 293,170 307,176 300,182" fill="none" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="295" y="122" width="10" height="10" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<polyline points="410,242 410,200 352,200" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<text x="236" y="128" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<line x1="248" y1="132" x2="284" y2="150" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="444" y="184" width="12" height="58" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="436" y="160" width="28" height="26" rx="4" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="443" y="118" width="14" height="42" rx="4" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="450,124 445,130 455,136 445,142 455,148 450,154" fill="none" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M464 170 H490 V10" fill="none" stroke="#1e3a5f" stroke-width="12" stroke-linejoin="round"/>
<path d="M464 170 H490 V10" fill="none" stroke="#cbd5e1" stroke-width="8" stroke-linejoin="round"/>
<text x="412" y="112" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">③</text>
<line x1="422" y1="116" x2="440" y2="130" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="520" y1="242" x2="520" y2="220" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="520" cy="206" r="14" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="520" y1="206" x2="526" y2="198" stroke="#1e3a5f" stroke-width="2"/>
</svg>`;

/** v06 연소기 불꽃 세 가지 */
const SCENE_FLAMES = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="20" y="30" width="190" height="340" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="225" y="30" width="190" height="340" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="430" y="30" width="190" height="340" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<circle cx="50" cy="60" r="17" fill="#1e3a5f"/><text x="50" y="67" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">A</text>
<circle cx="255" cy="60" r="17" fill="#1e3a5f"/><text x="255" y="67" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">B</text>
<circle cx="460" cy="60" r="17" fill="#1e3a5f"/><text x="460" y="67" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">C</text>
<rect x="50" y="290" width="130" height="22" rx="6" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="105" y="312" width="20" height="44" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="255" y="290" width="130" height="22" rx="6" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="310" y="312" width="20" height="44" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="460" y="290" width="130" height="22" rx="6" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="515" y="312" width="20" height="44" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<g fill="#1e3a5f">
<rect x="65" y="286" width="10" height="5"/><rect x="90" y="286" width="10" height="5"/><rect x="115" y="286" width="10" height="5"/><rect x="140" y="286" width="10" height="5"/><rect x="165" y="286" width="10" height="5"/>
<rect x="270" y="286" width="10" height="5"/><rect x="295" y="286" width="10" height="5"/><rect x="320" y="286" width="10" height="5"/><rect x="345" y="286" width="10" height="5"/><rect x="370" y="286" width="10" height="5"/>
<rect x="475" y="286" width="10" height="5"/><rect x="500" y="286" width="10" height="5"/><rect x="525" y="286" width="10" height="5"/><rect x="550" y="286" width="10" height="5"/><rect x="575" y="286" width="10" height="5"/>
</g>
<g stroke="#2563eb" stroke-width="1.5">
<path d="M60 286 Q70 218 80 286 Z" fill="#dbeafe"/><path d="M85 286 Q95 218 105 286 Z" fill="#dbeafe"/><path d="M110 286 Q120 218 130 286 Z" fill="#dbeafe"/><path d="M135 286 Q145 218 155 286 Z" fill="#dbeafe"/><path d="M160 286 Q170 218 180 286 Z" fill="#dbeafe"/>
</g>
<g fill="#2563eb">
<path d="M64 286 Q70 248 76 286 Z"/><path d="M89 286 Q95 248 101 286 Z"/><path d="M114 286 Q120 248 126 286 Z"/><path d="M139 286 Q145 248 151 286 Z"/><path d="M164 286 Q170 248 176 286 Z"/>
</g>
<g stroke="#2563eb" stroke-width="1.5">
<path d="M265 244 Q275 176 285 244 Q275 250 265 244 Z" fill="#dbeafe"/><path d="M290 244 Q300 176 310 244 Q300 250 290 244 Z" fill="#dbeafe"/><path d="M315 244 Q325 176 335 244 Q325 250 315 244 Z" fill="#dbeafe"/><path d="M340 244 Q350 176 360 244 Q350 250 340 244 Z" fill="#dbeafe"/><path d="M365 244 Q375 176 385 244 Q375 250 365 244 Z" fill="#dbeafe"/>
</g>
<g fill="#2563eb">
<path d="M269 244 Q275 210 281 244 Z"/><path d="M294 244 Q300 210 306 244 Z"/><path d="M319 244 Q325 210 331 244 Z"/><path d="M344 244 Q350 210 356 244 Z"/><path d="M369 244 Q375 210 381 244 Z"/>
</g>
<g stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3">
<line x1="275" y1="250" x2="275" y2="284"/><line x1="300" y1="250" x2="300" y2="284"/><line x1="325" y1="250" x2="325" y2="284"/><line x1="350" y1="250" x2="350" y2="284"/><line x1="375" y1="250" x2="375" y2="284"/>
</g>
<path d="M470 286 C 462 240, 486 220, 478 170 C 498 200, 508 150, 512 120 C 520 160, 540 170, 538 130 C 556 170, 566 200, 556 170 C 580 210, 590 240, 582 286 Z" fill="#facc15" stroke="#f59e0b" stroke-width="2"/>
<path d="M490 286 C 486 250, 500 236, 500 210 C 512 230, 522 210, 526 186 C 534 214, 552 226, 548 286 Z" fill="#f59e0b"/>
<path d="M486 150 C 476 132, 496 120, 488 100 M520 112 C 510 92, 532 82, 522 60 M552 140 C 542 120, 562 108, 554 88" stroke="#475569" stroke-width="5" fill="none" stroke-linecap="round"/>
</svg>`;

/** v07 저장탱크 주변 설비 */
const SCENE_TANK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="0" y="300" width="640" height="100" fill="#e2e8f0"/>
<line x1="0" y1="300" x2="640" y2="300" stroke="#94a3b8" stroke-width="2"/>
<polygon points="100,282 440,282 460,334 80,334" fill="#f1f5f9" stroke="#1e3a5f" stroke-width="2"/>
<rect x="100" y="266" width="340" height="16" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="80,318 100,266 100,282 80,334" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="460,318 440,266 440,282 460,334" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="182,250 214,250 222,306 174,306" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="326,250 358,250 366,306 318,306" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="140" y="160" width="260" height="96" rx="48" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2.5"/>
<line x1="190" y1="160" x2="190" y2="256" stroke="#cbd5e1" stroke-width="2"/>
<line x1="350" y1="160" x2="350" y2="256" stroke="#cbd5e1" stroke-width="2"/>
<rect x="215" y="148" width="30" height="13" rx="3" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="332" y="138" width="18" height="22" rx="3" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="335" y="116" width="12" height="22" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="341,120 337,124 345,128 337,132 341,135" fill="none" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M350 146 H372 V40" fill="none" stroke="#1e3a5f" stroke-width="11" stroke-linejoin="round"/>
<path d="M350 146 H372 V40" fill="none" stroke="#cbd5e1" stroke-width="7" stroke-linejoin="round"/>
<path d="M360 40 H384" stroke="#1e3a5f" stroke-width="3"/>
<rect x="80" y="318" width="380" height="22" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<text x="270" y="378" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<line x1="270" y1="360" x2="270" y2="342" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="318" y="100" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">③</text>
<line x1="324" y1="104" x2="336" y2="118" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="488" y="140" width="24" height="190" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<path d="M488 160 L512 140 M488 190 L512 170 M488 220 L512 200 M488 250 L512 230 M488 280 L512 260 M488 310 L512 290 M496 330 L512 320" stroke="#94a3b8" stroke-width="1.5"/>
<text x="500" y="128" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<polygon points="536,254 582,214 628,254" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="546" y="252" width="72" height="78" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="556" y="266" width="20" height="18" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="590" y="290" width="18" height="40" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
</svg>`;

/** v08 두 방의 검지기 후보 위치 */
const SCENE_DETECTOR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<text x="165" y="34" font-size="18" font-weight="700" fill="#1e3a5f" text-anchor="middle">방 1 · 연료: LPG</text>
<text x="475" y="34" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">방 2 · 연료: 도시가스(메탄 주성분)</text>
<rect x="20" y="48" width="290" height="330" rx="14" fill="#f8fafc"/>
<rect x="330" y="48" width="290" height="330" rx="14" fill="#f8fafc"/>
<rect x="22" y="346" width="286" height="30" fill="#e2e8f0"/>
<rect x="332" y="346" width="286" height="30" fill="#e2e8f0"/>
<line x1="22" y1="346" x2="308" y2="346" stroke="#94a3b8" stroke-width="2"/>
<line x1="332" y1="346" x2="618" y2="346" stroke="#94a3b8" stroke-width="2"/>
<rect x="20" y="48" width="290" height="330" rx="14" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<rect x="330" y="48" width="290" height="330" rx="14" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<rect x="60" y="266" width="120" height="80" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="72" y="250" width="96" height="16" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="100" cy="250" rx="14" ry="4" fill="#1e3a5f"/><ellipse cx="140" cy="250" rx="14" ry="4" fill="#1e3a5f"/>
<rect x="370" y="266" width="120" height="80" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="382" y="250" width="96" height="16" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="410" cy="250" rx="14" ry="4" fill="#1e3a5f"/><ellipse cx="450" cy="250" rx="14" ry="4" fill="#1e3a5f"/>
<g stroke="#2563eb" stroke-width="2" stroke-dasharray="5 4" fill="none">
<circle cx="262" cy="90" r="26"/><circle cx="262" cy="316" r="26"/><circle cx="572" cy="90" r="26"/><circle cx="572" cy="316" r="26"/>
</g>
<g fill="#ffffff" stroke="#1e3a5f" stroke-width="2">
<rect x="249" y="81" width="26" height="18" rx="4"/><rect x="249" y="307" width="26" height="18" rx="4"/><rect x="559" y="81" width="26" height="18" rx="4"/><rect x="559" y="307" width="26" height="18" rx="4"/>
</g>
<g fill="#2563eb"><circle cx="262" cy="90" r="3.5"/><circle cx="262" cy="316" r="3.5"/><circle cx="572" cy="90" r="3.5"/><circle cx="572" cy="316" r="3.5"/></g>
<g font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">
<text x="216" y="98">A</text><text x="216" y="324">B</text><text x="526" y="98">A</text><text x="526" y="324">B</text>
</g>
</svg>`;

export const gasCraftsmanSet: WrittenSet = {
  slug: "가스기능사",
  subject: "가스 실무",
  timeLimitSeconds: 7200,
  parts: [
    { id: "written", name: "필답형", seconds: 3600 },
    { id: "video", name: "동영상", seconds: 3600 },
  ],
  items: [
    // ───────────── 필답형 ─────────────
    {
      id: "gc-w01",
      part: "written",
      area: "압력과 단위",
      points: 4,
      prompt:
        "압력계가 게이지압력 5 kgf/cm²를 가리키고 있다. 1 kgf/cm² = 98.0665 kPa, 대기압은 101.325 kPa로 한다. (1) 이 게이지압력을 kPa로 환산하시오. (2) 절대압력을 MPa로 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 게이지압력", answer: 490.3325, tolerance: 0.005, unit: "kPa" },
        { kind: "number", label: "(2) 절대압력", answer: 0.5916575, tolerance: 0.005, unit: "MPa" },
      ],
      showWork: true,
      explanation:
        "게이지압력은 5 × 98.0665 = 490.33 kPa이다. 절대압력은 게이지압력에 대기압을 더한 값이므로 490.33 + 101.325 = 591.66 kPa = 약 0.592 MPa이다(1 MPa = 1,000 kPa). kgf는 힘의 단위이고 kg은 질량의 단위이므로 섞어 쓰지 않으며, 기체법칙 계산에는 언제나 절대압력을 넣는다.",
      basis: "CORE 1-1 Pabs=Pg+Patm, 1 MPa=1,000 kPa, 1 atm=101.325 kPa, 1 kgf/cm²=98.0665 kPa; SHEET 2-1",
    },
    {
      id: "gc-w02",
      part: "written",
      area: "연소와 폭발",
      points: 4,
      prompt:
        "공기 중 폭발범위가 프로판 2.1~9.5 vol%, 수소 4~75 vol%라고 할 때 (1) 프로판과 (2) 수소의 위험도 H를 각각 구하고, (3) 위험도가 더 큰 가스를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 프로판의 위험도", answer: 3.5238, tolerance: 0.01 },
        { kind: "number", label: "(2) 수소의 위험도", answer: 17.75, tolerance: 0.01 },
        { kind: "text", label: "(3) 위험도가 더 큰 가스", accept: ["수소", "H2", "H₂", "수소가스", "수소(H2)", "수소(H₂)"] },
      ],
      showWork: true,
      explanation:
        "위험도는 H = (U − L)/L로 폭발범위의 폭을 하한으로 나눈 무차원 값이다. 프로판은 (9.5 − 2.1)/2.1 ≈ 3.52, 수소는 (75 − 4)/4 = 17.75이므로 수소의 위험도가 더 크다. 폭발범위 값은 온도·압력·시험 방법에 따라 자료마다 다를 수 있으므로 계산에는 문제가 준 하한과 상한을 같은 단위로 넣는다.",
      basis: "CORE 1-7 위험도 H=(U−L)/L, 대표 참고값 수소 4~75·프로판 2.1~9.5 vol%; SHEET 2-3·2-4",
    },
    {
      id: "gc-w03",
      part: "written",
      area: "연소와 폭발",
      points: 4,
      prompt:
        "가연성 성분이 프로판 70 vol%, n-부탄 30 vol%로 이루어진 혼합가스가 있다. 폭발하한은 프로판 2.1 vol%, n-부탄 1.6 vol%로 하고, 르샤틀리에 식을 적용할 수 있는 혼합물로 본다. 이 혼합가스의 폭발하한을 구하시오.",
      blanks: [{ kind: "number", label: "혼합가스의 폭발하한", answer: 1.92, tolerance: 0.01, unit: "vol%" }],
      showWork: true,
      explanation:
        "르샤틀리에 식 1/Lmix = Σ(yi/Li)에서 yi는 가연성 성분 안의 부피(몰)분율이다. 0.7/2.1 + 0.3/1.6 = 0.3333 + 0.1875 = 0.5208이므로 Lmix = 1/0.5208 ≈ 1.92 vol%이다. 혼합가스의 하한은 성분 하한들(1.6~2.1) 사이의 값이 나와야 하므로 답의 크기로 검산할 수 있다.",
      basis: "CORE 1-7 혼합가스 하한 1/Lmix=Σ(yi/Li), 프로판 LEL 2.1·n-부탄 LEL 1.6 vol%; SHEET 2-3·2-4",
    },
    {
      id: "gc-w04",
      part: "written",
      area: "용기와 충전",
      points: 4,
      prompt:
        "내용적 47 L인 프로판 용기에 충전한다. 충전량은 W = V/C (W: kg, V: L)로 구하고 가스 정수 C = 2.35를 적용한다. (1) 최대 충전량을 구하시오. (2) 이 용기를 최대 충전량까지 채운 뒤 사용하여 남은 가스가 9 kg이 되었다. 고압가스 안전관리법 시행규칙의 정의에 따른 이 용기의 구분을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 최대 충전량", answer: 20, tolerance: 0.01, unit: "kg" },
        { kind: "text", label: "(2) 용기의 구분", accept: ["잔가스용기", "잔가스", "잔가스상태용기"] },
      ],
      showWork: true,
      explanation:
        "W = V/C = 47/2.35 = 20 kg이다. 시행규칙 정의상 충전량의 1/2 이상이 남아 있으면 충전용기, 1/2 미만이면 잔가스용기다. 남은 9 kg은 20 kg의 1/2인 10 kg보다 적으므로 잔가스용기다. 잔가스용기는 빈 용기가 아니며 압력과 가스가 남아 있으므로 빈 것처럼 절단·용접하거나 다른 가스를 임의로 충전하지 않는다.",
      basis: "CORE 1-36 충전량 계산 m=V/C(문제 지정 C), CORE 1-35·SHEET 2-11 충전량 1/2 이상 충전용기·미만 잔가스용기",
    },
    {
      id: "gc-w05",
      part: "written",
      area: "기체 계산과 가스 성질",
      points: 5,
      prompt:
        "프로판(C₃H₈) 11 kg이 내용적 2 m³인 밀폐 용기 안에 모두 기체로 들어 있다. 온도는 27℃(300 K로 계산)이고 이상기체로 본다. 원자량은 C 12, H 1이고 R = 8.314 kPa·m³/(kmol·K)이다. (1) 용기 안의 절대압력을 구하시오. (2) 공기의 평균 분자량을 28.97로 할 때 프로판의 공기 대비 비중을 구하시오. (3) LPG의 주성분 계열 가스 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 절대압력", answer: 311.775, tolerance: 0.01, unit: "kPa" },
        { kind: "number", label: "(2) 공기 대비 비중", answer: 1.5188, tolerance: 0.01 },
        {
          kind: "list",
          label: "(3) LPG 주성분 계열 (2가지)",
          count: 2,
          options: [
            ["프로판", "C3H8", "C₃H₈", "프로판가스"],
            ["부탄", "C4H10", "C₄H₁₀", "n-부탄", "노르말부탄", "부탄가스"],
          ],
        },
      ],
      showWork: true,
      explanation:
        "프로판의 분자량은 12×3 + 1×8 = 44 kg/kmol이므로 n = 11/44 = 0.25 kmol이다. P = nRT/V = 0.25 × 8.314 × 300/2 ≈ 311.8 kPa(절대압력)이다. 비중은 같은 상태에서 d ≈ M/28.97 = 44/28.97 ≈ 1.52로 공기보다 무겁다. LPG는 프로판·부탄 계열을 중심으로 하며 상온에서 압력을 가해 액화하여 저장한다. R을 kPa·m³/(kmol·K)로 쓸 때는 물질량도 kmol로 맞춘다.",
      basis: "CORE 1-2 PV=nRT·n=m/M·R 8.314 kPa·m³/(kmol·K)와 kmol 일치, CORE 1-3 d≈M/28.97, CORE 1-9 LPG 프로판·부탄 계열·공기보다 무거움; SHEET 2-1·2-2",
    },
    {
      id: "gc-w06",
      part: "written",
      area: "연소와 폭발",
      points: 5,
      prompt:
        "프로판 1 m³를 완전연소시킨다. 기체의 부피는 모두 같은 온도·압력 기준이고 공기 중 산소는 21 vol%로 한다. (1) 완전연소 반응식을 쓰시오. (2) 이론공기량을 구하시오. (3) 공기비 1.2로 연소시킬 때 실제 공기량을 구하시오.",
      blanks: [
        { kind: "self", label: "(1) 완전연소 반응식", model: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O" },
        { kind: "number", label: "(2) 이론공기량", answer: 23.8095, tolerance: 0.01, unit: "m³" },
        { kind: "number", label: "(3) 실제 공기량", answer: 28.5714, tolerance: 0.01, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "탄화수소 CxHy의 이론산소량은 x + y/4이므로 C₃H₈은 3 + 8/4 = 5이다. 반응식은 C₃H₈ + 5O₂ → 3CO₂ + 4H₂O이고, 같은 온도·압력에서 부피비는 몰비와 같으므로 산소 5 m³가 필요하다. 이론공기량은 5/0.21 ≈ 23.81 m³, 실제 공기량은 공기비를 곱해 23.81 × 1.2 ≈ 28.57 m³이다. 이때 과잉공기율은 (1.2 − 1) × 100 = 20%이다.",
      basis: "CORE 1-8 CxHy+(x+y/4)O₂→xCO₂+(y/2)H₂O, 프로판 이론 O₂ 5, A₀=O₂/0.21, 공기비 λ=A/A₀; SHEET 2-3",
    },
    {
      id: "gc-w07",
      part: "written",
      area: "검사와 시험",
      points: 5,
      prompt:
        "이음매 없는 용기의 팽창시험 결과 처음 내용적 50.00 L, 시험압력을 걸었을 때 50.30 L, 압력을 제거한 뒤 50.02 L였다. (1) 전증가량을 구하시오. (2) 영구증가율을 구하시오. (3) 이 문제에서는 영구증가율 10 % 이하를 합격으로 한다. 판정을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 전증가량", answer: 0.3, tolerance: 0.01, unit: "L" },
        { kind: "number", label: "(2) 영구증가율", answer: 6.6667, tolerance: 0.01, unit: "%" },
        { kind: "text", label: "(3) 판정", accept: ["합격", "적합", "합격이다"] },
      ],
      showWork: true,
      explanation:
        "전증가량은 가압 내용적 − 처음 내용적 = 50.30 − 50.00 = 0.30 L, 영구증가량은 제거 후 내용적 − 처음 내용적 = 50.02 − 50.00 = 0.02 L이다. 영구증가율 = 영구증가량/전증가량 × 100 = 0.02/0.30 × 100 ≈ 6.67%로 문제 조건 10% 이하이므로 합격이다. 분모는 처음 내용적이 아니라 전증가량이다. 10% 이하라는 판정값은 이 문제에서 정한 조건이며, 실제 검사에서는 해당 용기의 기술기준을 확인한다.",
      basis: "CORE 1-41 전증가량·영구증가량·영구증가율=영구/전증가×100(분모 전증가량), CORE 1-42 이음매 없는 용기 재검사 영구증가율 10% 이하(과거 기출 조건)",
    },
    {
      id: "gc-w08",
      part: "written",
      area: "법령 정의",
      points: 4,
      prompt:
        "고압가스 안전관리법 시행령의 고압가스 정의에서 빈칸의 수치를 쓰시오. 이 조항의 압력은 게이지압력이다. (1) 일반 압축가스: 상용 온도에서 실제 압력이 (  ) MPa 이상인 것, 또는 35℃에서 압력이 같은 값 이상인 것 (2) 일반 액화가스: 상용 온도에서 실제 압력이 (  ) MPa 이상인 것, 또는 압력이 그 값이 되는 온도가 35℃ 이하인 것 (3) 압축 아세틸렌가스: (  )℃에서 압력이 0 Pa를 초과하는 것",
      blanks: [
        { kind: "number", label: "(1) 일반 압축가스 압력", answer: 1, abs: 0, unit: "MPa 이상" },
        { kind: "number", label: "(2) 일반 액화가스 압력", answer: 0.2, abs: 0, unit: "MPa 이상" },
        { kind: "number", label: "(3) 압축 아세틸렌 기준 온도", answer: 15, abs: 0, unit: "℃" },
      ],
      explanation:
        "일반 압축가스는 상용 온도의 실제 압력 또는 35℃의 압력이 1 MPa 이상인 것이고, 일반 액화가스는 상용 온도의 실제 압력이 0.2 MPa 이상이거나 0.2 MPa가 되는 온도가 35℃ 이하인 것이다. 압축 아세틸렌은 15℃에서 0 Pa를 초과하면 해당한다. 액화 시안화수소·액화 브롬화메탄·액화 산화에틸렌의 35℃·0 Pa 초과 조건과 섞지 않고, 법령 정의의 게이지압력과 기체법칙의 절대압력을 구분한다.",
      basis: "CORE 1-33 시행령 제2조 고압가스 정의(압축 1 MPa·35℃, 액화 0.2 MPa·35℃ 이하, 압축 아세틸렌 15℃ 0 Pa 초과, 게이지압력); SHEET 2-11",
    },
    {
      id: "gc-w09",
      part: "written",
      area: "법령 정의",
      points: 4,
      prompt:
        "고압가스 안전관리법 시행규칙의 정의에 대하여 답하시오. (1) 열거된 가스 외의 가연성가스: 공기 중에서 연소하는 가스로서 폭발하한이 (  )% 이하인 것 또는 폭발한계의 상한과 하한의 차가 (  )% 이상인 것 (2) 열거된 가스 외의 독성가스: 허용농도가 (  ) ppm 이하인 것 (3) 열거 가스가 아니면서 공기 중에서 연소하는 어떤 가스의 폭발범위가 12~34 vol%이다. 위 수치 기준에 따라 가연성가스에 해당하는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 폭발하한 기준", answer: 10, abs: 0, unit: "% 이하" },
        { kind: "number", label: "(1) 상한과 하한의 차 기준", answer: 20, abs: 0, unit: "% 이상" },
        { kind: "number", label: "(2) 독성가스 허용농도 기준", answer: 5000, abs: 0, unit: "ppm 이하" },
        { kind: "text", label: "(3) 가연성가스 해당 여부", accept: ["해당", "해당한다", "해당됨", "해당함", "가연성가스", "가연성가스이다", "예", "O"] },
      ],
      explanation:
        "가연성가스의 수치 기준은 폭발하한 10% 이하 '또는' 상·하한의 차 20% 이상으로, 둘 중 하나만 충족해도 된다. (3)의 가스는 하한 12%로 첫 조건은 충족하지 못하지만 차가 34 − 12 = 22%p로 20 이상이므로 가연성가스에 해당한다. 독성가스의 허용농도 5,000 ppm은 흰쥐 1시간 노출 시험에 따른 법정 정의이며 사람에게 허용되는 작업 농도가 아니다. 암모니아처럼 열거된 가스는 수치 계산만으로 분류에서 빼지 않는다.",
      basis: "CORE 1-34 시행규칙 제2조 가연성(하한 ≤10% 또는 차 ≥20%p, '또는')·독성(허용농도 ≤5,000 ppm, 법정 동물시험 정의)·열거 가스 우선; SHEET 2-11",
    },
    {
      id: "gc-w10",
      part: "written",
      area: "설비와 안전장치",
      points: 3,
      prompt:
        "다음 설명에 해당하는 장치 또는 현상의 이름을 쓰시오. (1) 과압이 되면 파열되어 압력을 방출하며, 한 번 작동하면 교체해야 하는 안전장치 (2) 배관에서 유체가 거꾸로 흐르는 것을 막는 밸브 (3) 원심 압축기가 불안정한 영역에서 운전될 때 유량과 압력이 크게 변동하는 현상 (4) 펌프 흡입 측의 국부 압력이 액체의 증기압보다 낮아져 기포가 생겼다가 붕괴하며 소음·진동·침식을 일으키는 현상",
      blanks: [
        { kind: "text", label: "(1) 안전장치", accept: ["파열판", "럽처디스크", "ruptureDisc", "파열판식안전장치"] },
        { kind: "text", label: "(2) 밸브", accept: ["체크밸브", "역지밸브", "역류방지밸브", "checkvalve", "체크변"] },
        { kind: "text", label: "(3) 압축기 현상", accept: ["서징", "서징현상", "surging", "써징"] },
        { kind: "text", label: "(4) 펌프 현상", accept: ["캐비테이션", "공동현상", "캐비테이션현상", "cavitation"] },
      ],
      explanation:
        "파열판은 과압 때 파열되어 압력을 방출하고 파열 후 교체가 필요하며, 안전밸브는 압력이 내려가면 다시 닫힐 수 있다는 점이 다르다. 체크밸브는 역류 방지용이며 긴급 차단이나 과압 방출을 대신하지 않는다. 서징은 원심식 압축기의 불안정 운전 현상으로 왕복동식의 맥동과 구분한다. 캐비테이션은 흡입 측 압력 저하로 생기며 흡입 손실을 줄이고 액체 온도를 관리하는 쪽으로 개선한다.",
      basis: "CORE 1-20 안전밸브·파열판, 체크밸브 역류 방지; CORE 1-16 원심식 서징; CORE 1-18 캐비테이션; SHEET 2-6·2-7",
    },

    {
      id: "gc-w11",
      part: "written",
      area: "기체 계산과 가스 성질",
      points: 4,
      prompt:
        "열량을 계산하시오. (1) 물 20 kg을 20℃에서 80℃까지 데우는 데 필요한 열량을 구하시오. 물의 비열은 4.19 kJ/(kg·K)이고 상변화는 없다. (2) 같은 압력에서 액화가스 10 kg을 온도 변화 없이 모두 기화시키는 데 필요한 열량을 구하시오. 이 문제에서 증발잠열은 380 kJ/kg으로 한다. (3) 그 온도보다 높으면 압력만 높여서는 기체를 액화할 수 없는 온도를 무엇이라 하는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 현열", answer: 5028, tolerance: 0.01, unit: "kJ" },
        { kind: "number", label: "(2) 잠열", answer: 3800, tolerance: 0.01, unit: "kJ" },
        { kind: "text", label: "(3) 온도의 이름", accept: ["임계온도", "임계 온도", "criticaltemperature"] },
      ],
      showWork: true,
      explanation:
        "온도 변화에는 현열 Q = mcΔT를 쓴다. ΔT = 80 − 20 = 60 K(℃ 간격과 같음)이므로 Q = 20 × 4.19 × 60 = 5,028 kJ이다. 상변화에는 잠열 Q = mL을 쓰므로 10 × 380 = 3,800 kJ이다. 처음과 끝의 온도가 다르면 기화열에 현열을 더해야 한다. 임계온도보다 높은 온도에서는 압력만 올려서 액화할 수 없으므로 액화는 온도와 압력을 함께 본다.",
      basis: "CORE 1-5 현열 Q=mcΔT·잠열 Q=mL·c 단위 kJ/(kg·K)→kJ; CORE 1-22 기화 열량 Q=mL, 온도 변화 시 현열 추가; CORE 1-4 임계온도 정의. 잠열 380 kJ/kg은 문제 가정값",
    },
    {
      id: "gc-w12",
      part: "written",
      area: "압축기와 펌프",
      points: 4,
      prompt:
        "흡입 압력 0.2 MPa(절대압력)의 가스를 최종 토출 압력 1.8 MPa(절대압력)까지 2단으로 압축한다. 두 단의 특성이 같고 단 사이에서 충분히 냉각되는 이상 조건으로 본다. (1) 최적 중간 압력을 절대압력으로 구하시오. (2) 각 단의 압축비를 구하시오. (3) 압축 단 사이에서 가스를 냉각하는 장치와 (4) 최종 토출 가스를 냉각하는 장치의 이름을 각각 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 중간 압력", answer: 0.6, tolerance: 0.01, unit: "MPa(abs)" },
        { kind: "number", label: "(2) 각 단의 압축비", answer: 3, tolerance: 0.01 },
        { kind: "text", label: "(3) 단 사이 냉각 장치", accept: ["중간냉각기", "중간 냉각기", "인터쿨러", "intercooler"] },
        { kind: "text", label: "(4) 최종 토출 냉각 장치", accept: ["후부냉각기", "후부 냉각기", "애프터쿨러", "aftercooler"] },
      ],
      showWork: true,
      explanation:
        "이상 2단 압축의 최적 중간 압력은 두 절대압력의 기하평균이다. Pm = √(0.2 × 1.8) = √0.36 = 0.6 MPa(abs)이고, 각 단의 압축비는 0.6/0.2 = 1.8/0.6 = 3으로 같다. 게이지압력을 그대로 넣으면 틀린다. 중간냉각기는 단 사이에서 냉각해 다음 단의 압축 일을 줄이고, 후부냉각기는 최종 토출 가스를 냉각한다. 실제 설계는 압력손실·가스 성질·효율을 함께 반영한다.",
      basis: "CORE 1-17 이상 2단 압축 Pm=√(P₁P₂)(절대압), 각 단 압축비 같게 배분, 중간 냉각기·후부 냉각기 구분, 자체 예 0.10→0.90 MPa(abs); CORE 1-43 예제 14",
    },
    {
      id: "gc-w13",
      part: "written",
      area: "압축기와 펌프",
      points: 5,
      prompt:
        "원심펌프로 물(밀도 1,000 kg/m³)을 유량 1.2 m³/min, 양정 30 m로 보낸다. 펌프 효율은 75 %, g = 9.81 m/s²이다. (1) 축동력을 kW로 구하시오. (2) 같은 임펠러와 같은 유체에서 효율 등 운전 조건이 크게 변하지 않는다고 보고 회전수를 1.2배로 높이면 양정은 몇 m가 되는지 구하시오. (3) 이때 축동력은 처음의 몇 배가 되는지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 축동력", answer: 7.848, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(2) 양정", answer: 43.2, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(3) 축동력 배수", answer: 1.728, tolerance: 0.01, unit: "배" },
      ],
      showWork: true,
      explanation:
        "유량을 m³/s로 바꾸면 1.2/60 = 0.02 m³/s이고 효율은 소수 0.75로 넣는다. 축동력 P = ρgQH/η = 1,000 × 9.81 × 0.02 × 30 / 0.75 = 7,848 W ≈ 7.85 kW이다. 상사법칙은 Q∝N, H∝N², P∝N³이므로 양정은 30 × 1.2² = 43.2 m, 축동력은 1.2³ = 1.728배가 된다. 효율이나 운전 조건이 크게 바뀌면 단순 비례 계산에 한계가 있다.",
      basis: "CORE 1-18 축동력 P=ρgQH/η(W), 상사법칙 Q∝N·H∝N²·P∝N³과 한계; CORE 1-43 L/min→m³/s 환산·효율 소수 대입",
    },
    {
      id: "gc-w14",
      part: "written",
      area: "냉동과 저온",
      points: 4,
      prompt:
        "증기압축 냉동기가 정상 운전 중이다. 증발기에서 흡수하는 열은 15 kW, 압축기 입력은 5 kW이고 다른 열손실은 무시한다. (1) 냉동 성적계수(COP)를 구하시오. (2) 응축기 방열량을 구하시오. (3) 같은 사이클을 응축기 방열을 쓰는 히트펌프로 볼 때 성적계수를 구하시오. (4) 냉매 순환에서 압축기 다음에 냉매가 지나며 열을 방출해 액체가 되는 장치의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 냉동 COP", answer: 3, tolerance: 0.01 },
        { kind: "number", label: "(2) 응축기 방열량", answer: 20, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(3) 히트펌프 COP", answer: 4, tolerance: 0.01 },
        { kind: "text", label: "(4) 장치 이름", accept: ["응축기", "콘덴서", "condenser"] },
      ],
      showWork: true,
      explanation:
        "냉동 COP = Q_L/W = 15/5 = 3이다. 같은 경계의 열수지 Q_H = Q_L + W = 15 + 5 = 20 kW가 응축기 방열량이고, 히트펌프 COP = Q_H/W = 20/5 = 4이다. 냉매는 압축기 → 응축기 → 팽창장치 → 증발기 순서로 돌며, 응축기는 열을 버리고 증발기는 열을 받는다. 냉동능력과 입력 동력의 단위를 같게 맞춘 뒤 계산한다.",
      basis: "CORE 1-24 순환 순서, COP 냉동 Q_L/W·히트펌프 Q_H/W, Q_H=Q_L+W, 자체 예 12 kW·3 kW",
    },
    {
      id: "gc-w15",
      part: "written",
      area: "냉동과 저온",
      points: 4,
      prompt:
        "저온 가스에 대하여 답하시오. (1) 저온 액체 저장탱크에 외부 열이 들어와 생기는 기화 가스를 영문 약칭으로 쓰시오. (2) 고압가스 안전관리법 시행규칙의 초저온용기·초저온저장탱크 정의에서 저장 대상 액화가스의 온도 기준(℃ 이하)을 쓰시오. (3) 메탄이 주성분인 LNG의 대표 저장 온도는 약 몇 ℃인지 쓰시오. (4) 1기압에서 고체 이산화탄소(드라이아이스)가 액체를 거치지 않고 승화하는 온도는 약 몇 ℃인지 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 기화 가스", accept: ["BOG", "Boil-Off Gas", "보일오프가스", "증발가스"] },
        { kind: "number", label: "(2) 법적 온도 기준", answer: -50, abs: 0, unit: "℃ 이하" },
        { kind: "number", label: "(3) LNG 저장 온도", answer: -162, tolerance: 0.01, unit: "℃" },
        { kind: "number", label: "(4) 드라이아이스 승화 온도", answer: -78.5, tolerance: 0.01, unit: "℃" },
      ],
      explanation:
        "BOG(Boil-Off Gas)는 열 유입 등으로 생기는 기화 가스이며 회수·압력 관리·안전한 처리 계통이 필요하다. 법적 초저온용기·탱크는 −50℃ 이하의 액화가스를 저장하는 단열·냉각 구조 등을 정의 조건으로 한다. LNG의 약 −162℃는 메탄 중심의 대기압 부근 비점에 따른 설명이므로 −50℃라는 법적 분류 온도와 서로 다른 값이다. 이산화탄소는 1기압에서 약 −78.5℃에서 승화한다.",
      basis: "CORE 1-23 BOG, 법적 초저온용기·탱크 −50℃ 이하(시행규칙 정의), LNG 약 −162℃와 구별; CORE 1-11 CO₂ 1기압 약 −78.5℃ 승화",
    },
    {
      id: "gc-w16",
      part: "written",
      area: "압력과 단위",
      points: 4,
      prompt:
        "U자관 액주 압력계로 두 지점의 압력차를 잰다. 액면 높이 차는 300 mm, g = 9.81 m/s²이다. (1) 봉입액이 물(밀도 1,000 kg/m³)일 때 압력차를 kPa로 구하시오. (2) 봉입액이 수은(이 문제에서 밀도 13,600 kg/m³)이고 높이 차가 같을 때 압력차를 kPa로 구하시오. (3) 굽은 탄성관이 압력에 따라 펴지는 변형을 이용하는 압력계의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 물 액주 압력차", answer: 2.943, tolerance: 0.01, unit: "kPa" },
        { kind: "number", label: "(2) 수은 액주 압력차", answer: 40.0248, tolerance: 0.01, unit: "kPa" },
        { kind: "text", label: "(3) 압력계 이름", accept: ["부르동관압력계", "부르동관", "부르동관식압력계", "부르동관식", "bourdontube"] },
      ],
      showWork: true,
      explanation:
        "정지 액체의 압력차는 ΔP = ρgh이며 높이는 m로 바꿔 0.3 m를 넣는다. 물은 1,000 × 9.81 × 0.3 = 2,943 Pa ≈ 2.94 kPa, 수은은 13,600 × 9.81 × 0.3 = 40,024.8 Pa ≈ 40.0 kPa이다. 높이가 같아도 밀도가 다르면 압력차가 다르다. 부르동관 압력계는 굽은 탄성관의 변형을 이용하며, 읽은 값이 게이지압인지 절대압인지 먼저 표시한다.",
      basis: "CORE 1-26 액주 압력계 ΔP=ρgh·U자관·mm→m 환산·밀도 차, 부르동관 탄성 변형, 자체 예 0.50 m 물; 수은 밀도는 문제 제시값",
    },
    {
      id: "gc-w17",
      part: "written",
      area: "계측",
      points: 3,
      prompt:
        "다음 원리를 이용하는 온도계의 이름을 쓰시오. (1) 서로 다른 두 금속의 접점 온도차에 따라 생기는 열기전력 (2) 금속(대표적으로 백금)의 전기저항이 온도에 따라 변하는 성질 (3) 열팽창률이 다른 두 금속판을 붙였을 때 온도 변화에 따라 휘는 성질 (4) 물체가 내는 복사 에너지를 이용하는 비접촉식 측정",
      blanks: [
        { kind: "text", label: "(1)", accept: ["열전대", "열전대온도계", "열전쌍", "thermocouple"] },
        { kind: "text", label: "(2)", accept: ["측온저항체", "측온저항온도계", "측온저항체온도계", "백금측온저항체", "저항온도계", "전기저항온도계", "RTD"] },
        { kind: "text", label: "(3)", accept: ["바이메탈온도계", "바이메탈", "bimetal"] },
        { kind: "text", label: "(4)", accept: ["방사온도계", "복사온도계"] },
      ],
      explanation:
        "열전대는 측정 접점과 기준 접점의 온도차에 따른 열기전력을 쓰므로 기준 접점 보상과 극성을 확인한다. 측온저항체(RTD)는 금속의 저항 변화를 쓰며 도선 저항이 오차를 만들 수 있어 배선 방식이 중요하다. 바이메탈은 두 금속의 열팽창 차이에 따른 휨을, 방사온도계는 복사 에너지를 쓰며 방사율·시야·표면 상태의 영향을 받는다.",
      basis: "CORE 1-27 열전대(열기전력·기준 접점 보상), 측온저항체 RTD(백금·도선 저항), 바이메탈(휨), 방사온도계(복사·방사율)",
    },
    {
      id: "gc-w18",
      part: "written",
      area: "계측",
      points: 5,
      prompt:
        "(1) 형상·유체 밀도·계수 조건이 같은 오리피스 차압식 유량계에서 차압이 ΔP₁일 때 유량이 12 m³/h였다. 차압이 9ΔP₁이 되면 유량을 구하시오. (2) 가스미터가 계량 상태(절대압력 105 kPa, 온도 15℃)에서 50 m³를 지시하였다. 같은 몰수의 이상기체(Z = 1)로 보고 기준 상태(절대압력 101.325 kPa, 0℃)의 부피로 환산하시오. 절대온도는 ℃ + 273.15로 한다.",
      blanks: [
        { kind: "number", label: "(1) 유량", answer: 36, tolerance: 0.01, unit: "m³/h" },
        { kind: "number", label: "(2) 기준 상태 부피", answer: 49.116, tolerance: 0.01, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "조건이 같은 차압식 유량계는 Q∝√ΔP이므로 Q₂ = 12 × √9 = 36 m³/h이다. 차압이 9배라고 유량이 9배가 되는 것은 아니다. 기준 부피 보정은 V₀ = V × (P/P₀) × (T₀/T)이고 압력은 절대압력, 온도는 K로 넣는다. V₀ = 50 × (105/101.325) × (273.15/288.15) ≈ 50 × 1.0363 × 0.9479 ≈ 49.1 m³이다. 기준 상태의 온도·압력은 문제나 계약 기준을 확인한다.",
      basis: "CORE 1-28 차압식 Q∝√ΔP(차압 4배→유량 2배), 기준 부피 보정 V₀=V(P/P₀)(T₀/T)(Z₀/Z)·절대압·K·Z=1이면 압력비·온도비; CORE 1-43 예제 10",
    },
    {
      id: "gc-w19",
      part: "written",
      area: "재료와 용접",
      points: 5,
      prompt:
        "(1) 단면적 200 mm²인 강봉에 30 kN의 인장하중이 균일하게 걸린다. 인장응력을 MPa로 구하시오. (2) 길이 50 m인 강관의 온도가 40 K 올라갔다. 이 문제에서 선팽창계수는 1.2 × 10⁻⁵ 1/K로 하고 자유롭게 늘어난다고 볼 때 늘어난 길이를 mm로 구하시오. (3) 재료가 파괴될 때까지 에너지를 흡수하는 성질을 무엇이라 하는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 인장응력", answer: 150, tolerance: 0.01, unit: "MPa" },
        { kind: "number", label: "(2) 늘어난 길이", answer: 24, tolerance: 0.01, unit: "mm" },
        { kind: "text", label: "(3) 성질", accept: ["인성", "toughness"] },
      ],
      showWork: true,
      explanation:
        "인장응력 σ = F/A = 30,000 N / 200 mm² = 150 N/mm²이고 1 N/mm² = 1 MPa이므로 150 MPa이다. 열팽창 ΔL = αL₀ΔT = 1.2 × 10⁻⁵ × 50 × 40 = 0.024 m = 24 mm이다. 온도차는 ℃와 K의 간격 값이 같다. 인성은 파괴까지 에너지를 흡수하는 성질로, 눌림 저항인 경도와 다르며 저온 재료에서는 충격 인성을 함께 본다.",
      basis: "CORE 1-30 σ=F/A·1 N/mm²=1 MPa, 열팽창 ΔL=αL₀ΔT(α 기준 확인), 강도·경도·인성 구분, 저온 충격 인성. 선팽창계수는 문제 가정값",
    },
    {
      id: "gc-w20",
      part: "written",
      area: "재료와 용접",
      points: 4,
      prompt:
        "용접부의 비파괴검사에 대하여 답하시오. (1) 표면에 열린 결함으로 액이 스며드는 원리를 이용하는 검사 (2) 자화했을 때 결함에서 새는 자속에 자분이 모이는 원리를 이용하는 검사 (3) 방사선의 투과 차를 영상으로 만들어 내부 결함을 확인하는 검사의 이름을 각각 쓰시오. (4) 오스테나이트계 스테인리스강(비강자성) 용접부의 표면 균열을 찾는 데 적합하지 않은 방법을 고르시오.",
      blanks: [
        { kind: "text", label: "(1)", accept: ["침투탐상검사", "침투탐상", "침투탐상시험", "침투탐상법", "액체침투탐상", "PT"] },
        { kind: "text", label: "(2)", accept: ["자분탐상검사", "자분탐상", "자분탐상시험", "자분탐상법", "MT"] },
        { kind: "text", label: "(3)", accept: ["방사선투과검사", "방사선투과시험", "방사선투과", "방사선투과법", "RT"] },
        { kind: "choice", label: "(4) 적합하지 않은 방법", options: ["침투탐상검사(PT)", "자분탐상검사(MT)", "육안검사(VT)"], answer: [1] },
      ],
      explanation:
        "침투탐상(PT)은 표면에 열린 결함에 침투액이 들어가는 원리라 내부 결함 탐지와 구분한다. 자분탐상(MT)은 누설자속을 이용하므로 강자성체의 표면·표면 가까운 결함에 적합하고, 오스테나이트계 스테인리스강 같은 비강자성 재료에는 맞지 않는다. 방사선투과(RT)는 내부 결함을 확인하되 형상·결함 방향·방사선 관리가 중요하다. 결함을 찾는 일과 규격에 따른 합격 판정은 별개다.",
      basis: "CORE 1-31 VT·PT(열린 표면)·MT(강자성체 누설자속, 비강자성 부적합)·RT(투과), 검출과 판정 구분",
    },
    {
      id: "gc-w21",
      part: "written",
      area: "안전관리",
      points: 3,
      prompt:
        "방폭과 정전기 관리에 관한 용어를 쓰시오. (1) 기기 용기 내부의 폭발을 견디고 화염이 외부로 전파되지 않게 하는 방폭구조 (2) 회로의 에너지를 제한해 정해진 조건에서 점화를 일으키지 않게 하는 방폭구조 (3) 도전성 물체끼리 연결해 전위차를 줄이는 것 (4) 도전성 물체를 대지와 연결하는 것",
      blanks: [
        { kind: "text", label: "(1)", accept: ["내압방폭구조", "내압방폭", "내압방폭형"] },
        { kind: "text", label: "(2)", accept: ["본질안전방폭구조", "본질안전방폭", "본질안전구조", "본질안전", "본질안전형"] },
        { kind: "text", label: "(3)", accept: ["본딩", "bonding", "본딩접속"] },
        { kind: "text", label: "(4)", accept: ["접지", "어스", "earth", "grounding", "earthing"] },
      ],
      explanation:
        "내압방폭구조는 내부에서 폭발이 절대 일어나지 않는 구조가 아니라 내부 폭발을 견디고 외부 전파를 막는 구조이다. 본질안전방폭구조는 회로 에너지를 제한하는 방식이다. 본딩은 도전성 물체 사이의 전위차를 줄이는 연결이고 접지는 대지와의 연결이다. 접지만으로 절연성 물질의 전하 제거나 환기·누출 관리가 대체되지 않으며, 기기는 구역·가스 그룹·온도등급·인증을 함께 보고 고른다.",
      basis: "CORE 1-39 내압방폭(견디고 가두기)·본질안전(에너지 제한), 본딩(도전성 물체 간 연결)·접지(대지 연결), 접지의 한계",
    },
    {
      id: "gc-w22",
      part: "written",
      area: "안전관리",
      points: 5,
      prompt:
        "위험성평가와 사고조사에 대하여 답하시오. (1) 개별 부품의 고장형태에서 출발해 그 영향을 따라가는 기법 (2) 특정 사고(정상사상)에서 출발해 가능한 원인 조합을 논리적으로 분석하는 기법 (3) 설계 의도에 대한 유량·압력·온도 등의 편차를 안내어와 함께 검토하는 기법의 영문 약칭을 각각 쓰시오. (4) 사고조사에서 원인을 '작업자가 실수했다'로 끝내지 않을 때 무엇을 더 확인해야 하는지 쓰시오.",
      blanks: [
        { kind: "text", label: "(1)", accept: ["FMEA", "고장형태영향분석", "고장모드영향분석"] },
        { kind: "text", label: "(2)", accept: ["FTA", "결함수분석", "결함나무분석", "고장나무분석"] },
        { kind: "text", label: "(3)", accept: ["HAZOP", "위험과운전분석", "위험및운전성검토"] },
        {
          kind: "self",
          label: "(4) 더 확인할 것",
          model:
            "절차·교육·설계·유지관리·감시·변경 관리가 왜 위험을 막지 못했는지 확인하고, 직접 원인과 관리·설계 원인을 구분한다. 정한 대책이 실제로 이행되는지 추적한다.",
        },
      ],
      explanation:
        "FMEA는 고장에서 영향으로, FTA는 사고에서 원인으로 거꾸로 분석한다. HAZOP은 설계 의도에서 벗어난 편차를 안내어로 검토한다. 위험성평가는 사고 전에 원인과 영향을 찾는 일이고 사고조사는 사고 후 시간 순서·계측 기록·현장 상태·작업과 변경 이력을 확보해 재발 원인을 찾는 일이다. 사람의 실수에서 멈추지 않고 그 실수를 막지 못한 관리 체계까지 확인한다.",
      basis: "CORE 1-44 FMEA·FTA·HAZOP 정의, 평가는 사고 전·조사는 사고 후, 사고조사 자료 확보와 직접·관리·설계 원인 구분, '작업자 실수'에서 끝내지 않음·대책 이행 추적",
    },
    {
      id: "gc-w23",
      part: "written",
      area: "가스 제조와 분석",
      points: 4,
      prompt:
        "(1) 같은 부피 기준·상태의 발열량이 40 MJ/m³이고 공기에 대한 비중이 0.6인 가스의 웨버지수를 구하시오. (2) Orsat 가스 분석에서 이산화탄소와 (3) 산소를 선택적으로 흡수시키는 대표 흡수액을 각각 쓰시오. (4) PID 제어에서 누적된 오차에 대응해 정상상태 오차를 줄이는 동작의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 웨버지수", answer: 51.64, tolerance: 0.01, unit: "MJ/m³" },
        { kind: "text", label: "(2) CO₂ 흡수액", accept: ["수산화칼륨용액", "수산화칼륨", "수산화칼륨수용액", "KOH", "KOH용액"] },
        { kind: "text", label: "(3) O₂ 흡수액", accept: ["알칼리성피로갈롤용액", "알칼리성피로갈롤", "피로갈롤용액", "피로갈롤"] },
        { kind: "text", label: "(4) 제어 동작", accept: ["적분동작", "I동작", "적분", "적분제어", "I"] },
      ],
      showWork: true,
      explanation:
        "웨버지수는 WI = H/√d이므로 40/√0.6 = 40/0.7746 ≈ 51.6 MJ/m³이다. H와 d는 같은 기준의 값이어야 하며 고위·저위 발열량 기준을 맞춘다. Orsat 분석은 CO₂를 수산화칼륨 용액, O₂를 알칼리성 피로갈롤로 선택 흡수한 뒤 부피 감소로 분석한다. P는 현재 오차, I는 누적 오차, D는 오차 변화율에 대응하며, I 동작을 지나치게 설정하면 진동이 생길 수 있다.",
      basis: "CORE 1-45 웨버지수 WI=H/√d(자체 예 50/√0.64=62.5), Orsat 대표 흡수(CO₂ 수산화칼륨·O₂ 알칼리성 피로갈롤), P·I·D 구분·I 동작 정상상태 오차",
    },
    {
      id: "gc-w24",
      part: "written",
      area: "가스 제조와 분석",
      points: 4,
      prompt:
        "가스 제조와 분리에 대하여 답하시오. (1) 물을 전기분해하여 수소 10 m³를 얻었다. 같은 온도·압력에서 함께 생기는 산소의 부피를 구하시오. (2) 압력에 따른 흡착량 차이를 이용하는 압력변동흡착 분리법의 영문 약칭을 쓰시오. (3) 공기를 압축·정제·냉각해 액화한 뒤 비점 차로 산소·질소·아르곤을 나누는 방법의 이름을 쓰시오. (4) 공기를 액화하기 전에 제거해야 하는 성분 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 산소 부피", answer: 5, tolerance: 0.01, unit: "m³" },
        { kind: "text", label: "(2) 분리법 약칭", accept: ["PSA", "압력변동흡착", "압력변동흡착법", "압력스윙흡착"] },
        { kind: "text", label: "(3) 분리 방법", accept: ["분별증류", "분별증류법", "정류", "정류법", "분별 증류"] },
        { kind: "list", label: "(4) 제거할 성분", count: 2, options: [["수분", "물", "H2O", "수증기"], ["이산화탄소", "CO2", "탄산가스"]] },
      ],
      showWork: true,
      explanation:
        "물 전기분해는 2H₂O → 2H₂ + O₂이므로 같은 온도·압력에서 H₂:O₂ = 2:1이다. 수소 10 m³이면 산소는 5 m³이다. PSA는 흡착제와 압력 주기에 따라 분리 대상과 순도가 달라진다. 공기 분리는 액화 뒤 비점 차를 이용하는 분별 증류이며, 그 전에 수분과 CO₂를 제거하지 않으면 저온에서 동결·석출되어 막힘이나 운전 이상이 생길 수 있다.",
      basis: "CORE 1-15 물 전기분해 2H₂O→2H₂+O₂(부피비 2:1), PSA 압력변동흡착, 공기 액화·분별 증류(비점 차), 액화 전 수분·CO₂ 제거",
    },

    // ───────────── 동영상 ─────────────
    {
      id: "gc-v01",
      part: "video",
      area: "용기 저장·취급",
      points: 13,
      prompt:
        "LPG 충전용기를 보관하는 장소를 보여 주는 장면이다. (1) 장면에서 용기 보관상 위험한 곳 3군데를 찾아 표시하시오. (2) 이 장소에서 LPG가 누출되면 먼저 모이기 쉬운 곳을 쓰시오. (3) 찾은 위험에 대한 안전 조치를 2가지 쓰시오.",
      scene: {
        svg: SCENE_STORAGE,
        alt: "보관실 안에 사람 한 명, 세워 둔 LPG 용기 두 개와 그 앞의 줄, 바닥에 놓인 용기 하나, 전기난로와 그 옆의 용기 하나, 벽의 환기구와 출입문이 있는 장면",
        caption: "장면: LPG 용기 보관실",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험한 곳 3군데",
          count: 3,
          spots: [
            { id: "h1", name: "넘어져 바닥에 누운 용기", x: 404, y: 307, r: 45 },
            { id: "h2", name: "용기 옆에서 켜진 난로(가열)", x: 528, y: 284, r: 42 },
            { id: "h3", name: "보관실 안 흡연(점화원)", x: 180, y: 196, r: 32 },
          ],
        },
        {
          kind: "text",
          label: "(2) 누출 시 먼저 모이기 쉬운 곳",
          accept: ["바닥", "바닥쪽", "낮은곳", "낮은쪽", "아래쪽", "아래", "바닥면", "저지대", "바닥이나배수구", "배수구", "바닥부근"],
        },
        {
          kind: "self",
          label: "(3) 안전 조치 2가지",
          model: "용기를 세워 체인 등으로 넘어지지 않게 고정하고 밸브를 보호한다 / 난로 등 열원과 직사광선을 피해 온도 상승을 막는다 / 보관실 안의 흡연·화기 등 점화원을 없앤다 (이 중 2가지)",
        },
      ],
      explanation:
        "넘어진 용기는 충격으로 밸브가 손상되면 가스가 한꺼번에 방출될 수 있으므로 세워서 고정하고 밸브를 보호한다. 난로 옆 용기는 온도가 오르면서 압력과 액 팽창이 커지므로 열원과 직사광선을 피한다. 담배 불씨는 점화원이다. LPG(프로판·부탄)는 공기보다 무거워 누출되면 바닥·배수구 같은 낮은 곳에 모이기 쉽다.",
      basis: "CORE 1-36 전도·밸브 보호, 가열·직사광선(압력·액 팽창), 과거 40℃ 이하는 1-42 문제 조건; CORE 1-6 점화원; CORE 1-9 LPG 누출은 저지대·배수구, 프로판·부탄 공기보다 무거움",
    },
    {
      id: "gc-v02",
      part: "video",
      area: "누출 점검",
      points: 12,
      prompt:
        "가스 냄새가 나서 LPG 용기와 연소기 주변을 점검하는 장면이다. (1) ① 장치의 이름을 쓰시오. (2) 장면에서 점화 위험이 있는 잘못된 행동 2가지를 찾아 표시하시오. (3) 이음부의 누출 여부를 확인하는 올바른 방법을 1가지 쓰시오.",
      scene: {
        svg: SCENE_LEAK,
        alt: "LPG 용기 위에 ①로 표시된 장치가 있고 호스가 조리대의 연소기로 이어진다. 한 사람은 ① 장치 가까이에 손을 뻗고 있고, 다른 사람은 오른쪽 벽에 손을 대고 있는 장면",
        caption: "장면: 가스 누출 점검",
      },
      blanks: [
        {
          kind: "text",
          label: "(1) ① 장치",
          accept: ["압력조정기", "조정기", "LPG조정기", "레귤레이터", "regulator", "감압조정기", "압력조정장치"],
        },
        {
          kind: "spot",
          label: "(2) 잘못된 행동 2가지",
          count: 2,
          spots: [
            { id: "l1", name: "라이터 불꽃으로 누출 확인", x: 140, y: 168, r: 34 },
            { id: "l2", name: "누출 장소에서 전기 스위치 조작", x: 532, y: 191, r: 34 },
          ],
        },
        {
          kind: "list",
          label: "(3) 올바른 누출 확인 방법",
          count: 1,
          options: [
            ["비눗물", "비눗물검사", "비눗물시험", "비눗물을바른다", "비눗물을발라확인", "비눗물칠"],
            ["가스검지기", "검지기", "가스누출검지기", "누출검지기", "가스누설검지기", "가스탐지기"],
          ],
        },
      ],
      explanation:
        "① 장치는 용기의 가스 압력을 사용 압력으로 낮추어 공급하는 압력조정기다. 불꽃으로 누출 부위를 찾는 행동은 금지해야 할 위험 행동이며, 누출 장소에서 일반 전기 스위치를 켜고 끄면 스파크가 점화원이 될 수 있다. 누출 확인은 이음부에 비눗물을 발라 거품이 생기는지 보거나 가스 검지기를 사용한다. 누출이 의심되면 화기와 전기 조작을 멈추고, 안전하게 가능하면 공급을 차단하고, 대피·신고 등 정해진 절차를 따른다.",
      basis: "CORE 1-38 비눗물 등 허용된 방법과 검지기, 불꽃 누출 확인 금지, 누출 장소 스위치·비방폭 전기기기 조작 금지, 누출 대응(통제·대피·신고·안전한 공급 차단); CORE 1-6 전기 스파크 점화원; CORE 1-9·1-37 압력 조정",
    },
    {
      id: "gc-v03",
      part: "video",
      area: "밀폐공간",
      points: 13,
      prompt:
        "작업자가 맨홀 안으로 들어가기 전에 가스 측정기로 내부 공기를 측정하였다. 오른쪽은 측정기 화면이다. (1) 산업안전보건기준에 관한 규칙의 적정공기 기준을 벗어난 측정값 2개를 화면에서 찾아 표시하시오. (2) 적정공기의 산소 농도 하한값을 쓰시오. (3) 산소 농도가 그 하한값 미만인 상태를 무엇이라 하는지 쓰시오. (4) 이 상태에서 방독면을 쓰고 들어가면 안 되는 이유를 쓰시오.",
      scene: {
        svg: SCENE_CONFINED,
        alt: "지면의 맨홀 옆에 선 작업자가 측정기의 채취 호스를 맨홀 안으로 내리고 있다. 오른쪽 측정기 화면에 O₂ 16.5 %, CO₂ 0.8 %, CO 12 ppm, H₂S 14 ppm이 표시된 장면",
        caption: "장면: 밀폐공간 출입 전 측정",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 기준을 벗어난 값 2개",
          count: 2,
          spots: [
            { id: "c1", name: "O₂ 16.5 % (18 % 미만)", x: 412, y: 160, r: 45 },
            { id: "c2", name: "H₂S 14 ppm (10 ppm 이상)", x: 537, y: 290, r: 45 },
          ],
        },
        { kind: "number", label: "(2) 적정공기 산소 농도 하한", answer: 18, abs: 0, unit: "% 이상" },
        { kind: "text", label: "(3) 상태 이름", accept: ["산소결핍", "산소결핍상태", "산소부족", "산소결핍공기"] },
        { kind: "self", label: "(4) 방독면을 쓰면 안 되는 이유", model: "방독면은 산소를 만들어 주지 않으므로 산소가 부족한 곳에서는 질식을 막을 수 없다. 환기 후 재측정하고, 필요하면 송기마스크 등 공급식 호흡보호구와 감시인·구조 절차를 갖춘다" },
      ],
      explanation:
        "적정공기는 산소 18% 이상·23.5% 미만, 이산화탄소 1.5% 미만, 일산화탄소 30 ppm 미만, 황화수소 10 ppm 미만이다. 산소 16.5%는 18% 미만이므로 산소 결핍이고, 황화수소 14 ppm은 10 ppm 미만이 아니므로 기준을 벗어난다. 이산화탄소 0.8%와 일산화탄소 12 ppm은 기준 안이다. 방독면은 산소를 공급하지 않으므로 산소 결핍 공간에서는 쓸 수 없고, 사고자를 보고 보호구 없이 들어가면 연속 질식 사고가 날 수 있다.",
      basis: "CORE 1-40 적정공기(산업안전보건기준에 관한 규칙 제618조 O₂ 18% 이상·23.5% 미만, CO₂ 1.5% 미만, CO 30ppm 미만, H₂S 10ppm 미만), 산소 결핍 18% 미만, 방독면은 산소 미공급·공급식 보호, 무방비 진입 금지; SHEET 2-12",
    },
    {
      id: "gc-v04",
      part: "video",
      area: "용접용 가스",
      points: 12,
      prompt:
        "산소와 아세틸렌을 사용하는 가스 용접을 준비하는 장면이다. (1) 장면에서 잘못된 취급 2가지를 찾아 표시하시오. (2) 토치로 가는 호스에 설치된 ① 장치의 이름을 쓰시오. (3) 아세틸렌 용기 안에서 다공질물과 함께 아세틸렌을 녹여 두는 대표 용제의 이름을 쓰시오.",
      scene: {
        svg: SCENE_WELDING,
        alt: "산소라고 쓰인 세운 용기의 밸브에 작업자가 그리스라고 쓰인 통의 입구를 대고 있다. 아세틸렌이라고 쓰인 용기가 바닥에 놓여 있고, 두 용기의 호스가 작업대 위 토치 앞의 ① 장치를 거쳐 토치로 연결된 장면",
        caption: "장면: 가스 용접 준비",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못된 취급 2가지",
          count: 2,
          spots: [
            { id: "g1", name: "산소 용기 밸브·조정기에 그리스를 바름", x: 136, y: 100, r: 42 },
            { id: "g2", name: "아세틸렌 용기를 눕혀 둠", x: 336, y: 317, r: 45 },
          ],
        },
        { kind: "text", label: "(2) ① 장치", accept: ["역화방지기", "역화방지장치", "역화방지밸브", "역화방지기(플래시백어레스터)", "플래시백어레스터"] },
        { kind: "text", label: "(3) 용제", accept: ["아세톤", "acetone", "아세톤(C3H6O)"] },
      ],
      explanation:
        "산소는 스스로 타지 않지만 연소를 돕는 조연성 가스이므로 산소 설비에는 기름·그리스 같은 유분이 닿지 않게 하고 산소용으로 적합한 부품을 쓴다. 아세틸렌 용기는 다공질물에 스며든 아세톤 등 용제에 아세틸렌을 녹여 저장하므로 눕혀 두면 용제가 흘러나오는 등 위험하다. 용기의 표시와 취급 기준에 따라 세워서 넘어지지 않게 고정한다. 역화방지기는 화염이 공급 측(호스·용기 쪽)으로 거슬러 전파되는 위험을 줄이는 장치다.",
      basis: "CORE 1-10 산소 조연성·기름·그리스 오염 금지·산소용 부품; CORE 1-12 다공질물·아세톤 등 용제, 용기 자세·전도 시 용제 유출, 역화방지기; CORE 1-36 전도 방지",
    },
    {
      id: "gc-v05",
      part: "video",
      area: "정압 설비",
      points: 12,
      prompt:
        "도시가스 공급 배관에 설치된 설비의 한 부분을 보여 주는 장면이다. 가스는 왼쪽에서 오른쪽으로 흐른다. (1) 가스 속 이물질을 걸러 내는 ① 장치의 이름을 쓰시오. (2) 입구 압력과 사용 유량이 변해도 출구 압력을 일정한 범위로 유지하는 ② 장치의 이름을 쓰시오. (3) 출구 쪽 배관에 연결된 ③ 장치의 이름을 쓰시오. (4) ②와 ③의 역할 차이를 쓰시오.",
      scene: {
        svg: SCENE_GOVERNOR,
        alt: "입구에서 출구로 이어지는 배관 위에 ① 상자 모양 장치, 압력계, 스프링과 막이 위에 달린 ② 밸브, 출구 쪽에서 위로 갈라져 지붕 밖으로 관이 이어지는 ③ 장치, 압력계와 차단밸브가 있는 장면",
        caption: "장면: 도시가스 공급 배관의 설비",
      },
      blanks: [
        { kind: "text", label: "(1) ① 장치", accept: ["필터", "스트레이너", "가스필터", "여과기", "필터(스트레이너)"] },
        { kind: "text", label: "(2) ② 장치", accept: ["정압기", "가스정압기", "거버너", "governor", "압력조정기", "정압기(거버너)"] },
        { kind: "text", label: "(3) ③ 장치", accept: ["안전밸브", "릴리프밸브", "안전방출밸브", "방출밸브", "안전변"] },
        { kind: "self", label: "(4) ②와 ③의 역할 차이", model: "②(정압기)는 정상 운전 중 출구 압력을 목표 범위로 조정하는 장치이고, ③(안전밸브)은 압력이 비정상적으로 높아졌을 때 가스를 방출해 과압을 막는 보호 장치다. 하나가 다른 하나를 대신하지 않는다" },
      ],
      explanation:
        "① 필터(스트레이너)는 이물을 걸러 정압기의 시트 불량·막힘을 막는다. ② 정압기는 밸브·다이어프램·스프링의 힘 균형으로 개도를 조정해 출구 압력을 유지하며, 출구 쪽 압력을 감지하는 검출 배관이 연결된다. ③ 안전밸브는 과압 때 압력을 방출하고 압력이 내려가면 다시 닫힐 수 있다. 정압기는 운전 압력을 조정하고 안전밸브는 과압을 보호하므로 한쪽이 다른 쪽을 자동으로 대신하지 않는다.",
      basis: "CORE 1-21 정압기 정의·기본 구성(밸브·다이어프램·스프링)·검출 배관·필터·스트레이너·방출구, 이상 징후(시트 불량·이물); CORE 1-20 정압기는 운전압력·안전밸브는 과압, 안전밸브 재닫힘",
    },
    {
      id: "gc-v06",
      part: "video",
      area: "연소기 불꽃",
      points: 13,
      prompt:
        "같은 형태의 버너 세 개에서 나타난 불꽃 A, B, C를 보여 주는 장면이다. (1) 불꽃이 버너 구멍에서 떨어져 떠 있는 B의 현상 이름을 쓰시오. (2) B와 반대로 화염이 혼합가스 공급 측(버너 안쪽)으로 들어가는 현상의 이름을 쓰시오. (3) 노란 불꽃과 그을음이 보이는 C의 주된 원인을 쓰시오. (4) C 상태가 계속될 때 발생이 우려되는 무색·무취의 독성가스를 쓰시오.",
      scene: {
        svg: SCENE_FLAMES,
        alt: "세 칸에 같은 버너가 있다. A는 버너 구멍에 붙은 작은 파란 불꽃, B는 버너 구멍에서 위로 떨어져 떠 있는 파란 불꽃, C는 크고 노란 불꽃과 그 위로 오르는 검은 그을음이 보이는 장면",
        caption: "장면: 연소기 불꽃 비교",
      },
      blanks: [
        { kind: "text", label: "(1) B의 현상", accept: ["리프팅", "리프팅현상", "선화", "선화현상", "lifting"] },
        { kind: "text", label: "(2) 공급 측으로 들어가는 현상", accept: ["역화", "역화현상", "백파이어", "backfire", "flashback", "플래시백"] },
        { kind: "self", label: "(3) C의 주된 원인", model: "공기 부족 또는 가스와 공기의 혼합 불량으로 불완전연소가 일어난 상태(황염)" },
        { kind: "text", label: "(4) 우려되는 독성가스", accept: ["일산화탄소", "CO", "일산화탄소(CO)"] },
      ],
      explanation:
        "B처럼 불꽃이 버너 구멍에서 떨어져 떠 있는 상태를 리프팅이라 하며, 분출 속도와 화염 유지 조건의 불균형을 본다. 반대로 화염이 공급 측으로 전파되는 현상은 역화다(역화는 안으로, 리프팅은 밖으로). C의 노란 불꽃(황염)과 그을음은 공기 부족·혼합 불량과 연결될 수 있고, 불완전연소로 무색·무취의 독성가스인 일산화탄소가 생길 수 있다. 불꽃 색만으로 CO 발생 여부를 확정하지 않고 급기·배기를 함께 확인한다.",
      basis: "CORE 1-25 역화(공급 측 전파)·리프팅(버너 구멍에서 떨어져 뜸)·황염·그을음(공기 부족·혼합 불량)·CO 판단; CORE 1-6 불완전연소 CO; CORE 1-13 CO 무색·무취·독성",
    },
    {
      id: "gc-v07",
      part: "video",
      area: "저장설비",
      points: 12,
      prompt:
        "액화가스 저장탱크와 그 주변을 보여 주는 장면이다. (1) 탱크 둘레를 둘러싼 낮은 둑 ①의 이름을 쓰시오. (2) 탱크와 오른쪽 건물 사이의 높은 벽 ②의 이름을 쓰시오. (3) 고압가스 안전관리법 시행규칙의 정의대로 ②를 철근콘크리트로 만들 때 높이 기준과 (4) 두께 기준을 쓰시오. (5) 탱크 위에서 관이 위로 이어진 ③ 장치의 이름을 쓰시오.",
      scene: {
        svg: SCENE_TANK,
        alt: "받침대 위의 가로형 저장탱크를 낮은 둑 ①이 둘러싸고 있다. 탱크 위의 작은 장치 ③에서 관이 위로 길게 이어지고, 탱크 오른쪽에 높은 벽 ②, 그 너머에 집이 있는 장면",
        caption: "장면: 액화가스 저장탱크 주변",
      },
      blanks: [
        { kind: "text", label: "(1) ①의 이름", accept: ["방류둑", "방류둑(액유출방지둑)"] },
        { kind: "text", label: "(2) ②의 이름", accept: ["방호벽"] },
        { kind: "number", label: "(3) ②의 높이 기준", answer: 2, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(4) ②의 두께 기준", answer: 12, abs: 0, unit: "cm 이상" },
        { kind: "text", label: "(5) ③의 이름", accept: ["안전밸브", "릴리프밸브", "안전방출밸브", "안전변"] },
      ],
      explanation:
        "① 방류둑은 저장탱크에서 액이 유출되었을 때 일정 구역에 가두어 퍼지지 않게 하는 설비다. ② 방호벽은 시행규칙 정의상 높이 2 m 이상, 두께 12 cm 이상의 철근콘크리트 또는 이와 같은 정도 이상의 강도를 가진 구조의 벽이다. 이 정의가 모든 장소의 설치 의무를 뜻하지는 않는다. ③ 안전밸브는 과압 때 압력을 방출하며, 방출 가스는 성질을 고려한 안전한 경로로 내보내고 방출구를 임의로 막지 않는다.",
      basis: "CORE 1-37 방호벽 정의(높이 2m 이상·두께 12cm 이상 철근콘크리트 또는 동등 이상), 방류둑(액 유출 구역 제한); CORE 1-20 안전밸브 과압 방출·방출 경로; SHEET 2-11",
    },
    {
      id: "gc-v08",
      part: "video",
      area: "가스 검지",
      points: 13,
      prompt:
        "연료가 다른 두 방에서 가스 누출 검지기를 설치할 후보 위치 A(천장 가까이)와 B(바닥 가까이)를 보여 주는 장면이다. 가스의 비중만을 기준으로 할 때 (1) 방 1(LPG)과 (2) 방 2(메탄이 주성분인 도시가스)에서 누출 가스를 먼저 살펴야 할 위치를 각각 A 또는 B로 쓰시오. (3) 방 1의 연료 기체는 공기보다 무거운지 가벼운지 쓰시오. (4) 실제 검지기 위치를 정할 때 비중 외에 함께 고려할 사항을 쓰시오.",
      scene: {
        svg: SCENE_DETECTOR,
        alt: "왼쪽 방 1은 연료가 LPG, 오른쪽 방 2는 연료가 메탄이 주성분인 도시가스다. 두 방 모두 조리대 위에 연소기가 있고, 벽의 천장 가까이에 A, 바닥 가까이에 B로 표시된 검지기 후보 위치가 있는 장면",
        caption: "장면: 가스 검지기 후보 위치",
      },
      blanks: [
        { kind: "text", label: "(1) 방 1(LPG)", accept: ["B", "B위치", "아래", "아래쪽", "바닥", "바닥쪽", "바닥가까이"] },
        { kind: "text", label: "(2) 방 2(도시가스)", accept: ["A", "A위치", "위", "위쪽", "천장", "천장쪽", "천장가까이"] },
        { kind: "text", label: "(3) 공기와 비교", accept: ["무겁다", "무거움", "무거운", "공기보다무겁다", "공기보다무거움", "무겁다(공기보다)"] },
        { kind: "self", label: "(4) 함께 고려할 사항", model: "누출이 예상되는 지점, 환기·기류의 흐름, 온도(저온 가스는 처음에 아래로 퍼질 수 있음), 장애물, 검지 목적과 센서가 그 가스를 검지할 수 있는지" },
      ],
      explanation:
        "프로판·부탄은 공기보다 무거워 낮은 곳에 모이기 쉬우므로 LPG는 바닥 가까이(B)를, 메탄은 공기보다 가벼워 위쪽으로 확산하기 쉬우므로 도시가스는 천장 가까이(A)를 먼저 살핀다. 다만 비중 표 하나로 실제 배치를 확정하지 않으며 누출 지점·기류·온도·장애물과 검지 목적을 함께 반영한다. 가연성 가스 검지기는 %LEL로 표시하고, 센서가 대상 가스를 검지할 수 있는지 확인한다.",
      basis: "CORE 1-9 메탄 공기보다 가벼움·프로판·부탄 무거움, LPG 저지대·메탄 위쪽(암기 TIP); CORE 1-3 비중 표만으로 검지기 배치 확정 금지·초기 저온 누출; CORE 1-29 검지기 설치 위치 고려 요소·%LEL·센서 적합성",
    },
  ],
};
