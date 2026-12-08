import type { WrittenSet } from "../written-types";

/**
 * 가스기사 실기 답안 연습 (과목: 가스 실무, 복합형 = 필답형 60점 + 작업형 40점)
 * 근거 원고: passmate-store-pdf/_production/jobs/df/draft (CORE·SHEET·CHECK, 사실 검수 완료본)
 * 기출 문항·시험 영상을 옮기지 않고 원고의 기준값과 검증 가능한 화학·물리·공학 식으로 새로 구성했다.
 * 작업형 장면은 PASSMATE가 직접 그린 SVG다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;

/** v01 공기액화분리장치 흐름 */
const SCENE_ASU = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<rect x="372" y="30" width="240" height="344" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2" stroke-dasharray="8 6"/>
<text x="388" y="54" font-size="16" fill="#1e3a5f">저온부</text>
<text x="44" y="130" font-size="16" fill="#1e3a5f" text-anchor="middle">공기</text>
<path d="M26 150 H62" stroke="#2563eb" stroke-width="3"/>
<path d="M55 143 L63 150 L55 157" stroke="#2563eb" stroke-width="3" fill="none"/>
<rect x="66" y="132" width="22" height="36" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M66 132 L88 168 M88 132 L66 168" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="88" y1="150" x2="118" y2="150" stroke="#1e3a5f" stroke-width="4"/>
<circle cx="146" cy="150" r="28" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M126 131 L170 142 M126 169 L170 158" stroke="#1e3a5f" stroke-width="2"/>
<text x="146" y="202" font-size="15" fill="#1e3a5f" text-anchor="middle">압축기</text>
<line x1="174" y1="150" x2="198" y2="150" stroke="#1e3a5f" stroke-width="4"/>
<rect x="198" y="128" width="36" height="44" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="204,160 210,140 216,160 222,140 228,160" fill="none" stroke="#2563eb" stroke-width="2"/>
<text x="214" y="202" font-size="15" fill="#1e3a5f" text-anchor="middle">냉각기</text>
<polyline points="234,150 246,150 246,232 324,232" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<line x1="276" y1="232" x2="276" y2="212" stroke="#1e3a5f" stroke-width="4"/>
<line x1="324" y1="232" x2="324" y2="212" stroke="#1e3a5f" stroke-width="4"/>
<rect x="258" y="92" width="36" height="120" rx="16" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="306" y="92" width="36" height="120" rx="16" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<g stroke="#94a3b8" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 9">
<line x1="267" y1="112" x2="287" y2="112"/><line x1="267" y1="124" x2="287" y2="124"/><line x1="267" y1="136" x2="287" y2="136"/><line x1="267" y1="148" x2="287" y2="148"/><line x1="267" y1="160" x2="287" y2="160"/><line x1="267" y1="172" x2="287" y2="172"/><line x1="267" y1="184" x2="287" y2="184"/><line x1="267" y1="196" x2="287" y2="196"/>
<line x1="315" y1="112" x2="335" y2="112"/><line x1="315" y1="124" x2="335" y2="124"/><line x1="315" y1="136" x2="335" y2="136"/><line x1="315" y1="148" x2="335" y2="148"/><line x1="315" y1="160" x2="335" y2="160"/><line x1="315" y1="172" x2="335" y2="172"/><line x1="315" y1="184" x2="335" y2="184"/><line x1="315" y1="196" x2="335" y2="196"/>
</g>
<text x="300" y="266" font-size="24" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<polyline points="276,92 276,74 324,74" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<polyline points="324,92 324,74 396,74 396,84" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<rect x="386" y="84" width="40" height="212" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="396,94 416,110 396,126 416,142 396,158 416,174 396,190 416,206 396,222 416,238 396,254 416,270 406,286" fill="none" stroke="#2563eb" stroke-width="2"/>
<text x="406" y="322" font-size="14" fill="#1e3a5f" text-anchor="middle">열교환기</text>
<polyline points="406,296 406,306 456,306 456,210 486,210" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<rect x="486" y="70" width="60" height="262" rx="12" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<g stroke="#1e3a5f" stroke-width="2">
<line x1="486" y1="96" x2="532" y2="96"/><line x1="500" y1="118" x2="546" y2="118"/><line x1="486" y1="140" x2="532" y2="140"/><line x1="500" y1="162" x2="546" y2="162"/><line x1="486" y1="184" x2="532" y2="184"/><line x1="500" y1="232" x2="546" y2="232"/><line x1="486" y1="254" x2="532" y2="254"/><line x1="500" y1="276" x2="546" y2="276"/>
</g>
<path d="M488 300 H544 V320 Q544 330 534 330 H498 Q488 330 488 320 Z" fill="#2563eb" fill-opacity="0.35"/>
<text x="586" y="150" font-size="24" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<line x1="574" y1="150" x2="548" y2="158" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M546 90 H616" stroke="#1e3a5f" stroke-width="4"/>
<path d="M608 83 L616 90 L608 97" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<path d="M546 200 H616" stroke="#1e3a5f" stroke-width="4"/>
<path d="M608 193 L616 200 L608 207" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<polyline points="516,332 516,352 616,352" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<path d="M608 345 L616 352 L608 359" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<text x="566" y="342" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">③</text>
</svg>`;

/** v02 가연성 액화가스 저장탱크 주변 */
const SCENE_TANK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="624" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<line x1="70" y1="330" x2="70" y2="244" stroke="#1e3a5f" stroke-width="4"/>
<rect x="56" y="218" width="28" height="28" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="70" cy="232" r="6" fill="#94a3b8"/>
<rect x="168" y="306" width="118" height="26" rx="3" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="346" y="315" width="96" height="17" rx="3" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<path d="M200 306 L260 306 L252 244 L208 244 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<path d="M368 315 L424 315 L416 244 L376 244 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="140" y="150" width="340" height="100" rx="50" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="294" y="128" width="12" height="24" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="290" y="88" width="20" height="42" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="300,94 294,100 306,106 294,112 306,118 300,124" fill="none" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M310 104 H332 V40" fill="none" stroke="#1e3a5f" stroke-width="5"/>
<rect x="180" y="176" width="44" height="48" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="202" y1="182" x2="202" y2="218" stroke="#2563eb" stroke-width="4"/>
<rect x="486" y="262" width="74" height="8" rx="2" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="492" y1="270" x2="492" y2="330" stroke="#1e3a5f" stroke-width="3"/>
<line x1="554" y1="270" x2="554" y2="330" stroke="#1e3a5f" stroke-width="3"/>
<rect x="500" y="252" width="44" height="10" rx="3" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="574" y="250" width="12" height="80" rx="5" fill="#1e3a5f"/>
<rect x="590" y="250" width="12" height="80" rx="5" fill="#1e3a5f"/>
<rect x="570" y="170" width="36" height="84" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="588" cy="152" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M570 150 A18 18 0 0 1 606 150 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<path d="M574 192 L546 236" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<circle cx="543" cy="240" r="6" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="520" y="232" width="24" height="12" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<circle cx="518" cy="248" r="10" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<g stroke-linecap="round" stroke-width="2.5">
<path d="M508 252 L486 240" stroke="#dc2626"/><path d="M506 256 L482 256" stroke="#f97316"/><path d="M508 259 L486 270" stroke="#dc2626"/><path d="M512 246 L494 228" stroke="#f97316"/>
</g>
<line x1="480" y1="254" x2="480" y2="360" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
<line x1="518" y1="262" x2="518" y2="360" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
<path d="M482 352 H516" stroke="#1e3a5f" stroke-width="2"/>
<path d="M488 347 L482 352 L488 357 M510 347 L516 352 L510 357" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<text x="499" y="376" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">3 m</text>
</svg>`;

/** v03 방폭구조 네 가지 */
const SCENE_EXPROOF = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="20" y="30" width="144" height="340" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="172" y="30" width="144" height="340" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="324" y="30" width="144" height="340" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="476" y="30" width="144" height="340" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<circle cx="46" cy="58" r="17" fill="#1e3a5f"/><text x="46" y="65" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">A</text>
<circle cx="198" cy="58" r="17" fill="#1e3a5f"/><text x="198" y="65" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">B</text>
<circle cx="350" cy="58" r="17" fill="#1e3a5f"/><text x="350" y="65" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">C</text>
<circle cx="502" cy="58" r="17" fill="#1e3a5f"/><text x="502" y="65" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">D</text>
<rect x="30" y="218" width="22" height="104" rx="10" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="36" y="206" width="10" height="13" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<polyline points="41,206 41,182 70,182" fill="none" stroke="#1e3a5f" stroke-width="3"/>
<path d="M62 176 L70 182 L62 188" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<rect x="70" y="150" width="80" height="140" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="88" y="208" width="44" height="40" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<g fill="#2563eb"><circle cx="82" cy="170" r="3"/><circle cx="138" cy="178" r="3"/><circle cx="80" cy="272" r="3"/><circle cx="140" cy="266" r="3"/><circle cx="110" cy="190" r="3"/></g>
<line x1="110" y1="150" x2="110" y2="132" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="110" cy="118" r="14" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="110" y1="118" x2="117" y2="110" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="150,166 158,166 158,140" fill="none" stroke="#1e3a5f" stroke-width="3"/>
<rect x="104" y="290" width="12" height="16" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M110 306 V346" stroke="#1e3a5f" stroke-width="3"/>
<rect x="192" y="140" width="104" height="10" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="196" y="150" width="96" height="150" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="198" y="196" width="92" height="102" fill="#dbeafe"/>
<line x1="198" y1="196" x2="290" y2="196" stroke="#2563eb" stroke-width="2"/>
<path d="M270 184 L282 184 L276 192 Z" fill="#2563eb"/>
<rect x="212" y="238" width="30" height="12" rx="2" fill="#1e3a5f"/>
<line x1="242" y1="244" x2="268" y2="232" stroke="#1e3a5f" stroke-width="4" stroke-linecap="round"/>
<rect x="262" y="238" width="16" height="12" rx="2" fill="#1e3a5f"/>
<path d="M226 238 V120 M270 238 V120" stroke="#1e3a5f" stroke-width="2"/>
<rect x="210" y="112" width="68" height="10" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="346" y="150" width="100" height="150" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="378" y="206" width="36" height="38" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<g fill="#94a3b8">
<circle cx="356" cy="162" r="2.5"/><circle cx="368" cy="162" r="2.5"/><circle cx="380" cy="162" r="2.5"/><circle cx="392" cy="162" r="2.5"/><circle cx="404" cy="162" r="2.5"/><circle cx="416" cy="162" r="2.5"/><circle cx="428" cy="162" r="2.5"/><circle cx="440" cy="162" r="2.5"/>
<circle cx="362" cy="174" r="2.5"/><circle cx="374" cy="174" r="2.5"/><circle cx="386" cy="174" r="2.5"/><circle cx="398" cy="174" r="2.5"/><circle cx="410" cy="174" r="2.5"/><circle cx="422" cy="174" r="2.5"/><circle cx="434" cy="174" r="2.5"/>
<circle cx="356" cy="186" r="2.5"/><circle cx="368" cy="186" r="2.5"/><circle cx="380" cy="186" r="2.5"/><circle cx="392" cy="186" r="2.5"/><circle cx="404" cy="186" r="2.5"/><circle cx="416" cy="186" r="2.5"/><circle cx="428" cy="186" r="2.5"/><circle cx="440" cy="186" r="2.5"/>
<circle cx="362" cy="198" r="2.5"/><circle cx="374" cy="198" r="2.5"/><circle cx="422" cy="198" r="2.5"/><circle cx="434" cy="198" r="2.5"/>
<circle cx="356" cy="210" r="2.5"/><circle cx="368" cy="210" r="2.5"/><circle cx="428" cy="210" r="2.5"/><circle cx="440" cy="210" r="2.5"/>
<circle cx="362" cy="222" r="2.5"/><circle cx="434" cy="222" r="2.5"/><circle cx="356" cy="234" r="2.5"/><circle cx="368" cy="234" r="2.5"/><circle cx="428" cy="234" r="2.5"/><circle cx="440" cy="234" r="2.5"/>
<circle cx="362" cy="246" r="2.5"/><circle cx="374" cy="246" r="2.5"/><circle cx="386" cy="252" r="2.5"/><circle cx="398" cy="252" r="2.5"/><circle cx="410" cy="252" r="2.5"/><circle cx="422" cy="246" r="2.5"/><circle cx="434" cy="246" r="2.5"/>
<circle cx="356" cy="258" r="2.5"/><circle cx="368" cy="258" r="2.5"/><circle cx="428" cy="258" r="2.5"/><circle cx="440" cy="258" r="2.5"/>
<circle cx="362" cy="270" r="2.5"/><circle cx="374" cy="270" r="2.5"/><circle cx="386" cy="270" r="2.5"/><circle cx="398" cy="270" r="2.5"/><circle cx="410" cy="270" r="2.5"/><circle cx="422" cy="270" r="2.5"/><circle cx="434" cy="270" r="2.5"/>
<circle cx="356" cy="282" r="2.5"/><circle cx="368" cy="282" r="2.5"/><circle cx="380" cy="282" r="2.5"/><circle cx="392" cy="282" r="2.5"/><circle cx="404" cy="282" r="2.5"/><circle cx="416" cy="282" r="2.5"/><circle cx="428" cy="282" r="2.5"/><circle cx="440" cy="282" r="2.5"/>
</g>
<rect x="390" y="300" width="12" height="16" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M396 316 V346" stroke="#1e3a5f" stroke-width="3"/>
<rect x="500" y="160" width="96" height="130" rx="18" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="526" y="200" width="44" height="40" rx="4" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M534 214 H562 M534 226 H562" stroke="#1e3a5f" stroke-width="2"/>
<path d="M536 290 V346 M560 290 V346" stroke="#1e3a5f" stroke-width="3"/>
</svg>`;

/** v04 암모니아 합성 고압 반응 계통 */
const SCENE_NH3 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<text x="50" y="204" font-size="15" fill="#1e3a5f" text-anchor="middle">N₂ + H₂</text>
<path d="M28 170 H62" stroke="#2563eb" stroke-width="3"/>
<path d="M55 163 L63 170 L55 177" stroke="#2563eb" stroke-width="3" fill="none"/>
<polyline points="62,170 84,170" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<circle cx="110" cy="170" r="26" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M92 153 L132 162 M92 187 L132 178" stroke="#1e3a5f" stroke-width="2"/>
<text x="110" y="220" font-size="15" fill="#1e3a5f" text-anchor="middle">압축기</text>
<line x1="136" y1="170" x2="164" y2="170" stroke="#1e3a5f" stroke-width="4"/>
<rect x="164" y="150" width="70" height="40" rx="8" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M172 162 H226 M172 170 H226 M172 178 H226" stroke="#2563eb" stroke-width="2"/>
<text x="199" y="140" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<polyline points="234,170 254,170 254,78 300,78 300,90" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<rect x="272" y="90" width="56" height="220" rx="22" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="280" y="120" width="40" height="40" rx="4" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="280" y="180" width="40" height="40" rx="4" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="280" y="240" width="40" height="40" rx="4" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="1.5"/>
<g fill="#1e3a5f"><circle cx="290" cy="132" r="2.5"/><circle cx="302" cy="140" r="2.5"/><circle cx="312" cy="130" r="2.5"/><circle cx="296" cy="152" r="2.5"/><circle cx="310" cy="150" r="2.5"/><circle cx="290" cy="192" r="2.5"/><circle cx="302" cy="200" r="2.5"/><circle cx="312" cy="190" r="2.5"/><circle cx="296" cy="212" r="2.5"/><circle cx="310" cy="210" r="2.5"/><circle cx="290" cy="252" r="2.5"/><circle cx="302" cy="260" r="2.5"/><circle cx="312" cy="250" r="2.5"/><circle cx="296" cy="272" r="2.5"/><circle cx="310" cy="270" r="2.5"/></g>
<text x="352" y="122" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<line x1="342" y1="126" x2="330" y2="134" stroke="#1e3a5f" stroke-width="1.5"/>
<polyline points="300,310 300,336 380,336 380,276 392,276" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<rect x="392" y="256" width="56" height="40" rx="8" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="398,284 406,266 414,284 422,266 430,284 438,266" fill="none" stroke="#2563eb" stroke-width="2"/>
<text x="420" y="318" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">③</text>
<polyline points="448,276 474,276" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<rect x="474" y="150" width="54" height="170" rx="20" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M476 270 H526 V300 Q526 318 508 318 H494 Q476 318 476 300 Z" fill="#2563eb" fill-opacity="0.35"/>
<text x="560" y="182" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">④</text>
<line x1="548" y1="184" x2="530" y2="192" stroke="#1e3a5f" stroke-width="1.5"/>
<polyline points="501,320 501,354 612,354" fill="none" stroke="#1e3a5f" stroke-width="4"/>
<path d="M604 347 L612 354 L604 361" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<polyline points="501,150 501,46 74,46 74,170" fill="none" stroke="#1e3a5f" stroke-width="4" stroke-dasharray="12 6"/>
<circle cx="420" cy="46" r="14" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M410 38 L430 43 M410 54 L430 49" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="200" y="76" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">⑤</text>
</svg>`;

/** v05 압축기실 가스누출 경보·긴급차단 계통 */
const SCENE_ALARM = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="466" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="466" y="16" width="14" height="368" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<rect x="36" y="268" width="44" height="62" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="80" y="258" width="74" height="72" rx="8" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<line x1="130" y1="258" x2="130" y2="236" stroke="#1e3a5f" stroke-width="10"/>
<line x1="130" y1="236" x2="466" y2="236" stroke="#1e3a5f" stroke-width="10"/>
<line x1="130" y1="236" x2="466" y2="236" stroke="#cbd5e1" stroke-width="5"/>
<path d="M242 220 L260 236 L242 252 Z M278 220 L260 236 L278 252 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="260" y1="236" x2="260" y2="204" stroke="#1e3a5f" stroke-width="3"/>
<path d="M234 204 A26 20 0 0 1 286 204 Z" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<path d="M272 188 C 274 162, 292 150, 300 156 C 306 160, 308 168, 304 176" fill="none" stroke="#1e3a5f" stroke-width="3"/>
<rect x="299" y="174" width="10" height="8" rx="2" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="318" y="66" width="36" height="34" rx="4" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<line x1="336" y1="66" x2="336" y2="16" stroke="#1e3a5f" stroke-width="2"/>
<line x1="336" y1="100" x2="336" y2="110" stroke="#1e3a5f" stroke-width="3"/>
<rect x="331" y="108" width="10" height="8" rx="2" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="96" y="68" width="48" height="38" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="120" cy="84" r="5" fill="#2563eb"/>
<line x1="120" y1="68" x2="120" y2="16" stroke="#1e3a5f" stroke-width="2"/>
<rect x="112" y="106" width="16" height="12" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M100 98 Q92 138 120 146 Q148 138 140 98 Z" fill="#94a3b8" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.5"/>
<path d="M104 100 L112 94 M136 100 L128 94" stroke="#1e3a5f" stroke-width="1.5"/>
<circle cx="410" cy="266" r="22" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="410" cy="254" rx="5" ry="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
<ellipse cx="400" cy="272" rx="10" ry="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5" transform="rotate(-30 400 272)"/>
<ellipse cx="420" cy="272" rx="10" ry="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5" transform="rotate(30 420 272)"/>
<line x1="410" y1="288" x2="410" y2="318" stroke="#1e3a5f" stroke-width="3"/>
<rect x="396" y="318" width="28" height="7" rx="2" fill="#1e3a5f"/>
<path d="M396 322 H388" stroke="#1e3a5f" stroke-width="2"/>
<rect x="336" y="316" width="52" height="12" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<g fill="#1e3a5f"><rect x="344" y="320" width="6" height="4"/><rect x="358" y="320" width="6" height="4"/><rect x="372" y="320" width="6" height="4"/></g>
<path d="M336 322 C 320 322, 316 300, 300 300" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<rect x="498" y="70" width="110" height="140" rx="8" fill="#1e3a5f"/>
<rect x="508" y="82" width="90" height="56" rx="4" fill="#dbeafe"/>
<text x="553" y="116" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">가스 경보</text>
<circle cx="526" cy="170" r="9" fill="#dc2626"/>
<circle cx="553" cy="170" r="9" fill="#94a3b8"/>
<circle cx="580" cy="170" r="9" fill="#94a3b8"/>
<rect x="540" y="210" width="26" height="120" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
</svg>`;

/** v06 가스크로마토그래프 */
const SCENE_GC = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<rect x="38" y="170" width="44" height="170" rx="18" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="54" y="150" width="12" height="22" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="66" y1="140" x2="70" y2="140" stroke="#1e3a5f" stroke-width="2"/><circle cx="80" cy="140" r="10" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<text x="60" y="270" font-size="24" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<polyline points="60,150 60,110 170,110" fill="none" stroke="#1e3a5f" stroke-width="3"/>
<rect x="170" y="96" width="30" height="28" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="180" y="52" width="10" height="40" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="185" y1="44" x2="185" y2="52" stroke="#1e3a5f" stroke-width="3"/>
<line x1="185" y1="92" x2="185" y2="98" stroke="#1e3a5f" stroke-width="2"/>
<polyline points="200,110 226,110 226,130" fill="none" stroke="#1e3a5f" stroke-width="3"/>
<rect x="210" y="130" width="124" height="150" rx="10" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="272" cy="205" rx="44" ry="44" fill="none" stroke="#2563eb" stroke-width="3"/>
<ellipse cx="272" cy="205" rx="34" ry="34" fill="none" stroke="#2563eb" stroke-width="3"/>
<ellipse cx="272" cy="205" rx="24" ry="24" fill="none" stroke="#2563eb" stroke-width="3"/>
<text x="272" y="212" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<polyline points="316,205 334,205 352,205 352,170" fill="none" stroke="#1e3a5f" stroke-width="3"/>
<rect x="340" y="124" width="40" height="46" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<text x="360" y="106" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">③</text>
<path d="M380 146 C 396 146, 396 180, 412 180" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<rect x="412" y="60" width="196" height="250" rx="10" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="432" y1="270" x2="596" y2="270" stroke="#1e3a5f" stroke-width="2"/>
<line x1="432" y1="270" x2="432" y2="80" stroke="#1e3a5f" stroke-width="2"/>
<path d="M432 268 H462 C 470 268, 472 150, 478 150 C 484 150, 486 268, 494 268 H516 C 524 268, 526 110, 532 110 C 538 110, 540 268, 548 268 H560 C 566 268, 568 200, 574 200 C 580 200, 582 268, 588 268 H596" fill="none" stroke="#2563eb" stroke-width="2.5"/>
<line x1="478" y1="150" x2="478" y2="270" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
<path d="M436 286 H474" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M468 281 L474 286 L468 291" stroke="#1e3a5f" stroke-width="1.5" fill="none"/>
<text x="456" y="302" font-size="14" fill="#1e3a5f" text-anchor="middle">t₁</text>
<text x="580" y="292" font-size="14" fill="#1e3a5f" text-anchor="middle">시간</text>
</svg>`;

/** v07 충전용기 운반 차량 적재 */
const SCENE_TRUCK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="340" width="608" height="44" fill="#e2e8f0"/>
<line x1="16" y1="340" x2="624" y2="340" stroke="#94a3b8" stroke-width="2"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<path d="M504 300 V196 Q504 184 516 184 H572 L612 240 V300 Z" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<path d="M516 198 H566 L594 236 H516 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="60" y="282" width="448" height="16" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="60" y="256" width="8" height="28" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<circle cx="130" cy="318" r="22" fill="#1e3a5f"/><circle cx="130" cy="318" r="8" fill="#94a3b8"/>
<circle cx="186" cy="318" r="22" fill="#1e3a5f"/><circle cx="186" cy="318" r="8" fill="#94a3b8"/>
<circle cx="552" cy="318" r="22" fill="#1e3a5f"/><circle cx="552" cy="318" r="8" fill="#94a3b8"/>
<rect x="74" y="178" width="34" height="104" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="85" y="164" width="12" height="16" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="91" y="230" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">염</text>
<text x="91" y="250" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">소</text>
<rect x="112" y="178" width="34" height="104" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="123" y="164" width="12" height="16" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="129" y="230" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">수</text>
<text x="129" y="250" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">소</text>
<rect x="170" y="178" width="34" height="104" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="181" y="164" width="12" height="16" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="187" y="230" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">질</text>
<text x="187" y="250" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">소</text>
<line x1="70" y1="206" x2="208" y2="206" stroke="#2563eb" stroke-width="4"/>
<line x1="70" y1="206" x2="64" y2="258" stroke="#2563eb" stroke-width="3"/>
<g transform="rotate(22 252 282)">
<rect x="235" y="178" width="34" height="104" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="246" y="164" width="12" height="16" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="252" y="222" font-size="13" font-weight="700" fill="#1e3a5f" text-anchor="middle">아</text>
<text x="252" y="238" font-size="13" font-weight="700" fill="#1e3a5f" text-anchor="middle">르</text>
<text x="252" y="254" font-size="13" font-weight="700" fill="#1e3a5f" text-anchor="middle">곤</text>
</g>
<rect x="300" y="248" width="80" height="34" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="380" y="259" width="12" height="12" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="340" y="271" font-size="14" font-weight="700" fill="#1e3a5f" text-anchor="middle">산소</text>
<rect x="408" y="248" width="80" height="34" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="396" y="259" width="12" height="12" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="448" y="271" font-size="14" font-weight="700" fill="#1e3a5f" text-anchor="middle">프로판</text>
<path d="M300 248 V244 H488 V248" fill="none" stroke="#2563eb" stroke-width="3"/>
</svg>`;

/** v08 산소 압축기·용기 집합 설비 */
const SCENE_OXYGEN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="624" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="none" stroke="#1e3a5f" stroke-width="2"/>
<rect x="34" y="214" width="156" height="116" rx="10" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="48" y="236" width="56" height="26" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="76" y="255" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">산소</text>
<circle cx="82" cy="296" r="18" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<path d="M68 286 L98 292 M68 306 L98 300" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="142" y="200" width="16" height="16" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<g transform="rotate(-40 172 172)">
<rect x="160" y="156" width="28" height="34" rx="4" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<rect x="170" y="146" width="8" height="12" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
</g>
<path d="M156 168 C 152 180, 150 190, 150 200" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 3" fill="none"/>
<rect x="210" y="250" width="12" height="80" rx="5" fill="#1e3a5f"/>
<rect x="226" y="250" width="12" height="80" rx="5" fill="#1e3a5f"/>
<rect x="206" y="170" width="36" height="84" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="224" cy="152" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M206 150 A18 18 0 0 1 242 150 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<path d="M210 186 L186 178" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<line x1="274" y1="136" x2="410" y2="136" stroke="#1e3a5f" stroke-width="6"/>
<rect x="282" y="176" width="32" height="154" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="324" y="176" width="32" height="154" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="366" y="176" width="32" height="154" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<g fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5">
<rect x="292" y="160" width="12" height="18"/><rect x="334" y="160" width="12" height="18"/><rect x="376" y="160" width="12" height="18"/>
</g>
<g stroke="#1e3a5f" stroke-width="2"><line x1="298" y1="160" x2="298" y2="136"/><line x1="340" y1="160" x2="340" y2="136"/><line x1="382" y1="160" x2="382" y2="136"/></g>
<ellipse cx="382" cy="150" rx="10" ry="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="432" y="250" width="12" height="80" rx="5" fill="#1e3a5f"/>
<rect x="448" y="250" width="12" height="80" rx="5" fill="#1e3a5f"/>
<rect x="428" y="170" width="36" height="84" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="446" cy="152" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M428 150 A18 18 0 0 1 464 150 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<path d="M432 186 L400 158" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<circle cx="396" cy="154" r="9" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<circle cx="393" cy="152" r="2.5" fill="#475569"/><circle cx="399" cy="157" r="2.5" fill="#475569"/><circle cx="397" cy="149" r="2" fill="#475569"/>
<path d="M394 164 q-2 6 0 8 q2 -2 0 -8" fill="#475569"/>
<rect x="590" y="214" width="26" height="116" rx="11" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<text x="603" y="262" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">산</text>
<text x="603" y="278" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">소</text>
<rect x="597" y="200" width="12" height="16" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="520" y="250" width="12" height="80" rx="5" fill="#1e3a5f"/>
<rect x="536" y="250" width="12" height="80" rx="5" fill="#1e3a5f"/>
<rect x="516" y="170" width="36" height="84" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="534" cy="152" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M516 150 A18 18 0 0 1 552 150 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<path d="M603 200 C 600 160, 580 150, 572 196" fill="none" stroke="#475569" stroke-width="4"/>
<path d="M548 202 L568 198" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<rect x="568" y="192" width="14" height="10" rx="2" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<path d="M566 194 C 556 186, 548 180, 540 176 M566 198 C 556 196, 548 196, 540 194 M566 202 C 558 208, 550 214, 542 218" stroke="#dbeafe" stroke-width="3" stroke-dasharray="6 3" fill="none"/>
</svg>`;

export const gasEngineerSet: WrittenSet = {
  slug: "가스기사",
  subject: "가스 실무",
  timeLimitSeconds: 10800,
  parts: [
    { id: "written", name: "필답형", seconds: 5400, points: 60 },
    { id: "video", name: "작업형", seconds: 5400, points: 40 },
  ],
  items: [
    // ───────────── 필답형 ─────────────
    {
      id: "ge-w01",
      part: "written",
      area: "냉동 사이클",
      points: 5,
      prompt:
        "냉동제조 시설의 증기압축 냉동기가 정상 운전 중이다. 증발기에서 18 kW의 열을 흡수하고 압축기 입력은 6.4 kW이며 다른 열손실은 무시한다. (1) 응축기 방열량(kW), (2) 냉동기의 성적계수 COP_R, (3) 같은 경계에서 응축기 방열을 목적으로 보는 히트펌프 성적계수 COP_HP를 구하시오. (4) 24시간 연속 운전할 때 응축기에서 버리는 열량(MJ)을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 응축기 방열량", answer: 24.4, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(2) COP_R", answer: 2.8125, tolerance: 0.01 },
        { kind: "number", label: "(3) COP_HP", answer: 3.8125, tolerance: 0.01 },
        { kind: "number", label: "(4) 24시간 방열량", answer: 2108.16, tolerance: 0.01, unit: "MJ" },
      ],
      showWork: true,
      explanation:
        "정상 운전의 에너지수지에서 응축기 방열 QH = QL + W = 18 + 6.4 = 24.4 kW이다. 냉동기의 목적은 저온측 흡열이므로 COP_R = QL/W = 18/6.4 ≈ 2.81, 히트펌프의 목적은 고온측 방열이므로 COP_HP = QH/W = 24.4/6.4 ≈ 3.81이며 COP_HP = COP_R + 1이 성립한다. 24시간 방열량은 24.4 kJ/s × 86,400 s = 2,108,160 kJ ≈ 2,108 MJ이다. kW는 열전달률(J/s), MJ는 누적 열량이므로 시간을 곱해 바꾼다. COP가 1보다 큰 것은 열을 이동시키기 때문이며 에너지 보존 위반이 아니다.",
      basis: "CORE 1-8(138: COPR=QL/Win, COPHP=QH/Win, QH=QL+Win, COPHP=COPR+1; 139: COP>1 보존 위반 아님); CORE 1-18(350, 356: 응축기 방열=흡열+입력); CORE 1-6(103: W=J/s, Q=Qdot×시간)",
    },
    {
      id: "ge-w02",
      part: "written",
      area: "연소 설계",
      points: 5,
      prompt:
        "공업용 가열로에서 프로판을 기준상태 체적유량 20 m³/h로 완전연소시킨다. 이 문제에서 프로판의 저위발열량은 같은 기준상태로 90 MJ/m³, 연소실 체적은 2.5 m³로 한다. (1) 연료 열입력(kW), (2) 체적연소부하(kW/m³)를 구하시오. (3) 공기 중 산소 21 vol%, 공기비 1.25일 때 실제 공기량(m³/h)을 구하시오(같은 상태의 이상기체로 본다). (4) 유효전달효율 0.85로 열을 균일하게 받는 전열면적이 10 m²일 때 평균 면적열부하(kW/m²)를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 연료 열입력", answer: 500, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(2) 체적연소부하", answer: 200, tolerance: 0.01, unit: "kW/m³" },
        { kind: "number", label: "(3) 실제 공기량", answer: 595.2381, tolerance: 0.01, unit: "m³/h" },
        { kind: "number", label: "(4) 평균 면적열부하", answer: 42.5, tolerance: 0.01, unit: "kW/m²" },
      ],
      showWork: true,
      explanation:
        "열입력은 QN × HN = 20 × 90 = 1,800 MJ/h이고 1 kW = 3.6 MJ/h이므로 500 kW이다. 체적연소부하는 500/2.5 = 200 kW/m³이다. C₃H₈ + 5O₂ → 3CO₂ + 4H₂O이므로 이론공기는 20 × 5/0.21 ≈ 476.19 m³/h이고, 공기비 1.25를 곱하면 약 595.24 m³/h이다. 유효열 500 × 0.85 = 425 kW를 10 m²로 나누면 면적열부하는 42.5 kW/m²이다. 체적부하와 면적부하는 기준이 다르므로 바꾸어 쓰지 않으며, 공기량이 맞아도 혼합·체류시간·화염 안정이 보장되는 것은 아니다.",
      basis: "CORE 1-39(804: Q̇in=QN·HN; 805: qV=Q̇in/Vc, qA=Q̇/A; 811-812 자체 예); CORE 1-9(157: C₃H₈+5O₂→3CO₂+4H₂O; 158: A₀=O₂/0.21, λ=A/A₀). 발열량 90 MJ/m³은 문제 가정값",
    },
    {
      id: "ge-w03",
      part: "written",
      area: "폭발 영향",
      points: 5,
      prompt:
        "가연성 증기운의 최악상황 영향을 한 미국 EPA 안내의 근사식 D = 0.0037 × [Q × (H/H_TNT)]^(1/3)으로 검토한다(D: 1 psi 과압 지점까지의 거리 mi, Q: 가연물 양 lb, H/H_TNT: 같은 단위의 연소열 비). (1) Q = 2,700 lb, H/H_TNT = 10일 때 D를 구하시오. (2) 다른 조건이 같고 Q만 27배가 되면 D는 몇 mi인지 구하시오. (3) 이 식의 계수 0.0037에 이미 포함된 폭풍 전환율 가정(%)을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 거리 D", answer: 0.111, tolerance: 0.01, unit: "mi" },
        { kind: "number", label: "(2) Q가 27배일 때 D", answer: 0.333, tolerance: 0.01, unit: "mi" },
        { kind: "number", label: "(3) 포함된 전환율", answer: 10, abs: 0, unit: "%" },
      ],
      showWork: true,
      explanation:
        "D = 0.0037 × (2,700 × 10)^(1/3) = 0.0037 × 27,000^(1/3) = 0.0037 × 30 = 0.111 mi이다. 거리는 양의 세제곱근에 비례하므로 양이 27배이면 거리는 3배인 0.333 mi이다. 질량 2배가 거리 2배를 뜻하지 않는다. 이 계수에는 10 % 전환 가정이 들어 있으므로 전환율을 다시 곱하면 중복 적용이 된다. 계산 거리는 결과(영향) 정보로 사고 빈도와 별개이며, 국내 법정 이격거리나 대피 경계로 그대로 쓰지 않는다.",
      basis: "CORE 1-40(826: D(mi)=0.0037[Q(lb)×H/HTNT]^(1/3), 10% 전환 가정 포함; 827: 세제곱근 관계; 828: 국내 법정 이격거리 아님; 832: 전환율 중복 적용 주의)",
    },
    {
      id: "ge-w04",
      part: "written",
      area: "압축성 유동",
      points: 5,
      prompt:
        "이상기체(γ = 1.4, Rs = 287 J/(kg·K))가 정체압력 600 kPa(abs), 정체온도 300 K인 큰 용기에서 수축 노즐을 통해 단열·가역으로 분출한다. 배압은 100 kPa(abs)이다. (1) 목에서 M = 1이 되는 임계압력(kPa, abs)을 구하시오. (2) 그때 목의 온도(K)와 (3) 목의 유속(m/s)을 구하시오. (4) 배압을 더 낮추어도 같은 목의 질량유량이 더 늘지 않는 이 상태를 무엇이라 하는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 임계압력", answer: 316.97, tolerance: 0.01, unit: "kPa(abs)" },
        { kind: "number", label: "(2) 목의 온도", answer: 250, tolerance: 0.01, unit: "K" },
        { kind: "number", label: "(3) 목의 유속", answer: 316.94, tolerance: 0.01, unit: "m/s" },
        { kind: "text", label: "(4) 상태 이름", accept: ["초킹", "쵸킹", "choking", "choked", "choke", "초크", "초크유동", "질식", "질식유동", "임계유동", "초킹현상"] },
      ],
      showWork: true,
      explanation:
        "임계 정압비는 p*/p₀ = (2/(γ+1))^(γ/(γ−1)) = (2/2.4)^3.5 ≈ 0.5283이므로 p* ≈ 600 × 0.5283 ≈ 317.0 kPa(abs)이다. 배압 100 kPa가 이보다 낮으므로 목은 M = 1이다. T₀/T = 1 + (γ−1)M²/2 = 1.2에서 T* = 250 K이고, 목 유속은 그 온도의 음속 a = √(γRsT) = √(1.4 × 287 × 250) ≈ 316.9 m/s이다. 이 상태가 초킹이며 배압을 더 낮춰도 질량유량은 늘지 않는다. 이상 노즐 모형의 계산이며 배관 마찰·방출계수·안전밸브 인증 조건은 따로 본다.",
      basis: "CORE 1-38(782: a=√(γRsT), M=v/a; 784: T₀/T=1+(γ−1)M²/2, p*/p₀=(2/(γ+1))^(γ/(γ−1)); 785: 초킹; 790: γ=1.4 임계 정압비 0.5283)",
    },
    {
      id: "ge-w05",
      part: "written",
      area: "가스 품질·열량",
      points: 5,
      prompt:
        "연소식 열량계 학습 모형에서 기준상태(0 ℃·101.3 kPa)로 환산한 도시가스 0.0036 m³를 완전연소시켜 물 3 kg의 온도를 12 K 올렸다. 물의 비열은 4.19 kJ/(kg·K)로 하고 열손실·장치 축열은 무시하며, 생성 수증기의 응축열까지 회수한 측정이므로 이 값을 총발열량으로 쓴다. (1) 가스가 준 열량(kJ), (2) 체적당 총발열량(MJ/m³)을 구하시오. (3) 가스의 공기 대비 비중이 0.60일 때 웨버지수(MJ/m³)를 구하고, (4) 자동차 연료용이 아닌 도시가스의 웨버지수 기준 범위에 드는지 판정하시오.",
      blanks: [
        { kind: "number", label: "(1) 열량", answer: 150.84, tolerance: 0.01, unit: "kJ" },
        { kind: "number", label: "(2) 총발열량", answer: 41.9, tolerance: 0.01, unit: "MJ/m³" },
        { kind: "number", label: "(3) 웨버지수", answer: 54.0927, tolerance: 0.01, unit: "MJ/m³" },
        { kind: "text", label: "(4) 판정", accept: ["적합", "적합하다", "범위안", "범위내", "기준범위안", "기준이내", "만족", "합격", "든다", "들어간다"] },
      ],
      showWork: true,
      explanation:
        "Q = mcΔT = 3 × 4.19 × 12 = 150.84 kJ이고, 체적발열량은 150.84 kJ ÷ 0.0036 m³ = 41,900 kJ/m³ = 41.9 MJ/m³이다. 웨버지수는 WI = 총발열량/√비중 = 41.9/√0.60 ≈ 54.09 MJ/m³이다. 기준상태 체적 기준 51.50~56.52 MJ/m³ 범위에 들므로 적합이다. 웨버지수는 연소기에서 같은 노즐을 통한 열입력의 호환성을 나타내는 지수로 단위 체적당 열량과 같은 값이 아니다. 실제 열량계는 열손실·유량·수분 응축과 기준상태를 보정한다.",
      basis: "CORE 1-15(288: 이상 열수지 Q=mwcwΔTw, 체적발열량 Q/V; 293 자체 예); CORE 1-9(160: 고위발열량은 응축잠열 포함); CORE 1-27(553: 0℃·101.3 kPa 기준, Wobbe 51.50–56.52 MJ/m³, 자동차 연료용 제외, 열량과 연소성 지수 구별). WI=총발열량/√비중은 웨버지수의 표준 정의",
    },
    {
      id: "ge-w06",
      part: "written",
      area: "수소 품질",
      points: 5,
      prompt:
        "연료전지용(가정용 연료전지용 제외) 수소를 분석한 결과 순도 99.985 몰%, 일산화탄소 0.35 μmol/mol, 수분 3 μmol/mol이었다. 고압가스 품질 고시의 기준을 적용한다. (1) 순도 기준(몰% 이상)과 (2) 일산화탄소 기준(μmol/mol 이하)을 쓰시오. (3) 이 분석 결과의 판정(적합 또는 부적합)을 쓰시오. (4) 순도 99.985 몰%일 때 수소 외 성분의 총량을 μmol/mol로 환산하시오.",
      blanks: [
        { kind: "number", label: "(1) 순도 기준", answer: 99.97, abs: 0, unit: "몰% 이상" },
        { kind: "number", label: "(2) 일산화탄소 기준", answer: 0.2, abs: 0, unit: "μmol/mol 이하" },
        { kind: "text", label: "(3) 판정", accept: ["부적합", "부적합하다", "불합격", "부적격", "기준초과", "부적합(CO초과)"] },
        { kind: "number", label: "(4) 수소 외 성분 총량", answer: 150, tolerance: 0.01, unit: "μmol/mol" },
      ],
      showWork: true,
      explanation:
        "연료전지용 수소는 순도 99.97 몰% 이상이며 가정용 연료전지용은 99.9 몰% 이상으로 따로 정한다. 미량 불순물은 별도로 관리해 수분 5 μmol/mol 이하, 일산화탄소 0.2 μmol/mol 이하 등이다. 순도와 수분은 기준을 만족하지만 CO 0.35 μmol/mol이 상한을 넘으므로 부적합이다. 총순도만으로 합격을 판정하지 않는다. 몰%와 μmol/mol은 같은 몰분율이며 1 몰% = 10,000 μmol/mol이므로 불순물 100 − 99.985 = 0.015 몰%는 150 μmol/mol이다.",
      basis: "CORE 1-28(579: 연료전지용 수소 99.97몰% 이상, 가정용 99.9몰%, 수분 5 μmol/mol, CO 0.2 μmol/mol, 총순도만으로 판정 금지; 580: 몰%와 μmol/mol 배율)",
    },
    {
      id: "ge-w07",
      part: "written",
      area: "액면·습도 계측",
      points: 5,
      prompt:
        "밀폐된 저장탱크의 바닥과 액면 위 기상부를 차압계로 연결해 액면을 측정한다(상부 기체압은 차압에서 상쇄되고 연결관의 추가 수두는 없다). 차압은 19.6 kPa, g = 9.8 m/s²이다. (1) 액 밀도를 500 kg/m³로 설정한 계기의 액면 높이 지시값(m)을 구하시오. (2) 실제 액 밀도가 560 kg/m³일 때 실제 액면 높이(m)를 구하시오. (3) 오차를 '지시값 − 참조값'으로 정의할 때 오차(m)를 구하시오. (4) 같은 온도에서 수증기 분압 1.2 kPa, 포화수증기압 3.0 kPa인 공기의 상대습도(%)를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 지시 높이", answer: 4, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(2) 실제 높이", answer: 3.5714, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(3) 오차", answer: 0.4286, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(4) 상대습도", answer: 40, tolerance: 0.01, unit: "%" },
      ],
      showWork: true,
      explanation:
        "정수압 ΔP = ρgh에서 h = ΔP/(ρg)이다. 설정 밀도로는 19,600/(500 × 9.8) = 4.0 m, 실제 밀도로는 19,600/(560 × 9.8) ≈ 3.571 m이다. 오차 = 4.0 − 3.571 ≈ +0.429 m로 계기가 높게 지시하며 보정값은 반대 부호인 약 −0.429 m이다. 밀도와 온도가 바뀌면 같은 차압의 환산 높이도 달라지므로 밀도 보상을 확인한다. 상대습도는 같은 온도에서 수증기 분압/포화수증기압 × 100 = 1.2/3.0 × 100 = 40 %이다.",
      basis: "CORE 1-15(282: ΔP=ρgh, 밀도·상부압 보상; 283: RH=분압/포화수증기압×100; 286: 밀폐 탱크 상부압 구분); CORE 1-13(246: 오차=지시−참조, 보정은 반대 부호)",
    },
    {
      id: "ge-w08",
      part: "written",
      area: "위험성평가",
      points: 5,
      prompt:
        "가스 공급 설비의 위험성평가이다. 정상사상은 '원인 A 또는 원인 B가 일어나고, 동시에 원인 C도 일어날 때' 발생하며 A·B·C는 서로 독립이다. P(A) = 0.1, P(B) = 0.2, P(C) = 0.05이다. (1) A 또는 B가 일어날 확률, (2) 정상사상 발생 확률을 구하시오. (3) 다른 분석에서 누출 초기사건 빈도가 0.5 /년이고 검지·차단 실패 확률 0.1, 차단 실패 뒤 점화 확률 0.2일 때 '차단 실패 → 점화' 분기의 빈도(/년)를 구하시오. (4) (3)처럼 초기사건에서 출발해 방호의 성공·실패에 따라 결과를 펼쳐 가는 기법의 영문 약칭을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) A 또는 B의 확률", answer: 0.28, tolerance: 0.01 },
        { kind: "number", label: "(2) 정상사상 확률", answer: 0.014, tolerance: 0.01 },
        { kind: "number", label: "(3) 점화 분기 빈도", answer: 0.01, tolerance: 0.01, unit: "/년" },
        { kind: "text", label: "(4) 기법 약칭", accept: ["ETA", "사건수분석", "사건수분석법", "EventTreeAnalysis", "사상수분석"] },
      ],
      showWork: true,
      explanation:
        "OR 조건은 P(A∪B) = 0.1 + 0.2 − 0.1 × 0.2 = 0.28이다. 이것과 C가 함께 필요하므로 AND 조건으로 곱해 0.28 × 0.05 = 0.014이다. 세 확률을 모두 곱하거나 더하지 않도록 게이트 구조를 먼저 정리한다. 사건수 분석(ETA)의 분기 빈도는 초기사건 빈도 × 각 분기의 조건부 확률이므로 0.5 × 0.1 × 0.2 = 0.01 /년이다. FTA는 정상사상에서 원인으로 내려가는 연역적 기법이다. 공통원인으로 함께 실패하는 경우에는 독립 곱셈을 그대로 쓰지 않는다.",
      basis: "CORE 1-32(666: FTA 정상사상→원인, ETA 초기사건→결과; 667: AND P(A)P(B), OR P(A)+P(B)−P(A∩B), 공통원인 주의; 673: ETA 분기 빈도=초기 빈도×조건부 확률)",
    },
    {
      id: "ge-w09",
      part: "written",
      area: "가스 법령",
      points: 4,
      prompt:
        "가스 관계 법령의 시설 기준에 관한 빈칸을 채우시오. 고압가스 특정제조의 지상 산소 처리·저장설비에서 처리·저장능력 1만 이하 구간(압축가스는 m³, 액화가스는 kg)의 보호시설 거리는 제1종 보호시설 (1) m, 제2종 보호시설 (2) m이다. LPG 일반집단공급에 소형저장탱크를 쓰는 경우 같은 장소에 설치하는 수는 (3)기 이하, 충전질량 합계는 (4) t 미만이다. 수소연료사용시설은 시작·종료 때의 점검과 별도로 하루 (5)회 이상 작동 점검을 한다.",
      blanks: [
        { kind: "number", label: "(1) 제1종 보호시설 거리", answer: 12, abs: 0, unit: "m" },
        { kind: "number", label: "(2) 제2종 보호시설 거리", answer: 8, abs: 0, unit: "m" },
        { kind: "number", label: "(3) 소형저장탱크 수", answer: 6, abs: 0, unit: "기 이하" },
        { kind: "number", label: "(4) 충전질량 합계", answer: 5, abs: 0, unit: "t 미만" },
        { kind: "number", label: "(5) 작동 점검 횟수", answer: 1, abs: 0, unit: "회 이상/일" },
      ],
      explanation:
        "별표4의 지상 산소 처리·저장설비 표에서 1만 이하 구간은 제1종 보호시설 12 m, 제2종 보호시설 8 m이다. 같은 표 안에서도 가연성·독성가스는 구간 값이 다르므로 산소의 숫자를 공통 안전거리로 쓰지 않으며, 사업소 내 보호시설·지하 설치 등 조정 조건도 함께 읽는다. 일반집단공급의 소형저장탱크는 같은 장소에 6기 이하, 충전질량 합계 5 t 미만이며 수평한 지상 등 적합한 위치와 차량충돌 방지 조치도 확인한다. 수소연료사용시설은 시작·종료 때 점검과 하루 1회 이상 작동 점검을 하고 이상이 있으면 보수한다.",
      basis: "CORE 1-25(504: 별표4 지상 산소 처리·저장설비 1만 이하 구간 제1종 12 m·제2종 8 m); CORE 1-26(531: 소형저장탱크 6기 이하, 충전질량 합계 5 t 미만, 차량충돌 방지); CORE 1-28(585: 시작·종료 점검, 하루1회 이상 작동 점검)",
    },
    {
      id: "ge-w10",
      part: "written",
      area: "저온 저장",
      points: 5,
      prompt:
        "저온 액화가스 저장탱크의 단열층을 정상 1차원 평판으로 근사한다. 열전도율 k = 0.025 W/(m·K), 전열면적 400 m², 단열 두께 0.3 m, 외기와 액의 온도차 180 K이다. (1) 열 유입률(kW)을 구하시오. (2) 하루(24 h) 동안 들어오는 열량(MJ)을 구하시오. (3) 들어온 열이 모두 액의 기화에 쓰이고 그 상태의 잠열을 500 kJ/kg로 가정할 때 하루 증발가스(BOG) 발생량(kg)을 구하시오. (4) 다른 조건이 같고 단열 두께만 0.45 m로 늘리면 열 유입률(kW)은 얼마인지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 열 유입률", answer: 6, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(2) 하루 열량", answer: 518.4, tolerance: 0.01, unit: "MJ" },
        { kind: "number", label: "(3) 하루 BOG", answer: 1036.8, tolerance: 0.01, unit: "kg" },
        { kind: "number", label: "(4) 두께 0.45 m일 때", answer: 4, tolerance: 0.01, unit: "kW" },
      ],
      showWork: true,
      explanation:
        "평판 전도식 Q̇ = kAΔT/L = 0.025 × 400 × 180/0.3 = 6,000 W = 6 kW이다. 하루 열량은 6 kJ/s × 86,400 s = 518,400 kJ = 518.4 MJ이고, 잠열 500 kJ/kg으로 나누면 BOG는 1,036.8 kg/일이다. 열 유입률은 두께에 반비례하므로 0.45 m에서는 6 × 0.3/0.45 = 4 kW이다. 실제 탱크는 곡면·열교·지지부·배관 관통부와 단열재의 습윤·진공 상태에 따라 열 유입이 달라지므로 두께만으로 성능을 단정하지 않는다. 열 유입으로 생긴 BOG는 처리와 압력 관리가 필요하다.",
      basis: "CORE 1-6(100: Qdot=kA(Th−Tc)/L; 103: Q=Qdot×시간, 다층 단열·열교; 106 자체 예); CORE 1-4(67: Q=mL); CORE 1-19(370: 열 유입→기화, BOG·압력 관리). 잠열 500 kJ/kg은 문제 가정값",
    },
    {
      id: "ge-w11",
      part: "written",
      area: "기체 상태량",
      points: 4,
      prompt:
        "현지 대기압이 100 kPa인 곳에서 용기의 압력계가 400 kPa(게이지압)를 가리키고, 용기 안 기체는 2 m³, 27 ℃이다. (1) 이 기체의 절대압(kPa)을 구하시오. (2) 같은 곳의 다른 계기가 진공도 27 kPa를 가리킬 때 그 절대압(kPa)을 구하시오. (3) 이 기체를 같은 양 그대로 250 kPa(abs), 57 ℃ 상태로 옮겼을 때 이상기체로 본 부피(m³)를 구하시오. (4) 같은 변화에서 처음 상태의 압축계수를 0.92, 나중 상태를 0.98로 따로 가정하면 부피(m³)는 얼마인지 구하시오(학습용 가정값이다).",
      blanks: [
        { kind: "number", label: "(1) 절대압", answer: 500, tolerance: 0.01, unit: "kPa(abs)" },
        { kind: "number", label: "(2) 진공 계기의 절대압", answer: 73, tolerance: 0.01, unit: "kPa(abs)" },
        { kind: "number", label: "(3) 이상기체 부피", answer: 4.3998, tolerance: 0.01, unit: "m³" },
        { kind: "number", label: "(4) 압축계수 반영 부피", answer: 4.6867, tolerance: 0.01, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "절대압은 Pabs = Pg + Patm = 400 + 100 = 500 kPa이고, 진공도로 주어지면 Pabs = Patm − 진공도 = 100 − 27 = 73 kPa이다. 기체식에는 절대압과 절대온도를 넣는다. T₁ = 27 + 273.15 = 300.15 K, T₂ = 57 + 273.15 = 330.15 K이므로 V₂ = V₁(P₁/P₂)(T₂/T₁) = 2 × (500/250) × (330.15/300.15) ≈ 4.40 m³이다. 게이지압 400을 그대로 넣거나 온도를 ℃의 비로 계산하면 틀린 값이 된다. 실제기체 환산은 Z₂/Z₁을 곱해 4.40 × 0.98/0.92 ≈ 4.69 m³이다. 여기의 Z는 특정 가스의 물성값이 아닌 가정값이며, 응축·누출·반응이 있으면 단순 환산을 다시 검토한다.",
      basis: "CORE 1-1(12: Pabs=Pg+Patm, Pabs=Patm−진공도; 13: T(K)=t+273.15, 기체식은 K; 16 자체 예); CORE 1-2(30: P₁V₁/T₁=P₂V₂/T₂; 32: V₂=V₁(P₁/P₂)(T₂/T₁)(Z₂/Z₁), 응축·반응 재검토). Z 값은 문제 가정값",
    },
    {
      id: "ge-w12",
      part: "written",
      area: "기체 상태량",
      points: 4,
      prompt:
        "서로 반응하지 않는 두 성분의 이상기체 혼합물이다. 성분 A(몰질량 16 kg/kmol)의 몰분율은 0.7, 성분 B(몰질량 44 kg/kmol)의 몰분율은 0.3이고, 총압은 400 kPa(abs), 온도는 300 K이다. (1) 평균 몰질량(kg/kmol), (2) 성분 B의 분압(kPa)을 구하시오. (3) 공기의 몰질량을 29 kg/kmol로 할 때 같은 기준상태에서 공기에 대한 이 혼합물의 비중을 구하시오. (4) 보편기체상수 Ru = 8.314 kJ/(kmol·K), 압축계수 1로 놓고 이 상태의 밀도(kg/m³)를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 평균 몰질량", answer: 24.4, tolerance: 0.01, unit: "kg/kmol" },
        { kind: "number", label: "(2) 성분 B의 분압", answer: 120, tolerance: 0.01, unit: "kPa" },
        { kind: "number", label: "(3) 공기 기준 비중", answer: 0.8414, tolerance: 0.01 },
        { kind: "number", label: "(4) 밀도", answer: 3.9131, tolerance: 0.01, unit: "kg/m³" },
      ],
      showWork: true,
      explanation:
        "평균 몰질량은 Mmix = ΣyiMi = 0.7 × 16 + 0.3 × 44 = 11.2 + 13.2 = 24.4 kg/kmol이다. 반응하지 않는 이상기체 혼합물에서 분압은 pi = yiP이므로 B는 0.3 × 400 = 120 kPa(A는 280 kPa)이다. 이상기체 근사의 공기 기준 비중은 Mgas/Mair = 24.4/29 ≈ 0.841로 무차원이다. 밀도는 ρ = PM/(ZRuT) = 400 × 24.4/(1 × 8.314 × 300) ≈ 3.91 kg/m³이며, 압력은 절대압, 온도는 K로 넣는다. 몰분율을 질량분율로 바꾸어 쓰지 않으며, 질량분율이 주어지면 1/Mmix = Σ(wi/Mi)로 계산한다.",
      basis: "CORE 1-3(47: yi=ni/Σni, pi=yiP, 몰분율과 질량분율 구별; 48: Mmix=ΣyiMi, 1/Mmix=Σ(wi/Mi); 49: ρ=PM/(ZRuT), 공기 기준 비중=Mgas/Mair). Ru 8.314·공기 29 kg/kmol은 문제 제시값",
    },
    {
      id: "ge-w13",
      part: "written",
      area: "열역학 과정",
      points: 5,
      prompt:
        "(1) 닫힌계가 열 80 kJ를 받는 동안 외부가 이 계에 압축 일 30 kJ를 했다. 운동·위치에너지 변화를 무시할 때 내부에너지 변화(kJ)를 구하시오. (2) 이상기체 100 kPa(abs), 2 m³를 같은 양 그대로 500 kPa(abs)까지 등온 압축할 때 나중 부피(m³)와 (3) 가역 등온 압축에 필요한 일의 크기(kJ)를 구하시오. (4) 같은 압축비를 가역 단열(등엔트로피), 비열 일정, k = 1.4, 처음 온도 300 K로 압축하면 나중 온도(K)는 얼마인지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 내부에너지 변화", answer: 110, tolerance: 0.01, unit: "kJ" },
        { kind: "number", label: "(2) 등온 압축 후 부피", answer: 0.4, tolerance: 0.01, unit: "m³" },
        { kind: "number", label: "(3) 등온 압축 일", answer: 321.89, tolerance: 0.01, unit: "kJ" },
        { kind: "number", label: "(4) 단열 압축 후 온도", answer: 475.15, tolerance: 0.01, unit: "K" },
      ],
      showWork: true,
      explanation:
        "유입 열을 양, 계가 한 일 Wout을 양으로 두면 ΔU = Q − Wout이다. 외부가 계에 일을 했으므로 Wout = −30 kJ이고 ΔU = 80 − (−30) = 110 kJ이다. 등온이면 PV가 일정해 V₂ = 100 × 2/500 = 0.4 m³이고, 가역 등온 압축 일의 크기는 mRsT ln(P₂/P₁) = P₁V₁ ln(P₂/P₁) = 200 × ln5 ≈ 321.9 kJ이다. 가역 단열 이상기체·비열 일정 조건에서는 T₂ = T₁(P₂/P₁)^((k−1)/k) = 300 × 5^(0.4/1.4) ≈ 475.1 K이다. 같은 압축비라도 단열 압축은 온도가 크게 오르므로 다단 압축과 중간냉각을 검토하는 이유가 된다. 단열이라는 말만으로 PV^k 관계를 쓰지 않으며, 이 온도는 실제 설비의 토출온도 제한값이 아니다.",
      basis: "CORE 1-5(83: ΔU=Q−Wout, 외부가 일하면 Wout 음수); CORE 1-7(119: 등온 PV 일정, 가역 등온 압축 일 mRsT ln(P₂/P₁), 절대압 비; 120: 가역 단열 T₂/T₁=(P₂/P₁)^((k−1)/k); 121: 압축 중 냉각·다단 중간냉각)",
    },
    {
      id: "ge-w14",
      part: "written",
      area: "연소 설계",
      points: 4,
      prompt:
        "가스 연소기의 화염 안정에 관한 물음이다. (1) 연료와 산화제를 미리 섞은 혼합물을 태우는 연소 형태를 쓰시오. (2) 예혼합 화염이 상류의 혼합부(혼합관 안쪽)로 진행하는 현상, (3) 화염의 뿌리가 버너 출구에서 떠서 떨어지는 현상, (4) 화염이 완전히 꺼지는 현상을 각각 쓰시오. (5) 단순한 대기식 예혼합 버너 모형에서 혼합물의 유출 속도와 연소(화염전파) 속도의 관계로 (2)와 (3)이 생기는 경향을 설명하시오.",
      blanks: [
        { kind: "text", label: "(1) 연소 형태", accept: ["예혼합연소", "예혼합", "예혼합식연소", "premixedcombustion", "premixed"] },
        { kind: "text", label: "(2) 상류로 진행", accept: ["역화", "플래시백", "flashback", "역화현상", "백파이어"] },
        { kind: "text", label: "(3) 출구에서 떨어짐", accept: ["리프팅", "선화", "lifting", "리프트", "리프팅현상", "선화현상"] },
        { kind: "text", label: "(4) 완전히 꺼짐", accept: ["블로오프", "블로우오프", "blowoff", "블로오프현상", "블로우오프현상"] },
        { kind: "self", label: "(5) 속도 관계", model: "혼합물 유출 속도가 연소 속도보다 지나치게 빠르면 화염이 출구에 붙어 있기 어려워 리프팅이 생길 수 있고, 유출이 지나치게 느리면 화염이 혼합부로 들어가 역화가 생길 수 있다. 이는 미연 혼합물 기준의 개념 모형이며 실제 안정은 유속 분포·벽면·온도·조성·형상의 영향을 함께 받는다" },
      ],
      explanation:
        "예혼합 연소는 미리 섞인 혼합물을, 확산 연소는 연료와 산화제가 접촉·혼합하면서 반응한다. 예혼합 화염이 상류 혼합부로 들어가면 역화, 출구에서 떠서 떨어지면 리프팅이며 완전히 꺼지는 블로오프와 구별한다. 연소속도(화염전파속도)는 아직 타지 않은 혼합물에 대한 화염의 이동으로, 배관의 가스 평균유속이나 화염온도와 같은 양이 아니다. 유출이 연소보다 지나치게 빠르면 리프팅, 지나치게 느리면 역화로 이어질 수 있지만 이 단일 속도 비교는 개념 모형이며 현장 조정값을 정하지 않는다. 화염 소실·역화는 미연가스 누출과 CO로 이어질 수 있으므로 화염 감시·안전차단 기능을 확인하고 안전장치를 우회하지 않는다.",
      basis: "CORE 1-10(176: 예혼합·확산 연소; 177: 연소속도≠가스 평균유속; 178: 역화·리프팅·블로오프 구별; 179: 화염 소실·역화 → 누출·CO, 우회 금지; 180: 유출 빠르면 리프팅, 느리면 혼합부로 진입, 개념 모형)",
    },
    {
      id: "ge-w15",
      part: "written",
      area: "유량·계량",
      points: 4,
      prompt:
        "(1) 같은 오리피스·같은 유체 밀도·같은 계수 조건에서 차압이 최대 차압의 36 %일 때, 최대유량 200 m³/h 기준으로 유량(m³/h)을 구하시오. (2) 차압 변환기의 선형 4–20 mA 신호가 0–100 kPa를 뜻할 때 16 mA는 몇 kPa인지 구하시오. (3) 막으로 구분한 계량실에 가스를 번갈아 채우고 비우는 운동을 링크·계수기로 전달하는 가스미터의 형식을 쓰시오. (4) 학습용으로 가정한 미터의 유량범위가 0.25–16 m³/h이고 실제 부하는 최대 12 m³/h이지만 0.15 m³/h의 작은 부하가 오래 지속된다. 알맞은 판단을 고르시오.",
      blanks: [
        { kind: "number", label: "(1) 유량", answer: 120, tolerance: 0.01, unit: "m³/h" },
        { kind: "number", label: "(2) 16 mA의 차압", answer: 75, tolerance: 0.01, unit: "kPa" },
        { kind: "text", label: "(3) 가스미터 형식", accept: ["막식", "막식가스미터", "막식미터", "다이어프램식", "다이어프램식가스미터", "격막식"] },
        {
          kind: "choice",
          label: "(4) 판단",
          options: [
            "최대 부하가 Qmax 이내이므로 계량 범위 확인은 끝났다",
            "지속되는 작은 부하가 Qmin보다 작아 계량 범위를 벗어나므로 다시 검토한다",
            "큰 계량기를 고를수록 작은 부하도 정확히 계량된다",
          ],
          answer: [1],
        },
      ],
      showWork: true,
      explanation:
        "차압식은 같은 장치·밀도·계수 조건에서 Q ∝ √ΔP이므로 √0.36 = 0.6, 200 × 0.6 = 120 m³/h이다. 차압 36 %를 유량 36 %로 읽지 않는다. 선형 신호는 (16 − 4)/(20 − 4) × 100 = 75 kPa이며, 이미 유량으로 변환된 신호에 제곱근을 다시 취하지 않는다. 막식은 막으로 구분한 계량실을 번갈아 채우고 비우는 용적식이고, 회전식 용적미터는 로터가 일정 체적을 옮기는 횟수를, 터빈식은 날개 회전속도를 이용하므로 원리가 다르다. 최대 부하가 Qmax 안이어도 지속되는 작은 부하가 Qmin보다 작으면 계량범위를 벗어나며, 큰 미터만 고르면 작은 부하를 놓칠 수 있다. 실제 선정은 압력손실·가스 적합성·설치 조건과 상태보정도 함께 본다.",
      basis: "CORE 1-14(262: Q∝√ΔP; 263: 제곱근 연산 한 번, 신호 직선 변환 구별; 265: 막식·회전식·터빈식 원리; 266: Qmax 이내·Qmin 이상, 큰 계량기의 작은 부하 누락; 268-270 자체 예). 미터 범위는 문제 가정값",
    },
    {
      id: "ge-w16",
      part: "written",
      area: "압축기·펌프",
      points: 4,
      prompt:
        "(1) 대기압 100 kPa인 곳에서 흡입 0 kPa(게이지압)의 기체를 최종 2,600 kPa(게이지압)까지 3단으로 압축한다. 이상기체·완전 중간냉각·같은 단 효율·압력손실 무시 조건에서 각 단 압축비를 같게 둘 때 단계 압축비를 구하시오. (2) 이때 2단 토출압력(kPa, abs)을 구하시오. (3) 물(ρ = 1,000 kg/m³)을 Q = 0.02 m³/s, 양정 H = 25 m로 보내는 펌프의 수력동력(kW)을 구하시오(g = 9.8 m/s²). (4) 펌프 효율 0.70일 때 축동력(kW)을 구하시오. (5) 펌프 흡입 쪽 국부 압력이 액체의 증기압 아래로 내려가 기포가 생기고 무너지는 현상을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 단계 압축비", answer: 3, tolerance: 0.01 },
        { kind: "number", label: "(2) 2단 토출압력", answer: 900, tolerance: 0.01, unit: "kPa(abs)" },
        { kind: "number", label: "(3) 수력동력", answer: 4.9, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(4) 축동력", answer: 7, tolerance: 0.01, unit: "kW" },
        { kind: "text", label: "(5) 현상", accept: ["캐비테이션", "공동현상", "cavitation", "공동", "캐비테이션현상", "케비테이션"] },
      ],
      showWork: true,
      explanation:
        "압축비에는 절대압을 쓴다. 흡입 100 kPa(abs), 최종 2,600 + 100 = 2,700 kPa(abs)이므로 총 압축비 27, 3단 같은 단계비는 27^(1/3) = 3이다. 중간압력은 1단 토출 300, 2단 토출 900 kPa(abs)이다. 게이지압 비로 계산하면 틀린다. 이 분배는 단순 조건의 학습 모형이며 실제 최적 분배는 조건에 따라 달라진다. 수력동력은 ρgQH = 1,000 × 9.8 × 0.02 × 25 = 4,900 W = 4.9 kW이고 축동력은 4.9/0.70 = 7.0 kW이다. 캐비테이션은 국부 압력이 증기압 아래로 내려가 생기므로 가용 NPSH와 필요 NPSH를 비교하며, 기체 압축기의 액 유입과는 원인이 다르다.",
      basis: "CORE 1-17(328: 다단·중간냉각, 단순 조건에서 같은 단계비; 329: 수력동력 ρgQH, 축동력=÷η, 캐비테이션·NPSH; 330: 압축기 액 유입과 펌프 기화 구별; 334 자체 예: 단계비는 절대압); CORE 1-1(12: Pabs=Pg+Patm)",
    },
    {
      id: "ge-w17",
      part: "written",
      area: "압력 조정·보호",
      points: 4,
      prompt:
        "(1) 직동식 감압 조정기가 유로를 조절할 때 서로 균형을 이루는 두 가지 힘(또는 그 힘을 내는 요소)을 쓰시오. (2) 일반도시가스 정압기의 분해점검이나 고장에 대비해 자동으로 기능이 전환되도록 함께 갖추는 설비를 쓰시오. (3) 감압 조정기의 정상 감압 기능과 과압 보호장치의 기능이 어떻게 다른지 설명하고, 감지 배관 막힘이 왜 문제가 되는지 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 균형을 이루는 두 가지",
          count: 2,
          options: [
            ["스프링", "스프링힘", "스프링하중", "조정스프링"],
            ["다이어프램", "출구압력", "다이어프램에작용하는출구압력", "2차압력", "이차압력", "출구압", "다이어프램압력"],
          ],
        },
        { kind: "text", label: "(2) 대비 설비", accept: ["예비정압기", "예비정압기설치", "예비용정압기", "예비정압기(자동전환)"] },
        { kind: "self", label: "(3) 기능 차이와 감지 배관", model: "감압 조정기는 정상 운전 중 입구의 높은 압력을 사용 측 압력으로 조절해 유지하는 기능이고, 과압 보호장치(안전차단·방출)는 조정 실패 등 이상 상태에서 위험 압력으로부터 설비를 보호하는 기능이다. 감지 배관이 막히거나 새면 출구 압력을 제대로 감지·제어하지 못해 출구 이상압이 생길 수 있다" },
      ],
      explanation:
        "직동식 조정기는 스프링 힘과 다이어프램에 작용하는 출구 압력의 균형으로 유로를 조절한다. 파일럿식은 하류 압력 변화를 감지한 파일럿이 구동압을 바꿔 주밸브를 움직이며, 로딩식·언로딩식마다 작용 방향이 달라 한 기종의 동작을 일반화하지 않는다. 일반도시가스 정압기는 분해점검·고장에 대비해 자동으로 기능이 전환되는 예비정압기를 갖추고, 안전밸브·방출관과 이상압력 경보도 연결한다. 정상 감압·예비 전환·긴급 보호는 서로 다른 기능이므로 하나의 장치 이름으로 합치지 않는다. 조정기 고장·감지 배관 막힘·시트 누설은 출구 이상압을 일으킬 수 있으며, 이 개념으로 실제 설정압력·차단압력을 임의로 정하지 않는다.",
      basis: "CORE 1-20(388: 직동식은 스프링 힘과 다이어프램에 작용하는 출구 압력의 균형; 390: 감지 배관 막힘·시트 누설 → 출구 이상압; 392: 파일럿식 구동압, 감지관 막힘; 393: 예비정압기 자동 기능 전환, 정상 감압·예비 전환·긴급 보호 구별; 395: 정상 감압과 안전장치 기능 구별)",
    },
    {
      id: "ge-w18",
      part: "written",
      area: "배관 설계",
      points: 5,
      prompt:
        "(1) 끝이 닫힌 박육 원통형 배관에 내외 차압 2 MPa가 걸린다. 평균지름 200 mm, 두께 8 mm일 때 학습용 박육 모형으로 원주응력(MPa)과 (2) 축 방향 응력(MPa)을 구하시오. (3) 밀도가 일정한 물(ρ = 1,000 kg/m³)이 완전 발달 상태로 흐르는 직관에서 Darcy 마찰계수 0.025, 길이 50 m, 내경 0.2 m, 평균유속 2 m/s일 때 직관 손실수두(m)를 구하시오(g = 9.81 m/s²). (4) 그 손실수두에 해당하는 압력손실(kPa)을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 원주응력", answer: 25, tolerance: 0.01, unit: "MPa" },
        { kind: "number", label: "(2) 축 방향 응력", answer: 12.5, tolerance: 0.01, unit: "MPa" },
        { kind: "number", label: "(3) 손실수두", answer: 1.2742, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(4) 압력손실", answer: 12.5, tolerance: 0.01, unit: "kPa" },
      ],
      showWork: true,
      explanation:
        "박육 원통의 원주응력은 절반 원통의 압력 힘과 양쪽 벽의 인장력을 평형시켜 σθ ≈ ΔPD/(2t) = 2 × 200/(2 × 8) = 25 MPa이고, 끝이 닫힌 축 방향 응력은 σz ≈ ΔPD/(4t) = 12.5 MPa로 원주응력의 절반이다. 이 식은 학습 모형이며 실제 두께는 적용 설계기준의 설계압력·온도·허용응력·이음효율·부식여유 등으로 정하므로 이 값으로 적합 판정을 내리지 않는다. 직관 손실수두는 hf = fD(L/D)v²/(2g) = 0.025 × (50/0.2) × 2²/(2 × 9.81) ≈ 1.274 m이고, 압력손실은 ρghf = 1,000 × 9.81 × 1.274 ≈ 12,500 Pa = 12.5 kPa이다. fD는 Darcy 계수로 Fanning 계수(fD/4)와 정의가 다르며, 밀도 변화가 큰 가스 전 구간에 이 식을 그대로 쓰지 않는다.",
      basis: "CORE 1-21(409: σθ≈ΔPD/(2t), σz≈ΔPD/(4t); 410: 실제 두께는 설계기준; 411: hL=fD(L/D)v²/(2g), 손실압력 ρgh, 가스 전 구간 적용 주의; 412: 규정 두께식과 학습식 구별); CORE 1-36(746: 완전 발달 원관 Darcy 손실, Fanning fF=fD/4)",
    },
    {
      id: "ge-w19",
      part: "written",
      area: "부식·방식",
      points: 4,
      prompt:
        "매설 배관의 전기방식 학습 모형이다. (1) 보호할 노출 면적 40 m², 가정한 평균 필요 전류밀도 10 mA/m²일 때 필요 전류(mA)를 구하시오. (2) 보정 저항 0.01 Ω인 션트 양단의 전압이 2.5 mV일 때 흐르는 전류(A)를 구하시오. (3) 외부전원 방식에서 보호할 구조물을 직류 전원의 어느 극에 연결하는지 쓰시오. (4) 통전 중(ON) 전위에는 전해질의 IR 전압강하가 포함될 수 있다. 이를 구별하기 위해 전류를 차단한 직후 측정하는 전위를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 필요 전류", answer: 400, tolerance: 0.01, unit: "mA" },
        { kind: "number", label: "(2) 션트 전류", answer: 0.25, tolerance: 0.01, unit: "A" },
        { kind: "text", label: "(3) 연결하는 극", accept: ["음극", "마이너스극", "음극(-)", "(-)극(음극)", "마이너스", "negative", "음극측"] },
        { kind: "text", label: "(4) 차단 직후 전위", accept: ["instant-OFF전위", "instantOFF", "인스턴트오프전위", "인스턴트오프", "OFF전위", "오프전위", "차단직후전위", "순시오프전위", "인스턴트OFF전위", "instantoff potential"] },
      ],
      showWork: true,
      explanation:
        "단순 모형에서 필요 전류는 I = jA = 10 × 40 = 400 mA이다. 피복 손상으로 노출 면적이 커지면 필요한 전류도 달라지며, 가정한 j를 모든 토양·수중 설비의 공통 설계값으로 쓰지 않는다. 션트 전류는 I = V/R = 0.0025/0.01 = 0.25 A이다. 외부전원 방식은 보호할 구조물을 전원의 음극에, 양극을 전원의 양극에 연결한다. 연결을 바꾸면 구조물이 양극이 되어 부식이 촉진될 수 있다. 통전 ON 전위에는 IR 전압강하가 포함될 수 있으므로 전류 차단 직후의 instant-OFF 전위와 구별하고, 기준전극·극성·장소를 함께 기록한다. 방식 전류를 늘린다고 피복 박리나 재료 손상이 수리되지는 않는다.",
      basis: "CORE 1-22(431: 희생양극·외부전원; 433: 구조물은 전원 음극, 바꾸면 부식 촉진; 435: I=jA, 가정 j의 한계; 436: ON 전위 IR 강하, instant-OFF 구별, 션트 I=V/R; 438-439 판단·자체 예)",
    },
    {
      id: "ge-w20",
      part: "written",
      area: "재료·검사",
      points: 4,
      prompt:
        "(1) 자화 가능한 재료에서 결함에 의한 자속 누설을 이용하는 비파괴시험의 영문 약칭과 (2) 표면에 열린 결함을 찾는 비파괴시험의 영문 약칭을 쓰시오. (3) 인장시험에서 원표점거리 50 mm가 파단 후 62 mm가 되었다. 연신율(%)을 구하시오. (4) 가스 배관 기준(FP111)에서 가스용 PE관을 지하매몰 배관에 쓸 수 있는 상용압력 조건(MPa 미만)을 쓰시오. (5) 같은 기준에서 내부 유체에 아세틸렌이 들어 있는 배관에 쓰지 않는 동합금의 동 함유량 기준(% 초과)을 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 자속 누설 이용", accept: ["MT", "자분탐상", "자분탐상시험", "자기탐상", "자기탐상시험", "MagneticParticleTesting"] },
        { kind: "text", label: "(2) 표면 개구 결함", accept: ["PT", "침투탐상", "침투탐상시험", "액체침투탐상", "PenetrantTesting"] },
        { kind: "number", label: "(3) 연신율", answer: 24, tolerance: 0.01, unit: "%" },
        { kind: "number", label: "(4) PE관 상용압력", answer: 0.1, abs: 0, unit: "MPa 미만" },
        { kind: "number", label: "(5) 동 함유량", answer: 62, abs: 0, unit: "% 초과" },
      ],
      showWork: true,
      explanation:
        "MT는 자화 가능한 재료의 자속 누설을, PT는 표면에 열린 결함을 이용한다. 비자성 재료에 MT를 쓰거나 닫힌 내부 결함을 PT 하나로 보증하지 않으며, 내부는 RT(방사선 투과)·UT(초음파) 등을 재료·형상·두께·결함 방향에 맞게 고른다. 결함 지시를 검출하는 일과 기준에 따라 합격을 판정하는 일은 별개다. 연신율은 (파단 후 표점거리 − 원표점거리)/원표점거리 × 100 = (62 − 50)/50 × 100 = 24 %이다. FP111에서 가스용 PE관은 상용압력 0.1 MPa 미만의 지하매몰 배관에만 허용하는 조건이 있고, 동 및 동 함유량 62 % 초과 합금은 아세틸렌이 함유된 배관재료로 쓰지 않는다. 강도·저온인성·가스 반응성은 각각 적합해야 한다.",
      basis: "CORE 1-23(453: VT·PT·MT·RT·UT·ET 원리; 455: 연신율=표점거리 증가/원표점거리×100; 456: FP111 가스용PE관 상용압력 0.1 MPa 미만 지하매몰; 457: 동 함유량 62% 초과 합금 아세틸렌 배관 금지; 459: MT·PT 선택 한계)",
    },
    {
      id: "ge-w21",
      part: "written",
      area: "사고 대응",
      points: 4,
      prompt:
        "(1) 연소가 계속되는 조건을 끊는 소화의 기본 원리 3가지를 쓰시오. (2) 가스 공급이 계속되는 상태의 불을 임의로 끄면 안 되는 이유와 우선할 대응을 쓰시오. (3) 불활성가스나 대량의 가스가 밀폐 공간에 누출될 때 냄새로 판정할 수 없는 주된 인명 위험을 쓰시오. (4) 고압가스·LPG·도시가스 관계 법령에서 사업자 등 해당 주체가 지정된 사고를 즉시 통보하는 기관을 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 소화 원리 3가지",
          count: 3,
          options: [
            ["냉각", "냉각소화"],
            ["제거", "제거소화", "연료제거"],
            ["질식", "질식소화", "산소차단"],
          ],
        },
        { kind: "self", label: "(2) 이유와 대응", model: "불만 끄면 계속 새는 미연가스가 쌓여 재점화·폭발할 수 있다. 사람을 대피시키고 위험 없는 범위에서 공급을 차단하며 점화원을 통제하고, 신고해 전문 대응 체계에 따른다" },
        { kind: "text", label: "(3) 인명 위험", accept: ["산소결핍", "산소결핍질식", "질식", "산소부족", "산소결핍증", "저산소"] },
        { kind: "text", label: "(4) 통보 기관", accept: ["한국가스안전공사", "KGS", "가스안전공사", "한국가스안전공사(KGS)"] },
      ],
      explanation:
        "냉각은 열을 빼앗고, 제거는 연료 공급을 없애며, 질식은 산소 공급을 제한해 연소 지속 조건을 끊는다. 소화 매체 이름 하나로 모든 물질에 적합하다고 보지 않는다. 계속 누출되는 가스의 화염만 없애면 미연가스가 축적되어 재점화·폭발 위험이 생기므로 대피·점화원 통제·안전한 범위의 공급 차단·신고가 우선이다. 독성가스는 중독, 불활성가스나 대량 가스 누출은 산소결핍을 일으킬 수 있고 냄새만으로 농도나 산소를 판정하지 않으며, 보호·훈련 없이 구조하러 들어가지 않는다. 지정 사고는 해당 주체가 한국가스안전공사(KGS)에 즉시 통보하며, 일반인의 119 신고와는 주체·목적이 다르다.",
      basis: "CORE 1-31(644: 누출 시 차단·환기·점화원·대피; 645: 계속 공급되는 불 임의 소화 금지, 대피·전문 대응; 646: 독성 중독·산소결핍, 냄새로 판정 금지, 무보호 구조 진입 금지; 647: 지정 사고 즉시 KGS 통보, 119 신고와 구별; 649: 냉각·제거·질식, 미연가스 축적)",
    },
    {
      id: "ge-w22",
      part: "written",
      area: "유체 유동",
      points: 5,
      prompt:
        "물(ρ = 1,000 kg/m³, 비압축성)에 관한 세 가지 독립된 모형이다. (1) 내경 0.2 m 관에서 평균유속 1.5 m/s로 흐르던 물이 내경 0.1 m 관으로 들어간다. 정상·누출 없음일 때 작은 관의 평균유속(m/s)을 구하시오. (2) 이 두 단면이 같은 높이에 있고 마찰·펌프가 없다고 할 때 두 단면의 압력차 p₁ − p₂(kPa)를 구하시오. (3) 두 개방 수조의 높이차 15 m, 손실수두 3 m, 끝단 유속수두 무시, Q = 0.02 m³/s, g = 9.81 m/s²일 때 펌프가 유체에 주는 유체동력(kW)과 (4) 펌프효율 0.75일 때 축입력(kW)을 구하시오. (5) 대기 중 자유 물분사가 질량유량 3 kg/s, +x 방향 12 m/s로 정지판에 부딪혀 x 성분 속도가 0이 된다. 다른 x 방향 힘을 무시할 때 유체가 판에 주는 힘의 크기(N)를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 작은 관 유속", answer: 6, tolerance: 0.01, unit: "m/s" },
        { kind: "number", label: "(2) 압력차", answer: 16.875, tolerance: 0.01, unit: "kPa" },
        { kind: "number", label: "(3) 유체동력", answer: 3.5316, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(4) 축입력", answer: 4.7088, tolerance: 0.01, unit: "kW" },
        { kind: "number", label: "(5) 판에 주는 힘", answer: 36, tolerance: 0.01, unit: "N" },
      ],
      showWork: true,
      explanation:
        "밀도가 같으면 A₁v₁ = A₂v₂이고 면적은 지름의 제곱에 비례하므로 지름이 절반이면 면적은 1/4, 유속은 4배인 6 m/s이다. 같은 높이·무마찰의 베르누이식에서 p₁ − p₂ = ρ(v₂² − v₁²)/2 = 1,000 × (36 − 2.25)/2 = 16,875 Pa ≈ 16.9 kPa이다. 확장 수두식에서 펌프수두 hp = 높이차 + 손실수두 = 15 + 3 = 18 m이고 유체동력은 ρgQhp = 1,000 × 9.81 × 0.02 × 18 = 3,531.6 W ≈ 3.53 kW, 축입력은 3.53/0.75 ≈ 4.71 kW이다. 모터 전기입력은 모터효율을 따로 적용한다. 정상 운동량수지에서 판이 유체에 주는 힘은 ṁ(v₂ − v₁) = 3 × (0 − 12) = −36 N이고, 유체가 판에 주는 힘은 반대 방향 +36 N이다. 밀도가 크게 바뀌는 기체에는 비압축 식을 그대로 쓰지 않는다.",
      basis: "CORE 1-34(707: Q=Av, ṁ=ρAv, A=πD²/4; 708: 밀도 같을 때 A₁v₁=A₂v₂); CORE 1-35(725: 이상화한 베르누이식; 726: 확장 수두식 hp·hL; 727: Ph=ρgQhp, 축입력=Ph/ηp, 모터효율 별도; 731-732 자체 예); CORE 1-37(764: ΣF=ṁ(v₂−v₁); 766: 관·판과 유체의 힘은 반대; 769 자체 예)",
    },

    // ───────────── 작업형 ─────────────
    {
      id: "ge-v01",
      part: "video",
      area: "공기액화분리",
      points: 12,
      prompt:
        "공기액화분리장치의 흐름을 단순하게 나타낸 장면이다. ①은 두 개의 흡착탑을 번갈아 쓰는 전처리 설비, ②는 저온부의 분리탑이다. (1) ①에서 제거하는 불순물 2가지를 쓰시오. (2) 이 불순물을 제거하지 않으면 저온부에서 생기는 문제를 쓰시오. (3) ②에서 성분을 분리하는 원리를 쓰시오. (4) 산소·질소·아르곤 가운데 끓는점이 가장 높아 ②의 아래쪽(③ 계통)에 액체로 모이는 성분을 쓰시오.",
      scene: {
        svg: SCENE_ASU,
        alt: "왼쪽부터 공기 흡입, 필터, 압축기, 냉각기, ①로 표시된 두 개의 탑, 점선으로 둘러싼 저온부 안의 열교환기와 ②로 표시된 높은 탑이 있고, 탑 위쪽과 가운데에서 두 줄, 아래쪽에서 ③으로 표시된 한 줄이 나가는 흐름도",
        caption: "장면: 공기액화분리장치 계통",
      },
      blanks: [
        {
          kind: "list",
          label: "(1) 제거하는 불순물 2가지",
          count: 2,
          options: [
            ["수분", "물", "H2O", "H₂O", "습기", "수증기"],
            ["이산화탄소", "CO2", "CO₂", "탄산가스"],
          ],
        },
        {
          kind: "text",
          label: "(2) 저온부의 문제",
          accept: ["막힘", "폐색", "동결막힘", "결빙막힘", "고체생성", "고체생성막힘", "얼어서막힘", "결빙", "동결", "막힘현상", "폐색현상", "플러깅", "plugging", "배관막힘", "고체가생겨막힘"],
        },
        {
          kind: "text",
          label: "(3) 분리 원리",
          accept: ["기액평형차이", "기액평형", "기액평형의차이", "끓는점차이", "끓는점차", "비점차이", "비점차", "비등점차이", "정류", "증류", "상평형차이", "성분의끓는점차이", "기액평형(끓는점)차이"],
        },
        { kind: "text", label: "(4) 아래쪽에 모이는 성분", accept: ["산소", "O2", "O₂", "액체산소", "액화산소", "산소(O2)"] },
      ],
      explanation:
        "전처리 흡착탑(분자체)은 수분과 이산화탄소를 제거한다. 이 성분이 저온부로 넘어가면 얼어 고체가 되어 열교환기와 배관을 막는다. 분리탑은 성분마다 다른 기액평형, 즉 끓는점 차이를 이용한 정류로 성분을 나눈다. 대기압 끓는점은 질소(약 −196 ℃) < 아르곤(약 −186 ℃) < 산소(약 −183 ℃) 순이므로 산소가 탑 아래에 액체로 모이고 질소는 위쪽, 아르곤은 그 사이에서 뽑는다. 전처리의 불순물 제거와 분리탑의 상평형 분리는 다른 단계이며, 산소 계통은 강한 산화제를 다루므로 기름 등 오염을 엄격히 관리한다.",
      basis: "CORE 1-18(349: 압축·정제·열교환·저온화, 기액평형 차이로 O₂·N₂·Ar 분리, 수분·CO₂ 막힘, 산소 계통 오염 관리; 352: 분자체 흡착 전처리로 수분·CO₂ 제거, 저온부 고체 생성·막힘 방지). 끓는점 순서(N₂ 77.4 K, Ar 87.3 K, O₂ 90.2 K)는 일반 물성",
    },
    {
      id: "ge-v02",
      part: "video",
      area: "저장설비 배치",
      points: 12,
      prompt:
        "저장능력 30 t인 가연성 액화가스 저장탱크 주변 장면이다. 바닥의 치수는 탱크 외면에서 작업 위치까지의 우회거리다. (1) 장면에서 기준에 맞지 않는 곳 2군데를 찾아 표시하시오. (2) 가연성가스 저장설비의 외면과 화기 사이에 확보해야 하는 우회거리 기준을 쓰시오. (3) 받침대를 같은 기초 위에 설치해야 하는 액화가스 저장탱크의 저장능력 기준을 쓰시오. (4) 받침대가 서로 다른 기초에 놓이면 우려되는 기초의 문제를 쓰시오.",
      scene: {
        svg: SCENE_TANK,
        alt: "받침대 두 개 위에 놓인 가로형 저장탱크와 탱크 위 안전밸브와 방출관, 왼쪽의 검지기 기둥, 각 받침대 아래의 기초, 오른쪽 작업대에서 그라인더로 작업하는 사람과 바닥의 3 m 치수가 있는 장면",
        caption: "장면: 가연성 액화가스 저장탱크 주변",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 기준에 맞지 않는 곳 2군데",
          count: 2,
          spots: [
            { id: "t1", name: "두 받침대가 서로 떨어진 다른 기초에 놓임", x: 318, y: 316, r: 45 },
            { id: "t2", name: "탱크에서 3 m 거리의 그라인더 불티(화기)", x: 506, y: 250, r: 36 },
          ],
        },
        { kind: "number", label: "(2) 화기와의 우회거리", answer: 8, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(3) 같은 기초 설치 기준", answer: 1, abs: 0, unit: "t 이상" },
        { kind: "text", label: "(4) 기초의 문제", accept: ["부등침하", "부동침하", "불균등침하", "부등침하(부동침하)", "침하", "기초침하", "부등침하현상"] },
      ],
      explanation:
        "고압가스 저장설비 외면과 화기 사이의 우회거리는 일반 2 m 이상, 가연성가스·산소 저장설비는 8 m 이상이다. 장면의 그라인더 불티는 3 m 거리의 화기이므로 작업 위치를 옮기거나 누출가스 유동 방지 등 정해진 조건을 갖추어야 한다. 저장능력 100 m³(압축가스) 또는 1 t(액화가스) 이상 탱크의 받침대는 같은 기초 위에 설치한다. 두 받침이 따로 떨어진 기초에 놓이면 기초가 서로 다르게 가라앉는 부등침하로 탱크와 접속 배관에 무리한 힘이 걸릴 수 있다. 내진 검토와 실제 시공 상태도 함께 확인한다.",
      basis: "CORE 1-29(606: 저장설비 외면과 화기 우회거리 일반 2 m, 가연성·산소 8 m); CORE 1-30(629: 저장능력 100 m³ 또는 1 t 이상 탱크 받침대 같은 기초); CORE 1-28(585: 기초의 부등침하 방지); CORE 1-11(197: 불꽃·마찰 점화원)",
    },
    {
      id: "ge-v03",
      part: "video",
      area: "방폭구조",
      points: 12,
      prompt:
        "방폭 전기기기 네 가지의 구조를 단순하게 나타낸 그림이다. A는 기체 공급관과 압력계가 달린 용기, B는 액면 아래에 잠긴 접점, C는 미세한 알갱이로 가득 채운 용기 속 부품, D는 굳힌 수지 덩어리 속에 감싼 부품을 보여 준다. A~D의 방폭구조 이름을 각각 쓰시오.",
      scene: {
        svg: SCENE_EXPROOF,
        alt: "네 칸으로 나뉜 그림. A는 옆의 용기에서 관이 이어지고 위에 압력계가 달린 상자, B는 액체가 채워진 상자 속 접점, C는 작은 알갱이로 채워진 상자 속 부품, D는 회색 덩어리 속에 박힌 부품",
        caption: "그림: 방폭구조 네 가지",
      },
      blanks: [
        { kind: "text", label: "(1) A", accept: ["압력방폭구조", "압력방폭", "압력방폭구조(p)", "p", "Exp", "압력형", "압력방폭형"] },
        { kind: "text", label: "(2) B", accept: ["유입방폭구조", "유입방폭", "유입방폭구조(o)", "o", "Exo", "유입형", "유입방폭형"] },
        { kind: "text", label: "(3) C", accept: ["충전방폭구조", "충전방폭", "충전방폭구조(q)", "q", "Exq", "충전형", "분체충전방폭구조", "사입방폭구조"] },
        { kind: "text", label: "(4) D", accept: ["몰드방폭구조", "몰드방폭", "몰드방폭구조(m)", "m", "Exm", "몰드형", "캡슐화방폭구조"] },
      ],
      explanation:
        "A 압력방폭구조(p)는 보호가스를 넣어 용기 안 압력을 주위보다 높게 유지해 외부의 폭발성 분위기가 들어오지 못하게 한다. B 유입방폭구조(o)는 점화 가능 부품을 보호액(기름)에 잠기게 한다. C 충전방폭구조(q)는 미세한 충전재로 부품 주위를 채운다. D 몰드방폭구조(m)는 점화 가능 부품을 충전재(수지)로 감싸 폭발성 분위기와 닿지 않게 한다. 구조 이름만으로 사용 장소·가스군·온도 등급·인증 적합이 정해지지는 않으므로 명판과 인증 조건을 함께 확인한다.",
      basis: "CORE 1-11(201: 압력방폭p 보호가스 양압, 몰드m 충전재로 감쌈, 유입o 보호액, 충전q 미세 충전재, 명칭만으로 적합 결정 금지; 197: 장소·가스군·온도 등급·인증)",
    },
    {
      id: "ge-v04",
      part: "video",
      area: "고압 반응 계통",
      points: 12,
      prompt:
        "질소와 수소로 암모니아를 만드는 고압 반응 계통을 단순하게 나타낸 장면이다. ②는 촉매층이 들어 있는 반응기, ④는 냉각된 생성물에서 액체 암모니아를 분리하는 분리기, ⑤는 ④ 위쪽에서 나온 가스가 원료 쪽으로 돌아가는 계통이다. (1) ②에서 일어나는 반응의 평형 반응식을 쓰시오. (2) 다른 조건이 같을 때 압력을 높이면 평형이 어느 쪽으로 유리해지는지 쓰시오. (3) 촉매가 평형과 반응속도에 주는 영향을 쓰시오. (4) ⑤ 계통의 이름을 쓰시오.",
      scene: {
        svg: SCENE_NH3,
        alt: "왼쪽에서 들어온 원료 가스가 압축기와 ①로 표시된 열교환 장치를 지나 ②로 표시된 세 개의 층이 든 높은 용기로 들어가고, ③으로 표시된 냉각 장치를 거쳐 ④로 표시된 용기로 간다. ④ 아래로 액체가 나가고 ④ 위에서 나온 점선 배관 ⑤가 작은 압축기를 지나 원료 쪽으로 돌아가는 흐름도",
        caption: "장면: 암모니아 합성 계통",
      },
      blanks: [
        {
          kind: "text",
          label: "(1) 평형 반응식",
          accept: ["N2+3H2⇌2NH3", "N₂+3H₂⇌2NH₃", "N2+3H2→2NH3", "N₂+3H₂→2NH₃", "N2+3H2=2NH3", "N₂+3H₂=2NH₃", "N2+3H2↔2NH3", "N₂+3H₂↔2NH₃", "N2+3H2<->2NH3", "N2+3H2->2NH3", "N2+3H2<=>2NH3"],
        },
        { kind: "text", label: "(2) 유리해지는 쪽", accept: ["암모니아쪽", "생성물쪽", "정반응쪽", "정반응", "오른쪽", "정방향", "암모니아생성쪽", "생성물", "암모니아", "기체몰수가적은쪽"] },
        { kind: "self", label: "(3) 촉매의 영향", model: "촉매는 평형상수(평형 조성)를 바꾸지 않고 반응속도를 높여 평형에 빨리 도달하게 한다" },
        { kind: "text", label: "(4) ⑤ 계통", accept: ["재순환", "재순환라인", "재순환계통", "재순환가스", "재순환가스라인", "리사이클", "리사이클라인", "recycle", "순환", "순환계통", "미반응가스재순환"] },
      ],
      explanation:
        "N₂ + 3H₂ ⇌ 2NH₃에서 기체 몰수는 반응물 4, 생성물 2이다. 다른 조건이 같을 때 부피를 줄여 압력을 높이면 기체 몰수가 적은 생성물(암모니아) 쪽이 유리해진다. 발열반응이므로 낮은 온도가 평형에는 유리하지만 반응속도는 느려지는 점을 구별한다. 촉매는 평형상수를 바꾸지 않고 평형 도달을 빠르게 한다. 한 번 통과로 모두 반응하지 않으므로 분리기 위쪽의 미반응 가스를 재순환한다. 실제 반응기의 온도·압력·촉매와 냉각·과압 보호는 해당 설계와 시험조건을 따른다.",
      basis: "CORE 1-19(373: 원료 정제·압축, 예열/열교환, 반응기, 냉각·분리, 미반응 가스 재순환; 374: N₂+3H₂⇌2NH₃, 압력상승은 몰수 적은 생성물 쪽 유리, 발열반응과 반응속도 구별, 촉매는 평형상수 불변)",
    },
    {
      id: "ge-v05",
      part: "video",
      area: "누출경보·긴급차단",
      points: 13,
      prompt:
        "가연성가스 압축기실의 가스누출 경보와 긴급차단 계통을 보여 주는 장면이다. 오른쪽은 감시실의 감시반이다. (1) 누출 때 검지나 차단이 제대로 되지 않게 하거나 점화원이 될 수 있는 곳 3군데를 찾아 표시하시오. (2) 감시반의 경보 표시를 확인하는 것과 별도로, 검지 신호에 따라 긴급차단밸브가 실제로 닫히는지 확인하는 시험을 쓰시오.",
      scene: {
        svg: SCENE_ALARM,
        alt: "왼쪽 벽 위쪽의 검지기와 그 아래 감싼 물체, 압축기에서 이어진 배관 위의 차단밸브와 둥근 구동부, 구동부에서 올라간 가는 관과 벽의 작은 상자, 바닥의 멀티탭과 선풍기, 벽 너머 오른쪽의 경보등이 켜진 감시반이 있는 장면",
        caption: "장면: 압축기실 경보·차단 계통",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 문제가 되는 곳 3군데",
          count: 3,
          spots: [
            { id: "a1", name: "비닐로 덮인 가스 검지부", x: 120, y: 116, r: 36 },
            { id: "a2", name: "긴급차단밸브 구동부 공기관 분리", x: 320, y: 145, r: 42 },
            { id: "a3", name: "위험장소 바닥의 일반 멀티탭·선풍기", x: 384, y: 290, r: 45 },
          ],
        },
        {
          kind: "text",
          label: "(2) 시험",
          accept: ["기능시험", "작동시험", "연동시험", "인터록시험", "인터록작동시험", "연동작동시험", "차단시험", "작동확인시험", "기능확인시험", "작동확인", "기능확인", "연동기능시험", "차단작동시험"],
        },
      ],
      explanation:
        "검지부를 비닐로 덮으면 가스가 센서에 닿지 않아 누출을 감지할 수 없다. 긴급차단밸브 구동부의 공기관이 빠져 있으면 신호가 와도 밸브를 움직일 수 없다. 위험장소 바닥의 일반 멀티탭과 선풍기는 스위치·접점의 전기 불꽃이 점화원이 될 수 있다. 화면의 경보 표시는 경보 기능의 확인일 뿐이며 연동 차단은 기능(작동)시험으로 실제 동작을 확인해야 한다. 검지기를 설치했다는 사실만으로 경보와 차단 동작이 보증되지 않고, 안전장치를 우회해 이상을 덮지 않는다.",
      basis: "CORE 1-16(308: 경보 확인과 안전 인터록 시험은 별도, 화면 정상 표시가 현장 차단 기능을 증명하지 않음); CORE 1-24(474: 누출 경보와 연동 차단은 별도 확인); CORE 1-28(582: 검지기 설치만으로 동작 보증 안 됨); CORE 1-30(627: 기능시험은 차단·경보의 실제 작동 확인); CORE 1-11(197: 전기 아크 점화원, 방폭기기 선정); CORE 1-10(179: 안전장치 우회 금지); CHECK 3-24(243)",
    },
    {
      id: "ge-v06",
      part: "video",
      area: "가스 분석",
      points: 12,
      prompt:
        "가스 성분을 분석하는 가스크로마토그래프 장면이다. ①은 시료를 싣고 흐르는 기체의 용기, ②는 오븐 안의 관, ③은 검출기, 오른쪽은 기록된 크로마토그램이다. (1) ①의 기체를 무엇이라 하는지 쓰시오. (2) 같은 분석조건에서 표준물질과 비교해 성분을 확인하는 데 쓰는 값(그림의 t₁)을 쓰시오. (3) 교정한 뒤 성분의 양을 정하는 데 쓰는 피크의 값을 쓰시오. (4) 탄화수소를 수소 불꽃에서 이온화시켜 그 전류로 검출하는 ③의 영문 약칭을 쓰시오.",
      scene: {
        svg: SCENE_GC,
        alt: "①로 표시된 용기에서 나온 관이 주사기가 꽂힌 주입부를 지나 ②로 표시된 감긴 관이 든 상자로 들어가고 ③으로 표시된 작은 상자를 거쳐 오른쪽 화면으로 신호가 간다. 화면에는 시간에 따라 세 개의 봉우리가 있고 첫 봉우리까지 t₁이 표시돼 있다",
        caption: "장면: 가스크로마토그래프 분석",
      },
      blanks: [
        { kind: "text", label: "(1) ①의 기체", accept: ["운반가스", "운반기체", "캐리어가스", "carriergas", "이동상", "이동상가스", "운반가스(캐리어가스)"] },
        { kind: "text", label: "(2) t₁", accept: ["머무름시간", "보유시간", "체류시간", "유지시간", "retentiontime", "머무름시간(보유시간)"] },
        { kind: "text", label: "(3) 정량에 쓰는 값", accept: ["피크면적", "면적", "피크의면적", "봉우리면적", "peakarea", "피크면적값"] },
        { kind: "text", label: "(4) ③ 약칭", accept: ["FID", "불꽃이온화검출기", "수소불꽃이온화검출기", "flameionizationdetector", "FID(불꽃이온화검출기)"] },
      ],
      explanation:
        "GC는 이동상인 운반가스에 실린 시료가 ②의 분리관(칼럼) 고정상과 상호작용하는 정도가 달라 성분별로 다른 시간에 나오는 원리로 분리한다. 같은 분석조건에서 표준물질의 머무름시간과 비교해 성분을 확인하고, 교정한 피크 면적으로 정량한다. 피크 높이 하나를 모든 성분의 농도로 읽지 않는다. FID는 수소 불꽃에서 탄화수소의 이온화 전류를, TCD는 운반가스와 시료의 열전도도 차를, FPD는 황 함유 성분 등의 발광을 이용한다. 분리(GC)와 검출 원리는 다른 단계다.",
      basis: "CORE 1-12(228: 운반가스 이동상·고정상, 머무름시간 성분 확인, 교정한 피크 면적 정량, 피크 높이 하나로 판정 금지; 229: TCD·FID·FPD 원리, 분리와 검출 구별)",
    },
    {
      id: "ge-v07",
      part: "video",
      area: "용기 운반",
      points: 13,
      prompt:
        "여러 종류의 고압가스 충전용기를 한 차량에 싣고 운반하려는 장면이다. 용기에 적힌 글자는 충전된 가스 이름이다. (1) 장면에서 적재 기준에 맞지 않는 곳 3군데를 찾아 표시하시오. (2) 염소와 같은 차량에 함께 실어 운반할 수 없는 가스 3가지를 쓰시오.",
      scene: {
        svg: SCENE_TRUCK,
        alt: "트럭 적재함 왼쪽에 염소·수소·질소 용기가 세워져 끈으로 묶여 있고, 그 옆에 아르곤 용기가 비스듬히 기울어 있으며, 오른쪽에는 산소 용기와 프로판 용기가 눕혀져 있는 장면",
        caption: "장면: 충전용기 운반 차량",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 맞지 않는 곳 3군데",
          count: 3,
          spots: [
            { id: "c1", name: "염소와 수소 용기를 함께 적재", x: 110, y: 214, r: 42 },
            { id: "c2", name: "산소와 프로판 용기의 밸브가 마주 봄", x: 394, y: 264, r: 32 },
            { id: "c3", name: "고정하지 않아 기울어진 용기", x: 268, y: 226, r: 40 },
          ],
        },
        {
          kind: "list",
          label: "(2) 염소와 함께 실을 수 없는 가스 3가지",
          count: 3,
          options: [
            ["아세틸렌", "C2H2", "C₂H₂"],
            ["암모니아", "NH3", "NH₃"],
            ["수소", "H2", "H₂"],
          ],
        },
      ],
      explanation:
        "염소는 아세틸렌·암모니아·수소와 동일 차량에 함께 실어 운반하지 않는다. 장면에서는 염소와 수소 용기가 나란히 실려 있다. 가연성가스와 산소를 같은 차량에 실을 때는 밸브가 서로 마주 보지 않게 적재해야 하는데, 눕힌 산소 용기와 프로판 용기의 밸브가 마주 보고 있다. 운반 용기는 고정해 적재·하역 중 넘어지거나 굴러 손상·누출되지 않게 해야 하는데, 아르곤 용기가 묶이지 않은 채 기울어 있다. 가스 종류에 맞는 표지·보호장비와 위험물과의 혼재 금지도 함께 확인한다.",
      basis: "CORE 1-29(607: 운반 용기 고정, 염소·아세틸렌·암모니아·수소 혼재 제한, 가연성가스와 산소는 밸브가 마주 보지 않게, 위험물 혼재 금지). 혼재 제한은 염소와 아세틸렌·암모니아·수소의 동일 차량 적재 금지로 해석",
    },
    {
      id: "ge-v08",
      part: "video",
      area: "산소 설비 취급",
      points: 14,
      prompt:
        "산소 압축기와 산소 용기 집합 설비 주변 장면이다. (1) 장면에서 위험한 행동 3가지를 찾아 표시하시오. (2) 산소압축기 내부 윤활에 쓰면 안 되는 것 2가지를 쓰시오. (3) 산소처럼 스스로 타지는 않지만 다른 물질의 연소를 돕는 성질을 무엇이라 하는지 쓰시오.",
      scene: {
        svg: SCENE_OXYGEN,
        alt: "왼쪽에 산소 압축기와 그 위에서 캔을 기울이는 사람, 가운데 용기 세 개를 연결한 집합 설비와 그 밸브를 잡은 사람, 오른쪽에 작은 산소 용기의 호스 끝을 자기 몸 쪽으로 향한 사람이 있는 장면",
        caption: "장면: 산소 압축기·용기 집합 설비",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험한 행동 3가지",
          count: 3,
          spots: [
            { id: "o1", name: "산소압축기에 일반 기름 주입", x: 160, y: 184, r: 36 },
            { id: "o2", name: "기름 묻은 장갑으로 산소 밸브 조작", x: 392, y: 156, r: 32 },
            { id: "o3", name: "산소를 몸에 뿜어 환기·냉각용으로 사용", x: 556, y: 196, r: 32 },
          ],
        },
        {
          kind: "list",
          label: "(2) 윤활에 쓰면 안 되는 것 2가지",
          count: 2,
          options: [
            ["석유류", "석유", "광유", "석유계기름"],
            ["유지류", "유지", "동식물유", "동식물성기름"],
            ["글리세린", "glycerin"],
          ],
        },
        { kind: "text", label: "(3) 성질", accept: ["조연성", "조연성가스", "지연성", "지연성가스", "조연성(지연성)", "산화성", "산화제", "산화성가스"] },
      ],
      explanation:
        "산소는 스스로 타는 연료가 아니라 다른 물질의 연소를 돕는 강한 산화제(조연성 가스)다. 그래서 산소압축기 내부 윤활에는 석유류·유지류·글리세린을 쓰지 않으며, 장면처럼 일반 기름을 붓는 행동은 금지다. 기름 묻은 장갑으로 산소 밸브를 조작하면 산소 계통에 가연물이 들어가 착화 위험이 커진다. 산소를 환기용 공기 대신 쓰거나 몸·옷에 뿜으면 옷이 산소를 머금어 작은 불씨에도 격렬히 탈 수 있다. 산소 계통은 기름·유지 오염 없이 관리한다.",
      basis: "CORE 1-25(506: 산소압축기 내부 윤활에 석유·유지·글리세린 사용 금지); CORE 1-12(222: O₂는 스스로 타는 연료가 아니라 연소를 돕는 강한 산화제, 환기 공기 대신 사용 금지); CORE 1-18(349: 산소 계통의 오염 관리)",
    },
  ],
};
