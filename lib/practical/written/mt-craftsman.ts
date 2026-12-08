import type { WrittenSet } from "../written-types";

/**
 * 자기비파괴검사기능사 실기 판독 연습 (과목: 자기비파괴검사 실무, 작업형 30분·100점)
 * 근거: 공개 실기 문제(자분탐상작업: 비형광-건식자분·극간법, 지시 분류표, 기록·실격 규칙)와
 *       passmate-store-pdf/_production/jobs/dm/draft (CORE·SHEET·CHECK, 사실 검수 완료본).
 * 공개 문제 문장과 표준 원문을 옮기지 않고, 원고에 없는 표준 수치(선형 판단 비율·연속 간격·허용 등급)는 쓰지 않는다.
 * 장면은 PASSMATE가 직접 그린 SVG다. 격자·눈금 장면의 지시 좌표는 data-mm 속성의 mm 값에서 계산했다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const FRAME = `<rect width="640" height="400" fill="#ffffff"/>`;

/** mt-01 극간법 배치(위에서 본 모습)와 균열 A~C */
const SCENE_YOKE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="60" y="60" width="520" height="300" rx="10" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<text x="76" y="86" font-size="15" font-weight="700" fill="#1e3a5f">시험편</text>
<path d="M455 98 C 520 70, 560 50, 626 40" stroke="#1e3a5f" stroke-width="3" fill="none"/>
<rect x="183" y="112" width="24" height="104" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="433" y="112" width="24" height="104" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="175" y="96" width="290" height="32" rx="12" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="280" y="76" width="80" height="22" rx="8" fill="#1e3a5f"/>
<rect x="175" y="212" width="40" height="36" rx="5" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="425" y="212" width="40" height="36" rx="5" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<text x="195" y="270" font-size="13" fill="#1e3a5f" text-anchor="middle">자극</text>
<text x="445" y="270" font-size="13" fill="#1e3a5f" text-anchor="middle">자극</text>
<polyline points="275,200 278,212 273,224 277,238 272,250 276,262" fill="none" stroke="#1e3a5f" stroke-width="2.5" stroke-linejoin="round"/>
<text x="252" y="208" font-size="16" font-weight="700" fill="#1e3a5f">A</text>
<polyline points="315,290 327,293 339,288 351,292 365,289" fill="none" stroke="#1e3a5f" stroke-width="2.5" stroke-linejoin="round"/>
<text x="334" y="316" font-size="16" font-weight="700" fill="#1e3a5f">B</text>
<polyline points="390,195 393,207 388,219 392,231 387,243 391,255" fill="none" stroke="#1e3a5f" stroke-width="2.5" stroke-linejoin="round"/>
<text x="398" y="196" font-size="16" font-weight="700" fill="#1e3a5f">C</text>
</svg>`;

/** mt-03 자화 방법 네 가지 */
const SCENE_METHODS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="14" y="14" width="300" height="182" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="326" y="14" width="300" height="182" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="14" y="204" width="300" height="182" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="326" y="204" width="300" height="182" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<text x="28" y="42" font-size="20" font-weight="700" fill="#1e3a5f">①</text>
<text x="340" y="42" font-size="20" font-weight="700" fill="#1e3a5f">②</text>
<text x="28" y="232" font-size="20" font-weight="700" fill="#1e3a5f">③</text>
<text x="340" y="232" font-size="20" font-weight="700" fill="#1e3a5f">④</text>
<!-- ① 시험체 양 끝을 전극에 물려 축으로 통전 -->
<rect x="48" y="72" width="22" height="80" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="262" y="72" width="22" height="80" rx="4" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="70" y="98" width="192" height="28" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<line x1="96" y1="86" x2="232" y2="86" stroke="#2563eb" stroke-width="2.5"/>
<path d="M232 80 L244 86 L232 92 Z" fill="#2563eb"/>
<text x="166" y="78" font-size="13" fill="#2563eb" text-anchor="middle">전류</text>
<path d="M59 152 L59 176 L140 176" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<path d="M273 152 L273 176 L196 176" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<rect x="140" y="164" width="56" height="24" rx="5" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<text x="168" y="181" font-size="12" fill="#1e3a5f" text-anchor="middle">전원</text>
<!-- ② 코일 안에 시험체 -->
<rect x="356" y="98" width="240" height="28" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="436" cy="112" rx="8" ry="32" fill="none" stroke="#2563eb" stroke-width="4"/>
<ellipse cx="454" cy="112" rx="8" ry="32" fill="none" stroke="#2563eb" stroke-width="4"/>
<ellipse cx="472" cy="112" rx="8" ry="32" fill="none" stroke="#2563eb" stroke-width="4"/>
<ellipse cx="490" cy="112" rx="8" ry="32" fill="none" stroke="#2563eb" stroke-width="4"/>
<ellipse cx="508" cy="112" rx="8" ry="32" fill="none" stroke="#2563eb" stroke-width="4"/>
<path d="M436 144 L436 176 L452 176" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<path d="M508 144 L508 176 L500 176" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<rect x="450" y="164" width="52" height="24" rx="5" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<text x="476" y="181" font-size="12" fill="#1e3a5f" text-anchor="middle">전원</text>
<!-- ③ 판 위에 두 전극(손잡이형)을 대고 통전 -->
<path d="M40 330 L280 330 L300 360 L60 360 Z" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<line x1="104" y1="262" x2="122" y2="334" stroke="#1e3a5f" stroke-width="11" stroke-linecap="round"/>
<line x1="122" y1="334" x2="125" y2="344" stroke="#94a3b8" stroke-width="4"/>
<line x1="236" y1="262" x2="218" y2="334" stroke="#1e3a5f" stroke-width="11" stroke-linecap="round"/>
<line x1="218" y1="334" x2="215" y2="344" stroke="#94a3b8" stroke-width="4"/>
<path d="M104 262 C 110 236, 140 230, 146 232" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<path d="M236 262 C 230 236, 200 230, 196 232" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<rect x="144" y="220" width="54" height="24" rx="5" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<text x="171" y="237" font-size="12" fill="#1e3a5f" text-anchor="middle">전원</text>
<!-- ④ 중공 시험체 안을 지나는 도체 -->
<rect x="390" y="268" width="170" height="62" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="560" cy="299" rx="12" ry="31" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="390" cy="299" rx="12" ry="31" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<ellipse cx="390" cy="299" rx="7" ry="20" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="392" y1="299" x2="560" y2="299" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 5"/>
<line x1="352" y1="299" x2="392" y2="299" stroke="#1e3a5f" stroke-width="6" stroke-linecap="round"/>
<line x1="572" y1="299" x2="604" y2="299" stroke="#1e3a5f" stroke-width="6" stroke-linecap="round"/>
<path d="M352 299 L352 364 L446 364" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<path d="M604 299 L604 364 L502 364" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<rect x="446" y="352" width="56" height="24" rx="5" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<text x="474" y="369" font-size="12" fill="#1e3a5f" text-anchor="middle">전원</text>
<line x1="420" y1="256" x2="520" y2="256" stroke="#2563eb" stroke-width="2.5"/>
<path d="M520 250 L532 256 L520 262 Z" fill="#2563eb"/>
<text x="470" y="248" font-size="13" fill="#2563eb" text-anchor="middle">전류(도체)</text>
</svg>`;

/** mt-04 둥근 봉의 축 방향 통전과 균열 P·Q */
const SCENE_HEAD_SHOT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<rect x="70" y="128" width="30" height="124" rx="5" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="540" y="128" width="30" height="124" rx="5" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="100" y="160" width="440" height="60" rx="8" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="104" y="168" width="432" height="8" rx="4" fill="#ffffff" opacity="0.8"/>
<line x1="150" y1="138" x2="476" y2="138" stroke="#2563eb" stroke-width="3"/>
<path d="M476 131 L490 138 L476 145 Z" fill="#2563eb"/>
<text x="320" y="128" font-size="15" fill="#2563eb" text-anchor="middle">전류</text>
<polyline points="170,190 186,193 202,188 218,192 234,189 250,191" fill="none" stroke="#1e3a5f" stroke-width="2.5" stroke-linejoin="round"/>
<text x="204" y="214" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">P</text>
<polyline points="420,166 423,178 418,190 422,202 419,214" fill="none" stroke="#1e3a5f" stroke-width="2.5" stroke-linejoin="round"/>
<text x="440" y="198" font-size="16" font-weight="700" fill="#1e3a5f">Q</text>
<path d="M85 252 L85 340 L260 340" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<path d="M555 252 L555 340 L380 340" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<rect x="260" y="322" width="120" height="38" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<text x="320" y="347" font-size="14" fill="#1e3a5f" text-anchor="middle">자화 전원</text>
<text x="40" y="48" font-size="15" font-weight="700" fill="#1e3a5f">둥근 봉 (옆에서 본 모습)</text>
</svg>`;

/** mt-05 코일 속 봉과 균열 R·S */
const SCENE_COIL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
<text x="40" y="48" font-size="15" font-weight="700" fill="#1e3a5f">둥근 봉 (옆에서 본 모습)</text>
<path d="M110 268 L130 226 L150 268 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<path d="M490 268 L510 226 L530 268 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<line x1="60" y1="268" x2="580" y2="268" stroke="#94a3b8" stroke-width="2"/>
<rect x="80" y="176" width="480" height="50" rx="8" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="84" y="183" width="472" height="7" rx="3" fill="#ffffff" opacity="0.8"/>
<ellipse cx="262" cy="201" rx="10" ry="50" fill="none" stroke="#2563eb" stroke-width="5"/>
<ellipse cx="284" cy="201" rx="10" ry="50" fill="none" stroke="#2563eb" stroke-width="5"/>
<ellipse cx="306" cy="201" rx="10" ry="50" fill="none" stroke="#2563eb" stroke-width="5"/>
<ellipse cx="328" cy="201" rx="10" ry="50" fill="none" stroke="#2563eb" stroke-width="5"/>
<ellipse cx="350" cy="201" rx="10" ry="50" fill="none" stroke="#2563eb" stroke-width="5"/>
<ellipse cx="372" cy="201" rx="10" ry="50" fill="none" stroke="#2563eb" stroke-width="5"/>
<path d="M262 251 L262 330 L270 330" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<path d="M372 251 L372 330 L366 330" stroke="#1e3a5f" stroke-width="2" fill="none"/>
<rect x="268" y="316" width="100" height="32" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<text x="318" y="337" font-size="14" fill="#1e3a5f" text-anchor="middle">자화 전원</text>
<polyline points="120,203 136,206 152,201 168,205 184,202 200,204" fill="none" stroke="#1e3a5f" stroke-width="2.5" stroke-linejoin="round"/>
<text x="160" y="166" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">R</text>
<polyline points="462,180 465,191 460,202 464,213 461,223" fill="none" stroke="#1e3a5f" stroke-width="2.5" stroke-linejoin="round"/>
<text x="463" y="166" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">S</text>
</svg>`;

/** mt-06 작업 카드 A~E (순서 섞임) */
const SCENE_STEPS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<text x="320" y="52" font-size="17" font-weight="700" fill="#1e3a5f" text-anchor="middle">작업 카드 (순서가 섞여 있음)</text>
<rect x="14" y="80" width="114" height="250" rx="12" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<rect x="139" y="80" width="114" height="250" rx="12" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<rect x="264" y="80" width="114" height="250" rx="12" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<rect x="389" y="80" width="114" height="250" rx="12" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<rect x="514" y="80" width="114" height="250" rx="12" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
<text x="71" y="112" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle">A</text>
<text x="196" y="112" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle">B</text>
<text x="321" y="112" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle">C</text>
<text x="446" y="112" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle">D</text>
<text x="571" y="112" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle">E</text>
<!-- 판(공통) -->
<rect x="26" y="218" width="90" height="16" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="151" y="218" width="90" height="16" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="276" y="218" width="90" height="16" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="401" y="218" width="90" height="16" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="526" y="218" width="90" height="16" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="1.5"/>
<!-- A 돋보기와 자 -->
<line x1="40" y1="216" x2="80" y2="216" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
<circle cx="78" cy="170" r="20" fill="#dbeafe" stroke="#1e3a5f" stroke-width="3"/>
<line x1="64" y1="185" x2="48" y2="204" stroke="#1e3a5f" stroke-width="5" stroke-linecap="round"/>
<rect x="30" y="140" width="16" height="54" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<line x1="30" y1="150" x2="38" y2="150" stroke="#1e3a5f" stroke-width="1"/>
<line x1="30" y1="160" x2="38" y2="160" stroke="#1e3a5f" stroke-width="1"/>
<line x1="30" y1="170" x2="38" y2="170" stroke="#1e3a5f" stroke-width="1"/>
<line x1="30" y1="180" x2="38" y2="180" stroke="#1e3a5f" stroke-width="1"/>
<!-- B 분무 캔과 닦기 -->
<rect x="164" y="146" width="24" height="52" rx="6" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="170" y="136" width="12" height="10" fill="#1e3a5f"/>
<path d="M190 140 L214 150 M190 140 L216 140 M190 140 L214 130" stroke="#2563eb" stroke-width="2"/>
<rect x="198" y="196" width="34" height="16" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<!-- C 요크(통전)와 자분 뿌리기 -->
<path d="M288 218 L288 166 L330 166 L330 218" fill="none" stroke="#2563eb" stroke-width="7"/>
<path d="M336 150 C 346 140, 362 140, 362 156 C 362 168, 350 172, 342 166 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<circle cx="336" cy="180" r="2" fill="#334155"/><circle cx="344" cy="190" r="2" fill="#334155"/><circle cx="330" cy="196" r="2" fill="#334155"/><circle cx="340" cy="204" r="2" fill="#334155"/><circle cx="350" cy="200" r="2" fill="#334155"/>
<text x="309" y="160" font-size="11" fill="#2563eb" text-anchor="middle">ON</text>
<!-- D 걸레·캔 -->
<rect x="410" y="150" width="22" height="48" rx="6" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="415" y="140" width="12" height="10" fill="#1e3a5f"/>
<path d="M442 196 C 452 186, 470 186, 482 196 L 478 212 L 446 212 Z" fill="#ffffff" stroke="#1e3a5f" stroke-width="1.5"/>
<!-- E 요크(통전) 유지와 바람 불기 -->
<path d="M538 218 L538 166 L580 166 L580 218" fill="none" stroke="#2563eb" stroke-width="7"/>
<text x="559" y="160" font-size="11" fill="#2563eb" text-anchor="middle">ON</text>
<path d="M590 150 C 600 140, 616 140, 616 156 C 616 168, 604 172, 596 166 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<path d="M590 176 C 582 184, 586 192, 578 200 M600 178 C 592 188, 596 196, 588 206" stroke="#94a3b8" stroke-width="2" fill="none"/>
<!-- 설명 -->
<text x="71" y="268" font-size="13" fill="#1e3a5f" text-anchor="middle">지시 관찰</text>
<text x="71" y="288" font-size="13" fill="#1e3a5f" text-anchor="middle">위치 기록</text>
<text x="196" y="268" font-size="13" fill="#1e3a5f" text-anchor="middle">표면 세척</text>
<text x="196" y="288" font-size="13" fill="#1e3a5f" text-anchor="middle">건조</text>
<text x="321" y="268" font-size="13" fill="#1e3a5f" text-anchor="middle">통전하면서</text>
<text x="321" y="288" font-size="13" fill="#1e3a5f" text-anchor="middle">자분 뿌리기</text>
<text x="446" y="268" font-size="13" fill="#1e3a5f" text-anchor="middle">자분 제거</text>
<text x="446" y="288" font-size="13" fill="#1e3a5f" text-anchor="middle">세척·방청</text>
<text x="571" y="268" font-size="13" fill="#1e3a5f" text-anchor="middle">통전 유지</text>
<text x="571" y="288" font-size="13" fill="#1e3a5f" text-anchor="middle">여분 자분 불기</text>
</svg>`;

/* ── 격자 장면 공통: mm → 화면 좌표 ── */
function gridLines(x0: number, y0: number, wmm: number, hmm: number, ppm: number, step: number, major: number) {
  let s = "";
  for (let m = 0; m <= wmm; m += step) {
    const x = x0 + m * ppm;
    s += `<line x1="${x}" y1="${y0 - hmm * ppm}" x2="${x}" y2="${y0}" stroke="#94a3b8" stroke-width="${m % major === 0 ? 1.4 : 0.6}" opacity="${m % major === 0 ? 0.9 : 0.6}"/>`;
  }
  for (let m = 0; m <= hmm; m += step) {
    const y = y0 - m * ppm;
    s += `<line x1="${x0}" y1="${y}" x2="${x0 + wmm * ppm}" y2="${y}" stroke="#94a3b8" stroke-width="${m % major === 0 ? 1.4 : 0.6}" opacity="${m % major === 0 ? 0.9 : 0.6}"/>`;
  }
  return s;
}
function axisLabels(x0: number, y0: number, wmm: number, hmm: number, ppm: number, major: number) {
  let s = "";
  for (let m = 0; m <= wmm; m += major) s += `<text x="${x0 + m * ppm}" y="${y0 + 18}" font-size="12" fill="#1e3a5f" text-anchor="middle">${m}</text>`;
  for (let m = major; m <= hmm; m += major) s += `<text x="${x0 - 8}" y="${y0 - m * ppm + 4}" font-size="12" fill="#1e3a5f" text-anchor="end">${m}</text>`;
  return s;
}
/** 자분 지시 선분 (mm 좌표) */
function seg(x0: number, y0: number, ppm: number, a: number, b: number, c: number, d: number, w = 4) {
  return `<line data-mm="${a},${b},${c},${d}" x1="${x0 + a * ppm}" y1="${y0 - b * ppm}" x2="${x0 + c * ppm}" y2="${y0 - d * ppm}" stroke="#334155" stroke-width="${w}" stroke-linecap="round"/>`;
}
/** 자분 지시 점 (mm 좌표, 반지름 mm) */
function dot(x0: number, y0: number, ppm: number, a: number, b: number, rmm: number) {
  return `<circle data-mm="${a},${b},${rmm}" cx="${x0 + a * ppm}" cy="${y0 - b * ppm}" r="${rmm * ppm}" fill="#334155"/>`;
}

/** mt-07 위치 기록: 200 × 120 mm 시험편, 2.4 px/mm, 기준점 O = (90, 335) */
const P7 = { x0: 90, y0: 335, ppm: 2.4 };
const SCENE_COORD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="${P7.x0}" y="${P7.y0 - 120 * P7.ppm}" width="${200 * P7.ppm}" height="${120 * P7.ppm}" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
${gridLines(P7.x0, P7.y0, 200, 120, P7.ppm, 10, 50)}
${axisLabels(P7.x0, P7.y0, 200, 120, P7.ppm, 50)}
<text x="612" y="${P7.y0 + 36}" font-size="12" fill="#1e3a5f" text-anchor="middle">X(mm)</text>
<text x="${P7.x0 - 8}" y="${P7.y0 - 120 * P7.ppm - 10}" font-size="12" fill="#1e3a5f" text-anchor="end">Y(mm)</text>
<circle cx="${P7.x0}" cy="${P7.y0}" r="6" fill="#1e3a5f"/>
<text x="${P7.x0 + 8}" y="${P7.y0 + 40}" font-size="13" font-weight="700" fill="#1e3a5f">기준점 O</text>
<text x="400" y="${P7.y0 + 40}" font-size="13" fill="#1e3a5f">격자 1칸 = 10 mm</text>
${seg(P7.x0, P7.y0, P7.ppm, 35, 80, 55, 80)}
${dot(P7.x0, P7.y0, P7.ppm, 70, 30, 2)}
${seg(P7.x0, P7.y0, P7.ppm, 110, 60, 125, 75)}
${seg(P7.x0, P7.y0, P7.ppm, 155, 20, 155, 45)}
</svg>`;

/** mt-08 지시 가~라 */
const SCENE_CLASSIFY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="40" y="50" width="560" height="310" rx="10" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<line x1="320" y1="64" x2="320" y2="346" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 6"/>
<line x1="54" y1="205" x2="586" y2="205" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 6"/>
<circle cx="78" cy="84" r="16" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><text x="78" y="90" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">가</text>
<circle cx="358" cy="84" r="16" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><text x="358" y="90" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">나</text>
<circle cx="78" cy="238" r="16" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><text x="78" y="244" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">다</text>
<circle cx="358" cy="238" r="16" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><text x="358" y="244" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">라</text>
<polyline points="110,158 128,146 144,152 162,134 180,142 198,126 222,134 240,124" fill="none" stroke="#334155" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
<polyline points="162,134 168,118 176,110" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
<line x1="395" y1="140" x2="545" y2="140" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
<ellipse cx="180" cy="285" rx="11" ry="9" fill="#334155"/>
<line x1="390" y1="286" x2="410" y2="285" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
<line x1="416" y1="285" x2="432" y2="286" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
<line x1="438" y1="286" x2="460" y2="285" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
<line x1="466" y1="285" x2="482" y2="286" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
<line x1="488" y1="286" x2="510" y2="285" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
</svg>`;

/** mt-09 분산지시 찾기: 120 × 70 mm, 4 px/mm, 원점 (80, 350) */
const P9 = { x0: 80, y0: 350, ppm: 4 };
const SCENE_SCATTER = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="${P9.x0}" y="${P9.y0 - 70 * P9.ppm}" width="${120 * P9.ppm}" height="${70 * P9.ppm}" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
${gridLines(P9.x0, P9.y0, 120, 70, P9.ppm, 10, 50)}
<text x="${P9.x0}" y="${P9.y0 + 26}" font-size="13" fill="#1e3a5f">격자 1칸 = 10 mm</text>
${dot(P9.x0, P9.y0, P9.ppm, 22, 43, 0.9)}
${dot(P9.x0, P9.y0, P9.ppm, 27, 47, 0.9)}
${dot(P9.x0, P9.y0, P9.ppm, 26, 42, 0.9)}
${dot(P9.x0, P9.y0, P9.ppm, 60, 20, 1)}
${dot(P9.x0, P9.y0, P9.ppm, 88, 25, 1)}
<text x="${P9.x0 + 60 * P9.ppm}" y="${P9.y0 - 20 * P9.ppm + 22}" font-size="15" font-weight="700" fill="#2563eb" text-anchor="middle">L</text>
<text x="${P9.x0 + 88 * P9.ppm}" y="${P9.y0 - 25 * P9.ppm + 22}" font-size="15" font-weight="700" fill="#2563eb" text-anchor="middle">L</text>
${seg(P9.x0, P9.y0, P9.ppm, 76, 55, 80, 55, 3.5)}
${seg(P9.x0, P9.y0, P9.ppm, 81, 55, 85, 55.3, 3.5)}
${seg(P9.x0, P9.y0, P9.ppm, 86, 55.3, 91, 55, 3.5)}
${seg(P9.x0, P9.y0, P9.ppm, 92, 55, 96, 55.2, 3.5)}
${seg(P9.x0, P9.y0, P9.ppm, 97, 55.2, 102, 55, 3.5)}
${seg(P9.x0, P9.y0, P9.ppm, 98, 10, 112, 10, 3.5)}
</svg>`;

/** mt-10 길이 측정: 60 × 40 mm 확대, 8 px/mm, 기준점 O = (90, 360) */
const P10 = { x0: 90, y0: 360, ppm: 8 };
const SCENE_LENGTH = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="${P10.x0}" y="${P10.y0 - 40 * P10.ppm}" width="${60 * P10.ppm}" height="${40 * P10.ppm}" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>
${gridLines(P10.x0, P10.y0, 60, 40, P10.ppm, 5, 10)}
${axisLabels(P10.x0, P10.y0, 60, 40, P10.ppm, 10)}
<circle cx="${P10.x0}" cy="${P10.y0}" r="6" fill="#1e3a5f"/>
<text x="${P10.x0 - 10}" y="${P10.y0 + 34}" font-size="13" font-weight="700" fill="#1e3a5f">O</text>
<text x="590" y="${P10.y0 + 18}" font-size="12" fill="#1e3a5f">X(mm)</text>
<text x="${P10.x0 - 8}" y="22" font-size="12" fill="#1e3a5f" text-anchor="end">Y(mm)</text>
<text x="380" y="${P10.y0 + 34}" font-size="13" fill="#1e3a5f">가는 격자 1칸 = 5 mm</text>
${seg(P10.x0, P10.y0, P10.ppm, 15, 5, 39, 23, 4.5)}
</svg>`;

/** mt-11 작업대 */
const SCENE_BENCH = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="14" y="120" width="612" height="266" rx="14" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<text x="30" y="104" font-size="15" font-weight="700" fill="#1e3a5f">작업대 (비형광·건식·극간법 시험)</text>
<!-- 요크 -->
<path d="M48 250 L48 176 L148 176 L148 250" fill="none" stroke="#2563eb" stroke-width="16" stroke-linejoin="round"/>
<rect x="38" y="246" width="22" height="14" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="136" y="246" width="22" height="14" rx="3" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<rect x="76" y="158" width="44" height="14" rx="5" fill="#1e3a5f"/>
<text x="98" y="282" font-size="13" fill="#1e3a5f" text-anchor="middle">요크</text>
<!-- 자분(분무 벌브) -->
<path d="M190 250 C 172 250, 172 206, 190 196 L 206 196 C 224 206, 224 250, 206 250 Z" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="193" y="178" width="10" height="20" fill="#1e3a5f"/>
<text x="198" y="282" font-size="13" fill="#1e3a5f" text-anchor="middle">자분</text>
<!-- 백색 대비도료 -->
<rect x="276" y="186" width="38" height="66" rx="8" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="286" y="172" width="18" height="14" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="295" y="282" font-size="13" fill="#1e3a5f" text-anchor="middle">백색 대비도료</text>
<!-- 세척제 -->
<rect x="364" y="186" width="38" height="66" rx="8" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="374" y="172" width="18" height="14" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="383" y="282" font-size="13" fill="#1e3a5f" text-anchor="middle">세척제</text>
<!-- 방청유 -->
<rect x="448" y="186" width="38" height="66" rx="8" fill="#2563eb" stroke="#1e3a5f" stroke-width="2"/>
<rect x="458" y="172" width="18" height="14" fill="#94a3b8" stroke="#1e3a5f" stroke-width="1.5"/>
<text x="467" y="282" font-size="13" fill="#1e3a5f" text-anchor="middle">방청유</text>
<!-- 흡수용 종이 -->
<rect x="528" y="214" width="76" height="40" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="532" y="206" width="76" height="40" rx="3" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<text x="568" y="282" font-size="13" fill="#1e3a5f" text-anchor="middle">흡수용 종이</text>
<!-- 답안지와 필기구 -->
<rect x="60" y="300" width="230" height="74" rx="4" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<text x="76" y="322" font-size="13" font-weight="700" fill="#1e3a5f">답안지</text>
<line x1="76" y1="336" x2="200" y2="336" stroke="#94a3b8" stroke-width="2"/>
<line x1="76" y1="350" x2="180" y2="350" stroke="#94a3b8" stroke-width="2"/>
<line x1="76" y1="364" x2="190" y2="364" stroke="#94a3b8" stroke-width="2"/>
<polygon points="190,360 258,330 262,338 194,368" fill="#f59e0b" stroke="#1e3a5f" stroke-width="1.5"/>
<polygon points="190,360 194,368 178,370" fill="#f2c9a0" stroke="#1e3a5f" stroke-width="1.5"/>
<polygon points="178,370 183,367 182,370" fill="#1e3a5f"/>
<rect x="330" y="330" width="120" height="10" rx="5" fill="#1e3a5f"/>
<rect x="440" y="331" width="18" height="8" rx="3" fill="#94a3b8"/>
<text x="390" y="362" font-size="13" fill="#1e3a5f" text-anchor="middle">검은색 볼펜</text>
</svg>`;

export const mtCraftsmanSet: WrittenSet = {
  slug: "자기비파괴검사기능사",
  subject: "자기비파괴검사 실무",
  timeLimitSeconds: 1800,
  parts: [{ id: "work", name: "작업형", seconds: 1800, points: 100 }],
  items: [
    {
      id: "mt-01",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 4,
      prompt:
        "강판 시험편 위에 휴대형 장비의 두 자극을 그림처럼 대고 검사하려 한다. 자분을 뿌리기 전 표면의 균열 A~C 위치와 방향을 함께 나타냈다. (1) 이 배치에서 자분 지시가 뚜렷하게 나타나기 쉬운 균열 2곳을 찾아 표시하시오. (2) 두 자극 사이에 자계를 만드는 이 자화 방법의 이름을 쓰시오.",
      scene: {
        svg: SCENE_YOKE,
        alt: "회색 강판 위에 손잡이가 달린 아치 모양 장비의 두 다리가 왼쪽과 오른쪽 자극으로 놓여 있다. 두 자극 사이에 세로로 긴 균열 A, 아래쪽에 가로로 긴 균열 B, 오른쪽 자극 가까이에 세로로 긴 균열 C가 있다.",
        caption: "장면: 자극 배치와 균열 A~C",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 지시가 뚜렷하기 쉬운 균열 2곳",
          count: 2,
          spots: [
            { id: "A", name: "자극을 잇는 방향에 직각인 균열 A", x: 275, y: 231, r: 32 },
            { id: "C", name: "자극을 잇는 방향에 직각인 균열 C", x: 390, y: 225, r: 32 },
          ],
        },
        { kind: "text", label: "(2) 자화 방법", accept: ["극간법", "요크법", "요크", "극간자화법", "요크자화법", "극간법(요크법)"] },
      ],
      explanation:
        "극간법(요크법)은 두 자극 사이의 시험체에 자계를 만들며, 이 자계는 대체로 두 자극을 잇는 방향으로 시험체를 지난다. 자계가 균열을 직각에 가깝게 가로지를 때 누설자속이 커져 자분이 잘 모인다. 세로로 놓인 A와 C는 가로 방향 자계와 직각이라 검출에 유리하고, 자계와 나란한 B는 이 배치에서 지시가 약하거나 나타나지 않을 수 있다.",
      basis: "CORE 1-16 직각 관계 검출 유리·평행 시 감도 저하; CORE 1-17·1-38 요크는 자극 사이 자계, 예상 결함을 자계가 가로지르도록 방향 결정; 공개 문제 요구사항(극간법)",
    },
    {
      id: "mt-02",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 3,
      prompt:
        "극간법으로 시험편의 한 구역을 검사하고 있다. (1) 결함이 가장 잘 검출되는 자계 방향과 결함 방향의 각도 관계를 쓰시오. (2) 같은 구역에서 요크를 약 90° 돌려 한 번 더 검사하는 이유를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 각도 관계", accept: ["직각", "수직", "90도", "90°", "직교", "서로직각", "서로수직"] },
        {
          kind: "self",
          label: "(2) 방향을 바꾸어 다시 검사하는 이유",
          model: "한 방향의 자계는 그 자계와 나란한 결함을 잘 드러내지 못하므로, 자계 방향을 바꾸어 다른 방향의 결함도 자계가 가로지르게 하여 검출 공백을 줄이기 위해서다.",
        },
      ],
      explanation:
        "누설자속은 자계가 불연속부를 가로막힐 때 생기므로 자계와 결함이 직각일 때 검출에 가장 유리하고, 나란하면 감도가 떨어진다. 그래서 한 방향 검사만으로 모든 방향의 결함을 확인했다고 보지 않고 요크를 돌려 직교하는 방향으로 다시 자화한다. 각 배치마다 유효한 검사 구역이 다르므로 겹침과 누락도 함께 확인한다.",
      basis: "CORE 1-16 직각 유리·한 방향 검사 한계, 암기 TIP; CORE 1-38 방향 변경·각 배치 유효성; CORE 1-51 검사 방향을 바꾸는 이유(검출 공백)",
    },
    {
      id: "mt-03",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 4,
      prompt:
        "그림 ①~④는 서로 다른 자화 방법이다. 각 방법의 이름을 쓰시오. (①은 시험체 양 끝을 물려 통전, ②는 시험체를 감은 도선 안에 둠, ③은 손잡이형 전극 두 개를 대고 통전, ④는 중공 시험체 안의 도체에 통전)",
      scene: {
        svg: SCENE_METHODS,
        alt: "네 칸 그림. ① 둥근 봉의 양 끝이 전극에 물려 있고 봉을 따라 전류 화살표가 있다. ② 둥근 봉 둘레를 여러 번 감은 도선이 있다. ③ 판 위에 손잡이형 전극 두 개가 닿아 있다. ④ 관 모양 시험체 속을 도체 막대가 지나고 도체를 따라 전류 화살표가 있다.",
        caption: "장면: 자화 방법 ①~④",
      },
      blanks: [
        { kind: "text", label: "①", accept: ["축통전법", "축통전", "축방향통전법", "직접통전법"] },
        { kind: "text", label: "②", accept: ["코일법", "코일", "코일자화법", "선형자화법"] },
        { kind: "text", label: "③", accept: ["프로드법", "프로법", "프로드", "프로드자화법", "프로브법"] },
        { kind: "text", label: "④", accept: ["중심도체법", "중앙도체법", "중심도체", "관통도체법"] },
      ],
      explanation:
        "① 시험체 축을 따라 전류를 직접 흘려 둘레 방향(원형) 자계를 만드는 축통전법이다. ② 코일 안의 시험체에 축 방향(선형) 자계를 만드는 코일법이다. ③ 두 전극 사이 시험체에 국부적으로 전류를 흘리는 프로드(프로)법으로, 접촉 불량 시 아크 위험이 있다. ④ 전류가 시험체가 아닌 내부 도체에 흐르고 그 주위의 원형 자계를 이용하는 중심도체법이다. 이 시험이 요구하는 방법은 이들이 아닌 극간법이다.",
      basis: "CORE 1-34 축통전법; CORE 1-37 코일법(선형); CORE 1-35·1-20 프로법·아크; CORE 1-36 중심도체법; CORE 1-21 코일 선형·중심도체 원형",
    },
    {
      id: "mt-04",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 4,
      prompt:
        "둥근 봉의 양 끝을 전극에 물려 봉의 축 방향으로 전류를 흘리고 있다. 봉 표면에 축 방향 균열 P와 둘레 방향 균열 Q가 있다. (1) 이 자화에서 검출에 유리한 균열 1곳을 찾아 표시하시오. (2) 봉에 형성되는 자계의 방향(종류)을 쓰시오.",
      scene: {
        svg: SCENE_HEAD_SHOT,
        alt: "양 끝이 전극에 물린 가로로 긴 둥근 봉과 봉 위쪽의 오른쪽 전류 화살표, 아래의 자화 전원. 봉 왼쪽에 봉 길이 방향으로 난 균열 P, 오른쪽에 봉을 가로지르는 균열 Q가 있다.",
        caption: "장면: 축 방향 통전",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 검출에 유리한 균열",
          count: 1,
          spots: [{ id: "P", name: "축 방향 균열 P", x: 210, y: 191, r: 36 }],
        },
        { kind: "text", label: "(2) 자계 방향", accept: ["원형자계", "원형", "둘레방향", "원주방향", "원주방향자계", "둘레방향자계", "원형자화", "원형(둘레방향)"] },
      ],
      explanation:
        "축을 따라 흐르는 전류는 오른손 법칙에 따라 봉을 둘러싸는 둘레 방향(원형) 자계를 만든다. 원형 자계는 축 방향 균열 P를 직각으로 가로지르므로 P가 검출에 유리하다. 둘레 방향 균열 Q는 자계와 나란해 지시가 약할 수 있으므로 코일법 등 선형 자화를 조합해 확인한다.",
      basis: "CORE 1-33 오른손 법칙·원형 자계와 축 방향 결함; CORE 1-34 축통전 → 둘레 자계·축 방향 결함 유리·다른 방향 조합; CORE 1-16 원형/선형 비교",
    },
    {
      id: "mt-05",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 4,
      prompt:
        "둥근 봉을 코일 안에 두고 코일에 전류를 흘리고 있다. 봉 표면에 축 방향 균열 R과 둘레 방향 균열 S가 있다. (1) 봉에 형성되는 자계의 종류를 쓰시오. (2) 검출에 유리한 균열의 기호를 쓰시오.",
      scene: {
        svg: SCENE_COIL,
        alt: "받침대 두 개 위의 가로로 긴 둥근 봉 가운데를 여러 번 감은 코일이 둘러싸고 코일 아래에 자화 전원이 있다. 봉 왼쪽에 봉 길이 방향 균열 R, 오른쪽에 봉을 가로지르는 균열 S가 있다.",
        caption: "장면: 코일 자화",
      },
      blanks: [
        { kind: "text", label: "(1) 자계의 종류", accept: ["선형자계", "선형", "축방향자계", "축방향", "길이방향", "선형자화", "종자계"] },
        { kind: "text", label: "(2) 균열 기호", accept: ["S", "S균열", "균열S"] },
      ],
      explanation:
        "코일 전류는 코일 안 시험체에 축 방향(선형) 자계를 만든다. 선형 자계는 축을 가로지르는 둘레 방향 균열 S와 직각이 되므로 S가 검출에 유리하다. 축 방향 균열 R은 자계와 나란해 지시가 약할 수 있어 원형 자화로 보완한다. 코일에서 멀어진 부위는 자계가 같다고 가정하지 않고 위치별로 확인한다.",
      basis: "CORE 1-37 코일법 선형 자계·가로 방향 결함 유리·위치별 확인; CORE 1-21 코일 선형; CORE 1-16 축 방향 결함은 원형, 가로 방향 결함은 선형",
    },
    {
      id: "mt-06",
      part: "work",
      area: "탐상 절차",
      points: 4,
      prompt:
        "비형광 건식 자분과 요크로 검사하는 작업 카드 A~E가 섞여 있다. (1) 올바른 작업 순서를 기호로 쓰시오(예: ABCDE). (2) 요크에 전류가 흐르는 동안 자분을 적용해 지시를 만드는 이 방법의 이름을 쓰시오.",
      scene: {
        svg: SCENE_STEPS,
        alt: "카드 다섯 장이 나란히 있다. A는 돋보기와 자로 지시 관찰·위치 기록, B는 분무 캔과 천으로 표면 세척·건조, C는 켜진 요크 옆에서 자분 벌브로 자분 뿌리기, D는 캔과 걸레로 자분 제거·세척·방청, E는 켜진 요크 옆에서 벌브로 여분 자분 불기.",
        caption: "장면: 작업 카드 A~E",
      },
      blanks: [
        { kind: "text", label: "(1) 작업 순서", accept: ["BCEAD", "B→C→E→A→D", "B>C>E>A>D"] },
        { kind: "text", label: "(2) 방법 이름", accept: ["연속법", "연속자화법", "연속"] },
      ],
      explanation:
        "먼저 표면의 기름·먼지·수분을 없애고 건조한다(B). 요크를 통전한 상태에서 건식 자분을 뿌리고(C), 자화를 유지하면서 지시를 가리는 여분 자분을 가볍게 불어낸다(E). 형성된 지시를 관찰하고 기준점에서 위치를 기록한 뒤(A), 기록을 마치고 자분을 제거하고 세척·방청으로 후처리한다(D). 자화 중에 자분을 적용하는 방법이 연속법이며, 전류를 끊은 뒤 남은 자기를 쓰는 잔류법과 구별한다.",
      basis: "CORE 1-41 전처리; CORE 1-42 연속법(자화 중 자분 존재); CORE 1-45 건식 연속법에서 자화 유지하며 과잉 분말 제거; CORE 1-48 기록 뒤 제거·세척·방청, 암기 TIP; CORE 1-65 준비→수행→해석→후처리·기록; 공개 문제 유의사항(후처리 실시)",
    },
    {
      id: "mt-07",
      part: "work",
      area: "지시 기록",
      points: 4,
      prompt:
        "검사를 마친 시험편의 자분 지시 4개를 격자(1칸 = 10 mm) 위에 옮겨 그렸다. 위치는 기준점 O에서 X(오른쪽)·Y(위쪽) 거리로 각 지시의 시작점을 적는다. 이 연습에서는 시작점을 지시 양 끝 가운데 기준점에 가까운 끝으로 하고, 시작점의 X가 작은 지시부터 순번 1, 2, 3, 4를 매긴다. 순번 1과 순번 3인 지시의 시작점 X, Y를 mm 단위 정수로 쓰시오.",
      scene: {
        svg: SCENE_COORD,
        alt: "왼쪽 아래 모서리가 기준점 O인 직사각형 시험편과 10 mm 격자, 가로 0~200 mm, 세로 0~120 mm 눈금. 위쪽 왼편에 가로 선 지시, 아래쪽에 둥근 점 지시, 가운데에 비스듬한 선 지시, 오른쪽 아래에 세로 선 지시가 있다.",
        caption: "장면: 지시 위치 기록 (격자 1칸 = 10 mm)",
      },
      blanks: [
        { kind: "number", label: "순번 1 X", answer: 35, abs: 2, unit: "mm" },
        { kind: "number", label: "순번 1 Y", answer: 80, abs: 2, unit: "mm" },
        { kind: "number", label: "순번 3 X", answer: 110, abs: 2, unit: "mm" },
        { kind: "number", label: "순번 3 Y", answer: 60, abs: 2, unit: "mm" },
      ],
      explanation:
        "시작점의 X를 비교하면 가로 선 지시 35 mm, 둥근 지시 약 68 mm(왼쪽 끝), 비스듬한 선 지시 110 mm, 세로 선 지시 155 mm 순이다. 순번 1인 가로 선 지시는 X 35 mm(격자 3칸 반), Y 80 mm(8칸)에서 시작한다. 순번 3인 비스듬한 선 지시는 기준점에 가까운 아래 왼쪽 끝이 X 110 mm, Y 60 mm다. 기준점과 방향을 바꾸지 말고 같은 기준으로 모든 지시를 기록해야 다른 검사자가 같은 지시를 찾을 수 있다.",
      basis: "공개 문제 유의사항(X·Y 거리는 감독위원 기준점에서 각 지시의 시작점, 순번은 기준점으로부터 순차 기입). 순번·시작점 정의는 이 연습의 조건으로 명시. CORE 1-54 기준점·위치·방향·치수 연결",
      showWork: true,
    },
    {
      id: "mt-08",
      part: "work",
      area: "지시 분류",
      points: 4,
      prompt:
        "관찰한 지시 가~라를 공개 문제의 지시 분류표 기호(균열 지시 1, 독립 선형 2, 독립 비선형 3, 연속지시 a, 분산지시 b)로 쓰시오. 확대경으로 확인한 결과 가는 표면이 갈라져 있었고, 나는 갈라짐이 확인되지 않았다. 라는 짧은 지시 여러 개가 거의 한 직선 위에 아주 좁은 간격으로 이어져 있다.",
      scene: {
        svg: SCENE_CLASSIFY,
        alt: "회색 시험편이 네 칸으로 나뉘어 있다. 가 칸에는 지그재그로 이어지고 한쪽에 가지가 난 선 지시, 나 칸에는 곧은 가는 선 지시 하나, 다 칸에는 둥근 점 지시 하나, 라 칸에는 짧은 선 지시 다섯 개가 한 줄로 이어져 있다.",
        caption: "장면: 지시 가~라",
      },
      blanks: [
        { kind: "text", label: "가", accept: ["1"] },
        { kind: "text", label: "나", accept: ["2"] },
        { kind: "text", label: "다", accept: ["3"] },
        { kind: "text", label: "라", accept: ["a"] },
      ],
      explanation:
        "가는 표면 갈라짐이 확인된 지시이므로 균열 지시(1)다. 나는 길게 이어진 선 모양이지만 균열로 확인되지 않았으므로 독립 선형(2)으로 적는다. 다는 길이 방향이 두드러지지 않는 둥근 지시라 독립 비선형(3)이다. 라는 여러 지시가 한 직선 위에 이어져 있으므로 연속지시(a)다. 선형·비선형 경계 비율과 연속으로 보는 간격은 적용 표준의 정의를 확인하며, 길쭉한 모양만으로 균열이라고 확정하지 않는다.",
      basis: "공개 문제 유의사항 8) 지시 분류표(1·2·3·a·b); CORE 1-51 길쭉한 지시 ≠ 균열 확정, 경계 비율은 적용 문서 정의; CORE 1-52 비선형·군집; CORE 1-71 모양 분류는 적용 문서 정의",
    },
    {
      id: "mt-09",
      part: "work",
      area: "지시 분류",
      points: 4,
      prompt:
        "격자(1칸 = 10 mm) 위에 점 모양과 선 모양 지시가 있다. 공개 문제 분류표에서 분산지시는 10 × 10 mm 안에 연속지시가 아닌 지시가 2개 이상 있는 것이다. (1) 분산지시로 분류할 지시 무리를 찾아 표시하시오. (2) 그 분류 기호를 쓰시오. (3) 서로 약 28 mm 떨어진 두 점 지시 L은 각각 어떤 기호로 분류하는지 쓰시오.",
      scene: {
        svg: SCENE_SCATTER,
        alt: "10 mm 격자가 그려진 시험편. 왼쪽 위에 작은 점 지시 세 개가 한 칸 안에 모여 있고, 아래쪽에 L로 표시된 점 지시 두 개가 멀리 떨어져 있다. 오른쪽 위에는 짧은 선 지시가 한 줄로 이어져 있고 오른쪽 아래에 가로 선 지시 하나가 있다.",
        caption: "장면: 점·선 지시 (격자 1칸 = 10 mm)",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 분산지시",
          count: 1,
          spots: [{ id: "K", name: "10 × 10 mm 안에 모인 점 지시 3개", x: 180, y: 171, r: 34 }],
        },
        { kind: "text", label: "(2) 분류 기호", accept: ["b"] },
        { kind: "text", label: "(3) 지시 L의 기호", accept: ["3"] },
      ],
      explanation:
        "왼쪽 위의 점 세 개는 한 변 10 mm 범위 안에 모여 있고 한 줄로 이어진 모양이 아니므로 분산지시(b)다. 두 점 L은 약 28 mm 떨어져 10 × 10 mm 안에 함께 들지 않으므로 묶지 않고 각각 독립 비선형(3)으로 기록한다. 오른쪽 위처럼 한 직선 위에 이어진 짧은 지시들은 연속지시(a) 후보이므로 분산지시로 세지 않는다. 지시를 임의로 끊거나 묶어 결과를 바꾸지 않는다.",
      basis: "공개 문제 유의사항 8) 분산자분 = 10×10 mm 내 연속자분이 아닌 2개 이상 지시, 분류 기호 표; CORE 1-52 군집 지시의 개수·분포·간격 기록; CORE 1-54 임의로 끊거나 연결 금지",
    },
    {
      id: "mt-10",
      part: "work",
      area: "지시 기록",
      points: 4,
      prompt:
        "시험편 일부를 확대해 가는 격자(1칸 = 5 mm) 위에 선 모양 지시 하나를 나타냈다. 확대경 관찰에서 표면 갈라짐은 확인되지 않았다. (1) 지시의 길이를 mm 단위 정수로 구하시오(양 끝 좌표로 계산). (2) 이 지시의 분류 기호를 쓰시오.",
      scene: {
        svg: SCENE_LENGTH,
        alt: "왼쪽 아래 O를 원점으로 가로 0~60 mm, 세로 0~40 mm 눈금과 5 mm 가는 격자가 있는 확대 그림. 왼쪽 아래에서 오른쪽 위로 비스듬히 뻗은 선 지시 하나가 있다.",
        caption: "장면: 지시 길이 측정 (가는 격자 1칸 = 5 mm)",
      },
      blanks: [
        { kind: "number", label: "(1) 지시 길이", answer: 30, abs: 1, unit: "mm" },
        { kind: "text", label: "(2) 분류 기호", accept: ["2"] },
      ],
      showWork: true,
      explanation:
        "양 끝은 (15, 5) mm와 (39, 23) mm다. 가로 차 39 − 15 = 24 mm, 세로 차 23 − 5 = 18 mm이므로 길이 = √(24² + 18²) = √900 = 30 mm다. 비스듬한 지시를 가로 또는 세로 길이만 읽으면 짧게 적게 된다. 갈라짐이 확인되지 않은 길쭉한 단일 지시이므로 독립 선형(2)으로 분류한다. 기록한 지시 길이는 관찰 반응의 길이이며 실제 결함 크기와 같다고 단정하지 않는다.",
      basis: "피타고라스 정리(격자 좌표); 공개 문제 지시 분류표(독립지시-선형 2); CORE 1-54 지시 길이와 결함 크기 구별·척도 연결; CORE 1-51 균열 확정은 원인 확인",
    },
    {
      id: "mt-11",
      part: "work",
      area: "시험 규칙과 후처리",
      points: 4,
      prompt:
        "비형광 건식 자분·극간법으로 치르는 시험의 작업대다. (1) 이 시험에서 쓰면 안 되는 물품 2가지를 찾아 표시하시오. (2) 검사를 마친 뒤 후처리(청결 유지와 녹 방지)에 쓰는 물품 2가지를 쓰시오.",
      scene: {
        svg: SCENE_BENCH,
        alt: "작업대 위에 왼쪽부터 요크, 자분 벌브, 흰 캔의 백색 대비도료, 세척제 캔, 방청유 캔, 흡수용 종이 묶음이 있다. 아래에는 답안지와 그 위에 놓인 노란 연필, 그 오른쪽에 검은색 볼펜이 있다.",
        caption: "장면: 작업대",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 쓰면 안 되는 물품 2가지",
          count: 2,
          spots: [
            { id: "paint", name: "백색 대비도료(검출 감도를 높이려는 white paint 사용 금지)", x: 295, y: 214, r: 38 },
            { id: "pencil", name: "답안지 위 연필(검은색 필기구만 채점)", x: 222, y: 347, r: 34 },
          ],
        },
        {
          kind: "list",
          label: "(2) 후처리 물품 2가지",
          count: 2,
          options: [
            ["세척제", "표면세척제", "세정제"],
            ["방청유", "방청제", "WD40", "WD-40"],
            ["흡수용종이", "흡수지", "종이", "종이타월"],
          ],
        },
      ],
      explanation:
        "공개 문제는 검출 감도를 높이려고 white paint(백색 대비도료)를 쓰지 못하게 하고, 답안은 검은색 필기구로만 작성하게 하며 연필로 쓴 답안은 채점하지 않는다. 검사가 끝나면 지시를 기록한 뒤 자분과 오염을 세척제와 흡수용 종이로 제거하고, 방청유로 녹을 막아 청결하게 정리한다. 요크와 자분은 검사에 쓰는 물품이다.",
      basis: "공개 문제 유의사항 1) 검은색 필기구만·연필류 0점, 3) white paint 사용 금지, 4) 후처리 실시·청결; 지급재료 목록(세척제·방청유 WD-40·흡수용 종이); CORE 1-48 기록 뒤 제거·건조·청결·방청",
    },
    {
      id: "mt-12",
      part: "work",
      area: "시험 규칙과 후처리",
      points: 3,
      prompt:
        "자분탐상 작업형 답안 작성 규칙을 확인한다. (1) 지시 위치를 나타내는 X·Y 거리는 기준점에서 지시의 어느 점까지 잰 값인지 쓰시오. (2) 답안지에 전사(스케치)하는 지시는 차례대로 몇 개인지 쓰시오. (3) 요구한 탐상방법이 아닌 방법(예: 프로드법이나 습식 자분)으로 측정했을 때의 처리를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 기록하는 점", accept: ["시작점", "지시의시작점", "각시작점", "시점"] },
        { kind: "number", label: "(2) 전사 개수", answer: 2, abs: 0, unit: "개" },
        { kind: "text", label: "(3) 처리", accept: ["실격", "실격처리", "채점제외", "채점대상제외", "실격(채점제외)"] },
      ],
      explanation:
        "지시 위치는 감독위원이 정해 준 기준점에서 각 지시의 시작점까지의 X·Y 거리로 적고, 지시 순번도 기준점부터 차례대로 매긴다. 스케치는 순서대로 2개만 옮긴다. 요구한 비형광-건식자분·극간법이 아닌 방법으로 측정하거나 기준점부터 순차적으로 기입하지 않으면 실격으로 채점 대상에서 제외된다.",
      basis: "공개 문제 유의사항 5) 나)·다) 실격, 6) X·Y 거리는 기준점에서 각 시작점, 7) 전사 차례대로 2개; 요구사항 비형광-건식·극간법",
    },
    {
      id: "mt-13",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 3,
      prompt:
        "자기탐상의 기본 물리량과 SI 단위를 연결한다. (1) 자화를 일으키는 장의 세기인 자계강도 H, (2) 단위 면적과 관련된 자속의 밀도인 자속밀도 B, (3) 면을 통과하는 자속 Φ의 단위를 각각 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 자계강도 H", accept: ["A/m", "암페어/미터", "암페어퍼미터", "AT/m"] },
        { kind: "text", label: "(2) 자속밀도 B", accept: ["T", "테슬라", "tesla", "Wb/m²", "Wb/m2"] },
        { kind: "text", label: "(3) 자속 Φ", accept: ["Wb", "웨버", "weber"] },
      ],
      explanation:
        "자계강도 H는 A/m, 자속밀도 B는 T(테슬라), 자속 Φ는 Wb(웨버)이다. H는 장치가 가하는 장의 세기이고 B는 재료 안에서 나타나는 자속의 밀도라서, 같은 H를 가해도 재료와 자화 이력에 따라 B가 달라진다. B는 밀도, Φ는 면 전체와 연결된 양이므로 면적과 방향 조건을 함께 본다. 강자성체에서 B = μH의 일정한 μ는 좁은 범위의 선형 근사일 뿐이다.",
      basis: "dm CORE 1-9 H(A/m)·B(T)·Φ(Wb) 구별; CORE 1-10 B=μH 선형 근사 범위, 강자성 비선형; CORE 1-14 같은 H에서 이력에 따라 다른 B",
    },
    {
      id: "mt-14",
      part: "work",
      area: "탐상 절차",
      points: 3,
      prompt:
        "자분탐상 적용 가능성에 대한 설명이다. (1) 옳은 것을 모두 고르시오. (2) 알루미늄 합금 부품에 자분탐상을 적용할 수 없는 이유를 쓰시오.",
      blanks: [
        {
          kind: "choice",
          label: "(1) 옳은 설명 (여러 개)",
          multi: true,
          options: [
            "자분탐상은 자화되어 누설자속을 만들 수 있는 강자성 재료에 적용한다",
            "스테인리스강이라는 이름이면 모두 같은 자기 특성이므로 자분탐상 여부를 일률적으로 정할 수 있다",
            "구리는 외부 자계와 반대 방향으로 약하게 반응하는 반자성 재료의 기본 사례다",
            "자석에 붙기만 하면 모든 검출 조건이 충족된 것이다",
          ],
          answer: [0, 2],
        },
        { kind: "self", label: "(2) 알루미늄 합금에 적용할 수 없는 이유", model: "알루미늄은 전기는 잘 통하지만 강자성이 아니어서 자화로 누설자속을 만들 수 없기 때문이다. 전기전도성과 강자성을 혼동하지 않는다" },
      ],
      explanation:
        "자분탐상은 강자성 재료를 자화해 불연속부에서 새어 나오는 누설자속에 자분을 모으는 방법이다. 철·니켈·코발트 등이 강자성의 기본 사례이고, 구리는 반자성의 기본 사례다. 알루미늄은 전도성이 좋지만 강자성이 아니므로 자분탐상 대상이 아니며, 전도성은 와전류탐상의 조건이다. 스테인리스강은 강종과 상태에 따라 자기 특성이 달라 통칭만으로 정하지 않고, 자석에 붙는 간단한 반응과 충분한 검사 조건도 구별한다.",
      basis: "dm CORE 1-12 강자성(철·니켈·코발트)·반자성(구리)·알루미늄 전도성과 혼동 금지·스테인리스 일률 금지; CORE 1-59 자석 반응과 검사 유효성 구별; CORE 1-5 전도성은 ET 조건",
    },
    {
      id: "mt-15",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 3,
      prompt:
        "자화 이력에 대한 문항이다. (1) 포화 뒤에 자속밀도 B를 0으로 만드는 데 필요한 역방향 자계강도의 이름, (2) 외부 자계(H)를 0으로 했을 때 재료에 남는 자속밀도의 이름을 쓰시오. (3) \"장비 전류를 0으로 끄면 잔류자기도 0이 된다\"는 말이 맞는지 고르시오.",
      blanks: [
        { kind: "text", label: "(1) B를 0으로 만드는 역방향 H", accept: ["보자력", "Hc", "항자력", "보자력Hc"] },
        { kind: "text", label: "(2) H = 0에서 남는 B", accept: ["잔류자속밀도", "잔류자기", "잔류자화", "잔류자속", "Br", "잔류자속밀도Br"] },
        { kind: "choice", label: "(3) 전류 0 = 잔류자기 0?", options: ["맞다", "틀리다"], answer: [1] },
      ],
      explanation:
        "포화 뒤 B를 0으로 되돌리는 역방향 자계강도를 보자력 Hc라 하고, 외부 H가 0일 때 남는 B를 잔류자속밀도(잔류자기)라 한다. 보자력은 자계강도, 잔류자속밀도는 자속밀도라서 축과 단위가 다른 양이다. 강자성체는 자화 경로에 따라 이력(히스테리시스)이 있으므로 장비 전류를 끈 것은 외부 자계를 없앤 것일 뿐이고 재료에 남은 자기는 그대로일 수 있다. 그래서 탈자와 잔류자계 확인을 따로 한다.",
      basis: "dm CORE 1-14 히스테리시스·잔류자기, 전류0 ≠ 잔류자기0; CORE 1-15 보자력 Hc=B를 0으로 만드는 역방향 H, 잔류자속밀도는 다른 축의 양; CORE 1-47 차단 ≠ 탈자",
    },
    {
      id: "mt-16",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 3,
      prompt:
        "자화 전류의 종류에 대한 문항이다. (1) 전류 방향이 반복적으로 바뀌어 표피 효과로 표면에 자계가 집중되는 전류, (2) 한 방향으로 흘러 표면하 검사 특성을 검토할 때 쓰는 전류의 종류를 쓰시오. (3) 전파 정류 전류(FWDC)가 완전히 평탄한 직류와 같다고 할 수 있는지 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 표면 집중", accept: ["교류", "AC", "교류전류", "교류AC"] },
        { kind: "text", label: "(2) 표면하 검토", accept: ["직류", "DC", "직류전류", "정류", "정류전류", "직류DC"] },
        { kind: "choice", label: "(3) FWDC = 평탄한 직류?", options: ["같다고 할 수 있다", "같다고 할 수 없다(정류 파형의 변화가 남을 수 있다)"], answer: [1] },
      ],
      explanation:
        "교류는 방향이 반복해서 바뀌어 표피 효과로 자계가 표면에 집중되므로 표면 결함 검사와 연결되고, 직류(정류 포함)는 한 방향 전류라 표면 아래의 불연속을 검토할 때 특성을 고려한다. 반파 정류(HWDC)와 전파 정류(FWDC)는 시간에 따라 변하는 파형이므로 리플이 없다거나 상수 평탄값이라고 단정하지 않고 실제 장비의 파형 표시로 확인한다. 어느 전류도 모든 결함에 같은 감도를 주지 않는다.",
      basis: "dm CORE 1-39 AC 표피 효과·표면, DC 표면하 검토, HWDC·FWDC 파형, 정류 리플 단정 금지, 모든 결함 같은 감도 아님",
    },
    {
      id: "mt-17",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 3,
      prompt:
        "넓은 판 용접부를 국부적으로 자화해 검사한다. (1) 두 전극을 시험체에 대고 그 사이로 전류를 직접 흘리는 방법, (2) 두 자극을 대어 자극 사이 시험체에 자계를 전달하는 방법의 이름을 쓰시오. (3) (1)의 방법으로 넓은 범위를 검사할 때 전극 배치를 옮기며 주의할 점을 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 전극으로 직접 통전", accept: ["프로법", "프로드법", "prod법", "프로드", "프로브법", "프로드자화법"] },
        { kind: "text", label: "(2) 자극 사이 자계", accept: ["요크법", "극간법", "yoke법", "요크", "극간자화법"] },
        { kind: "self", label: "(3) 주의할 점", model: "한 번 통전한 배치는 국부 영역만 검사하므로 필요한 겹침을 두고 옮겨 전 범위를 덮고, 결함 방향을 고려해 다른 방향 배치도 하며, 전극 접촉 상태를 확인한다" },
      ],
      explanation:
        "프로법은 전극 사이의 시험체로 전류를 흘려 전류 주변에 국부 자계를 만들고, 요크법(극간법)은 시험체에 전류를 흘리지 않고 두 자극 사이로 자계를 전달한다. 전극과 자극의 역할이 다르므로 이름을 구별한다. 프로법 한 배치는 국부 영역만 덮으므로 배치를 옮길 때 필요한 겹침을 두어 누락이 없게 하고, 자계가 결함을 가로지르도록 방향을 바꾼 배치도 계획한다. 전극의 접촉 상태도 확인한다.",
      basis: "dm CORE 1-35 프로 전극·전극 사이 전류 경로·국부 자계·이동 검사 겹침·국부≠전체, 프로↔요크 구별; CORE 1-38 요크 자극 사이 자계, 방향 변경; CORE 1-20 통전 접촉부 관리",
    },
    {
      id: "mt-18",
      part: "work",
      area: "탐상 절차",
      points: 3,
      prompt:
        "자분의 분류에 대한 설명이다. 옳은 것을 모두 고르시오.",
      blanks: [
        {
          kind: "choice",
          label: "옳은 설명 (여러 개)",
          multi: true,
          options: [
            "건식·습식은 분산매(액체)를 쓰는지에 따른 구분이고, 형광·비형광은 관찰 특성에 따른 구분이다",
            "습식 자분은 모두 형광 자분이다",
            "습식 현탁액은 자분이 액체에 녹은 용액이다",
            "건식 자분을 많이 뿌릴수록 항상 감도가 좋아진다",
            "비형광 자분은 가시광에서 자분과 배경의 색 대비로 관찰한다",
          ],
          answer: [0, 4],
        },
      ],
      explanation:
        "건식·습식은 분산매 유무, 형광·비형광은 관찰 특성으로 나누는 서로 다른 기준이라 습식 비형광 제품도 있다. 습식 현탁액은 자분 입자가 액체에 퍼져 있는 상태이지 녹은 용액이 아니다. 건식 자분은 지시를 만들 만큼 도포해야 하며, 과도하게 뿌리면 배경을 가리는 집적이 생긴다. 비형광 자분은 가시광 아래에서 색 대비로, 형광 자분은 UV-A 조사 아래에서 형광으로 관찰한다.",
      basis: "dm CORE 1-26 건식 적용·과도 도포; CORE 1-27 현탁액 ≠ 용액; CORE 1-28 형광·비형광 관찰, 습식/형광 별개 축·습식 비형광 존재; CORE 1-25 입자 반응과 관찰 구별",
    },
    {
      id: "mt-19",
      part: "work",
      area: "탐상 절차",
      points: 3,
      prompt:
        "형광 습식 자분으로 검사한다. (1) 형광 반응을 일으키기 위해 비추는 빛의 종류를 쓰시오. (2) 형광 관찰 때 관리해야 하는, 형광 대비를 떨어뜨리는 빛을 쓰시오. (3) UV-A 조사강도와 가시광 조도를 같은 측정량으로 볼 수 있는지 고르시오.",
      blanks: [
        { kind: "text", label: "(1) 비추는 빛", accept: ["UV-A", "UVA", "자외선", "자외선A", "근자외선", "블랙라이트", "UV"] },
        { kind: "text", label: "(2) 관리할 빛", accept: ["주변가시광", "주변광", "가시광", "주변의가시광", "외부광"] },
        { kind: "choice", label: "(3) 같은 측정량?", options: ["같은 측정량이다", "다른 측정량이다(단위와 계기를 구별한다)"], answer: [1] },
      ],
      explanation:
        "형광 자분은 UV-A를 비추면 형광을 내므로 지시가 밝게 보이며, 주변의 가시광은 형광 대비를 떨어뜨리므로 관찰 때 관리한다. UV-A 조사강도는 자외선의 에너지 조건이고 조도는 가시광의 밝기라서 측정량과 단위, 계기가 다르다. 광원 표시값이 아니라 실제 검사면 위치에서 확인하며, 한 지점의 값으로 전 범위를 보장하지 않는다. UV 광원을 눈으로 직접 바라보지 않는다.",
      basis: "dm CORE 1-28 형광 = UV-A 조사, 주변 가시광 확인; CORE 1-30 UV-A 조사·가시광 조명·주변 가시광 관리, 조사강도↔조도 구별, 검사면 측정; CORE 1-31 UV 광원 직접 응시 금지",
    },
    {
      id: "mt-20",
      part: "work",
      area: "탐상 절차",
      points: 3,
      prompt:
        "습식 현탁액을 점검했다. 정해진 시험관과 조건으로 침전량을 보니 자분이 부족했다. (1) 액이 깨끗한데 자분만 부족한 경우와 (2) 기름·먼지 같은 이물로 오염된 경우에 각각 검토할 조치를 쓰시오. (3) 오염된 액에 자분만 더 넣으면 되는지 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 깨끗하지만 부족", accept: ["보충", "자분보충", "자분추가", "농도보충", "보충검토", "자분을보충"] },
        { kind: "text", label: "(2) 오염", accept: ["교체", "현탁액교체", "액교체", "교체검토", "새액으로교체", "폐기후교체"] },
        { kind: "self", label: "(3) 자분만 더 넣으면 되는가", model: "아니다. 자분 농도와 오염은 따로 확인하는 항목이라 자분을 추가해도 오염은 없어지지 않으므로 교체를 검토한다" },
      ],
      explanation:
        "자분 농도는 정해진 시험관·조건의 침전량으로 점검하고, 오염(기름·먼지·이물)은 지시와 배경에 영향을 주므로 별도로 확인한다. 깨끗한 액에서 자분이 소모되어 부족하면 보충을 검토하고, 오염된 액은 교체를 검토한다. 자분을 더 넣는 것으로 오염이 해소되지는 않는다. 또 자분 소모와 분산매 증발은 원인이 달라 같은 보충 방법으로 단정하지 않는다.",
      basis: "dm CORE 1-29 침전량 점검·오염 별도 확인, 깨끗한 부족액 → 보충 검토, 오염액 → 교체 검토, 자분 추가로 오염 해소 금지, 자분 소모↔물 증발",
    },
    {
      id: "mt-21",
      part: "work",
      area: "탐상 절차",
      points: 3,
      prompt:
        "습식 자분을 적용하면서 지시가 잘 보이도록 호스로 현탁액을 세게, 오래 흘려 주었다. (1) 이 작업에서 생길 수 있는 문제를 쓰시오. (2) 현탁액 통을 교반하는 목적과 시험체 표면에 현탁액을 공급하는 목적을 구별해 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 생길 수 있는 문제", model: "흐름이 지나치면 이미 모인 자분과 지시를 씻어 내는 과세척이 되어 감도가 떨어지고 배경이 달라질 수 있다. 유량이 크다고 감도가 좋아지지 않는다" },
        { kind: "self", label: "(2) 교반과 공급의 목적", model: "교반은 액 속 입자를 고르게 분산된 상태로 유지하기 위한 것이고, 표면 공급은 자분을 검사 구역의 시험체 표면까지 운반하기 위한 것이다" },
      ],
      explanation:
        "습식 자분은 액의 흐름으로 입자를 표면에 운반하지만, 흐름이 지나치면 지시를 형성하는 입자까지 움직여 씻어 내는 과세척이 된다. 큰 유량이 항상 감도를 높이지 않는다. 교반은 현탁액의 균일성을 유지하는 일이고 표면 공급은 입자를 시험체에 도달시키는 일이라 목적이 다르며, 액 농도가 정상이어도 현장 공급 조건이 맞아야 한다. 연속법·잔류법에 따라 자화와 자분 공급의 시기도 맞춘다.",
      basis: "dm CORE 1-44 균일 현탁·공급 유동·과도 유동(과세척), 교반↔표면 공급, 큰 유량≠감도 향상, 농도 정상↔적용 정상, 적용 시기",
    },
    {
      id: "mt-22",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 3,
      prompt:
        "잔류법에 대한 설명이다. (1) 옳은 것을 모두 고르시오. (2) 잔류법과 탈자는 남은 자기에 대해 각각 어떤 목적을 갖는지 쓰시오.",
      blanks: [
        {
          kind: "choice",
          label: "(1) 옳은 설명 (여러 개)",
          multi: true,
          options: [
            "잔류법은 자화 전류를 차단한 뒤 자분을 적용해 남은 자계로 지시를 만든다",
            "강자성 재료라면 누구나 잔류법에 필요한 잔류자기가 충분하다",
            "잔류법 적용 가능성은 재료·자화 조건·시험편 반응으로 확인한다",
            "연속법에서 쓰던 설정을 그대로 잔류법에 쓰면 된다",
          ],
          answer: [0, 2],
        },
        { kind: "self", label: "(2) 잔류법과 탈자의 목적", model: "잔류법은 남은 자계를 이용해 지시를 만들고, 탈자는 남은 자기를 요구 수준까지 줄인다. 목적이 반대이다" },
      ],
      explanation:
        "잔류법은 전류를 끊은 뒤 재료에 남은 자계로 지시를 만드는 방법이고, 연속법은 자화 중에 자분을 적용한다. 강자성이라는 성질과 지시를 만들 만큼 충분한 잔류자기가 남는지는 다른 조건이라, 재료·자화·시험편 반응으로 적합성을 확인하며 연속법 설정을 그대로 옮기지 않는다. 잔류법은 남은 자계를 이용하고 탈자는 남은 자계를 줄이는 작업이라 목적이 반대다.",
      basis: "dm CORE 1-43 잔류법 = 차단 뒤 자분, 강자성≠충분한 잔류, 재료·자화·시험편 적합성, 연속법 설정 대체 금지, 잔류법↔탈자; CORE 1-42 연속법",
    },
    {
      id: "mt-23",
      part: "work",
      area: "시험 규칙과 후처리",
      points: 3,
      prompt:
        "검사를 마친 부품의 후속 사용을 위해 탈자한다. (1) 동료가 \"요크 전원을 껐고 자분도 씻어 냈으니 탈자는 끝났다\"고 했다. 잘못된 점을 쓰시오. (2) 감쇠 교류 탈자에서 자계를 어떻게 바꾸는지 쓰시오. (3) 탈자 뒤에 해야 하는 확인을 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 잘못된 점", model: "전원 차단은 외부 자계를 없앤 것이고 세척은 자분과 액을 없앤 것일 뿐, 재료에 남은 잔류자기를 줄이는 탈자와는 다른 작업이다" },
        { kind: "self", label: "(2) 자계를 바꾸는 방법", model: "자계의 방향을 반복해 바꾸면서 크기를 점점 줄인다" },
        { kind: "text", label: "(3) 탈자 뒤 확인", accept: ["잔류자계확인", "잔류자계측정", "잔류자기확인", "잔류자기측정", "잔류자계", "잔류자속측정"] },
      ],
      explanation:
        "탈자는 재료에 남은 자기를 요구 수준까지 줄이는 작업이다. 전류 차단은 외부 자계만 없애고 세척은 입자·액만 없애므로 어느 쪽도 탈자가 아니다. 감쇠 교류 탈자는 자계의 방향을 반복하면서 크기를 줄여 나간다. 역방향 전류를 한 번 흘리는 것만으로는 반대 방향으로 자화될 수 있어 완료로 보지 않는다. 작업 뒤 위치·측정량·방향을 정해 잔류자계를 확인하고, 허용 여부는 적용 기준으로 판단한다.",
      basis: "dm CORE 1-47 탈자 목적·방향 반복과 크기 감소·잔류자계 확인, 차단≠탈자, 세척≠탈자; CORE 1-15 감쇠 교류 탈자, 한 번 역자화≠탈자; CORE 1-23 잔류자계 확인",
    },
    {
      id: "mt-24",
      part: "work",
      area: "지시 분류",
      points: 3,
      prompt:
        "검사 중 세 가지 자분 집적이 나타났다. 각각을 관련지시·비관련지시·의사지시 가운데 하나로 분류하시오. (1) 도면에 있는 단면 변화(단차) 모서리를 따라 일정하게 생긴 집적, (2) 거칠고 기름이 남은 부분에 누설자속과 관계없이 걸려 있는 자분, (3) 추가 확인 결과 실제 균열과 관련된 것으로 확인된 선 모양 집적.",
      blanks: [
        { kind: "choice", label: "(1) 단차 모서리", options: ["관련지시", "비관련지시", "의사지시"], answer: [1] },
        { kind: "choice", label: "(2) 거칠기·기름", options: ["관련지시", "비관련지시", "의사지시"], answer: [2] },
        { kind: "choice", label: "(3) 균열 관련", options: ["관련지시", "비관련지시", "의사지시"], answer: [0] },
      ],
      explanation:
        "관련지시는 실제 불연속과 관련된 반응이고, 비관련지시는 형상·자기 특성 같은 불연속 이외의 원인으로 생긴 자기적 반응, 의사지시는 오염·거칠기 등으로 누설자속과 관계없이 입자가 모인 것이다. 단차 모서리의 집적은 도면 형상과 대조해 비관련지시로 본다. 다만 관련지시라는 분류만으로 불합격이 되는 것은 아니며 허용 여부는 적용 기준으로 따로 평가한다. 원인이 확인되지 않은 지시는 정해진 재검사로 확인한다.",
      basis: "dm CORE 1-50 관련·비관련·의사·미확정 지시 정의, 분류와 합격 구별; CORE 1-46 형상 지시; CORE 1-53 형상 지시는 도면과 대조",
    },
    {
      id: "mt-25",
      part: "work",
      area: "지시 분류",
      points: 3,
      prompt:
        "보관 중 다른 강 부품의 모서리가 닿았던 자리에 가늘고 선명한 선 모양 지시가 나타났다. (1) 다른 강 부품과의 접촉 등으로 생긴 국부 자극 때문에 자분이 모이는 이 현상의 이름을 쓰시오. (2) 이것이 균열인지 확인하는 방법을 쓰시오. (3) 세척했더니 지시가 사라졌다는 사실만으로 합격 처리할 수 있는지 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 현상 이름", accept: ["자기필기", "자기펜자국", "magneticwriting", "자기기록", "자기쓰기"] },
        { kind: "self", label: "(2) 확인 방법", model: "탈자해 자기 상태를 바꾼 뒤 정해진 조건으로 다시 검사해, 지시가 재현되는지 보고 재현되면 불연속 여부를 추가로 해석한다" },
        { kind: "choice", label: "(3) 세척으로 사라짐 = 합격?", options: ["합격 처리할 수 있다", "합격 처리할 수 없다(원인 규명과 반응 제거는 다르다)"], answer: [1] },
      ],
      explanation:
        "강 부품끼리 닿는 등 국부적으로 생긴 자극에 자분이 모이는 것을 자기 필기라 한다. 선명함만으로 균열과 구별할 수 없으므로 탈자해 자기 상태를 바꾼 뒤 다시 검사한다. 탈자 후에도 같은 자리에 재현되면 불연속 여부를 추가로 해석한다. 세척으로 지시를 없앤 것은 반응을 제거한 것일 뿐 원인을 규명한 것이 아니므로 그것만으로 합격 처리하지 않는다.",
      basis: "dm CORE 1-53 자기 필기 = 접촉 등에 의한 국부 자극, 탈자 후 확인·재현 반응 추가 해석, 선명함만으로 균열과 구별 금지, 세척으로 사라짐 ≠ 합격",
    },
    {
      id: "mt-26",
      part: "work",
      area: "지시 기록",
      points: 3,
      prompt:
        "두께가 다른 두 부분이 이어진 부품을 같은 자화 조건으로 한 번에 검사하려 한다. (1) 두께·단면이 다른 부위에서 같은 전류로 같은 자화 상태가 된다고 볼 수 없는 이유를 쓰시오. (2) 이런 부품의 검사 구역을 계획하고 기록할 때 관리할 점 2가지를 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 이유", model: "단면 크기와 형상이 다르면 같은 전류에서도 부위별 자계 분포와 자화 상태가 달라지기 때문이다. 한 위치의 시험편 확인으로 전체를 대신할 수 없다" },
        {
          kind: "list",
          label: "(2) 관리할 점 2가지",
          count: 2,
          options: [
            ["누락 방지", "검사 누락", "누락 관리", "빠진 구역 확인"],
            ["겹침 관리", "구역 겹침", "겹침 확인", "중첩 관리"],
            ["부위별 자화 유효성 확인", "부위별 시험편 확인", "구역별 유효성 확인", "위치별 자계 확인"],
            ["형상 지시 구별", "형상 지시", "단차 지시 구별"],
          ],
        },
      ],
      explanation:
        "단면·두께가 다르면 같은 전류라도 자계 분포와 자화 상태가 달라지고, 단차·모서리는 배경 집적과 형상 지시를 만든다. 그래서 하나의 계산값이나 한 위치의 시험편 반응으로 전체 부품의 유효성을 보장하지 않는다. 검사 구역을 나누어 누락과 겹침을 관리하고, 구역별로 자화의 유효성을 확인하며, 형상에서 생긴 집적은 도면과 대조해 실제 결함과 구별한 뒤 기록한다.",
      basis: "dm CORE 1-46 단면 차이 → 같은 전류의 자화상태 차이, 검사 구역 누락·겹침 관리, 형상 지시 구별, 한 부위 확인≠전 구역; CORE 1-23 국소 측정≠전체",
    },
    {
      id: "mt-27",
      part: "work",
      area: "자화 방법과 결함 방향",
      points: 3,
      prompt:
        "인공결함 시험편을 검사면에 붙이고 자화해 지시를 확인한다. (1) 이 시험편 지시로 확인할 수 있는 것 2가지를 쓰시오. (2) 시험편 지시가 잘 보였다면 실제 시험체의 지시도 합격이라고 할 수 있는지 쓰시오. (3) 장비의 전류 표시값이 곧 검사 위치의 자계인지 고르시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 확인할 것 2가지",
          count: 2,
          options: [
            ["자계 방향", "자화 방향", "자계 방향 확인", "자화 방향 확인"],
            ["자화 유효성", "자화 상태", "필요 위치의 자화", "자화 적정성"],
            ["자분 반응", "자분 성능", "검사계 반응", "자분과 관찰 조건"],
          ],
        },
        { kind: "self", label: "(2) 합격 여부", model: "할 수 없다. 시험편 지시는 알려진 인공결함에 대한 자화·자분·관찰 반응을 확인한 것이고, 실제 지시의 허용 여부는 별도의 판정 기준으로 평가한다" },
        { kind: "choice", label: "(3) 전류 표시 = 위치 자계?", options: ["그렇다", "아니다(장비 출력 정보일 뿐이다)"], answer: [1] },
      ],
      explanation:
        "인공결함 시험편은 알려진 불연속으로 필요한 위치의 자계 방향과 자화 반응, 자분·관찰 조건의 반응을 확인하는 데 쓴다. 시험편 반응은 판정 기준과 별개라서 시험편을 실제 합격 기준으로 대신하지 않는다. 잘못 설치(들뜸 등)한 시험편의 반응은 감도 근거로 쓰지 않는다. 전류 표시는 장비 출력 조건이고 검사 위치의 자계 자체가 아니며, 한 점의 확인으로 전체 균일성을 보장하지 않는다.",
      basis: "dm CORE 1-22 인공결함 시험편: 자화 방향·반응, 검사계 확인, 시험편 지시≠판정기준, 설치 확인; CORE 1-23 전류 표시≠위치 자계, 국소↔전체",
    },
    {
      id: "mt-28",
      part: "work",
      area: "시험 규칙과 후처리",
      points: 3,
      prompt:
        "자분탐상 작업의 안전에 대한 설명이다. 옳은 것을 모두 고르시오.",
      blanks: [
        {
          kind: "choice",
          label: "옳은 설명 (여러 개)",
          multi: true,
          options: [
            "분산매·세척제·에어로졸은 제품의 SDS와 표시를 확인하고 점화원·환기를 관리한다",
            "수성 분산매라고 표시되어 있으면 위험평가를 하지 않아도 된다",
            "UV 광원은 직접 바라보지 않으며 피부·눈 보호 조건을 확인한다",
            "냄새가 약한 제품은 노출 위험이 없다",
            "케이블·접촉부 등 전기 장비의 상태를 사용 전에 점검한다",
          ],
          answer: [0, 2, 4],
        },
      ],
      explanation:
        "화학제품은 SDS와 표시로 성분·위험을 확인하고 성분과 사용 조건에 따라 점화원·환기·누출 대응을 관리한다. 수성이라는 말은 분산매의 종류일 뿐 제품 전체의 유해성을 없애지 않으며, 냄새가 약하다는 감각만으로 노출 위험을 판단하지 않는다. UV 광원은 직접 응시하지 않고 반사 노출까지 고려해 눈·피부를 보호한다. 통전 방식 장비는 케이블·접촉·장치 상태를 절차에 따라 점검한다.",
      basis: "dm CORE 1-31 전기 장비 점검, 화학제품 SDS·표시, UV 직접 응시 금지·피부·눈 보호, 점화원·환기, 수성≠무위험, 낮은 냄새≠안전",
    },
    {
      id: "mt-29",
      part: "work",
      area: "지시 기록",
      points: 3,
      prompt:
        "자분탐상 보고서를 작성한다. (1) 보고서에 서로 연결해 남길 항목 묶음 4가지를 쓰시오. (2) 손이 닿지 않아 검사하지 못한 부위를 보고서에 어떻게 다루어야 하는지 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 항목 묶음 4가지",
          count: 4,
          options: [
            ["대상 식별", "부품 식별", "검사 대상", "부품 번호", "재질과 검사범위"],
            ["검사 조건", "검사방법", "자화 방법", "탐상제", "관찰 환경", "자화방법과 방향"],
            ["검사 결과", "결과", "지시 위치", "지시 분류", "지시 치수", "평가 결과"],
            ["추적 정보", "검사일", "수행자", "장비 식별", "문서 식별", "재검사 이력"],
          ],
        },
        { kind: "self", label: "(2) 검사하지 못한 부위", model: "검사 범위와 구별해 검사 제한(미검사 부위)으로 기록하고, 일부 범위의 무지시 결과를 부품 전체 검사 완료나 적합으로 넓혀 쓰지 않는다" },
      ],
      explanation:
        "보고서는 대상 식별(부품·재질·검사 범위), 검사 조건(방법·자화 방법과 방향·탐상제·관찰 환경), 결과(지시 위치·분류·치수·평가 기준), 추적 정보(검사일·수행자·장비·문서 식별·재검사 이력)를 서로 연결해 남긴다. 계획한 값이 아니라 실제로 수행한 조건을 적고, 확인하지 않은 항목을 확인 완료로 표시하지 않는다. 접근하지 못한 부위는 검사 제한으로 따로 적어 무지시 결과가 어디까지 적용되는지 보이게 한다.",
      basis: "dm CORE 1-56 대상 식별·검사조건·결과·추적 정보, 수행조건↔예정조건, 미확인≠적합, 미검사 부위 구별; CORE 1-59 접근 불가 부위 검사완료 표시 금지",
    },
    {
      id: "mt-30",
      part: "work",
      area: "탐상 절차",
      points: 3,
      prompt:
        "건식 자분으로 검사하려는 부품 표면이 젖어 있고 기름이 묻어 있다. 또 작업 직후라 표면이 뜨겁다. (1) 건식 자분을 적용하기 전에 표면을 어떤 상태로 만들어야 하는지 쓰시오. (2) 뜨거운 표면에 건식 자분을 적용할 때 확인할 점을 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 적용 전 표면 상태", model: "기름·먼지·수분을 제거해 건조하고 청결한 상태로 만든다. 수분과 오염은 자분의 이동과 지시·배경에 영향을 준다" },
        { kind: "self", label: "(2) 뜨거운 표면에서 확인할 점", model: "건식이라고 온도 제한이 없는 것이 아니므로, 사용하는 자분 제품이 허용하는 온도 범위 안인지 제품 조건을 확인한다" },
      ],
      explanation:
        "건식 자분은 액체 분산매 없이 분말을 도포하므로 표면이 건조하고 깨끗해야 입자가 움직여 지시를 만들 수 있다. 수분·기름·먼지는 입자의 이동과 배경에 영향을 주어 의사지시의 원인도 된다. 일부 건식 제품은 뜨거운 표면에 쓸 수 있지만 온도 한계는 제품마다 다르므로 건식이라는 이유로 한계를 없애지 않고 제품 조건을 확인한다.",
      basis: "dm CORE 1-26 건식 적용 표면 조건(건조·청결, 수분·오염 영향), 뜨거운 표면은 제품별 제한; CORE 1-41 전처리; CORE 1-50 오염·거칠기 의사지시",
    },
  ],
};
