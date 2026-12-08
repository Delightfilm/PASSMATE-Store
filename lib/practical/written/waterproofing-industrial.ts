import type { WrittenSet } from "../written-types";

/**
 * 방수산업기사 실기 답안 연습 (과목: 방수시공 실무, 복합형 = 필답형 60점 + 동영상 40점)
 * 근거 원고: passmate-store-pdf/_production/jobs/vn/draft (CORE·SHEET·CHECK, 사실 검수 완료본)
 * 기출 문항·시험 영상을 옮기지 않고 원고의 기준값·공정 조건과 검증 가능한 산술로 새로 구성했다.
 * 동영상 장면은 PASSMATE가 직접 그린 SVG다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;

/** v01 프라이머 도포 전 옥상 바탕면 */
const SCENE_SUBSTRATE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="60" y="40" width="520" height="90" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="54" y="30" width="532" height="14" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="60,130 580,130 632,392 8,392" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="122,150 212,150 212,182 122,182" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="122,150 212,150 222,140 132,140" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="512" cy="154" rx="30" ry="9" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<line x1="490" y1="151" x2="534" y2="151" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="488" y1="156" x2="536" y2="156" stroke="#1e3a5f" stroke-width="1.5"/>
<g stroke="#2563eb" stroke-width="2" stroke-dasharray="6 5" fill="none">
<path d="M410 182 L474 162"/><path d="M580 214 L534 168"/>
</g>
<polygon points="474,162 462,160 468,170" fill="#2563eb"/>
<polygon points="534,168 536,180 544,172" fill="#2563eb"/>
<ellipse cx="202" cy="266" rx="11" ry="4" fill="#94a3b8"/>
<path d="M199 266 L197 230 Q196 220 207 221 L214 229" stroke="#1e3a5f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<path d="M205 266 L211 240 L221 236" stroke="#1e3a5f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<path d="M262 336 C 262 320, 300 314, 326 318 C 352 312, 384 324, 378 340 C 372 354, 330 358, 298 354 C 272 352, 262 346, 262 336 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
<ellipse cx="318" cy="336" rx="24" ry="6" fill="none" stroke="#2563eb" stroke-width="1.2"/>
<ellipse cx="318" cy="336" rx="10" ry="3" fill="none" stroke="#2563eb" stroke-width="1.2"/>
<path d="M420 238 C 424 224, 446 220, 458 228 C 472 222, 488 232, 482 246 C 478 260, 452 264, 438 258 C 424 256, 416 250, 420 238 Z" fill="#475569" fill-opacity="0.8"/>
<ellipse cx="494" cy="256" rx="6" ry="3" fill="#475569" fill-opacity="0.8"/>
<path d="M434 236 Q 446 230 458 234" stroke="#94a3b8" stroke-width="2" fill="none"/>
<rect x="60" y="300" width="13" height="70" rx="5" fill="#1e3a5f"/>
<rect x="77" y="300" width="13" height="70" rx="5" fill="#1e3a5f"/>
<rect x="56" y="232" width="38" height="74" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="75" cy="214" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M57 214 A18 18 0 0 1 93 214 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<path d="M92 248 L112 258" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<rect x="110" y="242" width="22" height="30" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<line x1="115" y1="252" x2="127" y2="252" stroke="#94a3b8" stroke-width="2"/>
<line x1="115" y1="260" x2="127" y2="260" stroke="#94a3b8" stroke-width="2"/>
</svg>`;

/** v02 개량 아스팔트 시트 겹침·복층 이음 단면 */
const SCENE_LAP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="20" y="18" width="600" height="176" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="20" y="206" width="600" height="176" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<circle cx="46" cy="44" r="16" fill="#1e3a5f"/><text x="46" y="51" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">A</text>
<circle cx="46" cy="232" r="16" fill="#1e3a5f"/><text x="46" y="239" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">B</text>
<g font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">
<text x="104" y="92">높은 쪽</text><text x="548" y="92">낮은 쪽</text>
<text x="104" y="268">높은 쪽</text><text x="548" y="268">낮은 쪽</text>
</g>
<line x1="146" y1="87" x2="494" y2="87" stroke="#2563eb" stroke-width="3"/>
<polygon points="494,80 508,87 494,94" fill="#2563eb"/>
<line x1="146" y1="263" x2="494" y2="263" stroke="#2563eb" stroke-width="3"/>
<polygon points="494,256 508,263 494,270" fill="#2563eb"/>
<text x="320" y="78" font-size="14" fill="#1e3a5f" text-anchor="middle">물매</text>
<text x="320" y="254" font-size="14" fill="#1e3a5f" text-anchor="middle">물매</text>
<rect x="40" y="148" width="560" height="30" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="196" y="136" width="234" height="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
<path d="M40 136 H192 L204 124 H236 V136 H208 L196 148 H40 Z" fill="#2563eb" stroke="#1e3a5f" stroke-width="2" stroke-linejoin="round"/>
<path d="M388 124 H420 L432 136 H600 V148 H432 L420 136 H388 Z" fill="#2563eb" stroke="#1e3a5f" stroke-width="2" stroke-linejoin="round"/>
<rect x="40" y="336" width="516" height="30" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="40" y="320" width="516" height="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
<rect x="40" y="302" width="516" height="14" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<g stroke="#1e3a5f" stroke-width="3"><line x1="200" y1="320" x2="200" y2="334"/><line x1="450" y1="320" x2="450" y2="334"/></g>
<g stroke="#ffffff" stroke-width="3"><line x1="320" y1="303" x2="320" y2="315"/><line x1="450" y1="303" x2="450" y2="315"/></g>
<g font-size="13" font-weight="700" fill="#1e3a5f" text-anchor="middle">
<text x="590" y="314">위층</text><text x="590" y="332">아래층</text>
</g>
</svg>`;

/** v03 도막 방수층 외관 점검 */
const SCENE_COATING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="60" y="40" width="520" height="100" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="54" y="30" width="532" height="14" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="60" y="94" width="520" height="46" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
<polygon points="60,140 580,140 632,392 8,392" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<g stroke="#94a3b8" stroke-width="1.2">
<line x1="470" y1="98" x2="470" y2="138"/><line x1="478" y1="98" x2="478" y2="138"/><line x1="486" y1="98" x2="486" y2="138"/><line x1="494" y1="98" x2="494" y2="138"/><line x1="502" y1="98" x2="502" y2="138"/><line x1="510" y1="98" x2="510" y2="138"/><line x1="518" y1="98" x2="518" y2="138"/><line x1="526" y1="98" x2="526" y2="138"/><line x1="534" y1="98" x2="534" y2="138"/>
<line x1="464" y1="104" x2="540" y2="104"/><line x1="464" y1="112" x2="540" y2="112"/><line x1="464" y1="120" x2="540" y2="120"/><line x1="464" y1="128" x2="540" y2="128"/><line x1="464" y1="136" x2="540" y2="136"/>
</g>
<path d="M464 122 Q 484 102 502 120 Q 520 138 540 116" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<path d="M466 128 Q 486 110 502 126 Q 518 142 540 124" stroke="#ffffff" stroke-width="2" fill="none"/>
<ellipse cx="140" cy="172" rx="28" ry="9" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<line x1="118" y1="170" x2="162" y2="170" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="116" y1="175" x2="164" y2="175" stroke="#1e3a5f" stroke-width="1.5"/>
<g fill="#1e3a5f">
<circle cx="158" cy="294" r="5.5"/><circle cx="178" cy="288" r="4.5"/><circle cx="196" cy="300" r="5.5"/><circle cx="168" cy="312" r="5"/><circle cx="188" cy="320" r="4.5"/><circle cx="148" cy="314" r="4.5"/><circle cx="204" cy="284" r="4"/>
</g>
<ellipse cx="356" cy="242" rx="38" ry="10" fill="#94a3b8" fill-opacity="0.6"/>
<ellipse cx="350" cy="230" rx="36" ry="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
<path d="M330 224 Q 342 215 360 218" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="516" y="302" width="40" height="52" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="536" cy="302" rx="20" ry="5" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="564" y="312" width="44" height="42" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="586" cy="312" rx="22" ry="5" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<text x="536" y="334" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">주제</text>
<text x="586" y="340" font-size="12" font-weight="700" fill="#1e3a5f" text-anchor="middle">경화제</text>
</svg>`;

/** v04 드레인·관통부 배수 점검 */
const SCENE_DRAIN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="60" y="40" width="520" height="90" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="54" y="30" width="532" height="14" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="60,130 580,130 632,392 8,392" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="474,162 554,162 554,192 474,192" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="474,162 554,162 564,152 484,152" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<g stroke="#2563eb" stroke-width="2" stroke-dasharray="6 5" fill="none">
<path d="M400 262 L448 298"/><path d="M590 270 L522 304"/><path d="M276 252 L218 282"/>
</g>
<polygon points="451.2,300.4 436.9,297.8 444.7,287.4" fill="#2563eb"/>
<polygon points="518.4,305.8 527.1,294.2 533.0,305.8" fill="#2563eb"/>
<polygon points="214.4,283.8 223.0,272.1 229.0,283.6" fill="#2563eb"/>
<path d="M74 314 C 76 296, 120 290, 150 292 C 186 290, 230 298, 228 316 C 226 332, 182 338, 150 336 C 110 338, 72 330, 74 314 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
<rect x="124" y="290" width="52" height="18" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<path d="M124 308 A26 8 0 0 0 176 308" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="150" cy="290" rx="26" ry="8" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<line x1="132" y1="288" x2="168" y2="288" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="132" y1="292" x2="168" y2="292" stroke="#1e3a5f" stroke-width="1.5"/>
<ellipse cx="330" cy="180" rx="23" ry="8" fill="#1e3a5f"/>
<rect x="318" y="92" width="24" height="88" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="330" cy="92" rx="12" ry="4" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M318 180 A12 4 0 0 0 342 180" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="482" cy="316" rx="30" ry="10" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<line x1="458" y1="314" x2="506" y2="314" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="456" y1="319" x2="508" y2="319" stroke="#1e3a5f" stroke-width="1.5"/>
<g fill="#cbd5e1" stroke="#1e3a5f" stroke-width="1.5" stroke-linejoin="round">
<path d="M460 312 L472 300 L488 304 L492 314 L476 322 Z"/>
<path d="M486 318 L500 308 L512 316 L502 326 Z"/>
<path d="M466 322 L476 316 L482 326 L470 328 Z"/>
</g>
</svg>`;

/** v05 파라펫 치켜올림 끝단 */
const SCENE_UPTURN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="30" y="56" width="580" height="234" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="24" y="44" width="592" height="16" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="30,290 610,290 634,392 6,392" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="30,176 520,176 610,250 610,290 30,290" fill="#dbeafe" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
<g fill="#94a3b8"><circle cx="556" cy="190" r="2.5"/><circle cx="578" cy="186" r="2"/><circle cx="596" cy="200" r="2.5"/><circle cx="590" cy="220" r="2"/></g>
<polygon points="528,186 616,256 544,274" fill="#94a3b8" fill-opacity="0.55"/>
<polygon points="520,176 610,250 537,264" fill="#2563eb" stroke="#1e3a5f" stroke-width="2" stroke-linejoin="round"/>
<rect x="30" y="164" width="490" height="6" rx="3" fill="#1e3a5f"/>
<rect x="30" y="170" width="490" height="10" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<g fill="#1e3a5f">
<circle cx="56" cy="175" r="3"/><circle cx="106" cy="175" r="3"/><circle cx="156" cy="175" r="3"/><circle cx="206" cy="175" r="3"/><circle cx="256" cy="175" r="3"/><circle cx="306" cy="175" r="3"/><circle cx="356" cy="175" r="3"/><circle cx="406" cy="175" r="3"/><circle cx="456" cy="175" r="3"/><circle cx="506" cy="175" r="3"/>
</g>
<path d="M330 232 L342 228 L350 234 L360 226 L372 232 L384 228 L392 234 L384 240 L372 238 L360 244 L350 238 L340 242 Z" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2" stroke-linejoin="round"/>
<text x="200" y="128" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<line x1="206" y1="134" x2="206" y2="168" stroke="#1e3a5f" stroke-width="1.5"/>
</svg>`;

/** v06 실링 줄눈 단면 두 가지 */
const SCENE_JOINT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="20" y="20" width="294" height="360" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="326" y="20" width="294" height="360" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<circle cx="46" cy="46" r="16" fill="#1e3a5f"/><text x="46" y="53" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">A</text>
<circle cx="352" cy="46" r="16" fill="#1e3a5f"/><text x="352" y="53" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">B</text>
<rect x="44" y="110" width="96" height="220" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="196" y="110" width="96" height="220" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="168" cy="214" r="28" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<path d="M140 116 Q168 132 196 116 L196 200 Q168 172 140 200 Z" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="114" y="103" width="26" height="7" fill="#f59e0b" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="196" y="103" width="26" height="7" fill="#f59e0b" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="168" y="370" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">①</text>
<line x1="168" y1="350" x2="168" y2="243" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="86" y="84" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">③</text>
<line x1="96" y1="88" x2="124" y2="103" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="350" y="110" width="96" height="220" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="502" y="110" width="96" height="220" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="446" y="190" width="56" height="140" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M446 116 Q474 132 502 116 L502 184 L446 184 Z" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="446" y="184" width="56" height="6" fill="#1e3a5f"/>
<text x="474" y="276" font-size="22" font-weight="700" fill="#1e3a5f" text-anchor="middle">②</text>
<line x1="474" y1="254" x2="474" y2="192" stroke="#1e3a5f" stroke-width="1.5"/>
</svg>`;

/** v07 담수 시험 단면 */
const SCENE_PONDING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="24" y="290" width="592" height="92" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="24" y="110" width="26" height="140" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="20" y="102" width="34" height="10" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="590" y="110" width="26" height="140" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="586" y="102" width="34" height="10" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="24" y="250" width="592" height="40" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="392" y="250" width="20" height="112" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<rect x="50" y="242" width="340" height="8" fill="#2563eb"/>
<rect x="414" y="242" width="176" height="8" fill="#2563eb"/>
<polygon points="380,242 424,242 412,254 392,254" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="50" y="204" width="8" height="46" fill="#2563eb"/>
<rect x="50" y="198" width="15" height="6" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="582" y="140" width="8" height="110" fill="#2563eb"/>
<rect x="575" y="134" width="15" height="6" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="58" y="180" width="524" height="62" fill="#dbeafe" fill-opacity="0.85"/>
<path d="M58 180 q 13 -5 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0 t 26 0" stroke="#2563eb" stroke-width="2" fill="none"/>
<g stroke="#2563eb" stroke-width="2.5" fill="none" stroke-linecap="round">
<path d="M362 212 Q 390 220 396 240"/><path d="M442 212 Q 414 220 408 240"/><path d="M402 272 V 330"/>
</g>
<polygon points="391,236 399,248 402,236" fill="#2563eb"/>
<polygon points="404,236 405,248 413,236" fill="#2563eb"/>
<polygon points="396,328 402,340 408,328" fill="#2563eb"/>
<text x="110" y="344" font-size="15" fill="#1e3a5f">아래층 실내</text>
</svg>`;

/** v08 누름 콘크리트 타설 */
const SCENE_TOPPING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="60" y="40" width="520" height="80" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="54" y="30" width="532" height="14" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="60,120 580,120 632,392 8,392" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<polygon points="60,120 580,120 594,196 46,196" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<g stroke="#1e3a5f" stroke-width="1.5" stroke-dasharray="6 4">
<line x1="200" y1="120" x2="194" y2="196"/><line x1="330" y1="120" x2="330" y2="196"/><line x1="460" y1="120" x2="466" y2="196"/><line x1="53" y1="158" x2="587" y2="158"/>
</g>
<path d="M494 236 L506 232 L514 238 L524 230 L534 236 L546 232 L552 238 L544 244 L532 242 L522 248 L512 242 L500 246 Z" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2" stroke-linejoin="round"/>
<g stroke="#1e3a5f" stroke-width="5" stroke-linecap="round" fill="none">
<path d="M362 334 L468 320 L476 312"/><path d="M366 346 L472 332"/><path d="M372 358 L470 346 L478 352"/>
</g>
<rect x="70" y="300" width="13" height="70" rx="5" fill="#1e3a5f"/>
<rect x="87" y="300" width="13" height="70" rx="5" fill="#1e3a5f"/>
<rect x="66" y="230" width="38" height="76" rx="10" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="85" cy="212" r="16" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="2"/>
<path d="M67 212 A18 18 0 0 1 103 212 Z" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/>
<path d="M102 250 L136 274" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>
<line x1="132" y1="276" x2="160" y2="290" stroke="#1e3a5f" stroke-width="4" stroke-linecap="round"/>
<polygon points="156,270 252,270 238,306 170,306" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2" stroke-linejoin="round"/>
<path d="M166 272 Q 204 248 244 272 Z" fill="#cbd5e1" stroke="#1e3a5f" stroke-width="2"/>
<line x1="176" y1="306" x2="170" y2="338" stroke="#1e3a5f" stroke-width="4" stroke-linecap="round"/>
<line x1="234" y1="306" x2="252" y2="318" stroke="#1e3a5f" stroke-width="4" stroke-linecap="round"/>
<circle cx="258" cy="326" r="15" fill="#1e3a5f"/>
<circle cx="258" cy="326" r="5" fill="#94a3b8"/>
</svg>`;

export const waterproofingIndustrialSet: WrittenSet = {
  slug: "방수산업기사",
  subject: "방수시공 실무",
  timeLimitSeconds: 10800,
  parts: [
    { id: "written", name: "필답형", seconds: 7200, points: 60 },
    { id: "video", name: "동영상", seconds: 3600, points: 40 },
  ],
  items: [
    // ───────────── 필답형 ─────────────
    {
      id: "wp-w01",
      part: "written",
      area: "물량·자재 계산",
      points: 6,
      prompt:
        "옥상 바닥이 15 m × 12 m이고, 파라펫 안쪽 둘레 54 m를 따라 높이 0.40 m까지 방수층을 치켜올린다. 도서에서 지정한 공제면적은 2.6 m²이다. 도막재는 회당 0.9 kg/m²로 2회 도포하고, 별도 손실률 5%를 적용하며, 18 kg 포장 단위로만 구매한다. (1) 순시공면적, (2) 손실을 포함한 필요량, (3) 구매할 포장 수를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 순시공면적", answer: 199, tolerance: 0.005, unit: "m²" },
        { kind: "number", label: "(2) 손실 포함 필요량", answer: 376.11, tolerance: 0.005, unit: "kg" },
        { kind: "number", label: "(3) 포장 수", answer: 21, abs: 0, unit: "개" },
      ],
      showWork: true,
      explanation:
        "순시공면적은 평면 15 × 12 = 180 m²에 수직부 54 × 0.40 = 21.6 m²를 더하고 공제면적을 빼서 180 + 21.6 − 2.6 = 199 m²이다. 정미량은 199 × 0.9 × 2 = 358.2 kg이고, 손실 5%를 더한 필요량은 358.2 × 1.05 = 376.11 kg이다. 포장 수는 376.11 ÷ 18 = 20.9이므로 올림하여 21개다. 사용량이 이미 전체 공정량으로 주어졌다면 횟수를 다시 곱하지 않고, 손실을 정미량과 발주량에 두 번 더하지 않는다.",
      basis: "CORE 1-3 L86-92 순시공면적=평면+수직부−공제, 정미량=면적×회당×횟수, 발주량=정미량×(1+손실), 포장 올림; L97 예제 방식; L105 손실 중복 금지; L684 전체 공정량이면 횟수 재곱 금지",
    },
    {
      id: "wp-w02",
      part: "written",
      area: "공정 관리",
      points: 6,
      prompt:
        "바탕정비 A(3일)가 끝나면 구역 작업 B(4일)와 C(6일)를 병행하고, B와 C가 모두 끝난 뒤 검사 D(2일)를 한다. 모든 관계는 완료 후 시작이며 자원·달력 제약은 없다고 본다. (1) 최소 완료기간, (2) 주공정선(작업 기호를 순서대로), (3) B를 2일 단축했을 때의 최소 완료기간을 구하시오. (4) 작업 인원을 두 배로 늘려도 전체 공기가 반드시 절반이 되지 않는 이유를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 최소 완료기간", answer: 11, abs: 0, unit: "일" },
        { kind: "text", label: "(2) 주공정선", accept: ["A-C-D", "ACD", "A→C→D", "A-C-D경로", "A C D"] },
        { kind: "number", label: "(3) B 단축 후 완료기간", answer: 11, abs: 0, unit: "일" },
        {
          kind: "self",
          label: "(4) 이유",
          model: "바탕 건조·재료 양생·검사처럼 인원을 늘려도 줄지 않는 시간이 있고, 선행 작업이 끝나야 시작할 수 있는 작업이 있어 공기가 인원에 비례해 줄지 않는다",
        },
      ],
      showWork: true,
      explanation:
        "경로는 A-B-D = 3 + 4 + 2 = 9일, A-C-D = 3 + 6 + 2 = 11일이다. 최소 완료기간은 가장 긴 경로인 11일이고 주공정선은 A-C-D다. B는 주공정선 밖에 있으므로 2일을 줄여도 A-B-D가 7일이 될 뿐 완료기간은 11일 그대로다. 공기를 줄이려면 주공정선 작업을 검토해야 한다. 또 바탕 건조·양생·검사처럼 인원과 무관하게 필요한 시간이 있어 인원을 늘려도 공기가 같은 비율로 줄지 않는다.",
      basis: "CORE 1-3 L111 네트워크식·단순CPM 조건, L116 주공정선 예제(최장경로, 비주공정 단축 무효), L104 검사·건조·양생 시간은 인원으로 비례 단축 안 됨; CHECK 3-3 양생시간",
    },
    {
      id: "wp-w03",
      part: "written",
      area: "품질 관리",
      points: 6,
      prompt:
        "완성 검사에서 기록한 하자 40건이 겹침부 들뜸 18건, 드레인 주변 10건, 핀홀 8건, 기타 4건이었다. (1) 가장 많은 유형의 비율, (2) 상위 두 유형의 누적비율을 구하시오. (3) 이처럼 유형별 건수를 큰 순서로 늘어놓아 상대적 크기를 비교하는 품질도구, (4) 한 결과에 연결된 원인과 하위 원인을 구조화해 정리하는 품질도구의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 최다 유형 비율", answer: 45, tolerance: 0.005, unit: "%" },
        { kind: "number", label: "(2) 상위 두 유형 누적비율", answer: 70, tolerance: 0.005, unit: "%" },
        { kind: "text", label: "(3) 품질도구", accept: ["파레토도", "파레토그림", "파레토차트", "파레토도표", "파레토", "Pareto", "Paretochart", "파레토다이어그램"] },
        { kind: "text", label: "(4) 품질도구", accept: ["특성요인도", "특성요인도표", "피시본다이어그램", "피쉬본다이어그램", "어골도", "생선뼈그림", "원인결과도", "fishbone"] },
      ],
      showWork: true,
      explanation:
        "최다 유형 비율은 18 ÷ 40 = 45%, 상위 두 유형의 누적비율은 (18 + 10) ÷ 40 = 70%이다. 유형별 크기를 큰 순서로 비교하는 도구는 파레토도이며 항상 정확히 80/20이 된다는 규칙으로 쓰지 않는다. 원인과 하위 원인을 구조화하는 도구는 특성요인도이며, 나열한 후보가 모두 입증된 원인은 아니다. 빈도가 높다는 사실 외에 누수 영향·보수 난이도·재발 가능성도 함께 평가한다.",
      basis: "CORE 1-4 L137 파레토도(큰 순서 비교, 80/20 아님), L138 특성요인도(원인·하위원인 구조화), L145 빈도·누적비율 예제와 영향 평가; SHEET 2-4",
    },
    {
      id: "wp-w04",
      part: "written",
      area: "바탕 처리",
      points: 6,
      prompt:
        "드레인까지의 수평거리가 8.0 m이고 그 사이 바탕면의 높이차가 0.20 m이다. (1) 물매를 %로 구하고, (2) 1/n 형태로 나타낼 때 n을 구하시오. (3) 물매 외에 프라이머 도포 전 바탕 인수에서 확인할 항목 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 물매", answer: 2.5, tolerance: 0.005, unit: "%" },
        { kind: "number", label: "(2) n", answer: 40, abs: 0 },
        {
          kind: "list",
          label: "(3) 확인 항목 2가지",
          count: 2,
          options: [
            ["평탄", "평탄성", "평탄상태", "단차", "돌기", "표면결함", "곰보"],
            ["오염", "오염상태", "청소상태", "유지", "먼지", "이물질"],
            ["균열", "균열상태", "이음", "균열이음"],
            ["함수상태", "함수율", "함수", "건조상태", "수분상태", "바탕함수상태"],
          ],
        },
      ],
      showWork: true,
      explanation:
        "물매는 높이차 ÷ 수평거리 = 0.20 ÷ 8.0 = 0.025 = 2.5%이고, 1/40이다. 이 값은 계산 조건이며 모든 방수 바탕의 공통 최소 물매가 아니므로 도면의 배수 방향과 드레인 높이를 함께 확인한다. 바탕 인수에서는 평탄(돌기·단차·곰보·철선), 오염(먼지·유지·녹·박리제), 균열·이음, 함수상태, 물매·배수를 점검하고 보수한 뒤 재검사한다.",
      basis: "CORE 1-6 L191-197 바탕 검사 항목(평탄·오염·균열·함수·물매), L207 물매 계산(0.10/5.0=2%=1/50 방식, 공통 최소 아님), L211 재검사",
    },
    {
      id: "wp-w05",
      part: "written",
      area: "도막 방수",
      points: 6,
      prompt:
        "2액형 도막재의 제품 조건이 질량비 주제:경화제 = 3:1이다. (1) 합계 24 kg을 혼합할 때 주제의 질량을 구하시오. 별도 계산조건으로 젖은 재료 사용량 2.4 kg/m², 밀도 1.6 kg/L, 용적 고형분 80%가 주어지고 균일 도포와 증발에 의한 용적 감소만 고려한다. (2) 습윤막 두께, (3) 건조막 두께를 구하시오. (4) 혼합한 뒤 작업이 가능한 기간을 무엇이라 하는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 주제 질량", answer: 18, tolerance: 0.005, unit: "kg" },
        { kind: "number", label: "(2) 습윤막 두께", answer: 1.5, tolerance: 0.005, unit: "mm" },
        { kind: "number", label: "(3) 건조막 두께", answer: 1.2, tolerance: 0.005, unit: "mm" },
        { kind: "text", label: "(4) 용어", accept: ["가사시간", "가사", "포트라이프", "potlife", "가용시간", "사용가능시간"] },
      ],
      showWork: true,
      explanation:
        "합계 기준이므로 주제 = 24 × 3/4 = 18 kg, 경화제는 6 kg이다(주제 24 kg 기준이었다면 경화제 8 kg). 용적은 2.4 ÷ 1.6 = 1.5 L/m²이고 1 L/m² = 1 mm이므로 습윤막은 1.5 mm다. 용적 고형분 80%를 적용하면 건조막은 1.5 × 0.80 = 1.2 mm다. 질량 고형분을 용적 고형분 대신 넣지 않는다. 가사시간은 혼합 뒤 작업 가능한 기간이며 경화·재도포 간격과 같은 시간이 아니다.",
      basis: "CORE 1-17 L479-483 배합비·가사시간·습윤막·건조막, L487 질량비 4:1 합계/주제 기준 구별 방식, L491 1.50/1.25=1.20 mm·용적 고형분 75% 방식, 1 L/m²=1 mm, 질량 고형분 대입 금지",
    },
    {
      id: "wp-w06",
      part: "written",
      area: "실링 방수",
      points: 6,
      prompt:
        "실링 줄눈의 단면을 폭 15 mm, 깊이 10 mm인 직사각형으로 보고 길이는 48 m이다. (1) 충전 체적, (2) 별도 손실 5%를 적용한 필요량, (3) 320 mL 카트리지로만 구매할 때의 수량을 구하시오. (4) 표준시방서의 해당 실링 기준에서 논워킹 조인트의 표준 접착 구조를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 충전 체적", answer: 7.2, tolerance: 0.005, unit: "L" },
        { kind: "number", label: "(2) 필요량", answer: 7.56, tolerance: 0.005, unit: "L" },
        { kind: "number", label: "(3) 카트리지 수", answer: 24, abs: 0, unit: "개" },
        { kind: "text", label: "(4) 접착 구조", accept: ["3면접착", "3면", "삼면접착", "3면접착구조", "삼면접착구조"] },
      ],
      showWork: true,
      explanation:
        "체적은 0.015 m × 0.010 m × 48 m = 0.0072 m³ = 7.2 L이다. 손실 5%를 더하면 7.2 × 1.05 = 7.56 L이고, 7.56 ÷ 0.32 = 23.6이므로 올림하여 24개다. 이 단면은 주어진 계산조건이며 모든 줄눈의 표준 치수가 아니다. 해당 기준에서 워킹 조인트는 줄눈 바닥에 붙지 않는 2면 접착 구조로 움직임을 따라가게 하고, 논워킹 조인트는 3면 접착 구조를 표준으로 한다.",
      basis: "CORE 1-19 L532 워킹 2면 접착, L533 논워킹 3면 접착 표준, L543 줄눈 체적·손실·포장 계산 방식(0.020×0.010×30=6 L); SHEET 2-19",
    },
    {
      id: "wp-w07",
      part: "written",
      area: "시트 방수",
      points: 6,
      prompt:
        "폭 1.2 m인 개량 아스팔트 시트 8장을 같은 방향으로 나란히 붙이고, 이웃한 시트 사이 겹침을 0.10 m로 한다(양끝 마감·보강·재단 손실은 없다고 본다). (1) 전체 덮는 폭을 구하시오. 표준시방서의 토치 용융 공법 일반부 겹침에서 (2) 길이방향, (3) 너비방향 겹침의 최소값을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 덮는 폭", answer: 8.9, tolerance: 0.005, unit: "m" },
        { kind: "number", label: "(2) 길이방향 겹침", answer: 200, abs: 0, unit: "mm 이상" },
        { kind: "number", label: "(3) 너비방향 겹침", answer: 100, abs: 0, unit: "mm 이상" },
      ],
      showWork: true,
      explanation:
        "겹침은 이웃한 시트 사이 7곳이므로 8 × 1.2 − 7 × 0.10 = 9.6 − 0.7 = 8.9 m다. 모든 장에 유효폭 1.1 m를 곱한 8.8 m와 구별한다. 해당 공법의 일반부 겹침은 길이방향 200 mm, 너비방향 100 mm 이상이고 물매 낮은 쪽 시트가 겹침 아래에 오게 한다. 벽면 조항은 길이·너비 모두 100 mm 이상 등 조건이 따로 있으므로 일반부 수치를 모든 부위에 그대로 쓰지 않는다.",
      basis: "CORE 1-12 L356 토치 용융 부착, L357 일반부 겹침 길이방향 200 mm·너비방향 100 mm 이상·물매 낮은 시트 아래, L361 벽면 100 mm 별도, L368 덮는 폭 계산 방식(10×1.0−9×0.10)",
    },
    {
      id: "wp-w08",
      part: "written",
      area: "시트 방수",
      points: 5,
      prompt:
        "표준시방서의 합성고분자계 시트 방수 기준에서 (1) 가황고무계 시트의 일반부 접합 너비, (2) 염화비닐수지계 시트의 일반 접합 너비(전열용접 제외), (3) 가황·비가황고무계 시트의 치켜올림부와 평면부 접합 너비를 쓰시오. (4) 모서리를 일반부 시트를 붙인 뒤 성형 부재로 처리하는 경우가 있는 시트 계열을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 가황고무계 일반부", answer: 100, abs: 0, unit: "mm" },
        { kind: "number", label: "(2) 염화비닐수지계 일반", answer: 40, abs: 0, unit: "mm" },
        { kind: "number", label: "(3) 치켜올림부·평면부", answer: 150, abs: 0, unit: "mm" },
        { kind: "text", label: "(4) 시트 계열", accept: ["합성수지계", "수지계", "합성수지", "합성수지계시트", "염화비닐수지계"] },
      ],
      explanation:
        "해당 기준의 일반부 시트 상호 접합 너비는 가황고무계 100 mm, 비가황고무계 70 mm, 염화비닐수지계 40 mm이고 염화비닐수지계 전열용접은 70 mm다. 가황·비가황고무계의 치켜올림부와 평면부 접합은 150 mm로 일반부 숫자와 섞지 않는다. 고무계는 일반부 전에 비가황 시트로 모서리를 보강하는 경우가 있고, 합성수지계는 일반부 뒤 성형 부재로 처리하는 경우가 있으므로 같은 순서를 모든 시트에 적용하지 않는다.",
      basis: "CORE 1-13 L385-390 접합 너비 표(가황 100·비가황 70·염화비닐 40·전열용접 70 mm), L392 치켜올림부 150 mm, L393 고무계 선보강/합성수지계 후 성형 부재; CHECK 3-13",
    },
    {
      id: "wp-w09",
      part: "written",
      area: "시멘트 모르타르계 방수",
      points: 6,
      prompt:
        "표준시방서 기준으로 (1) 시멘트 액체방수 모르타르를 만들 때 건비빔의 최소 시간, (2) 습비빔의 최소 시간, (3) 20℃에서 비빔 뒤 가용시간(약)을 쓰시오. (4) 규산질계 도포방수에서 도포 뒤 적절히 양생해야 하는 최소 시간을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 건비빔", answer: 2, abs: 0, unit: "분 이상" },
        { kind: "number", label: "(2) 습비빔", answer: 5, abs: 0, unit: "분 이상" },
        { kind: "number", label: "(3) 가용시간(20℃)", answer: 45, abs: 0, unit: "분" },
        { kind: "number", label: "(4) 규산질계 양생", answer: 48, abs: 0, unit: "시간 이상" },
      ],
      explanation:
        "해당 시멘트 액체방수 기준은 모래·시멘트를 건비빔 2분 이상 한 뒤 희석 방수제를 넣어 습비빔 5분 이상으로 균질하게 비비며, 비빔 뒤 가용시간은 20℃에서 약 45분이다. 다른 온도는 제조자 지정을 확인하고, 변질된 재료에 임의로 물을 더해 작업시간을 늘리지 않는다. 규산질계 도포방수는 도포 뒤 48시간 이상 급건조·동결·결로를 막으며 양생한다. 각 시간은 해당 공법의 조건이므로 도막·실링재 시간으로 옮기지 않는다.",
      basis: "CORE 1-8 L255 페이스트/모르타르 혼합 순서, L256 건비빔 2분 이상·습비빔 5분 이상, L257 20℃ 약 45분·임의 가수 금지; CORE 1-9 L284 도포 뒤 48시간 이상 양생; CHECK 3-8·3-9",
    },
    {
      id: "wp-w10",
      part: "written",
      area: "실링 방수",
      points: 5,
      prompt:
        "실링 공사 당일 관측값이 기온 24℃, 피착부재 표면온도 53℃, 습도 70%이고 비 예보는 없으며 피착면은 말라 있다. 표준시방서의 실링공사 작업 중지 조건에서 (1) 기온의 낮은 쪽 경계, (2) 습도 경계를 쓰시오. (3) 이날 작업을 진행할지 중지할지 판정하고, (4) 판정의 근거가 된 관측 항목을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 기온 경계", answer: 5, abs: 0, unit: "℃ 이하" },
        { kind: "number", label: "(2) 습도 경계", answer: 85, abs: 0, unit: "% 이상" },
        { kind: "text", label: "(3) 판정", accept: ["중지", "작업중지", "시공중지", "중단", "작업중단", "불가", "작업불가", "시공불가", "중지한다"] },
        { kind: "text", label: "(4) 근거 관측 항목", accept: ["표면온도", "부재표면온도", "구성부재표면온도", "피착부재표면온도", "피착면온도", "피착부재표면온도53℃", "표면온도53℃"] },
      ],
      explanation:
        "해당 실링공사 기준은 기온 5℃ 이하, 기온 30℃ 이상 또는 구성부재 표면 50℃ 이상, 습도 85% 이상, 강우·강설이거나 예상될 때, 피착체가 아직 젖어 있을 때 작업을 중지한다. 경계값 5℃와 85%도 중지 조건에 포함된다. 이날 기온 24℃와 습도 70%는 조건 밖이지만 피착부재 표면온도 53℃가 50℃ 이상이므로 중지한다. 기온과 표면온도는 서로 다른 관측값이다.",
      basis: "CORE 1-20 L568-573 실링 작업 중지 조건(기온 5℃ 이하·30℃ 이상 또는 표면 50℃ 이상·습도 85% 이상·강우/젖은 피착체), L577 기온 25℃·표면 52℃ 판독 방식; CHECK 3-20",
    },

    {
      id: "wp-w11",
      part: "written",
      area: "물량·자재 계산",
      points: 6,
      prompt:
        "순시공면적 360 m²의 도막 방수를 계획한다. 팀당 하루 생산량은 60 m²/일, 장비 1대의 하루 유효처리량은 100 m²/일로 가정하고 생산성은 일정하다. (1) 필요한 팀·일 수를 구하시오. (2) 독립적으로 작업 가능한 3개 팀을 투입할 때 산술 작업기간(일)을 구하시오. (3) (2)의 하루 요구 처리량을 구하시오. (4) 수량 계산상 필요한 장비 대수를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 팀·일", answer: 6, abs: 0, unit: "팀·일" },
        { kind: "number", label: "(2) 작업기간", answer: 2, abs: 0, unit: "일" },
        { kind: "number", label: "(3) 하루 요구량", answer: 180, abs: 0, unit: "m²/일" },
        { kind: "number", label: "(4) 장비 대수", answer: 2, abs: 0, unit: "대" },
      ],
      showWork: true,
      explanation:
        "팀 작업량은 필요 면적÷팀당 하루 생산량=360÷60=6팀·일이고, 3개 팀이면 6÷3=2일이다. 하루 요구 처리량은 360÷2=180 m²/일이며 장비 1대가 100 m²/일을 처리하므로 180÷100=1.8을 올려 2대가 필요하다. 생산성·처리량은 이 계산의 가정값이다. 선행 작업의 검사·건조·양생 시간이 있으면 인원을 늘려도 공기가 같은 비율로 줄지 않으며, 장비는 동시 사용·운반·고장 여유 등 실제 조건을 별도로 검토한다.",
      basis: "CORE 1-3 L92 팀 작업량=면적÷팀당 생산량, L93 장비 수=하루 요구량÷장비당 처리량 후 올림, L101 214m²·53.5m²/일·160m² 예제 방식, L103 가정값, L104 양생·선행조건",
    },
    {
      id: "wp-w12",
      part: "written",
      area: "공정 관리",
      points: 5,
      prompt:
        "방수공사 공정표의 종류를 쓰시오. (1) 가로 시간축에 작업의 시작·끝·기간과 중첩을 막대로 표시하는 공정표 (2) 작업의 선행·후행 관계와 각 작업 기간을 연결해 주공정선을 찾을 수 있는 공정표 (3) 같은 범위·기준시점의 누적 계획과 실적을 곡선으로 비교하는 공정표",
      blanks: [
        { kind: "text", label: "(1)", accept: ["횡선식공정표", "횡선식", "바차트", "막대공정표", "간트차트", "barchart"] },
        { kind: "text", label: "(2)", accept: ["네트워크공정표", "네트워크식공정표", "네트워크식", "네트워크"] },
        { kind: "text", label: "(3)", accept: ["진도곡선", "진도관리곡선", "S커브", "S곡선", "누적곡선"] },
      ],
      explanation:
        "횡선식(바차트)은 작업의 기간과 중첩을 보기 쉽지만 작업 간 의존관계와 여유는 관계를 추가로 확인해야 분석할 수 있다. 네트워크식은 선행·후행 관계와 기간을 연결하며, 단순 CPM은 고정 기간·완료 후 시작·자원 제약 없음 등 모형 조건을 확인한다. 진도곡선은 누적 계획·실적을 비교하지만 비율이 같아도 남은 작업의 중요도·주공정 상태는 다를 수 있다.",
      basis: "CORE 1-3 L108-112 횡선식(바차트)·네트워크식·진도곡선의 표현과 주의",
    },
    {
      id: "wp-w13",
      part: "written",
      area: "품질 관리",
      points: 5,
      prompt:
        "품질도구의 이름을 쓰시오. (1) 정해진 항목의 발생 횟수 등을 같은 방식으로 기록하는 양식 (2) 측정값의 분포와 흩어짐을 관찰하는 그림 (3) 두 변수의 관계를 탐색하는 그림 (4) 시간순 자료와 관리한계로 공정 변동을 관찰하는 그림. 또한 (5) 재료와 공법이 해당 바탕·상세·품질조건에 맞는지 본공사 전에 미리 확인하는 절차를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1)", accept: ["체크시트", "체크 시트", "점검기록표"] },
        { kind: "text", label: "(2)", accept: ["히스토그램", "도수분포도"] },
        { kind: "text", label: "(3)", accept: ["산점도", "산포도", "산점도표"] },
        { kind: "text", label: "(4)", accept: ["관리도"] },
        { kind: "text", label: "(5)", accept: ["견본시공", "견본 시공", "목업", "시험시공", "mockup"] },
      ],
      explanation:
        "체크시트는 발생 횟수를 같은 방식으로 기록하는 양식으로, 작업 완료 여부만 표시하는 체크리스트와 다르다. 히스토그램은 분포를 보지만 시간 순서를 나타내지 않는다. 산점도의 상관만으로 인과를 확정하지 않는다. 관리도의 관리한계는 도면의 제품 규격한계와 다르다. 견본시공은 사전 확인 절차이며, 견본 합격이 이후 시공을 무검사로 승인하는 것은 아니다.",
      basis: "CORE 1-4 L135 체크시트, L136 히스토그램, L139 산점도, L140 관리도(관리한계≠규격한계), L147 견본시공의 목적·한계",
    },
    {
      id: "wp-w14",
      part: "written",
      area: "공정 관리",
      points: 5,
      prompt:
        "설계도서와 KS를 읽는 기준에 답하시오. KS 부문 기호에서 (1) A, (2) F, (3) L, (4) Q가 각각 나타내는 부문을 쓰시오. (5) 개별 공사의 조건을 구체화하는 시방서(표준시방서와 대비되는 것)를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) A", accept: ["기본", "기본부문"] },
        { kind: "text", label: "(2) F", accept: ["건설", "건설부문"] },
        { kind: "text", label: "(3) L", accept: ["요업", "요업부문"] },
        { kind: "text", label: "(4) Q", accept: ["품질경영", "품질경영부문", "품질"] },
        { kind: "text", label: "(5)", accept: ["공사시방서", "공사 시방서", "특기시방서"] },
      ],
      explanation:
        "KS 부문 기호는 A 기본, F 건설, L 요업, Q 품질경영이다. 시멘트가 L(요업)에 포함되는 것처럼 모든 건설재료가 F만 쓰는 것은 아니므로 재료명과 부문을 함께 확인한다. 표준시방은 공통 기술조건이고 공사시방은 개별 공사 조건을 구체화한다. 문서가 충돌하면 계약·설계 절차로 확인하고 편한 수치를 임의로 고르지 않는다. 제품 하나의 KS 적합이 모든 부위·바탕 조합의 적합을 보증하지는 않는다.",
      basis: "CORE 1-2 L56 KS 적합≠모든 조합 보증, L57 표준시방·공사시방 구별과 충돌 처리, L75 KS 부문 기호 A 기본·F 건설·L 요업·Q 품질경영",
    },
    {
      id: "wp-w15",
      part: "written",
      area: "공정 관리",
      points: 5,
      prompt:
        "지하 수조 내부에 용제계 방수 재료를 바르는 작업 계획서에 '작업자 전원 유기용제용 방독마스크 착용'만 적혀 있다. 이 계획에서 빠진 안전 검토 사항을 3가지 이상 서술하시오.",
      blanks: [
        {
          kind: "self",
          label: "빠진 검토 사항",
          model:
            "① 환기 설비와 작업 전·중 공기 상태(산소·유해가스) 확인 ② 점화원 관리(화기 금지·전기기구)와 화재 대비 ③ 출입 관리와 감시인·통신·비상 구조 체계 ④ 수조 구조·작업발판 등 작업 장소 조건 ⑤ 해당 제품 안전보건자료(SDS/MSDS) 확인과 밀봉·보관 ⑥ 상황에 맞는 보호구 선정(유기용제용 여과식은 산소를 공급하지 않음)",
        },
      ],
      explanation:
        "제한된 공간에서 용제계 재료를 쓰면 출입·환기·공기 상태·구조·통신과 적합한 보호구를 함께 확인해야 한다. 유기용제용 여과식 보호구는 산소를 공급하지 않으며, 보호구 하나의 착용이 환기·출입·비상체계를 대신하지 않는다. 냄새가 약하다는 사실로 안전을 판정하지 않고 제품 안전보건자료로 유해성·취급·보관·응급조치를 확인한다. 채점 요소: 환기·공기 상태, 점화원, 출입·통신·비상 대응, SDS, 보호구 한계 중 3가지.",
      basis: "CORE 1-5 L161 용제계 SDS·환기·점화원·비상대응, L162 제한된 공간 출입·환기·공기상태·구조·통신, 여과식≠산소 공급, L167 SDS, L168 보호구가 환기·비상체계 대체 불가, L181 지하 수조 판단 사례",
    },
    {
      id: "wp-w16",
      part: "written",
      area: "시멘트 모르타르계 방수",
      points: 5,
      prompt:
        "폴리머 시멘트계 방수의 해당 기준에 답하시오. (1) 폴리머 시멘트 모르타르를 20℃에서 비빈 뒤 사용해야 하는 시간(분 이내) (2) 시멘트 혼입 폴리머계를 핸드믹서로 균질하게 혼합하는 시간(분, 범위) (3) 시멘트 혼입 폴리머계의 20℃ 표준 층간 간격(시간, 범위) (4) 시멘트 혼입 폴리머계의 혼합 방법을 고르시오.",
      blanks: [
        { kind: "number", label: "(1) 사용 시간", answer: 45, abs: 0, unit: "분" },
        { kind: "text", label: "(2) 혼합 시간", accept: ["3~5분", "3-5분", "3~5", "3-5", "3분~5분"] },
        { kind: "text", label: "(3) 층간 간격", accept: ["5~6시간", "5-6시간", "5~6", "5-6", "5시간~6시간"] },
        { kind: "choice", label: "(4) 혼합 방법", options: ["에멀션 용액에 수경성 무기분체를 조금씩 넣는다", "수경성 무기분체에 에멀션 용액을 조금씩 넣는다"], answer: [0] },
      ],
      explanation:
        "폴리머 시멘트 모르타르는 시험비빔으로 정한 물과 분산제를 건혼합체와 균질하게 비비고 20℃에서 비빔 뒤 45분 이내 사용을 기준으로 한다. 시멘트 혼입 폴리머계는 에멀션 용액에 수경성 무기분체를 조금씩 넣으며 핸드믹서로 3~5분 정도 혼합하고, 층간 간격은 20℃에서 5~6시간이 표준이다. 응결된 재료는 다시 쓰지 않으며, 두 공법과 시멘트 액체방수의 배합·두께·시간을 하나로 합치지 않는다.",
      basis: "CORE 1-10 L310 폴리머 시멘트 모르타르 20℃ 45분 이내, L311 혼입 폴리머계 에멀션에 분체 투입·3~5분 혼합, L312 층간 20℃ 5~6시간, L317 배합비 기준 확인",
    },
    {
      id: "wp-w17",
      part: "written",
      area: "바탕 처리",
      points: 5,
      prompt:
        "방수 공사 재료의 주된 역할에 맞는 재료 이름을 쓰시오. (1) 바탕과 후속 접착·도포의 조건을 조정하기 위해 지정 위치·양으로 먼저 바르는 재료 (2) 시트 등을 부착하는 재료 (3) 줄눈·끝단·관통 경계를 수밀 처리하는 재료. (4) 선택 도막용 프라이머 품질표의 '20±2℃에서 건조시간 5시간 이내'를 모든 시트용 프라이머의 고정 현장 대기시간으로 써도 되는지 답하시오.",
      blanks: [
        { kind: "text", label: "(1)", accept: ["프라이머", "primer"] },
        { kind: "text", label: "(2)", accept: ["접착제"] },
        { kind: "text", label: "(3)", accept: ["실링재", "실링", "실란트"] },
        { kind: "choice", label: "(4)", options: ["써도 된다", "쓰지 않는다 (시험조건이며 해당 제품의 지정 건조 상태를 확인)"], answer: [1] },
      ],
      explanation:
        "프라이머는 바탕과 후속 재료의 부착 조건을 만들고, 접착제는 시트 등을 부착하며, 실링재는 줄눈·끝단·관통 경계를 수밀 처리하고, 방수재는 연속된 방수층을 형성한다. 품질표의 건조시간은 20±2℃ 시험조건의 값이라 현장 대기시간으로 고정하지 않으며, 시트 접착제는 해당 공법의 프라이머 건조 상태를 확인한 뒤 바른다. 반입 때는 제품명·규격·제조번호/유효기간·성적서·포장 상태를 확인한다.",
      basis: "CORE 1-11 L329-334 프라이머·접착제·실링재·방수재 역할, L338 접착제는 프라이머 건조 확인 뒤, 품질시험 건조시간과 현장 판단 구별, L339 반입 확인, L343 20±2℃ 5시간 이내는 시험조건",
    },
    {
      id: "wp-w18",
      part: "written",
      area: "물량·자재 계산",
      points: 6,
      prompt:
        "(1) 별도 도서가 150 m² 구간의 '전체 공정' 방수재 사용량을 2.5 kg/m²로 지정했고 작업은 두 번에 나누어 도포한다. 전체 정미량을 구하시오. (2) 다른 문제에서 회당 사용량 1.2 kg/m²로 2회 도포하는 150 m² 구간의 정미량을 구하시오. (3) 180 m² 구간에 균일 두께 0.07 m로 누름 콘크리트를 타설할 때 기하 체적을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 전체 공정 정미량", answer: 375, unit: "kg" },
        { kind: "number", label: "(2) 회당 기준 정미량", answer: 360, unit: "kg" },
        { kind: "number", label: "(3) 누름 콘크리트", answer: 12.6, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "(1) 사용량이 이미 전체 공정량이면 150×2.5=375 kg이고, 두 번 나누어 바른다는 이유로 다시 2를 곱하지 않는다. (2) 회당 사용량이면 횟수를 반영해 150×1.2×2=360 kg이다. (3) 180×0.07=12.6 m³이다. 0.07 m는 이 문제의 조건이며 모든 보호 콘크리트의 공통 최소두께가 아니다. 경사·홈·단차·두께 변화가 있으면 구간을 나누어 산출한다.",
      basis: "CORE 1-3 L89 사용량이 전체 도포량이면 횟수 중복 금지; CORE 1-24 L684 전체 공정량 2.0kg/m²×120m²=240kg(재곱 금지) 방식; CORE 1-22 L623 100m²×0.08m=8m³ 방식, 공통 최소두께 아님",
    },
    // ───────────── 동영상 ─────────────
    {
      id: "wp-v01",
      part: "video",
      area: "바탕 처리",
      points: 9,
      prompt:
        "프라이머를 바르기 전에 옥상 콘크리트 바탕면을 인수 점검하는 장면이다. (1) 이대로 프라이머를 바르면 안 되는 바탕 결함 3군데를 찾아 표시하시오. (2) 고인 물을 걷어 낸 뒤에도 건조를 전제로 하는 시트·도막 공법을 시작하기 전에 따로 확인해야 하는 바탕 상태를 쓰시오.",
      scene: {
        svg: SCENE_SUBSTRATE,
        alt: "파라펫으로 둘러싸인 옥상 콘크리트 바탕면을 비스듬히 내려다본 장면. 왼쪽 앞에 점검표를 든 작업자, 왼쪽 뒤에 설비 기초, 오른쪽 뒤 벽 아래에 드레인이 있고 바닥 곳곳에 여러 표면 상태가 보인다",
        caption: "장면: 프라이머 도포 전 바탕면 점검",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 바탕 결함 3군데",
          count: 3,
          spots: [
            { id: "s1", name: "바탕에서 튀어나온 철선", x: 206, y: 244, r: 36 },
            { id: "s2", name: "바탕면에 고인 물", x: 320, y: 336, r: 44 },
            { id: "s3", name: "기름(유지) 오염", x: 452, y: 242, r: 40 },
          ],
        },
        {
          kind: "text",
          label: "(2) 따로 확인할 바탕 상태",
          accept: ["함수상태", "함수율", "함수", "바탕함수상태", "바탕함수율", "건조상태", "바탕건조상태", "수분상태", "바탕의함수상태"],
        },
      ],
      explanation:
        "튀어나온 철선은 방수층을 찢거나 들뜨게 하므로 제거하고 적합한 재료로 보수한다. 기름(유지) 오염은 부착을 저해하므로 재료와 바탕에 맞는 방법으로 청소한다. 고인 물은 국부 역구배·단차 등 물매 문제와 함께 확인한다. 고인 물을 걷었다고 해서 바탕 전체가 요구 함수상태라는 뜻은 아니므로 공법 조건에 맞는 측정으로 함수상태를 확인한다. 보수·청소 뒤에는 재검사하고 기록을 남긴 뒤 인수한다.",
      basis: "CORE 1-6 L193 돌기·철선 제거·보수, L194 먼지·유지 등 오염 청소, L196 함수상태 공법별 판정, L197 물매·역구배, L201 고인 물 제거와 함수상태 판단은 다름, L211 재검사; CHECK 3-6",
    },
    {
      id: "wp-v02",
      part: "video",
      area: "시트 방수",
      points: 8,
      prompt:
        "토치로 녹여 붙이는 개량 아스팔트 시트 방수의 단면을 나타낸 장면이다. A는 한 층 시트의 겹침, B는 두 층으로 붙인 시트의 이음 위치이며 두 그림 모두 왼쪽이 물매의 높은 쪽이다. (1) 잘못 시공된 곳 2군데를 찾아 표시하시오. (2) 겹침부에서 아래에 깔려야 하는 시트는 물매의 높은 쪽과 낮은 쪽 가운데 어느 쪽 시트인지 쓰시오.",
      scene: {
        svg: SCENE_LAP,
        alt: "위아래 두 칸으로 나뉜 단면도. A칸은 콘크리트 위에 시트 세 장이 두 곳에서 겹쳐 있고, B칸은 콘크리트 위에 시트를 위층과 아래층 두 겹으로 붙였으며 각 층에 이음 표시가 두 개씩 있다. 두 칸 모두 왼쪽이 높은 쪽, 오른쪽이 낮은 쪽이라는 물매 화살표가 있다",
        caption: "장면: 시트 겹침·이음 단면",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못 시공된 곳 2군데",
          count: 2,
          spots: [
            { id: "p1", name: "낮은 쪽 시트가 위로 올라간 역방향 겹침", x: 410, y: 132, r: 36 },
            { id: "p2", name: "위·아래층 이음이 같은 위치", x: 450, y: 318, r: 34 },
          ],
        },
        {
          kind: "text",
          label: "(2) 아래에 깔리는 시트",
          accept: ["낮은쪽", "낮은쪽시트", "낮은쪽의시트", "물매낮은쪽", "물매가낮은쪽", "물매낮은쪽시트", "물매가낮은쪽시트", "하류쪽", "하류쪽시트"],
        },
      ],
      explanation:
        "일반부 겹침은 물매 낮은 쪽 시트가 아래에 깔리고 높은 쪽 시트가 그 위를 덮어야 물이 겹침 끝을 넘어 흘러간다. A의 오른쪽 겹침은 낮은 쪽 시트가 높은 쪽 시트 위에 올라가 있어 물이 겹침 틈으로 거슬러 들어갈 수 있다. 복층 시공에서는 위·아래층 이음이 겹치지 않도록 엇갈리게 배치하는데, B의 오른쪽은 두 층의 이음이 같은 위치에 있어 직통 누수 경로와 국부 두께 집중이 생긴다.",
      basis: "CORE 1-12 L356 토치 용융 부착, L357 물매 낮은 시트가 겹침 아래, L358 복층 위·아래층 이음 엇갈림(직통 누수 경로·국부 두께 집중); CHECK 3-12",
    },
    {
      id: "wp-v03",
      part: "video",
      area: "도막 방수",
      points: 9,
      prompt:
        "2액형 우레탄 고무계 도막 방수층을 시공한 뒤 외관을 점검하는 장면이다. (1) 보수가 필요한 도막 결함 3군데를 찾아 표시하시오. (2) 이런 결함이 발견되었을 때 원인으로 확인할 사항 2가지를 쓰시오.",
      scene: {
        svg: SCENE_COATING,
        alt: "도막 방수층으로 덮인 옥상 바닥과 파라펫 아래쪽 치켜올림부를 비스듬히 내려다본 장면. 왼쪽 뒤에 드레인, 오른쪽 앞에 주제와 경화제 통이 있고 바닥과 치켜올림부 곳곳에 여러 표면 상태가 보인다",
        caption: "장면: 도막 방수층 외관 점검",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 도막 결함 3군데",
          count: 3,
          spots: [
            { id: "c1", name: "핀홀", x: 176, y: 302, r: 40 },
            { id: "c2", name: "부풀음", x: 352, y: 232, r: 42 },
            { id: "c3", name: "보강포 주름·미함침", x: 502, y: 118, r: 40 },
          ],
        },
        {
          kind: "list",
          label: "(2) 원인으로 확인할 사항 2가지",
          count: 2,
          options: [
            ["바탕수분", "바탕함수", "함수상태", "바탕습기", "수분"],
            ["오염", "바탕오염", "이물질"],
            ["계량", "혼합", "배합", "혼합비", "계량혼합", "혼합속도", "과도한혼합", "기포"],
            ["가사시간", "가사"],
            ["도포량", "도포두께"],
            ["층간상태", "층간", "재도포간격"],
            ["환경", "기상", "온도", "습도"],
          ],
        },
      ],
      explanation:
        "바닥 앞쪽의 작은 구멍들은 핀홀, 가운데 둥글게 솟은 곳은 부풀음, 치켜올림부에서 천의 결이 드러나고 주름진 곳은 보강포가 방수재에 충분히 함침되지 않고 주름진 부위다. 이런 결함이 보이면 바탕 수분·오염, 계량·혼합(지나친 혼합 속도로 생긴 기포 포함), 가사시간, 도포량, 층간 상태와 환경을 순서대로 확인한다. 보호층 시공 전에 부족부를 보완하고 재검사한다.",
      basis: "CORE 1-16 L461 핀홀·부풀음·들뜸 발생 조건, L462 보강포 역할·일체 시공; CORE 1-17 L494 과도한 혼합 속도→기포→핀홀, L496 보호층 전 보완; CORE 1-18 L508 보강포 주름·미함침 점검, L514 미침투 부분 금지; CORE 1-23 L658 하자 원인 확인 순서",
    },
    {
      id: "wp-v04",
      part: "video",
      area: "취약부 보강",
      points: 8,
      prompt:
        "방수층 시공을 마친 옥상의 배수 상태와 취약부를 점검하는 장면이다. 점선 화살표는 설계상 물매 방향이다. (1) 배수·수밀상 잘못된 곳 3군데를 찾아 표시하시오. (2) 드레인으로 물이 고이지 않고 흐르도록 바탕에 두는 경사를 무엇이라 하는지 쓰시오.",
      scene: {
        svg: SCENE_DRAIN,
        alt: "옥상 바닥을 비스듬히 내려다본 장면. 왼쪽 앞과 오른쪽 앞에 드레인이 하나씩 있고, 가운데 뒤에 바닥을 관통하는 배관, 오른쪽 뒤에 설비 기초가 있으며 점선 화살표가 드레인 쪽을 가리킨다",
        caption: "장면: 드레인·관통부 점검",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못된 곳 3군데",
          count: 3,
          spots: [
            { id: "d1", name: "주변보다 높아 물을 가두는 드레인", x: 150, y: 302, r: 44 },
            { id: "d2", name: "배관 관통부 경계의 틈", x: 330, y: 170, r: 36 },
            { id: "d3", name: "보호재 조각으로 막힌 드레인 통수부", x: 484, y: 314, r: 40 },
          ],
        },
        {
          kind: "text",
          label: "(2) 바탕의 경사",
          accept: ["물매", "구배", "배수물매", "배수구배", "경사", "물흐름구배"],
        },
      ],
      explanation:
        "왼쪽 드레인은 주변보다 높은 턱이 되어 둘레에 물이 고여 있다. 드레인은 주변보다 높아 물을 가두지 않도록 물매·높이를 계획한다. 가운데 배관은 관통 주위에 어두운 틈이 남아 있어 방수층과 수밀하게 연결되지 않았다. 오른쪽 드레인은 보호재 조각이 통수부를 막고 있다. 방수층이 연속되어 있어도 통수구가 막히거나 바탕이 낮아 물이 고이면 배수 문제가 남고, 물매가 맞아도 관통부 틈이 열려 있으면 수밀성이 없다.",
      basis: "CORE 1-7 L225 관통부 경계 틈, L226 드레인 입구 높이 역전·보호재로 통수부 막음, L231 드레인이 높은 턱이 되지 않게, L236 판독 사례; CORE 1-6 L197 물매·배수",
    },
    {
      id: "wp-v05",
      part: "video",
      area: "끝단·보호",
      points: 9,
      prompt:
        "파라펫 안쪽으로 치켜올린 시트 방수층의 끝단을 보여 주는 장면이다. (1) 보수가 필요한 하자 2군데를 찾아 표시하시오. (2) 시트 끝단을 눌러 고정하는 ① 부재의 이름을 쓰시오. (3) ① 위쪽 틈을 막아 물이 끝단 뒤로 돌아 들어가지 않게 하는 처리를 쓰시오.",
      scene: {
        svg: SCENE_UPTURN,
        alt: "파라펫 벽면과 바닥을 정면에서 본 장면. 바닥의 시트 방수층이 벽면 아래쪽까지 올라가 있고, 벽면 시트 윗부분에 ①로 표시한 가로 부재가 나사로 붙어 있다. 벽면 시트의 여러 부분 상태가 서로 다르게 보인다",
        caption: "장면: 치켜올림 끝단",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 하자 2군데",
          count: 2,
          spots: [
            { id: "u1", name: "끝단이 고정되지 않아 벽에서 떨어져 처진 시트", x: 566, y: 224, r: 42 },
            { id: "u2", name: "치켜올림부 시트의 찢김", x: 361, y: 235, r: 36 },
          ],
        },
        {
          kind: "text",
          label: "(2) ① 부재",
          accept: ["누름고정판", "누름판", "고정판", "누름철물", "누름바", "누름고정철물", "끝단고정판"],
        },
        {
          kind: "text",
          label: "(3) 수밀 처리",
          accept: ["실링", "실링재", "실링처리", "실링재충전", "실링재처리", "실란트"],
        },
      ],
      explanation:
        "오른쪽 윗부분은 끝단 고정이 끊겨 시트가 벽에서 떨어져 앞으로 처졌다. 이 상태면 물이 시트 뒤로 돌아 들어가고 들뜸이 커진다. 가운데 찢긴 곳은 바탕이 드러난 찢김 하자다. 치켜올림 끝단은 누름고정판 등 지정 부재로 고정하고 윗부분을 실링해 단부의 처짐·들뜸과 물의 우회를 막는다. 하자는 보수하고 재검사한 뒤 보호·마감한다.",
      basis: "CORE 1-14 L410 수직 끝단 누름고정판 등 고정과 실링·처짐/들뜸 방지; CORE 1-12 L359 치켜올림 끝단 고정·실링; CORE 1-21 L591 끝단 고정·들뜸 억제·수밀, L596 보호 전 결함 보수; CORE 1-23 L639 외관 들뜸·찢김",
    },
    {
      id: "wp-v06",
      part: "video",
      area: "실링 방수",
      points: 8,
      prompt:
        "실링 줄눈 두 곳의 단면이다. A는 깊은 줄눈, B는 얕은 줄눈이며 두 줄눈 모두 부재의 움직임을 받아야 한다. (1) ①, (2) ②, (3) ③의 이름을 쓰시오. (4) A·B처럼 예상 움직임(무브먼트)을 따라가야 하는 줄눈을 무엇이라 하는지 쓰시오.",
      scene: {
        svg: SCENE_JOINT,
        alt: "좌우 두 칸의 줄눈 단면도. A칸은 두 부재 사이 깊은 줄눈 안에 둥근 재료 ①이 있고 그 위를 실링재가 채우며, 줄눈 양쪽 윗면에 ③으로 표시한 띠가 붙어 있다. B칸은 바닥이 얕은 줄눈이며 실링재 아래 줄눈 바닥에 ②로 표시한 얇은 띠가 있다",
        caption: "장면: 실링 줄눈 단면",
      },
      blanks: [
        { kind: "text", label: "(1) ①", accept: ["백업재", "백업", "백업로드", "백업폼", "backup재"] },
        { kind: "text", label: "(2) ②", accept: ["본드브레이커", "본드브레이커테이프", "본드브레이크", "bondbreaker"] },
        { kind: "text", label: "(3) ③", accept: ["마스킹테이프", "매스킹테이프", "마스킹", "매스킹", "maskingtape", "보양테이프"] },
        { kind: "text", label: "(4) 줄눈 이름", accept: ["워킹조인트", "워킹줄눈", "워킹", "workingjoint", "워킹조인트줄눈"] },
      ],
      explanation:
        "①은 백업재로, 너무 깊은 줄눈의 바닥을 만들어 지정 깊이를 확보하며 실링재와 붙지 않는 적정 형상이어야 한다. ②는 본드브레이커로, 얕은 줄눈 바닥에 붙여 바닥과의 접착을 끊는다. 두 경우 모두 실링재가 양 측면에만 붙는 2면 접착이 되어 움직임을 따라간다. ③은 마스킹 테이프로 주변 오염을 막고 주걱 마감 뒤 신속히 제거한다. 움직임을 받는 줄눈은 워킹 조인트, 해당 기준의 논워킹 조인트는 3면 접착을 표준으로 한다.",
      basis: "CORE 1-19 L532 워킹 조인트 2면 접착, L533 논워킹 3면, L534 백업재(깊은 줄눈 바닥·비접착), L535 본드브레이커(바닥 접착 분리); CORE 1-20 L556 마스킹, L563 주걱 마감 뒤 마스킹 신속 제거, L565 매스킹 테이프",
    },
    {
      id: "wp-v07",
      part: "video",
      area: "누수 검사",
      points: 9,
      prompt:
        "옥상 방수층을 완성한 뒤 물을 채워 누수 여부를 확인하는 담수 시험 장면의 단면이다. (1) 시험 방법상 잘못된 곳 2군데를 찾아 표시하시오. (2) 표준시방서의 일반 담수 절차에서 누수 여부를 관찰하는 시간(약)을 쓰시오. (3) 누수가 없더라도 시험수를 뺀 뒤 함께 확인해야 하는 상태를 쓰시오.",
      scene: {
        svg: SCENE_PONDING,
        alt: "양쪽에 파라펫이 있는 옥상 슬래브 단면. 방수층이 바닥과 양쪽 파라펫 안쪽으로 이어지고 끝에 고정 부재가 있다. 바닥 위에 물이 채워져 있고 가운데 오른쪽에 슬래브를 관통해 아래층으로 이어지는 드레인 배관이 있으며 물 흐름 화살표가 그려져 있다",
        caption: "장면: 담수 시험",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못된 곳 2군데",
          count: 2,
          spots: [
            { id: "t1", name: "수위가 방수층 끝단보다 높아 끝단이 잠김", x: 58, y: 202, r: 32 },
            { id: "t2", name: "막지 않은 드레인으로 시험수가 빠져나감", x: 402, y: 248, r: 38 },
          ],
        },
        { kind: "number", label: "(2) 관찰 시간", answer: 48, abs: 0, unit: "시간" },
        {
          kind: "text",
          label: "(3) 함께 확인할 상태",
          accept: ["배수상태", "배수", "배수확인", "배수상태확인", "드레인상태", "배수경로", "물매", "드레인막힘", "드레인"],
        },
      ],
      explanation:
        "해당 일반 담수 절차는 배수구에 이물질이 들어가지 않게 막고, 방수층 끝부분이 잠기지 않도록 물을 채워 약 48시간 누수 여부를 확인한다. 장면에서는 드레인을 막지 않아 시험수가 빠져나가고, 왼쪽 파라펫의 방수층 끝단이 수면 아래에 잠겨 있다. 시험 뒤에는 시험수 배출과 드레인·물매·막힘 같은 배수상태도 확인한다. 방수 적합과 배수 적합은 서로 다른 판단이다.",
      basis: "CORE 1-23 L640 담수·살수 시험 조건, L641 배수: 담수 배출 뒤 드레인·물매·막힘, L644 배수구 막음·끝부분 잠기지 않게·약 48시간, L645 시험수 하중·드레인 폐쇄·배수 계획; CHECK 3-23",
    },
    {
      id: "wp-v08",
      part: "video",
      area: "보호층 시공",
      points: 8,
      prompt:
        "방수층 위에 누름 콘크리트를 타설하고 있는 장면이다. (1) 방수층을 손상시키거나 결함을 덮어 버릴 위험이 있는 곳 3군데를 찾아 표시하시오. (2) 누름 콘크리트가 방수층에 대해 하는 역할을 쓰시오. (3) 이 구획 60 m²에 균일 두께 0.07 m로 타설할 때 기하 체적을 구하시오.",
      scene: {
        svg: SCENE_TOPPING,
        alt: "옥상을 비스듬히 내려다본 장면. 뒤쪽은 줄눈 선이 있는 콘크리트가 이미 타설되어 있고 앞쪽은 방수층이 드러나 있다. 왼쪽 앞에서 작업자가 손수레를 밀고, 가운데 앞에 철근이 놓여 있으며 타설 경계 가까이에 방수층 표면이 보인다",
        caption: "장면: 누름 콘크리트 타설",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험한 곳 3군데",
          count: 3,
          spots: [
            { id: "k1", name: "보호 조치 없이 방수층 위를 다니는 손수레", x: 218, y: 310, r: 45 },
            { id: "k2", name: "방수층 위에 직접 내려놓은 철근", x: 420, y: 334, r: 42 },
            { id: "k3", name: "보수하지 않은 찢김을 덮으려는 타설", x: 523, y: 239, r: 36 },
          ],
        },
        {
          kind: "text",
          label: "(2) 역할",
          accept: ["방수층보호", "방수층의보호", "방수층을보호", "보호", "2차보호", "방수층2차보호", "방수층의2차보호", "보호층", "누름보호"],
        },
        { kind: "number", label: "(3) 기하 체적", answer: 4.2, tolerance: 0.005, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "손수레를 보호 조치 없이 방수층 위로 다니게 하면 바퀴와 다리에 방수층이 찢길 수 있다. 철근을 방수층 위에 직접 내려놓으면 끝에 찍혀 손상된다. 타설 경계 바로 앞의 찢김을 보수하지 않고 덮으면 결함이 콘크리트 아래에 숨는다. 누름 콘크리트는 방수층을 2차로 보호하는 층이므로 타설 전에 방수층 검사·보수와 손상 방지 계획을 먼저 세운다. 체적은 60 × 0.07 = 4.2 m³이며 0.07 m는 이 예제의 조건이다.",
      basis: "CORE 1-22 L611 누름 콘크리트=방수층 2차 보호, L615 타설 전 방수층 검사·보수·미완료 결함 덮지 않음, L623 체적 계산 방식(100 m²×0.08 m=8 m³, 공통 최소두께 아님), L625 철근·손수레·압송관 손상 방지; CORE 1-21 L596",
    },
    {
      id: "wp-v09",
      part: "video",
      area: "시트 방수",
      points: 8,
      prompt:
        "토치로 녹여 붙이는 개량 아스팔트 시트 방수의 단면 장면을 다시 본다. (1) 이 공법에서 시트를 붙이는 방식: 시트 뒷면과 바탕을 균일하게 가열해 ( )시키고 눌러 부착한다. 빈칸을 쓰시오. (2) 해당 표준의 벽면 조항에서 시트 겹침은 길이·너비 모두 몇 mm 이상인가? (3) B처럼 위·아래층 이음을 같은 위치에 두면 생기는 문제 2가지를 쓰시오.",
      scene: {
        svg: SCENE_LAP,
        alt: "위아래 두 칸으로 나뉜 단면도. A칸은 콘크리트 위에 시트 세 장이 두 곳에서 겹쳐 있고, B칸은 콘크리트 위에 시트를 위층과 아래층 두 겹으로 붙였으며 각 층에 이음 표시가 두 개씩 있다. 두 칸 모두 왼쪽이 높은 쪽, 오른쪽이 낮은 쪽이라는 물매 화살표가 있다",
        caption: "장면: 시트 겹침·복층 이음 단면",
      },
      blanks: [
        { kind: "text", label: "(1) 빈칸", accept: ["용융", "녹여", "용융시켜", "녹임"] },
        { kind: "number", label: "(2) 벽면 겹침", answer: 100, abs: 0, unit: "mm" },
        {
          kind: "list",
          label: "(3) 문제 2가지",
          count: 2,
          options: [
            ["직통 누수 경로", "직통누수경로", "누수 경로가 곧게 이어짐", "물길이 한 곳으로 이어짐"],
            ["국부 두께 집중", "두께 집중", "이음부 두께 집중", "국부적인 두께 증가", "단차"],
          ],
        },
      ],
      explanation:
        "해당 표준공법은 시트 뒷면과 바탕을 균일하게 가열해 용융시키고 눌러 부착하며, 과열·손상과 접합 불량을 줄인다. 일반부 겹침(길이방향 200 mm·너비방향 100 mm 이상)을 벽면에 그대로 쓰지 않고, 해당 벽면 조항의 길이·너비 모두 100 mm 이상 조건을 구별해 적용한다. 복층 시공에서 위·아래층 이음이 겹치면 물이 곧바로 빠져나가는 직통 누수 경로가 생기고 그 위치에 두께가 몰리므로 이음을 엇갈리게 배치한다. 압착 뒤 이음에서 밀려나온 아스팔트는 상세에 따라 재손질한다.",
      basis: "CORE 1-12 L356 토치 용융 부착, L358 복층 이음 엇갈림(직통 누수 경로·국부 두께 집중), L361 벽면 조항 길이·너비 모두 100mm 이상, L364 밀려나온 아스팔트 재손질",
    },
    {
      id: "wp-v10",
      part: "video",
      area: "취약부 보강",
      points: 8,
      prompt:
        "방수층 시공을 마친 옥상의 드레인·관통부·설비 기초 장면을 다시 본다. (1) 오른쪽 뒤 설비 기초처럼 방수층 위에 놓이는 설비 기초를 계획할 때 확보해야 하는 조건 2가지를 쓰시오. (2) 가운데 배관 관통부의 경계 틈을 모르타르·실링 등으로 보수한 뒤에도 추가로 확인해야 하는 것을 고르시오.",
      scene: {
        svg: SCENE_DRAIN,
        alt: "옥상 바닥을 비스듬히 내려다본 장면. 왼쪽 앞과 오른쪽 앞에 드레인이 하나씩 있고, 가운데 뒤에 바닥을 관통하는 배관, 오른쪽 뒤에 설비 기초가 있으며 점선 화살표가 드레인 쪽을 가리킨다",
        caption: "장면: 드레인·관통부·설비 기초",
      },
      blanks: [
        {
          kind: "list",
          label: "(1) 설비 기초 조건 2가지",
          count: 2,
          options: [
            ["배수를 방해하지 않음", "배수 방해 금지", "물 흐름을 막지 않음", "배수 경로 확보"],
            ["방수 시공과 보수 및 점검이 가능한 공간", "점검 공간 확보", "보수 점검 접근", "시공 및 점검 공간", "방수 시공 가능 공간"],
          ],
        },
        {
          kind: "choice",
          label: "(2) 추가 확인",
          options: [
            "배관 외면 도장 상태만 확인하면 된다",
            "그 위에 이어지는 방수층의 보강·접합 상세",
            "드레인 개수를 고정값으로 늘린다",
          ],
          answer: [1],
        },
      ],
      explanation:
        "설비 기초는 배수를 방해하지 않고 방수 시공·보수·점검이 가능하도록 다른 공종과 조정하며, 이후 천공·고정철물이 방수층을 관통하는지도 확인한다. 관통부의 틈을 적합한 재료로 보수하더라도 위에 이어지는 방수층의 보강·접합 상세까지 확인해야 수밀이 확보된다. 물매가 적절해도 관통부 틈이 열려 있으면 수밀성이 확보되지 않는다. 드레인의 개수·위치·상세 치수는 지붕 면적·형상·강우·설계조건과 적용 시방을 따른다.",
      basis: "CORE 1-7 L227 설비기초 위치·점검 공간, L230 관통부 틈 보수 후 방수층 보강·접합 상세 확인, L231 드레인 개수·위치는 설계조건·시방, L232 설비 기초 배수·점검·천공, L236 판독 사례",
    },
    {
      id: "wp-v11",
      part: "video",
      area: "실링 방수",
      points: 8,
      prompt:
        "실링 줄눈 두 곳의 단면 장면을 다시 본다. (1) 이 줄눈의 실링 공정 순서로 알맞은 것을 고르시오. (2) 실링재의 이음은 줄눈 교차부·코너를 피해 어떤 형태로 잇는지 쓰시오. (3) 2성분형 실링재를 건에 채울 때 들어가지 않게 해야 하는 것을 쓰시오.",
      scene: {
        svg: SCENE_JOINT,
        alt: "좌우 두 칸의 줄눈 단면도. A칸은 두 부재 사이 깊은 줄눈 안에 둥근 재료 ①이 있고 그 위를 실링재가 채우며, 줄눈 양쪽 윗면에 ③으로 표시한 띠가 붙어 있다. B칸은 바닥이 얕은 줄눈이며 실링재 아래 줄눈 바닥에 ②로 표시한 얇은 띠가 있다",
        caption: "장면: 실링 줄눈 단면",
      },
      blanks: [
        {
          kind: "choice",
          label: "(1) 공정 순서",
          options: [
            "피착면 청소 → 마스킹 → 프라이머 → 충전 → 주걱 마감 → 마스킹 제거",
            "프라이머 → 피착면 청소 → 충전 → 마스킹 → 주걱 마감 → 마스킹 제거",
            "피착면 청소 → 충전 → 프라이머 → 마스킹 → 마스킹 제거 → 주걱 마감",
          ],
          answer: [0],
        },
        { kind: "text", label: "(2) 이음 형태", accept: ["경사이음", "경사 이음", "비스듬한이음", "사선이음"] },
        { kind: "text", label: "(3)", accept: ["기포", "공기", "공기방울"] },
      ],
      explanation:
        "실링은 피착면 청소·건조와 지정 깊이/접착 구조 확인, 마스킹·프라이머(지정 건조), 조제, 충전, 주걱 마감, 마스킹 신속 제거, 양생·보양의 순서로 이어진다. 주걱으로 눌러 접착과 평활성을 확보한 뒤 마스킹 테이프를 실링과 피착면을 해치지 않는 각도로 바로 뗀다. 이음은 교차부·코너를 피하는 경사이음 등으로 처리한다. 2성분형은 지정 비율로 균일하게 비비고 건에 기포가 들어가지 않게 채우며, 1액형에서 표면에 막이 생긴 재료는 쓰지 않는다.",
      basis: "CORE 1-20 L555-559 피착면·마스킹·프라이머·조제·충전·마감·양생 공정, L561 2성분형 기포 방지·1액형 이상 재료, L562 프라이머 지정 건조 뒤 충전, L563 경사이음·주걱 마감 뒤 마스킹 신속 제거",
    },
    {
      id: "wp-v12",
      part: "video",
      area: "누수 검사",
      points: 8,
      prompt:
        "옥상 담수 시험 단면 장면을 다시 본다. (1) 시험을 계획할 때 시험수에 대해 구조상 검토해야 하는 것을 쓰시오. (2) 담수 외에 지붕 부위별 누수 경로를 확인하는 데 쓰는 누수시험 방법을 쓰시오. (3) 누수가 발견되어 보수할 때, 구조체 뒤쪽의 물 진입 경로를 차단하는 보수 방식의 이름을 쓰시오. (4) 관통 균열 등에 보수재를 채우는 보수 방식의 이름을 쓰시오.",
      scene: {
        svg: SCENE_PONDING,
        alt: "양쪽에 파라펫이 있는 옥상 슬래브 단면. 방수층이 바닥과 양쪽 파라펫 안쪽으로 이어지고 끝에 고정 부재가 있다. 바닥 위에 물이 채워져 있고 가운데 오른쪽에 슬래브를 관통해 아래층으로 이어지는 드레인 배관이 있으며 물 흐름 화살표가 그려져 있다",
        caption: "장면: 담수 시험 단면",
      },
      blanks: [
        { kind: "text", label: "(1) 검토 대상", accept: ["하중", "시험수하중", "시험수의하중", "물의하중", "수하중"] },
        { kind: "text", label: "(2) 시험 방법", accept: ["살수시험", "살수", "살수 시험"] },
        { kind: "text", label: "(3) 보수 방식", accept: ["배면주입", "배면 주입", "배면주입공법"] },
        { kind: "text", label: "(4) 보수 방식", accept: ["균열부주입", "균열주입", "균열부 주입", "균열 주입", "주입공법"] },
      ],
      explanation:
        "담수 시험은 시험수의 하중·구획·드레인 폐쇄와 비상 배수, 시험 뒤 배수상태를 함께 계획하며 모든 부위에 같은 수심·시간을 강제하지 않는다. 담수·살수 등 조건이 다른 시험 결과를 같은 것으로 비교하지 않는다. 보수는 관통균열 등에 보수재를 채우는 균열부 주입, 구조체 뒤쪽의 물 진입 경로를 막는 배면 주입, 방수층 재형성, 표면·국부 보수로 구분하며, 물이 잠시 멈췄다는 사실만으로 장기 성능을 확정하지 않고 재검사한다.",
      basis: "CORE 1-23 L640 담수·살수 시험, L645 시험수 하중·구획·드레인 폐쇄·배수 계획, L647 살수·담수로 부위별 경로 확인, L651 균열부 주입, L652 배면 주입, L646 보수재 선정·장기 성능",
    },
  ],
};
