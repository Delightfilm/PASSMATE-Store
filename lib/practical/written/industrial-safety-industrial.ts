import type { WrittenSet } from "../written-types";

/**
 * 산업안전산업기사 실기 답안 연습 (과목: 산업안전관리실무, 복합형: 필답형 + 작업형)
 * 근거: 산업안전보건기준에 관한 규칙 [시행 2026. 3. 2.] 법령 원문
 * (reports/practical-video-sources-20261204/law/산업안전보건기준에관한규칙_20260302.txt).
 * 산업안전기사 세트와 겹치지 않도록 연삭기·목재가공용 둥근톱·롤러기·지게차 운행·용접 화재·고소작업대·
 * 산업용 로봇·굴착기·화학설비·충전전로 인근 작업을 다룬다.
 * 시험 영상·기출 문항을 옮기지 않고, 작업형 장면은 PASSMATE가 직접 그린 SVG다.
 */

type P = [number, number];
const NAVY = "#1e3a5f";
const BLUE = "#2563eb";
const LIGHT = "#dbeafe";
const GRAY = "#94a3b8";
const PALE = "#e2e8f0";
const SKIN = "#f2c9a0";
const HELMET = "#f59e0b";
const RED = "#dc2626";
const WOOD = "#fde68a";

const limb = (a: P, b: P, color: string, width: number) =>
  `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

/** 작업자 한 명. (x, y)는 발 위치, 팔·다리 끝점은 발 기준 좌표(키 약 105) */
function worker(o: {
  x: number;
  y: number;
  s?: number;
  helmet?: boolean;
  longHair?: boolean;
  gloves?: boolean;
  lArm?: P;
  rArm?: P;
  lLeg?: P;
  rLeg?: P;
  vest?: boolean;
}) {
  const s = o.s ?? 1;
  const lArm = o.lArm ?? [-16, -42];
  const rArm = o.rArm ?? [16, -42];
  const lLeg = o.lLeg ?? [-8, 0];
  const rLeg = o.rLeg ?? [8, 0];
  const shoe = (p: P) => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="6.5" ry="3.5" fill="${NAVY}"/>`;
  const hand = (p: P) =>
    o.gloves
      ? `<circle cx="${p[0]}" cy="${p[1]}" r="6.8" fill="#ffffff" stroke="${NAVY}" stroke-width="1.8"/><circle cx="${p[0]}" cy="${p[1]}" r="2.2" fill="${PALE}"/>`
      : `<circle cx="${p[0]}" cy="${p[1]}" r="4.8" fill="${SKIN}" stroke="${NAVY}" stroke-width="1.5"/>`;
  const legs = limb([-5, -40], lLeg, NAVY, 8) + limb([5, -40], rLeg, NAVY, 8) + shoe(lLeg) + shoe(rLeg);
  const torso = `<rect x="-13" y="-82" width="26" height="46" rx="8" fill="${o.vest ? GRAY : BLUE}" stroke="${NAVY}" stroke-width="2"/>`;
  const arms = limb([-11, -76], lArm, o.vest ? GRAY : BLUE, 7) + limb([11, -76], rArm, o.vest ? GRAY : BLUE, 7) + hand(lArm) + hand(rArm);
  const hair = o.longHair ? `<rect x="-15" y="-106" width="30" height="46" rx="12" fill="${NAVY}"/>` : "";
  const head = `<circle cx="0" cy="-94" r="11" fill="${SKIN}" stroke="${NAVY}" stroke-width="2"/>`;
  const top = o.helmet
    ? `<path d="M-12 -97 A12 12 0 0 1 12 -97 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><rect x="-16" y="-99" width="32" height="5" rx="2" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>`
    : `<path d="M-11.5 -95 A11.5 11.5 0 0 1 11.5 -95 Q0 -100 -11.5 -95 Z" fill="${NAVY}"/>`;
  return `<g transform="translate(${o.x} ${o.y}) scale(${s})">${legs}${torso}${hair}${arms}${head}${top}</g>`;
}

const scene = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" font-family="Malgun Gothic, Noto Sans KR, sans-serif"><rect width="640" height="400" fill="#ffffff"/>${body}</svg>`;

const floor = (y = 370) =>
  `<rect x="0" y="${y}" width="640" height="${400 - y}" fill="${PALE}"/><line x1="0" y1="${y}" x2="640" y2="${y}" stroke="${NAVY}" stroke-width="2"/>`;

const wallTint = (y = 370) => `<rect x="0" y="0" width="640" height="${y}" fill="#f8fafc"/>`;

/** 톱니 모양 원판 (둥근톱) */
function sawBlade(cx: number, cy: number, R: number, r: number, teeth: number) {
  const pts: string[] = [];
  for (let k = 0; k < teeth * 2; k++) {
    const a = (Math.PI * k) / teeth;
    const rad = k % 2 === 0 ? R : r;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(" ")}" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="9" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>`;
}

/** 철망 울타리 한 칸 */
function meshPanel(x1: number, x2: number, top: number, bottom: number) {
  let lines = "";
  for (let x = x1 + 12; x < x2; x += 12) lines += `<line x1="${x}" y1="${top}" x2="${x}" y2="${bottom}" stroke="${GRAY}" stroke-width="1" opacity="0.55"/>`;
  for (let y = top + 12; y < bottom; y += 12) lines += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${GRAY}" stroke-width="1" opacity="0.55"/>`;
  return lines + `<rect x="${x1}" y="${top}" width="${x2 - x1}" height="${bottom - top}" fill="none" stroke="${NAVY}" stroke-width="2.5"/>`;
}

/* ---------- 작업형 장면 ---------- */

const grinderSvg = scene(
  wallTint() +
    floor() +
    // 벽의 공구걸이
    `<rect x="40" y="60" width="130" height="84" rx="6" fill="${PALE}" stroke="${GRAY}" stroke-width="2"/>` +
    `<path d="M62 80 L62 124 M86 80 L86 116 M110 80 L110 128 M134 80 L134 112" stroke="${NAVY}" stroke-width="3" stroke-linecap="round"/>` +
    // 받침대와 전동기 몸체
    `<rect x="432" y="276" width="34" height="88" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/><rect x="398" y="362" width="104" height="8" rx="2" fill="${NAVY}"/>` +
    `<rect x="404" y="194" width="150" height="86" rx="16" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="516" y="252" width="24" height="16" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/><rect x="522" y="256" width="8" height="8" rx="1" fill="${NAVY}"/>` +
    // 숫돌 (덮개 없이 드러남)
    `<circle cx="400" cy="236" r="62" fill="${GRAY}" stroke="${NAVY}" stroke-width="3"/>` +
    `<circle cx="400" cy="236" r="46" fill="#cbd5e1" stroke="${NAVY}" stroke-width="1"/>` +
    `<circle cx="400" cy="236" r="13" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/><circle cx="400" cy="236" r="4" fill="${NAVY}"/>` +
    // 회전 방향 (앞면이 아래로)
    `<path d="M458 160 A86 86 0 0 0 342 160" stroke="${NAVY}" stroke-width="2.5" fill="none"/><path d="M336 166 L350 166 L340 154 Z" fill="${NAVY}"/>` +
    // 작업 받침과 공작물
    `<rect x="316" y="252" width="24" height="6" rx="1" fill="${NAVY}"/><line x1="328" y1="258" x2="328" y2="284" stroke="${NAVY}" stroke-width="3"/>` +
    `<rect x="288" y="238" width="52" height="11" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 불꽃
    [
      [336, 252, 304, 300],
      [334, 252, 292, 284],
      [338, 254, 318, 312],
      [332, 250, 284, 262],
    ]
      .map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${RED}" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 5"/>`)
      .join("") +
    // 작업자: 보안경 없이 얼굴을 숫돌 정면 가까이 둠
    worker({ x: 250, y: 370, s: 1.3, lArm: [38, -100], rArm: [56, -100] }),
);

const saw = { cx: 362, cy: 304 };
const tableSawSvg = scene(
  wallTint() +
    floor() +
    // 벽의 목재 선반
    `<rect x="470" y="90" width="140" height="10" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    [0, 1, 2].map((k) => `<rect x="${482 + k * 40}" y="62" width="30" height="28" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="1.5"/>`).join("") +
    // 둥근톱 날 (테이블 아래 부분은 가려짐)
    sawBlade(saw.cx, saw.cy, 50, 44, 18) +
    // 몸체와 테이블
    `<rect x="244" y="304" width="236" height="62" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="232" y="304" width="14" height="66" fill="${NAVY}"/><rect x="478" y="304" width="14" height="66" fill="${NAVY}"/>` +
    `<rect x="200" y="290" width="324" height="14" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="430" y="320" width="26" height="18" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/><rect x="437" y="324" width="12" height="10" rx="1" fill="${NAVY}"/>` +
    // 켜는 목재
    `<rect x="226" y="277" width="90" height="13" rx="1" fill="${WOOD}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<path d="M236 283 L306 283" stroke="#d6b35c" stroke-width="1.5"/>` +
    // 이송 방향
    `<path d="M240 252 L282 252" stroke="${NAVY}" stroke-width="2.5"/><path d="M290 252 L280 246 L280 258 Z" fill="${NAVY}"/>` +
    // 바닥 톱밥
    `<path d="M530 370 Q550 358 570 370 Z" fill="${WOOD}" stroke="#d6b35c" stroke-width="1.5"/>` +
    // 작업자: 장갑 낀 손으로 목재를 밀어 넣음
    worker({ x: 200, y: 370, s: 1.25, gloves: true, lArm: [26, -69], rArm: [68, -75] }),
);

const rollerSvg = scene(
  wallTint() +
    floor() +
    // 롤러 프레임
    `<rect x="356" y="170" width="120" height="196" rx="6" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="344" y="362" width="144" height="8" rx="2" fill="${NAVY}"/>` +
    // 위·아래 롤러
    `<circle cx="408" cy="232" r="45" fill="${GRAY}" stroke="${NAVY}" stroke-width="3"/><circle cx="408" cy="232" r="9" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<circle cx="408" cy="322" r="45" fill="${GRAY}" stroke="${NAVY}" stroke-width="3"/><circle cx="408" cy="322" r="9" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    // 회전 방향 (맞물리는 쪽으로)
    `<path d="M380 180 A62 62 0 0 0 350 214" stroke="${NAVY}" stroke-width="2.5" fill="none"/><path d="M345 222 L345 208 L357 214 Z" fill="${NAVY}"/>` +
    `<path d="M380 374 A62 62 0 0 1 350 340" stroke="${NAVY}" stroke-width="2.5" fill="none"/>` +
    // 공급 테이블과 판재
    `<rect x="250" y="284" width="104" height="8" rx="2" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><line x1="268" y1="292" x2="268" y2="366" stroke="${NAVY}" stroke-width="4"/>` +
    `<line x1="256" y1="279" x2="404" y2="279" stroke="${HELMET}" stroke-width="5"/>` +
    `<line x1="412" y1="279" x2="600" y2="279" stroke="${HELMET}" stroke-width="5"/>` +
    // 조작반
    `<rect x="490" y="196" width="46" height="60" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><circle cx="513" cy="214" r="7" fill="${BLUE}" stroke="${NAVY}" stroke-width="1.5"/><circle cx="513" cy="238" r="7" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 작업자: 긴 머리를 묶지 않고 손으로 판재를 롤러 사이로 밀어 넣음
    worker({ x: 262, y: 370, s: 1.3, longHair: true, lArm: [30, -70], rArm: [70, -72] }),
);

const forkliftSvg = scene(
  wallTint() +
    floor() +
    // 창고 선반
    `<rect x="20" y="120" width="120" height="250" fill="none" stroke="${GRAY}" stroke-width="3"/>` +
    [180, 250, 320].map((y) => `<line x1="20" y1="${y}" x2="140" y2="${y}" stroke="${GRAY}" stroke-width="3"/>`).join("") +
    [
      [30, 146],
      [80, 150],
      [34, 216],
      [86, 286],
    ]
      .map(([x, y]) => `<rect x="${x}" y="${y}" width="44" height="34" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="1.5"/>`)
      .join("") +
    // 지게차 차체·평형추·바퀴
    `<rect x="186" y="296" width="152" height="52" rx="6" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="168" y="288" width="34" height="60" rx="6" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<circle cx="306" cy="352" r="18" fill="${NAVY}"/><circle cx="306" cy="352" r="6" fill="${GRAY}"/>` +
    `<circle cx="212" cy="356" r="14" fill="${NAVY}"/><circle cx="212" cy="356" r="5" fill="${GRAY}"/>` +
    // 헤드가드와 운전자
    `<path d="M236 296 L236 212 M326 296 L326 212 M228 212 L334 212" stroke="${NAVY}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    `<rect x="268" y="262" width="22" height="34" rx="6" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<circle cx="280" cy="250" r="10" fill="${SKIN}" stroke="${NAVY}" stroke-width="2"/><path d="M269 247 A11 11 0 0 1 291 247 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<line x1="290" y1="276" x2="316" y2="270" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/><circle cx="316" cy="270" r="4" fill="${SKIN}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 마스트·포크·팔레트
    `<rect x="338" y="176" width="14" height="176" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="352" y="300" width="8" height="54" fill="${NAVY}"/><rect x="352" y="348" width="100" height="6" fill="${NAVY}"/>` +
    `<rect x="356" y="336" width="90" height="12" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 운전자 눈높이보다 높게 쌓은 상자
    [0, 1, 2, 3].map((k) => `<rect x="360" y="${296 - k * 40}" width="82" height="40" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="1.5"/>`).join("") +
    // 진행 방향
    `<path d="M470 388 L518 388" stroke="${NAVY}" stroke-width="2.5"/><path d="M526 388 L516 382 L516 394 Z" fill="${NAVY}"/>` +
    // 평형추 위에 올라탄 근로자
    worker({ x: 186, y: 288, s: 0.92, helmet: true, lArm: [-14, -44], rArm: [50, -84] }) +
    // 진행 방향 앞을 걸어오는 보행자
    worker({ x: 556, y: 370, s: 1.05, helmet: true, vest: true, lArm: [-20, -46], rArm: [18, -60], lLeg: [-12, 0], rLeg: [10, 0] }) +
    `<rect x="564" y="286" width="20" height="26" rx="2" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>`,
);

const weldingSvg = scene(
  wallTint() +
    floor() +
    // 벽에 고정한 산소 용기
    `<rect x="156" y="214" width="32" height="156" rx="12" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><rect x="164" y="202" width="16" height="14" rx="3" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<text x="172" y="300" font-size="12" text-anchor="middle" fill="${NAVY}">산소</text>` +
    `<path d="M150 250 L194 250" stroke="${NAVY}" stroke-width="2"/>` +
    // 바닥에 눕혀 둔 아세틸렌 용기
    `<rect x="24" y="342" width="118" height="28" rx="12" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/><rect x="142" y="349" width="12" height="14" rx="3" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<text x="80" y="361" font-size="12" text-anchor="middle" fill="${NAVY}">아세틸렌</text>` +
    // 호스
    `<path d="M172 204 Q170 150 220 160 Q262 168 270 236" stroke="${BLUE}" stroke-width="3" fill="none"/>` +
    `<path d="M154 356 Q210 330 214 270 Q222 232 268 240" stroke="${NAVY}" stroke-width="3" fill="none"/>` +
    // 작업대와 강판
    `<rect x="290" y="290" width="140" height="10" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<line x1="302" y1="300" x2="302" y2="370" stroke="${NAVY}" stroke-width="4"/><line x1="418" y1="300" x2="418" y2="370" stroke="${NAVY}" stroke-width="4"/>` +
    `<rect x="300" y="282" width="130" height="8" fill="${PALE}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 취관과 불꽃
    `<line x1="290" y1="252" x2="330" y2="276" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M330 276 L340 282 L332 284 Z" fill="${RED}"/>` +
    // 비산하는 불티
    [
      [348, 286, 420, 262],
      [352, 288, 452, 300],
      [350, 290, 470, 332],
      [346, 292, 440, 350],
      [352, 286, 488, 280],
    ]
      .map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${RED}" stroke-width="2" stroke-linecap="round" stroke-dasharray="7 6"/>`)
      .join("") +
    [
      [494, 312],
      [476, 350],
      [508, 292],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${RED}"/>`)
      .join("") +
    // 작업대 옆에 쌓아 둔 종이상자와 기름통
    `<rect x="496" y="322" width="56" height="48" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="1.5"/><rect x="506" y="282" width="44" height="40" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<path d="M496 346 L552 346 M506 302 L550 302" stroke="#d6b35c" stroke-width="1.5"/>` +
    `<rect x="560" y="320" width="40" height="50" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><rect x="572" y="312" width="16" height="8" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 작업자 (용접용 보안면 착용)
    worker({ x: 252, y: 370, s: 1.25, lArm: [30, -94], rArm: [46, -86] }) +
    `<rect x="240" y="244" width="22" height="22" rx="4" fill="${NAVY}" opacity="0.85"/>`,
);

const liftSvg = scene(
  `<rect x="0" y="0" width="640" height="370" fill="#f8fafc"/>` +
    floor() +
    // 건물 벽과 간판
    `<rect x="0" y="40" width="130" height="330" fill="${PALE}" stroke="${GRAY}" stroke-width="2"/>` +
    [90, 170, 250].map((y) => `<rect x="24" y="${y}" width="40" height="44" rx="3" fill="${LIGHT}" stroke="${GRAY}" stroke-width="1.5"/>`).join("") +
    `<rect x="130" y="100" width="62" height="40" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><line x1="140" y1="120" x2="182" y2="120" stroke="${GRAY}" stroke-width="4"/>` +
    // 전주와 가공전선
    `<rect x="566" y="30" width="16" height="340" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="520" y="56" width="104" height="8" fill="${NAVY}"/>` +
    [530, 610].map((x) => `<rect x="${x - 5}" y="44" width="10" height="12" rx="2" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>`).join("") +
    `<path d="M130 74 Q330 92 530 46" stroke="${NAVY}" stroke-width="3" fill="none"/>` +
    `<path d="M610 46 Q630 52 640 54" stroke="${NAVY}" stroke-width="3" fill="none"/>` +
    // 시저형 고소작업대
    `<rect x="170" y="318" width="200" height="34" rx="6" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<circle cx="200" cy="356" r="14" fill="${NAVY}"/><circle cx="340" cy="356" r="14" fill="${NAVY}"/>` +
    `<path d="M190 318 L350 259 M350 318 L190 259 M190 259 L350 200 M350 259 L190 200" stroke="${HELMET}" stroke-width="7" stroke-linecap="round"/>` +
    `<rect x="160" y="200" width="220" height="12" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M166 200 L166 142 M270 200 L270 142 M374 200 L374 142" stroke="${BLUE}" stroke-width="4"/>` +
    `<path d="M164 142 L376 142 M164 170 L376 170" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>` +
    // 작업대 위 작업자: 간판 쪽으로 손을 뻗음
    worker({ x: 250, y: 200, helmet: true, lArm: [-46, -92], rArm: [18, -40] }) +
    // 아래를 지나가는 보행자
    worker({ x: 450, y: 370, helmet: false, vest: true, lArm: [-16, -44], rArm: [20, -40], lLeg: [-12, 0], rLeg: [10, 0] }) +
    `<path d="M470 386 L510 386" stroke="${NAVY}" stroke-width="2.5"/><path d="M518 386 L508 380 L508 392 Z" fill="${NAVY}"/>`,
);

const robotSvg = scene(
  wallTint() +
    floor() +
    // 셀 바닥
    `<path d="M60 366 L600 366 L560 318 L100 318 Z" fill="${LIGHT}" opacity="0.6"/>` +
    // 로봇 제어반 (울타리 밖)
    `<rect x="590" y="250" width="44" height="120" rx="4" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/><rect x="600" y="264" width="24" height="16" rx="2" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<rect x="606" y="224" width="12" height="26" fill="${BLUE}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 작업대와 가공물
    `<rect x="268" y="286" width="92" height="10" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<line x1="276" y1="296" x2="276" y2="352" stroke="${NAVY}" stroke-width="4"/><line x1="352" y1="296" x2="352" y2="352" stroke="${NAVY}" stroke-width="4"/>` +
    `<rect x="314" y="268" width="30" height="18" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 산업용 로봇 (작동 중)
    `<rect x="418" y="296" width="56" height="58" rx="4" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/><ellipse cx="446" cy="294" rx="34" ry="9" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<line x1="446" y1="290" x2="418" y2="190" stroke="${HELMET}" stroke-width="20" stroke-linecap="round"/>` +
    `<line x1="418" y1="190" x2="344" y2="226" stroke="${HELMET}" stroke-width="15" stroke-linecap="round"/>` +
    `<circle cx="418" cy="190" r="12" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/><circle cx="446" cy="290" r="9" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M344 226 L336 248 M344 226 L352 248" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M392 150 A70 70 0 0 0 324 196" stroke="${NAVY}" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/><path d="M318 204 L320 190 L332 198 Z" fill="${NAVY}"/>` +
    // 셀 안에 들어가 가공물을 만지는 작업자
    worker({ x: 270, y: 352, s: 1.15, helmet: true, lArm: [-14, -44], rArm: [44, -76] }) +
    // 앞쪽 울타리 (철망, 문 열림)
    meshPanel(60, 150, 202, 366) +
    meshPanel(214, 400, 202, 366) +
    meshPanel(400, 586, 202, 366) +
    // 열린 출입문
    `<path d="M150 202 L104 218 L104 384 L150 366 Z" fill="#ffffff" fill-opacity="0.35" stroke="${NAVY}" stroke-width="2.5"/>` +
    [116, 128, 140].map((x) => `<line x1="${x}" y1="${202 + ((150 - x) * 16) / 46}" x2="${x}" y2="${366 + ((150 - x) * 18) / 46}" stroke="${GRAY}" stroke-width="1" opacity="0.7"/>`).join("") +
    `<rect x="208" y="196" width="10" height="174" fill="${NAVY}"/><rect x="146" y="196" width="8" height="174" fill="${NAVY}"/>`,
);

const excavatorSvg = scene(
  `<rect x="0" y="0" width="640" height="370" fill="#f8fafc"/>` +
    floor() +
    // 무한궤도와 상부 선회체
    `<rect x="70" y="334" width="212" height="36" rx="18" fill="${NAVY}"/>` +
    [96, 140, 184, 228, 258].map((x) => `<circle cx="${x}" cy="352" r="9" fill="${GRAY}"/>`).join("") +
    `<rect x="92" y="270" width="172" height="64" rx="6" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="76" y="278" width="38" height="52" rx="6" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="184" y="198" width="66" height="72" rx="6" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><rect x="194" y="208" width="46" height="36" rx="3" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<circle cx="214" cy="228" r="8" fill="${SKIN}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 붐·암·버킷
    `<path d="M236 286 L356 134 L374 148 L262 296 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>` +
    `<line x1="250" y1="262" x2="320" y2="190" stroke="${GRAY}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M360 132 L452 190 L442 204 L352 148 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M436 186 L474 196 L468 228 Q452 238 436 224 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M462 228 L466 238 M452 232 L454 242" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>` +
    // 버킷 이빨에 직접 건 와이어로프와 강관
    `<ellipse cx="460" cy="240" rx="8" ry="5" fill="none" stroke="${NAVY}" stroke-width="2.5"/>` +
    `<path d="M456 244 L412 258 M464 244 L530 258" stroke="${NAVY}" stroke-width="2.5"/>` +
    `<rect x="392" y="258" width="170" height="18" rx="9" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><ellipse cx="554" cy="267" rx="6" ry="9" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 강관 바로 아래에서 손으로 받치는 작업자
    worker({ x: 482, y: 370, s: 0.92, helmet: true, vest: true, lArm: [-14, -96], rArm: [12, -96] }) +
    // 오른쪽 자재 적치
    `<rect x="578" y="338" width="54" height="32" rx="2" fill="${PALE}" stroke="${NAVY}" stroke-width="1.5"/>`,
);

export const industrialSafetyIndustrialSet: WrittenSet = {
  slug: "산업안전산업기사",
  subject: "산업안전관리실무",
  timeLimitSeconds: 7200,
  parts: [
    { id: "written", name: "필답형", seconds: 3600, points: 55 },
    { id: "video", name: "작업형", seconds: 3600, points: 45 },
  ],
  items: [
    /* ===================== 필답형 ===================== */
    {
      id: "si-w01",
      part: "written",
      area: "기계 방호",
      points: 5,
      prompt:
        "연삭숫돌에 관한 산업안전보건기준에 관한 규칙의 기준이다. (1) 회전 중 근로자에게 위험을 미칠 우려가 있을 때 덮개를 설치해야 하는 연삭숫돌은 지름 몇 cm 이상인가? (2) 연삭숫돌을 사용하는 작업은 작업을 시작하기 전에 몇 분 이상 시험운전하는가? (3) 연삭숫돌을 교체한 후에는 몇 분 이상 시험운전하는가? (4) 연삭숫돌 사용 시 사업주가 하도록 해서는 안 되는 사항 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 덮개 설치 대상 숫돌 지름", answer: 5, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(2) 작업 시작 전 시험운전", answer: 1, abs: 0, unit: "분 이상" },
        { kind: "number", label: "(3) 숫돌 교체 후 시험운전", answer: 3, abs: 0, unit: "분 이상" },
        {
          kind: "list",
          label: "(4) 금지 사항 (2가지)",
          count: 2,
          options: [
            ["최고 사용회전속도를 초과하여 사용", "최고사용회전속도 초과 사용", "최고 사용회전속도 초과", "최고사용회전속도를 넘겨 사용", "회전속도 초과 사용"],
            ["측면을 사용하는 것을 목적으로 하지 않는 숫돌의 측면 사용", "측면 사용", "숫돌 측면 사용", "측면을 사용", "연삭숫돌 측면 사용"],
            ["결함을 확인하지 않고 사용", "결함 확인 없이 사용", "결함이 있는 숫돌 사용"],
          ],
        },
      ],
      explanation:
        "회전 중인 연삭숫돌(지름 5 cm 이상)이 근로자에게 위험을 미칠 우려가 있으면 그 부위에 덮개를 설치한다. 연삭숫돌을 쓰는 작업은 작업 시작 전 1분 이상, 숫돌 교체 후 3분 이상 시험운전해 기계 이상 유무를 확인하고, 시험운전에 쓰는 숫돌은 작업 시작 전에 결함 여부를 확인한다. 숫돌의 최고 사용회전속도를 초과해 사용하게 해서는 안 되며, 측면 사용을 목적으로 하지 않는 숫돌은 측면을 사용하게 해서는 안 된다. 시작 전 1분·교체 후 3분을 바꿔 쓰지 않도록 주의한다.",
      basis: "안전보건규칙 제122조 제1항(지름 5cm 이상 덮개), 제2항(작업 시작 전 1분·교체 후 3분 시험운전), 제3항(결함 확인), 제4항(최고 사용회전속도 초과 금지), 제5항(측면 사용 금지)",
    },
    {
      id: "si-w02",
      part: "written",
      area: "기계 방호",
      points: 5,
      prompt:
        "목재가공용 기계에 설치해야 하는 방호장치를 쓰시오. (1) 목재가공용 둥근톱기계(가로 절단용 등 반발 위험이 없는 것 제외)에 설치하는 분할날 등의 장치 (2) 목재가공용 둥근톱기계(휴대용 둥근톱 포함, 원목제재용·자동이송장치 부착 둥근톱기계 제외)에 설치하는 장치 (3) 작업대상물이 수동으로 공급되는 동력식 수동대패기계에 설치하는 장치 (4) 목재가공용 띠톱기계에서 절단에 필요한 톱날 부위 외의 위험한 톱날 부위에 설치하는 것",
      blanks: [
        { kind: "text", label: "(1) 둥근톱 반발 방지", accept: ["반발예방장치", "반발 예방장치", "반발예방장치(분할날)", "분할날 등 반발예방장치"] },
        { kind: "text", label: "(2) 둥근톱 톱날 접촉 방지", accept: ["톱날접촉예방장치", "톱날 접촉예방장치", "톱날 접촉 예방장치"] },
        { kind: "text", label: "(3) 수동대패기계", accept: ["날접촉예방장치", "날 접촉예방장치", "날 접촉 예방장치", "칼날접촉예방장치"] },
        { kind: "text", label: "(4) 띠톱기계의 위험한 톱날 부위", accept: ["덮개 또는 울", "덮개", "울", "덮개나 울", "덮개 또는 울 등", "덮개와 울"] },
      ],
      explanation:
        "목재가공용 둥근톱기계에는 톱에 끼인 목재가 작업자 쪽으로 튀어 나오는 반발을 막기 위해 분할날 등 반발예방장치를 설치한다(가로 절단용과 반발 위험이 없는 것 제외). 또 휴대용 둥근톱을 포함한 목재가공용 둥근톱기계에는 톱날접촉예방장치를 설치한다(원목제재용·자동이송장치 부착 제외). 작업대상물을 손으로 공급하는 동력식 수동대패기계에는 날접촉예방장치, 목재가공용 띠톱기계의 절단에 필요한 부위 외 위험한 톱날 부위에는 덮개 또는 울 등을 설치한다. 모떼기기계(자동이송장치 부착 제외)에도 날접촉예방장치를 둔다.",
      basis: "안전보건규칙 제105조(반발예방장치), 제106조(톱날접촉예방장치), 제109조(대패기계 날접촉예방장치), 제107조(띠톱기계 덮개 또는 울), 제110조(모떼기기계)",
    },
    {
      id: "si-w03",
      part: "written",
      area: "산업용 로봇",
      points: 5,
      prompt:
        "산업용 로봇에 관한 기준이다. (1) 로봇 운전 중 위험을 방지하기 위해 설치하는 울타리의 높이는 몇 m 이상인가? (로봇의 가동범위 등을 고려해 높이로 인한 위험성이 없는 경우는 제외한다) (2) 컨베이어 시스템 설치 등으로 울타리를 설치할 수 없는 일부 구간에 설치하는 감응형 방호장치 2가지를 쓰시오. (3) 로봇의 작동범위에서 교시 등의 작업을 할 때 정하는 지침에 포함할 사항 3가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 울타리 높이", answer: 1.8, abs: 0, unit: "m 이상" },
        {
          kind: "list",
          label: "(2) 감응형 방호장치 (2가지)",
          count: 2,
          options: [
            ["안전매트", "안전 매트"],
            ["광전자식 방호장치", "광전자식", "광전자식 안전장치", "광센서"],
          ],
        },
        {
          kind: "list",
          label: "(3) 교시 작업 지침 (3가지)",
          count: 3,
          options: [
            ["로봇의 조작방법 및 순서", "조작방법 및 순서", "조작방법", "조작 순서", "로봇 조작방법"],
            ["작업 중의 매니퓰레이터의 속도", "매니퓰레이터 속도", "매니퓰레이터의 속도", "작업 중 매니퓰레이터 속도"],
            ["2명 이상의 근로자에게 작업을 시킬 경우의 신호방법", "신호방법", "2명 이상 작업 시 신호방법", "근로자 간 신호방법"],
            ["이상을 발견한 경우의 조치", "이상 발견 시 조치", "이상 발견 시의 조치"],
            ["이상을 발견하여 운전을 정지시킨 후 재가동시킬 경우의 조치", "재가동 시 조치", "재가동시킬 경우의 조치", "운전 정지 후 재가동 시 조치"],
          ],
        },
      ],
      explanation:
        "로봇 운전으로 인한 부상 위험을 막기 위해 높이 1.8 m 이상의 울타리를 설치하고(가동범위 등을 고려해 높이로 인한 위험이 없으면 낮출 수 있음), 컨베이어 시스템 등으로 울타리를 둘 수 없는 일부 구간에는 안전매트 또는 광전자식 방호장치 등 감응형 방호장치를 설치한다. 교시 등의 작업에서는 로봇의 조작방법·순서, 작업 중 매니퓰레이터의 속도, 2명 이상 작업 시 신호방법, 이상 발견 시 조치, 운전 정지 후 재가동 시 조치 등에 관한 지침을 정해 그에 따라 작업시킨다. 이상을 발견하면 즉시 운전을 정지시키고, 작업 중에는 기동스위치에 작업 중 표시를 해 다른 사람이 조작하지 못하게 한다.",
      basis: "안전보건규칙 제223조(울타리 1.8m 이상, 안전매트·광전자식 방호장치 등 감응형 방호장치), 제222조 제1호 가목~바목(교시 지침), 제2호(즉시 정지), 제3호(기동스위치 표시)",
    },
    {
      id: "si-w04",
      part: "written",
      area: "고소작업대",
      points: 5,
      prompt:
        "고소작업대에 관한 기준이다. (1) 작업대를 와이어로프 또는 체인으로 올리거나 내릴 경우 와이어로프 또는 체인의 안전율은 얼마 이상인가? (2) 고소작업대를 이동하는 경우 준수해야 할 사항 3가지를 쓰시오. (3) 고소작업대를 사용할 때 작업자가 착용해야 하는 보호구 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 와이어로프·체인 안전율", answer: 5, abs: 0, unit: "이상" },
        {
          kind: "list",
          label: "(2) 이동 시 준수사항 (3가지)",
          count: 3,
          options: [
            ["작업대를 가장 낮게 내릴 것", "작업대를 가장 낮게 내린다", "작업대 최저 위치", "작업대를 최대한 낮춤", "작업대 하강"],
            ["작업자를 태우고 이동하지 말 것", "작업자 탑승 이동 금지", "작업자를 태우고 이동 금지", "탑승 상태 이동 금지"],
            ["이동통로의 요철상태 또는 장애물의 유무 등을 확인할 것", "이동통로 요철 및 장애물 확인", "이동통로 확인", "장애물 유무 확인", "통로의 요철상태 확인"],
          ],
        },
        {
          kind: "list",
          label: "(3) 보호구 (2가지)",
          count: 2,
          options: [["안전모"], ["안전대", "전신안전대", "전신 안전대"]],
        },
      ],
      explanation:
        "작업대를 와이어로프·체인으로 올리고 내리면 그것이 끊어져도 작업대가 떨어지지 않는 구조로 하고 안전율은 5 이상으로 하며, 작업대에는 정격하중(안전율 5 이상)을 표시한다. 이동할 때는 작업대를 가장 낮게 내리고, 작업자를 태우고 이동하지 않으며(유도자를 배치하고 짧은 구간을 이동하는 경우는 작업대를 가장 낮게 내린 상태로 가능), 이동통로의 요철·장애물을 확인한다. 사용할 때는 안전모·안전대 등 보호구를 착용하고, 관계자 외 출입을 막으며, 정격하중을 초과해 싣거나 탑승하지 않는다.",
      basis: "안전보건규칙 제186조 제1항 제1호(안전율 5 이상)·제5호(정격하중 표시), 제3항 제1호~제3호(이동 시 준수사항), 제4항 제1호(안전모·안전대)·제2호·제7호",
    },
    {
      id: "si-w05",
      part: "written",
      area: "차량계 하역운반기계",
      points: 5,
      prompt:
        "지게차에 관한 기준이다. (1) 마스트의 후방에서 화물이 낙하해 근로자가 위험해지는 것을 막기 위해 지게차가 갖추어야 하는 것을 쓰시오. (2) 지게차 작업 중 근로자와 충돌할 위험이 있을 때 후방을 확인할 수 있도록 설치하는 장치 2가지를 쓰시오. (3) 앉아서 조작하는 방식의 지게차를 운전하는 근로자가 착용해야 하는 것을 쓰시오. (4) 지게차에 화물을 적재할 때 준수해야 할 사항 2가지를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 마스트 후방 낙하 방지", accept: ["백레스트", "back rest", "backrest"] },
        {
          kind: "list",
          label: "(2) 후방 확인 장치 (2가지)",
          count: 2,
          options: [["후진경보기", "후진 경보기"], ["경광등"], ["후방감지기", "후방 감지기"]],
        },
        { kind: "text", label: "(3) 운전자 착용", accept: ["좌석 안전띠", "좌석안전띠", "안전띠", "안전벨트", "좌석 안전벨트"] },
        {
          kind: "list",
          label: "(4) 화물 적재 시 준수사항 (2가지)",
          count: 2,
          options: [
            ["하중이 한쪽으로 치우치지 않도록 적재", "편하중 금지", "하중이 한쪽으로 치우치지 않게", "한쪽으로 치우치지 않게 적재"],
            ["운전자의 시야를 가리지 않도록 적재", "운전자 시야 확보", "시야를 가리지 않게 적재", "시야를 가리지 않도록"],
            ["최대적재량을 초과하지 않을 것", "최대적재량 초과 금지", "허용하중 초과 금지", "허용하중을 초과하지 않을 것"],
          ],
        },
      ],
      explanation:
        "지게차는 마스트 뒤쪽으로 화물이 떨어지는 것을 막는 백레스트를 갖추어야 한다(그런 위험이 없는 경우 제외). 근로자와 충돌할 위험이 있으면 후진경보기와 경광등을 설치하거나 후방감지기를 설치하는 등 후방을 확인할 수 있게 하고, 앉아서 조작하는 지게차의 운전자는 좌석 안전띠를 착용한다. 화물을 적재할 때는 하중이 한쪽으로 치우치지 않게 하고 운전자의 시야를 가리지 않게 하며, 최대적재량(지게차는 허용하중)을 초과하지 않는다. 필요한 조명이 없는 곳에서는 전조등과 후미등을 갖춘 지게차를 사용한다.",
      basis: "안전보건규칙 제181조(백레스트), 제179조 제1항(전조등·후미등)·제2항(후진경보기·경광등·후방감지기), 제183조(좌석 안전띠), 제173조 제1항 제1호·제3호·제2항(적재), 제178조 제1항(허용하중)",
    },
    {
      id: "si-w06",
      part: "written",
      area: "화재·폭발 예방",
      points: 5,
      prompt:
        "용접·용단 작업의 화재 예방 기준이다. (1) 작업반경 몇 m 이내에 건물구조 자체나 내부에 가연성물질이 있는 장소에서 용접·용단 작업을 하면 화재감시자를 지정·배치하는가? (2) 화재감시자의 업무 2가지를 쓰시오. (3) 사업주가 화재감시자에게 지급하는 대피용 방연장비 등 2가지를 쓰시오. (4) 통풍이나 환기가 충분하지 않은 장소에서 화재위험작업을 할 때 통풍·환기를 위해 사용해서는 안 되는 기체를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 작업반경", answer: 11, abs: 0, unit: "m 이내" },
        {
          kind: "list",
          label: "(2) 화재감시자 업무 (2가지)",
          count: 2,
          options: [
            ["가연성물질이 있는지 여부의 확인", "가연성물질 확인", "가연물 유무 확인", "가연성 물질 유무 확인"],
            ["가스 검지 및 경보 장치의 작동 여부 확인", "가스 검지 경보장치 작동 확인", "가스검지 및 경보장치 확인", "가스 경보장치 작동 확인"],
            ["화재 발생 시 근로자의 대피 유도", "대피 유도", "화재 시 대피 유도", "근로자 대피 유도"],
          ],
        },
        {
          kind: "list",
          label: "(3) 지급 장비 (2가지)",
          count: 2,
          options: [["확성기"], ["휴대용 조명기구", "휴대용 조명", "손전등", "랜턴"], ["화재 대피용 마스크", "화재대피용 마스크", "대피용 마스크", "방연 마스크"]],
        },
        { kind: "text", label: "(4) 환기에 사용 금지", accept: ["산소", "O2", "산소가스"] },
      ],
      explanation:
        "작업반경 11 m 이내에 건물구조 자체나 내부(개구부로 개방된 부분 포함)에 가연성물질이 있는 장소, 11 m 이내 바닥 아래에 가연성물질이 있어 불꽃에 쉽게 발화될 우려가 있는 장소, 금속 칸막이·벽·천장의 반대쪽에 가연성물질이 인접한 장소에서 용접·용단을 하면 화재감시자를 배치한다. 화재감시자는 가연성물질 유무, 가스 검지·경보 장치 작동 여부를 확인하고 화재 시 대피를 유도하며, 사업주는 확성기·휴대용 조명기구·화재 대피용 마스크 등을 지급한다. 통풍·환기가 불충분한 장소의 화재위험작업에서는 산소로 환기하면 연소가 격렬해지므로 산소를 쓰지 않는다.",
      basis: "안전보건규칙 제241조의2 제1항 제1호~제3호(11m), 제2항 제1호~제3호(업무), 제3항(확성기·휴대용 조명기구·화재 대피용 마스크), 제241조 제1항(환기에 산소 사용 금지)",
    },
    {
      id: "si-w07",
      part: "written",
      area: "화재·폭발 예방",
      points: 5,
      prompt:
        "금속의 용접·용단 또는 가열에 사용하는 가스등의 용기를 취급할 때의 기준이다. (1) 용기의 온도는 섭씨 몇 도 이하로 유지하는가? (2) 용기를 운반할 때 씌우는 것을 쓰시오. (3) 반드시 세워 두어야 하는 용기를 쓰시오. (4) 용기를 사용하거나 설치·저장·방치해서는 안 되는 장소 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 용기 온도", answer: 40, abs: 0, unit: "℃ 이하" },
        { kind: "text", label: "(2) 운반 시", accept: ["캡", "용기 캡", "보호캡", "캡을 씌운다", "밸브 캡"] },
        { kind: "text", label: "(3) 세워 둘 용기", accept: ["용해아세틸렌의 용기", "용해아세틸렌 용기", "용해아세틸렌", "아세틸렌 용기", "아세틸렌"] },
        {
          kind: "list",
          label: "(4) 금지 장소 (2가지)",
          count: 2,
          options: [
            ["통풍이나 환기가 불충분한 장소", "통풍 또는 환기가 불충분한 장소", "환기가 불충분한 장소", "통풍이 불충분한 장소"],
            ["화기를 사용하는 장소 및 그 부근", "화기 사용 장소", "화기를 사용하는 장소", "화기 부근"],
            ["위험물 또는 인화성 액체를 취급하는 장소 및 그 부근", "위험물 취급 장소", "인화성 액체 취급 장소", "위험물을 취급하는 장소"],
          ],
        },
      ],
      explanation:
        "가스등의 용기는 통풍·환기가 불충분한 장소, 화기를 사용하는 장소와 그 부근, 위험물·인화성 액체를 취급하는 장소와 그 부근에서 사용하거나 설치·저장·방치하지 않는다. 용기의 온도는 섭씨 40도 이하로 유지하고, 넘어지지 않게 하며 충격을 가하지 않는다. 운반할 때는 캡을 씌우고, 밸브는 서서히 열고 닫으며, 사용 전·사용 중인 용기와 그 밖의 용기를 구별해 보관한다. 용해아세틸렌 용기는 세워 두고, 부식·마모·변형을 점검한 후 사용한다. 작업을 중단하거나 마치고 떠날 때는 공급구의 밸브나 콕을 잠근다.",
      basis: "안전보건규칙 제234조 제1호 가목~다목(금지 장소), 제2호(40도 이하), 제3호·제4호, 제5호(캡), 제7호·제8호, 제9호(용해아세틸렌 세워 둠), 제10호, 제233조 제6호(밸브·콕 잠금)",
    },
    {
      id: "si-w08",
      part: "written",
      area: "전기 안전",
      points: 5,
      prompt:
        "충전전로 인근에서 고소작업대 등 차량·기계장치(차량등)로 작업한다. 절연용 방호구는 설치하지 않았다. 차량등은 충전부로부터 300 cm 이상 이격시키되, 대지전압이 50 kV를 넘으면 10 kV 증가할 때마다 10 cm씩 증가시킨다. 차량등의 높이를 낮춘 상태에서 이동할 때는 120 cm 이상(50 kV 초과 시 같은 방법으로 증가)으로 할 수 있다. (1) 대지전압 70 kV인 충전전로에서 작업할 때 이격거리 (2) 대지전압 150 kV인 충전전로에서 작업할 때 이격거리 (3) 대지전압 150 kV인 충전전로 인근을 높이를 낮춘 상태로 이동할 때 이격거리를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 70 kV 작업", answer: 320, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(2) 150 kV 작업", answer: 400, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(3) 150 kV 높이 낮춰 이동", answer: 220, abs: 0, unit: "cm 이상" },
      ],
      showWork: true,
      explanation:
        "기본 이격거리는 300 cm이고 50 kV를 넘는 부분 10 kV마다 10 cm를 더한다. 70 kV는 초과분 20 kV이므로 300 + 2 × 10 = 320 cm이다. 150 kV는 초과분 100 kV이므로 300 + 10 × 10 = 400 cm이다. 높이를 낮춘 상태로 이동하면 기본값이 120 cm이므로 120 + 10 × 10 = 220 cm이다. 전압에 맞는 절연용 방호구를 설치하면 이격거리를 방호구 앞면까지로 할 수 있다. 근로자가 차량등에 접촉하지 않도록 울타리 설치나 감시인 배치 등을 하고, 접지된 차량등이 충전전로에 닿을 우려가 있으면 지상 근로자가 접지점에 접촉하지 않게 한다.",
      basis: "안전보건규칙 제322조 제1항(300cm, 50kV 초과 10kV당 10cm, 높이 낮춘 이동 120cm), 제2항(절연용 방호구), 제3항(울타리·감시인), 제4항(접지점); 계산은 검증 스크립트로 재계산",
    },
    {
      id: "si-w09",
      part: "written",
      area: "화학설비",
      points: 5,
      prompt:
        "최고사용압력이 1.6 MPa인 압력용기에 안전밸브를 2개 설치한다. (1) 안전밸브등이 2개 이상일 때 1개는 최고사용압력의 1.05배 이하에서 작동하도록 설치할 수 있다. 이 압력은 몇 MPa 이하인가? (2) 외부화재를 대비한 경우(1.1배)는 몇 MPa 이하인가? (3) 화학공정 유체와 안전밸브의 디스크 또는 시트가 직접 접촉될 수 있도록 설치된 안전밸브의 검사주기는 몇 년마다 1회 이상인가? (4) 안전밸브 전단에 파열판이 설치된 경우의 검사주기는 몇 년마다 1회 이상인가? (5) 원칙적으로 안전밸브등의 전단·후단에 설치해서는 안 되는 밸브를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 1.05배 작동압력", answer: 1.68, tolerance: 0.005, unit: "MPa 이하" },
        { kind: "number", label: "(2) 외부화재 대비 1.1배", answer: 1.76, tolerance: 0.005, unit: "MPa 이하" },
        { kind: "number", label: "(3) 직접 접촉 설치 검사주기", answer: 2, abs: 0, unit: "년마다 1회 이상" },
        { kind: "number", label: "(4) 전단 파열판 설치 검사주기", answer: 3, abs: 0, unit: "년마다 1회 이상" },
        { kind: "text", label: "(5) 설치 금지 밸브", accept: ["차단밸브", "차단 밸브", "스톱밸브"] },
      ],
      showWork: true,
      explanation:
        "안전밸브등은 보호하려는 설비의 최고사용압력 이하에서 작동해야 하며, 2개 이상이면 1개는 1.05배(외부화재 대비 1.1배) 이하에서 작동하도록 할 수 있다. 1.6 × 1.05 = 1.68 MPa, 1.6 × 1.1 = 1.76 MPa이다. 안전밸브는 국가교정기관에서 교정받은 압력계로 설정압력 작동을 검사한 뒤 납으로 봉인하며, 공정 유체가 디스크·시트에 직접 닿으면 2년, 전단에 파열판이 있으면 3년, 공정안전보고서 이행상태 평가 우수 사업장은 4년마다 1회 이상 검사한다. 안전밸브등의 전단·후단에는 차단밸브를 설치하지 않으며, 예외 경우에도 자물쇠형 등을 쓴다.",
      basis: "안전보건규칙 제264조(최고사용압력 이하, 1.05배·외부화재 1.1배), 제261조 제3항 제1호(2년)·제2호(3년)·제3호(4년), 제266조(차단밸브 설치 금지·자물쇠형); 계산은 검증 스크립트로 재계산",
    },
    {
      id: "si-w10",
      part: "written",
      area: "차량계 건설기계",
      points: 5,
      prompt:
        "굴착기에 관한 기준이다. (1) 굴착기에 사람이 부딪히는 것을 막기 위해 운전자가 좌우 및 후방을 확인할 수 있도록 갖추는 장치 2가지를 쓰시오. (2) 굴착기를 운전하는 사람이 착용해야 하는 것을 쓰시오. (3) 퀵커플러에 버킷·브레이커 등 작업장치를 장착하거나 교환할 때 체결하고 확인해야 하는 것을 쓰시오. (4) 운전 중인 차량계 건설기계에 접촉될 위험이 있는 장소에 근로자를 출입시킬 수 있는 경우, 배치해야 하는 사람을 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 확인 장치 (2가지)",
          count: 2,
          options: [["후사경", "백미러", "사이드미러"], ["후방영상표시장치", "후방 영상표시장치", "후방카메라", "후방 카메라"]],
        },
        { kind: "text", label: "(2) 운전자 착용", accept: ["좌석안전띠", "좌석 안전띠", "안전띠", "안전벨트"] },
        { kind: "text", label: "(3) 작업장치 장착 시", accept: ["안전핀 등 잠금장치", "잠금장치", "안전핀", "안전핀 잠금장치", "안전핀 등의 잠금장치"] },
        { kind: "text", label: "(4) 배치할 사람", accept: ["유도자", "유도하는 사람", "신호수", "유도원"] },
      ],
      explanation:
        "굴착기에는 운전자가 좌우와 후방을 확인할 수 있도록 후사경과 후방영상표시장치 등을 갖추고, 작업 전에 부착 상태와 작동 여부를 확인한다. 운전하는 사람은 좌석안전띠를 착용한다. 퀵커플러에 버킷·브레이커·크램셸 등 작업장치를 장착·교환할 때는 안전핀 등 잠금장치를 체결하고 확인한다. 운전 중인 차량계 건설기계에 접촉될 위험이 있는 장소에는 근로자를 출입시키지 않으며, 유도자를 배치해 유도하는 경우에만 예외로 하고 운전자는 유도자의 유도에 따른다. 승차석이 아닌 위치에 근로자를 태우지 않는다.",
      basis: "안전보건규칙 제221조의2 제1항·제2항(후사경·후방영상표시장치), 제221조의3(좌석안전띠), 제221조의4(안전핀 등 잠금장치), 제200조 제1항·제2항(유도자), 제202조(승차석 외 탑승금지)",
    },
    {
      id: "si-w11",
      part: "written",
      area: "통로",
      points: 4,
      prompt:
        "작업장의 출입구와 동력으로 작동되는 문에 관한 기준이다. (1) 주된 목적이 하역운반기계용인 출입구에는 인접하여 무엇을 따로 설치하는가? (2) 하역운반기계의 통로와 인접한 출입구에서 접촉 위험이 있을 때 설치하는 것은? (3) 계단이 문이 있는 출입구와 바로 연결된 경우 그 사이에 몇 m 이상 거리를 두는가? (4) 동력으로 작동되는 문에 근로자가 끼일 위험이 있는 몇 m 높이까지는 비상정지장치 설치 등의 조치를 하는가? (5) 동력으로 작동되는 문(방화문 제외)은 동력이 끊어지면 어떻게 되도록 하는가?",
      blanks: [
        { kind: "text", label: "(1) 따로 설치하는 것", accept: ["보행자용 출입구", "보행자 출입구", "보행자용 출입문"] },
        { kind: "text", label: "(2) 접촉 위험 시 설치", accept: ["경보장치", "비상등", "비상벨", "비상등이나 비상벨", "비상등 비상벨 등 경보장치"] },
        { kind: "number", label: "(3) 계단과의 거리", answer: 1.2, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(4) 비상정지장치 높이", answer: 2.5, abs: 0, unit: "m" },
        { kind: "text", label: "(5) 동력이 끊어진 경우", accept: ["즉시 정지", "즉시 정지되도록 한다", "즉시 멈춘다", "즉시 정지한다"] },
      ],
      explanation:
        "하역운반기계용 출입구에는 인접하여 보행자용 출입구를 따로 두고, 하역운반기계 통로와 인접한 출입구에서 접촉 위험이 있으면 비상등·비상벨 등 경보장치를 한다. 계단이 출입구와 바로 연결되면 그 사이에 1.2 m 이상 거리를 두거나 안내표지 또는 비상벨 등을 설치한다(문이 없는 출입구는 제외). 동력으로 작동되는 문은 근로자가 끼일 위험이 있는 2.5 m 높이까지 비상정지장치 등을 두고, 동력이 끊어지면 즉시 정지되게 하며(방화문 제외), 수동으로도 열고 닫을 수 있게 한다.",
      basis: "안전보건규칙 제11조 제3호(보행자용 출입구)·제4호(경보장치)·제5호(1.2m 이상), 제12조 제1호(2.5m·비상정지장치)·제2호·제3호(동력 차단 시 즉시 정지, 방화문 제외)·제4호(수동 개폐)",
    },
    {
      id: "si-w12",
      part: "written",
      area: "통로",
      points: 4,
      prompt:
        "통로의 설치와 조명 기준이다. (1) 근로자가 안전하게 통행할 수 있도록 통로에 몇 lux 이상의 채광 또는 조명시설을 하는가? (2) 휴대용 조명기구를 사용하게 하면 (1)의 기준을 적용하지 않을 수 있는 곳 1가지를 쓰시오. (3) 통로면으로부터 높이 몇 m 이내에는 장애물이 없도록 하는가? (4) 통로의 주요 부분에 하는 표시는?",
      blanks: [
        { kind: "number", label: "(1) 통로 조명", answer: 75, abs: 0, unit: "lux 이상" },
        {
          kind: "list",
          label: "(2) 예외 장소 (1가지)",
          count: 1,
          options: [["갱도"], ["상시 통행을 하지 아니하는 지하실", "상시 통행하지 않는 지하실", "지하실"]],
        },
        { kind: "number", label: "(3) 장애물이 없어야 하는 높이", answer: 2, abs: 0, unit: "m 이내" },
        { kind: "text", label: "(4) 표시", accept: ["통로표시", "통로 표시"] },
      ],
      explanation:
        "통로에는 75 lux 이상의 채광 또는 조명시설을 하되, 갱도나 상시 통행하지 않는 지하실 등을 다니는 근로자에게 휴대용 조명기구를 쓰게 하면 예외이다. 작업장으로 통하는 장소와 작업장 안에는 안전한 통로를 두어 항상 사용할 수 있게 하고, 주요 부분에 통로표시를 한다. 통로면에서 높이 2 m 이내에는 장애물이 없게 하며, 부득이한 경우에는 부상 위험을 막는 안전 조치를 한다.",
      basis: "안전보건규칙 제21조(75럭스 이상, 갱도·지하실 휴대용 조명기구 예외), 제22조 제1항(안전한 통로)·제2항(통로표시)·제3항(2m 이내 장애물 금지)",
    },
    {
      id: "si-w13",
      part: "written",
      area: "기계 방호",
      points: 4,
      prompt:
        "기계의 동력차단장치와 운전 시작 전 조치에 관한 기준이다. (1) 동력으로 작동되는 기계에 설치하는 동력차단장치 3가지를 쓰시오. (2) 절단·인발·압축·꼬임·타발·굽힘 가공을 하는 기계의 동력차단장치는 어떤 위치에 설치하는가? (3) 기계의 운전을 시작할 때 근로자가 위험해질 우려가 있으면 정해야 하는 것 2가지를 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 동력차단장치 (3가지)",
          count: 3,
          options: [["스위치"], ["클러치"], ["벨트이동장치", "벨트 이동장치"]],
        },
        {
          kind: "text",
          label: "(2) 설치 위치",
          accept: ["근로자가 작업위치를 이동하지 아니하고 조작할 수 있는 위치", "작업위치를 이동하지 않고 조작할 수 있는 위치", "작업위치에서 조작할 수 있는 위치"],
        },
        {
          kind: "list",
          label: "(3) 정해야 하는 것 (2가지)",
          count: 2,
          options: [["일정한 신호방법", "신호방법", "신호 방법"], ["신호할 사람", "신호자", "신호할 사람을 정한다"]],
        },
      ],
      explanation:
        "동력으로 작동되는 기계에는 스위치·클러치·벨트이동장치 등 동력차단장치를 설치한다(공통 동력차단장치가 있는 기계 집단 등은 예외). 절단·인발·압축·꼬임·타발·굽힘 가공 기계는 근로자가 작업위치를 이동하지 않고 조작할 수 있는 위치에 두고, 조작이 쉽고 접촉·진동으로 갑자기 기계가 움직이지 않는 것이어야 한다. 운전을 시작할 때 위험 우려가 있으면 근로자 배치·교육·작업방법·방호장치를 미리 확인하고, 일정한 신호방법과 신호할 사람을 정해 그 방법대로 신호하게 한다.",
      basis: "안전보건규칙 제88조 제1항(스위치·클러치·벨트이동장치, 예외)·제2항(작업위치를 이동하지 않고 조작)·제3항(조작 용이·갑작스러운 작동 방지)·제4항(클러치·브레이크 유지), 제89조 제1항·제2항(신호방법·신호할 사람)",
    },
    {
      id: "si-w14",
      part: "written",
      area: "기계 방호",
      points: 4,
      prompt:
        "사출성형기와 원심기에 관한 기준이다. (1) 사출성형기·주형조형기·형단조기에 신체 일부가 말려들어갈 우려가 있을 때 설치하는 방호장치 1가지를 쓰시오. (2) 게이트가드는 닫지 않으면 기계가 작동하지 않는 어떤 구조여야 하는가? (3) 이 기계들의 히터 등 가열 부위나 감전 우려 부위에 설치하는 것은? (4) 원심기에서 내용물을 꺼내거나 정비·청소·검사·수리할 때 원칙적으로 하는 조치는? (5) 원심기는 무엇을 초과하여 사용해서는 안 되는가?",
      blanks: [
        {
          kind: "list",
          label: "(1) 방호장치 (1가지)",
          count: 1,
          options: [["게이트가드", "게이트 가드"], ["양수조작식 방호장치", "양수조작식"]],
        },
        { kind: "text", label: "(2) 게이트가드 구조", accept: ["연동구조", "연동 구조"] },
        { kind: "text", label: "(3) 가열·감전 부위", accept: ["방호덮개", "방호 덮개", "덮개"] },
        { kind: "text", label: "(4) 원심기 정비 시", accept: ["운전 정지", "운전을 정지한다", "기계의 운전을 정지", "운전정지"] },
        { kind: "text", label: "(5) 초과 사용 금지", accept: ["최고사용회전수", "최고 사용회전수", "최고 사용 회전수"] },
      ],
      explanation:
        "사출성형기·주형조형기·형단조기(프레스등 제외)에 신체가 말려들 우려가 있으면 게이트가드 또는 양수조작식 등의 방호장치를 두고, 게이트가드는 닫지 않으면 기계가 작동하지 않는 연동구조로 한다. 히터 등 가열 부위나 감전 우려 부위에는 방호덮개를 설치한다. 원심기·분쇄기등에서 내용물을 꺼내거나 정비·청소·검사·수리할 때는 운전을 정지하며, 내용물을 자동으로 꺼내는 구조이거나 안전한 보조기구·방호 조치를 한 경우는 예외이다. 원심기는 최고사용회전수를 초과해 사용하지 않는다.",
      basis: "안전보건규칙 제121조 제1항(게이트가드·양수조작식)·제2항(연동구조)·제3항(방호덮개), 제111조(운전 정지, 예외), 제112조(최고사용회전수 초과 금지)",
    },
    {
      id: "si-w15",
      part: "written",
      area: "차량계 하역운반기계",
      points: 4,
      prompt:
        "차량계 하역운반기계와 구내운반차의 기준이다. (1) 차량계 하역운반기계·차량계 건설기계로 작업할 때 작업장소의 지형·지반 상태에 맞게 미리 정하고 운전자가 지키게 하는 것은? (2) (1)에서 제외되는 차량계 건설기계는 최대제한속도가 시속 몇 km 이하인 것인가? (3) 구내운반차가 반드시 갖춰야 하는 것 2가지를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 미리 정하는 것", accept: ["제한속도", "작업장소에 적합한 제한속도", "제한 속도"] },
        { kind: "number", label: "(2) 제외 기준", answer: 10, abs: 0, unit: "km/h 이하" },
        {
          kind: "list",
          label: "(3) 구내운반차 장치 (2가지)",
          count: 2,
          options: [
            ["제동장치", "유효한 제동장치"],
            ["경음기"],
            ["방향지시기"],
            ["전조등과 후미등", "전조등", "후미등"],
          ],
        },
      ],
      explanation:
        "차량계 하역운반기계와 차량계 건설기계(최대제한속도 시속 10 km 이하인 것 제외)로 작업할 때는 지형·지반 상태에 맞는 제한속도를 미리 정하고 운전자가 지키게 하며, 운전자는 이를 초과하지 않는다. 구내운반차는 주행 제동·정지 유지를 위한 유효한 제동장치와 경음기를 갖추고, 운전석이 차 실내에 있으면 좌우에 방향지시기를 하나씩, 필요한 조명이 없는 곳에서는 전조등과 후미등을 갖춘다. 후진 중 충돌 위험이 있으면 후진경보기와 경광등도 설치한다.",
      basis: "안전보건규칙 제98조 제1항(제한속도, 시속 10km 이하 차량계 건설기계 제외)·제3항(초과 운전 금지), 제184조 제1호(제동장치)·제2호(경음기)·제3호(방향지시기)·제4호(전조등·후미등)·제5호(후진경보기·경광등)",
    },
    {
      id: "si-w16",
      part: "written",
      area: "차량계 하역운반기계",
      points: 4,
      prompt:
        "화물을 싣고 내리는 작업의 기준이다. (1) 단위화물의 무게가 몇 kg 이상인 화물을 차량계 하역운반기계등에 싣거나 내릴 때 작업지휘자를 두는가? (2) 그 작업지휘자의 준수사항 2가지를 쓰시오. (3) 바닥에서 짐 윗면까지의 높이가 몇 m 이상인 화물자동차에 짐을 싣고 내릴 때 승강설비를 설치하는가? (4) 화물자동차에서 화물을 내릴 때 근로자에게 시켜서는 안 되는 행위는?",
      blanks: [
        { kind: "number", label: "(1) 단위화물 무게", answer: 100, abs: 0, unit: "kg 이상" },
        {
          kind: "list",
          label: "(2) 작업지휘자 준수사항 (2가지)",
          count: 2,
          options: [
            ["작업순서와 작업방법을 정하고 작업을 지휘", "작업순서 결정", "작업 지휘", "작업순서 및 작업방법 결정"],
            ["기구와 공구를 점검하고 불량품을 제거", "기구와 공구 점검", "불량품 제거"],
            ["관계 근로자가 아닌 사람의 출입 금지", "관계자 외 출입 금지", "출입 금지"],
            ["화물이 떨어질 위험이 없음을 확인한 후 로프 풀기", "낙하 위험 확인 후 로프 풀기", "로프 풀기 전 낙하 위험 확인"],
          ],
        },
        { kind: "number", label: "(3) 승강설비 높이", answer: 2, abs: 0, unit: "m 이상" },
        { kind: "text", label: "(4) 금지 행위", accept: ["화물의 중간에서 빼내기", "쌓여있는 화물의 중간에서 화물을 빼내는 것", "중간에서 빼내기", "중간 빼내기"] },
      ],
      explanation:
        "단위화물 100 kg 이상을 싣거나 내리는 작업(로프 걸이·덮개 덮기, 로프 풀기·덮개 벗기기 포함)은 작업지휘자가 작업순서와 방법을 정해 지휘하고, 기구·공구를 점검해 불량품을 없애며, 관계 근로자가 아닌 사람의 출입을 막고, 적재함 화물이 떨어질 위험이 없음을 확인한 뒤 로프 풀기·덮개 벗기기를 하게 한다. 짐 윗면이 바닥에서 2 m 이상인 화물자동차는 바닥과 짐 윗면 사이를 안전하게 오르내릴 승강설비를 둔다. 화물을 내릴 때 쌓여 있는 화물의 중간에서 빼내게 해서는 안 된다.",
      basis: "안전보건규칙 제177조 각 호 외 부분(100kg 이상)·제1호~제4호(작업지휘자 준수사항), 제187조(2m 이상 승강설비), 제190조(화물 중간에서 빼내기 금지)",
    },
    {
      id: "si-w17",
      part: "written",
      area: "전기 안전",
      points: 5,
      prompt:
        "전기 기계·기구의 접지 기준이다. (1) 고정 설치된 전기기계·기구의 노출된 비충전 금속체 중 지면이나 접지된 금속체로부터 수직거리 몇 m 이내인 것을 접지하는가? (2) 같은 조건의 수평거리는 몇 m 이내인가? (3) 사용전압이 대지전압 몇 V를 넘는 것을 접지하는가? (4) 접지를 적용하지 않을 수 있는 비접지방식 전로는 절연변압기의 2차 전압이 몇 V 이하인 것인가? (5) 그 절연변압기의 정격용량은 몇 kVA 이하인가?",
      blanks: [
        { kind: "number", label: "(1) 수직거리", answer: 2.4, abs: 0, unit: "m 이내" },
        { kind: "number", label: "(2) 수평거리", answer: 1.5, abs: 0, unit: "m 이내" },
        { kind: "number", label: "(3) 대지전압", answer: 150, abs: 0, unit: "V 초과" },
        { kind: "number", label: "(4) 2차 전압", answer: 300, abs: 0, unit: "V 이하" },
        { kind: "number", label: "(5) 정격용량", answer: 3, abs: 0, unit: "kVA 이하" },
      ],
      explanation:
        "누전에 의한 감전을 막기 위해 전기 기계·기구의 금속제 외함·외피·철대를 접지하고, 고정 설치되거나 고정배선에 접속된 기기의 노출된 비충전 금속체 중 지면·접지된 금속체에서 수직 2.4 m·수평 1.5 m 이내인 것, 물기·습기가 있는 장소의 것, 사용전압이 대지전압 150 V를 넘는 것 등을 접지한다. 이중절연 구조의 기기, 절연대 위 등 감전 위험이 없는 장소의 기기, 절연변압기 2차 전압 300 V 이하·정격용량 3 kVA 이하이고 부하측 전로가 접지되지 않은 비접지방식 전로에 접속한 기기는 적용하지 않을 수 있다. 접지설비는 항상 점검하고 이상이 있으면 즉시 보수한다.",
      basis: "안전보건규칙 제302조 제1항 제1호(외함·외피·철대)·제2호 가목(2.4m·1.5m)·나목(습기)·라목(150V), 제2항 제1호~제3호(이중절연·절연대·비접지방식 300V·3kVA), 제4항(점검·보수)",
    },
    {
      id: "si-w18",
      part: "written",
      area: "전기 안전",
      points: 4,
      prompt:
        "꽂음접속기와 임시 전등에 관한 기준이다. (1) 서로 다른 전압의 꽂음접속기는 어떤 구조의 것을 사용하는가? (2) 습윤한 장소에 사용하는 꽂음접속기는 어떤 형식을 쓰는가? (3) 꽂음접속기에 잠금장치가 있으면 어떻게 사용하는가? (4) 이동전선에 접속해 임시로 사용하는 전등이나 가공매달기식 전등에 감전·전구 파손 위험을 막기 위해 부착하는 것은?",
      blanks: [
        { kind: "text", label: "(1) 다른 전압", accept: ["서로 접속되지 아니한 구조", "서로 접속되지 않는 구조", "접속되지 않는 구조"] },
        { kind: "text", label: "(2) 습윤한 장소", accept: ["방수형"] },
        { kind: "text", label: "(3) 잠금장치", accept: ["접속 후 잠그고 사용", "잠그고 사용", "접속 후 잠근다"] },
        { kind: "text", label: "(4) 임시 전등", accept: ["보호망"] },
      ],
      explanation:
        "꽂음접속기는 서로 다른 전압의 것끼리 접속되지 않는 구조를 쓰고, 습윤한 장소에서는 방수형 등 장소에 맞는 것을 쓴다. 근로자가 땀 등으로 젖은 손으로 취급하지 않게 하고, 잠금장치가 있으면 접속 후 잠그고 사용한다. 이동전선에 접속하는 임시 전등·가공매달기식 전등에는 보호망을 붙이며, 보호망은 전구의 노출된 금속 부분에 쉽게 접촉되지 않는 구조로 하고 쉽게 파손·변형되지 않는 재료로 만든다.",
      basis: "안전보건규칙 제316조 제1호(다른 전압 접속 불가 구조)·제2호(방수형)·제3호(젖은 손 금지)·제4호(잠금), 제309조 제1항(보호망)·제2항 제1호·제2호(보호망 구조·재료)",
    },
    {
      id: "si-w19",
      part: "written",
      area: "화재·폭발 예방",
      points: 4,
      prompt:
        "화재 예방 기준이다. (1) 기름이나 인쇄용 잉크류가 묻은 천조각·휴지는 어떤 용기에 담아 두는가? (2) 인화성 유류가 있을 우려가 있는 배관·탱크·드럼에 화재위험작업을 하기 전에 하는 조치는? (3) 위험물을 제조·취급하는 설비가 있는 장소에 방치해서는 안 되는 것 2가지를 쓰시오. (4) 화학설비·위험물 건조설비가 있는 장소 등에 규모와 취급 물질에 맞게 설치하는 설비는?",
      blanks: [
        { kind: "text", label: "(1) 담아 두는 용기", accept: ["뚜껑이 있는 불연성 용기", "뚜껑 있는 불연성 용기", "불연성 용기"] },
        {
          kind: "text",
          label: "(2) 작업 전 조치",
          accept: ["위험물이나 인화성 유류를 미리 제거", "인화성 유류를 미리 제거", "미리 제거", "내용물 제거", "위험물 제거"],
        },
        {
          kind: "list",
          label: "(3) 방치 금지 (2가지)",
          count: 2,
          options: [["인화성 가스"], ["산화성 액체"], ["산화성 고체"]],
        },
        { kind: "text", label: "(4) 설치 설비", accept: ["소화설비", "소화 설비"] },
      ],
      explanation:
        "기름·인쇄용 잉크류가 묻은 천조각·휴지는 뚜껑이 있는 불연성 용기에 담아 두는 등 화재를 예방한다. 위험물·인화성 유류·인화성 고체가 있을 우려가 있는 배관·탱크·드럼은 미리 그 물질을 제거하는 등 폭발·화재 예방 조치를 한 뒤에만 화재위험작업을 시킨다. 위험물 제조·취급 설비가 있는 장소에 인화성 가스나 산화성 액체·산화성 고체를 방치하지 않는다. 건축물·화학설비·위험물 건조설비가 있는 장소 등에는 규모·넓이·취급 물질에 맞는 소화설비를 설치한다.",
      basis: "안전보건규칙 제238조(뚜껑 있는 불연성 용기), 제240조(미리 제거 후 화재위험작업), 제225조 제7호(인화성 가스·산화성 액체·산화성 고체 방치 금지), 제243조 제1항·제2항(소화설비)",
    },
    {
      id: "si-w20",
      part: "written",
      area: "화학설비",
      points: 4,
      prompt:
        "파열판에 관한 기준이다. (1) 안전밸브 등을 설치하는 설비 중 파열판을 설치해야 하는 경우 2가지를 쓰시오. (2) 급성 독성물질이 지속적으로 외부에 유출될 수 있는 화학설비에서 파열판과 안전밸브는 어떻게 설치하는가? (3) 그때 파열판과 안전밸브 사이에 설치하는 것 1가지를 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 파열판 설치 경우 (2가지)",
          count: 2,
          options: [
            ["반응 폭주 등 급격한 압력 상승 우려", "반응 폭주", "급격한 압력 상승 우려"],
            ["급성 독성물질 누출로 주위 작업환경 오염 우려", "급성 독성물질 누출", "독성물질 누출로 작업환경 오염 우려"],
            ["운전 중 안전밸브에 이상 물질이 누적되어 작동하지 않을 우려", "안전밸브에 이상 물질 누적", "이상 물질 누적"],
          ],
        },
        { kind: "text", label: "(2) 설치 방식", accept: ["직렬", "직렬로 설치", "직렬 설치"] },
        { kind: "text", label: "(3) 사이에 설치하는 것", accept: ["압력지시계", "자동경보장치", "압력지시계 또는 자동경보장치", "압력 지시계"] },
      ],
      explanation:
        "안전밸브 등을 설치하는 설비가 반응 폭주 등으로 급격한 압력 상승 우려가 있거나, 급성 독성물질 누출로 주위 작업환경을 오염시킬 우려가 있거나, 운전 중 안전밸브에 이상 물질이 누적되어 작동하지 않을 우려가 있으면 파열판을 설치한다. 급성 독성물질이 지속적으로 외부에 유출될 수 있는 화학설비·부속설비에는 파열판과 안전밸브를 직렬로 설치하고 그 사이에 압력지시계 또는 자동경보장치를 둔다. 안전밸브 등의 작동압력과 검사 주기(제261조·제264조)와 함께 정리한다.",
      basis: "안전보건규칙 제262조 제1호~제3호(파열판 설치 경우), 제263조(직렬 설치, 압력지시계 또는 자동경보장치)",
    },
    {
      id: "si-w21",
      part: "written",
      area: "보호구",
      points: 4,
      prompt:
        "보호구의 사용과 관리 기준이다. (1) 보호구를 쓰지 않더라도 근로자가 보호받을 수 있도록 사업주가 먼저 하는 조치는? (2) 사업주의 청결 유지 의무에서 제외되어 근로자가 청결을 유지하는 보호구 3가지를 쓰시오. (3) 방진마스크에 대해 언제나 교환할 수 있도록 충분한 양을 갖추어 두는 것은? (4) 보호구를 공동 사용해 질병이 감염될 우려가 있을 때 지급하는 것은?",
      blanks: [
        { kind: "text", label: "(1) 먼저 하는 조치", accept: ["설비개선", "설비 개선", "설비개선 등 필요한 조치"] },
        {
          kind: "list",
          label: "(2) 근로자가 청결을 유지하는 보호구 (3가지)",
          count: 3,
          options: [["안전화"], ["안전모"], ["보안경"]],
        },
        { kind: "text", label: "(3) 방진마스크", accept: ["필터", "필터 등", "방진마스크 필터"] },
        { kind: "text", label: "(4) 감염 우려 시", accept: ["개인 전용 보호구", "개인 전용", "개인 전용 보호구 지급", "개인전용 보호구"] },
      ],
      explanation:
        "보호구는 설비개선 등으로 위험을 줄이기 어려운 경우에만 제한적으로 사용한다. 지급한 보호구는 상시 점검해 이상이 있으면 수리·교환하고 청결을 유지하되, 근로자가 청결을 유지하는 안전화·안전모·보안경은 예외이다. 방진마스크의 필터 등은 언제나 교환할 수 있도록 충분히 갖추어 둔다. 공동 사용으로 질병 감염 우려가 있으면 개인 전용 보호구를 지급하고 감염 예방 조치를 한다.",
      basis: "안전보건규칙 제31조 제1항·제2항(설비개선 후 제한적 사용), 제33조 제1항(점검·수리·교환·청결, 안전화·안전모·보안경 예외)·제2항(방진마스크 필터), 제34조(개인 전용 보호구)",
    },
    {
      id: "si-w22",
      part: "written",
      area: "화재·폭발 예방",
      points: 5,
      prompt:
        "위험물 건조설비의 기준이다. 건조실을 설치하는 건축물을 독립된 단층건물로 해야 하는 건조설비 기준을 묻는다(건조실을 최상층에 두거나 건축물이 내화구조인 경우 제외). (1) 위험물을 가열·건조하는 경우 내용적 몇 m³ 이상인 건조설비인가? (2) 위험물이 아닌 물질을 가열·건조할 때 고체 또는 액체연료의 최대사용량은 시간당 몇 kg 이상인가? (3) 같은 경우 전기사용 정격용량은 몇 kW 이상인가? (4) 위험물 건조설비의 상부를 가벼운 재료로 만들고 주위 상황을 고려해 설치하는 것은? (5) 위험물 건조설비의 열원으로 사용하지 않는 것은?",
      blanks: [
        { kind: "number", label: "(1) 내용적", answer: 1, abs: 0, unit: "m³ 이상" },
        { kind: "number", label: "(2) 고체·액체연료", answer: 10, abs: 0, unit: "kg/h 이상" },
        { kind: "number", label: "(3) 전기 정격용량", answer: 10, abs: 0, unit: "kW 이상" },
        { kind: "text", label: "(4) 상부에 설치", accept: ["폭발구"] },
        { kind: "text", label: "(5) 사용 금지 열원", accept: ["직화"] },
      ],
      explanation:
        "위험물이나 위험물이 발생하는 물질을 가열·건조하는 내용적 1 m³ 이상 건조설비, 위험물이 아닌 물질이라도 고체·액체연료 최대사용량 시간당 10 kg 이상, 기체연료 시간당 1 m³ 이상, 전기 정격용량 10 kW 이상인 건조설비의 건조실은 독립된 단층건물에 둔다(최상층 설치·내화구조 예외). 건조설비 바깥 면은 불연성 재료로 하고, 위험물 건조설비는 상부를 가벼운 재료로 만들어 폭발구를 두며 열원으로 직화를 쓰지 않는다. 사용 전에는 내부를 청소·환기하고, 내부 온도를 수시로 측정하거나 자동 조정하는 장치를 둔다.",
      basis: "안전보건규칙 제280조 제1호(1m³)·제2호 가목(10kg/h)·나목(기체 1m³/h)·다목(10kW), 제281조 제1호(불연성)·제4호(폭발구)·제10호(직화 금지), 제283조 제1호(청소·환기), 제284조(온도 측정·자동 조정 장치)",
    },

    /* ===================== 작업형 ===================== */
    {
      id: "si-v01",
      part: "video",
      area: "기계 방호",
      points: 13,
      prompt:
        "장면은 탁상용 연삭기(숫돌 지름 약 20 cm)로 금속 공작물을 연삭하는 모습이다. (1) 장면에서 위험 요소 2곳을 찾아 누르시오. (2) 숫돌이 파손되거나 연삭 칩이 튈 때 예상되는 재해 형태를 쓰시오. (3) 연삭작업의 안전조치 2가지를 쓰시오.",
      scene: {
        svg: grinderSvg,
        alt: "받침대 위에 놓인 탁상용 연삭기의 숫돌이 회전하고 있다. 작업자가 숫돌 앞 작업 받침 위에서 두 손으로 공작물을 숫돌에 대고 있고, 접촉 부분에서 불꽃이 아래로 튄다. 왼쪽 벽에는 공구걸이가 있다.",
        caption: "장면: 탁상용 연삭기 작업",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "guard", name: "회전 중인 연삭숫돌에 덮개가 없음", x: 408, y: 212, r: 42 },
            { id: "eyes", name: "작업자가 보안경을 착용하지 않음", x: 250, y: 246, r: 30 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["맞음", "물체에 맞음", "날아온 물체에 맞음", "비래", "맞음(비래)", "비래(맞음)"] },
        {
          kind: "list",
          label: "(3) 안전조치 (2가지)",
          count: 2,
          options: [
            ["덮개 설치", "숫돌 덮개 설치", "덮개를 설치한다", "연삭숫돌 덮개 설치"],
            ["보안경 착용", "보안경을 착용한다", "보안경"],
            ["시험운전", "작업 전 1분 이상 시험운전", "시운전", "시험운전 후 작업"],
            ["최고 사용회전속도 준수", "최고사용회전속도 이내 사용", "회전속도 초과 금지"],
            ["숫돌 결함 확인", "결함 유무 확인", "숫돌 점검"],
          ],
        },
      ],
      explanation:
        "회전 중인 숫돌(지름 5 cm 이상)이 덮개 없이 드러나 있고, 작업자는 보안경 없이 얼굴을 숫돌 정면 가까이 두고 있다. 숫돌이 깨지거나 칩이 튀면 날아온 물체에 맞는 재해가 된다. 지름 5 cm 이상 숫돌에는 덮개를 설치하고, 물체가 흩날리는 작업이므로 보안경을 지급·착용시킨다. 작업 시작 전 1분 이상, 숫돌 교체 후 3분 이상 시험운전하고, 숫돌의 결함을 확인하며, 최고 사용회전속도를 초과하거나 측면 사용 목적이 아닌 숫돌의 측면을 쓰지 않는다.",
      basis: "안전보건규칙 제122조 제1항~제5항(덮개·시험운전·결함 확인·최고 사용회전속도·측면 사용 금지), 제32조 제1항 제4호(보안경), 제90조(날아오는 가공물 덮개 또는 보호구)",
    },
    {
      id: "si-v02",
      part: "video",
      area: "기계 방호",
      points: 12,
      prompt:
        "장면은 목재가공용 둥근톱기계로 목재를 세로로 켜는 모습이다. (1) 장면에서 위험 요소 2곳을 찾아 누르시오. (2) 이 둥근톱기계에 설치해야 하는 방호장치 2가지를 쓰시오. (3) 손이 톱날에 닿았을 때 예상되는 재해 형태를 쓰시오.",
      scene: {
        svg: tableSawSvg,
        alt: "작업대 가운데에서 둥근톱 날이 테이블 위로 올라와 있다. 작업자가 흰 장갑을 낀 두 손으로 목재를 톱날 쪽으로 밀어 넣고 있다. 오른쪽 벽 선반에는 목재 토막이 놓여 있고 바닥에는 톱밥이 쌓여 있다.",
        caption: "장면: 목재가공용 둥근톱 작업",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "blade", name: "톱날에 톱날접촉예방장치(덮개)와 분할날 등 반발예방장치가 없음", x: 364, y: 266, r: 40 },
            { id: "gloves", name: "회전 날을 취급하면서 말려 들어갈 수 있는 장갑을 낌", x: 258, y: 278, r: 36 },
          ],
        },
        {
          kind: "list",
          label: "(2) 방호장치 (2가지)",
          count: 2,
          options: [
            ["반발예방장치", "분할날", "반발 예방장치", "분할날 등 반발예방장치"],
            ["톱날접촉예방장치", "톱날 접촉예방장치", "톱날 덮개", "날접촉예방장치"],
          ],
        },
        { kind: "text", label: "(3) 재해 형태", accept: ["절단", "베임", "절단(베임)", "베임(절단)", "잘림", "절단·베임"] },
      ],
      explanation:
        "테이블 위로 올라온 톱날에 톱날접촉예방장치가 없고 톱날 뒤에 분할날도 없어 손이 날에 닿거나 목재가 튀어 나올(반발) 수 있다. 또 작업자가 회전하는 날 가까이에서 손에 밀착되지 않는 장갑을 끼고 있어 말려 들어갈 위험이 있다. 목재가공용 둥근톱기계에는 분할날 등 반발예방장치와 톱날접촉예방장치를 설치하고, 날·공작물이 회전하는 기계를 취급할 때는 가죽 장갑처럼 손에 밀착되어 말려 들어갈 위험이 없는 장갑을 쓰게 한다. 손이 날에 닿으면 절단·베임 재해가 된다.",
      basis: "안전보건규칙 제105조(분할날 등 반발예방장치), 제106조(톱날접촉예방장치), 제95조(말려 들어갈 위험이 없는 장갑)",
    },
    {
      id: "si-v03",
      part: "video",
      area: "기계 방호",
      points: 13,
      prompt:
        "장면은 운전 중인 롤러기에 판재를 공급하는 모습이다. (1) 장면에서 위험 요소 2곳을 찾아 누르시오. (2) 예상되는 재해 형태를 쓰시오. (3) 이 작업의 위험을 줄이기 위한 조치 2가지를 쓰시오.",
      scene: {
        svg: rollerSvg,
        alt: "위아래 두 개의 롤러가 화살표 방향으로 맞물려 돌고 있고, 왼쪽 공급대 위의 판재가 롤러 사이로 들어가 오른쪽으로 나온다. 머리를 길게 늘어뜨린 작업자가 손으로 판재를 롤러 쪽으로 밀고 있다. 오른쪽에는 조작반이 있다.",
        caption: "장면: 롤러기 판재 공급",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "nip", name: "울·가이드롤러 없이 손이 롤러 맞물림점에 가까이 감", x: 350, y: 276, r: 40 },
            { id: "hair", name: "작업모 없이 긴 머리카락을 늘어뜨려 말려 들어갈 우려", x: 262, y: 240, r: 34 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["끼임", "협착", "말림", "끼임(협착)", "협착(끼임)", "끼임(말림)", "말림(끼임)"] },
        {
          kind: "list",
          label: "(3) 조치 (2가지)",
          count: 2,
          options: [
            ["울 설치", "울을 설치한다", "롤러 울 설치", "울"],
            ["가이드롤러 설치", "가이드롤러", "가이드 롤러 설치"],
            ["작업모 착용", "작업모", "작업모를 착용한다", "머리카락을 작업모 안에 넣음"],
            ["작업복 착용", "작업에 알맞은 작업복 착용", "몸에 맞는 작업복"],
          ],
        },
      ],
      explanation:
        "판재를 통과시키는 롤러기의 맞물림점에 울이나 가이드롤러가 없어 작업자의 손이 롤러 사이로 끌려 들어갈 수 있고, 작업자는 작업모 없이 긴 머리를 늘어뜨리고 있어 회전부에 머리카락이 말려 들어갈 우려가 있다. 합판·종이·천·금속박 등을 통과시키는 롤러기의 위험 부위에는 울 또는 가이드롤러 등을 설치하고, 머리카락이나 의복이 말려 들어갈 우려가 있으면 작업에 알맞은 작업모·작업복을 착용시킨다. 정비·청소 때는 운전을 정지한다. 예상 재해는 끼임(말림)이다.",
      basis: "안전보건규칙 제123조(롤러기 울 또는 가이드롤러), 제94조(작업모·작업복), 제92조 제1항(정비·청소 시 운전 정지)",
    },
    {
      id: "si-v04",
      part: "video",
      area: "차량계 하역운반기계",
      points: 12,
      prompt:
        "장면은 창고에서 지게차로 상자 화물을 운반하는 모습이다. 작업지휘자나 유도자는 배치하지 않았다. (1) 장면에서 위험 요소 3곳을 찾아 누르시오. (2) 진행 방향의 보행자에게 예상되는 재해 형태를 쓰시오. (3) 안전조치 2가지를 쓰시오.",
      scene: {
        svg: forkliftSvg,
        alt: "창고 안에서 지게차가 포크 위 팔레트에 상자를 네 단으로 쌓아 오른쪽으로 달리고 있다. 지게차 뒤쪽 평형추 위에 근로자 한 명이 올라서서 헤드가드를 잡고 있다. 지게차 진행 방향 앞쪽에서는 서류판을 든 근로자가 걸어오고 있다.",
        caption: "장면: 지게차 운반",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (3곳)",
          count: 3,
          spots: [
            { id: "load", name: "운전자의 시야를 가릴 만큼 화물을 높게 적재함", x: 400, y: 214, r: 40 },
            { id: "rider", name: "승차석이 아닌 평형추 위에 근로자가 탑승함", x: 186, y: 232, r: 42 },
            { id: "walker", name: "진행 방향에 보행자가 출입함(유도자 없음)", x: 556, y: 312, r: 44 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["부딪힘", "충돌", "부딪힘(충돌)", "충돌(부딪힘)", "깔림", "부딪힘·깔림"] },
        {
          kind: "list",
          label: "(3) 안전조치 (2가지)",
          count: 2,
          options: [
            ["운전자 시야를 가리지 않게 적재", "시야를 가리지 않도록 적재", "적재 높이 낮춤", "시야 확보"],
            ["승차석 외 탑승 금지", "승차석이 아닌 위치에 탑승 금지", "탑승 금지", "평형추 탑승 금지"],
            ["유도자 배치", "작업지휘자 배치", "유도자를 배치한다", "신호수 배치"],
            ["작업장소 근로자 출입 금지", "출입 금지", "출입 통제", "보행자 출입 통제", "통로 구분"],
          ],
        },
      ],
      explanation:
        "포크 위 상자를 운전자 눈높이보다 높게 쌓아 앞이 보이지 않고, 근로자가 승차석이 아닌 평형추 위에 올라타 있으며, 진행 방향에 보행자가 들어와 있는데 유도자가 없다. 화물은 하중이 한쪽으로 치우치지 않고 운전자의 시야를 가리지 않게 적재한다. 차량계 하역운반기계는 승차석이 아닌 위치에 근로자를 태우지 않는다. 운반 중인 기계·화물에 접촉될 위험이 있는 장소에는 근로자를 출입시키지 않고, 출입이 필요하면 작업지휘자나 유도자를 배치해 유도하며 운전자는 그 유도에 따른다. 보행자는 지게차에 부딪힐 수 있다.",
      basis: "안전보건규칙 제173조 제1항 제1호·제3호(편하중 금지·시야 확보), 제86조 제7항(승차석 외 탑승 금지), 제172조 제1항·제2항(출입 금지·작업지휘자 또는 유도자), 제40조 제1항 제2호(유도자 신호)",
    },
    {
      id: "si-v05",
      part: "video",
      area: "화재·폭발 예방",
      points: 13,
      prompt:
        "장면은 작업대 위의 강판을 가스 절단기(산소·아세틸렌)로 자르는 모습이다. 작업 장소 근처에는 작업자 외에 다른 사람이 없다. (1) 장면에서 위험 요소 2곳을 찾아 누르시오. (2) 이처럼 작업반경 11 m 이내에 가연성물질이 있는 장소에서 용접·용단할 때 지정·배치해야 하는 사람을 쓰시오. (3) 불티로 인한 화재를 막기 위한 조치 2가지를 쓰시오.",
      scene: {
        svg: weldingSvg,
        alt: "작업자가 얼굴 가리개를 쓰고 작업대 위 강판을 취관으로 자르고 있으며, 불티가 오른쪽으로 길게 튄다. 작업대 오른쪽에는 종이상자와 금속 통이 놓여 있다. 왼쪽에는 산소 용기가 벽에 고정되어 서 있고, 아세틸렌 용기는 바닥에 놓여 있다. 두 용기에서 나온 호스가 취관으로 이어진다.",
        caption: "장면: 가스 절단 작업",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "fuel", name: "불티가 튀는 곳에 종이상자·인화성 액체 통 등 가연물을 방치함", x: 546, y: 330, r: 45 },
            { id: "c2h2", name: "용해아세틸렌 용기를 세우지 않고 눕혀 둠", x: 84, y: 356, r: 40 },
          ],
        },
        { kind: "text", label: "(2) 배치할 사람", accept: ["화재감시자", "화재 감시자", "화재감시인"] },
        {
          kind: "list",
          label: "(3) 화재 예방 조치 (2가지)",
          count: 2,
          options: [
            ["용접불티 비산방지덮개", "비산방지덮개 설치", "불티 비산방지덮개", "비산방지덮개"],
            ["용접방화포", "용접방화포 설치", "방화포 설치", "방화포"],
            ["가연성물질 방호조치", "가연물 제거", "가연물 이동", "가연성물질 별도 보관", "가연물 격리"],
            ["소화기구 비치", "소화기 비치", "소화기"],
          ],
        },
      ],
      explanation:
        "불티가 튀는 방향에 종이상자와 기름통 같은 가연물이 놓여 있고, 용해아세틸렌 용기가 세워지지 않고 바닥에 눕혀져 있다. 작업반경 11 m 이내에 가연성물질이 있는 곳에서 용접·용단을 하면 화재감시자를 지정해 배치한다. 가연성물질이 있는 장소의 화재위험작업은 인근 가연성물질 방호조치와 소화기구 비치, 용접불티 비산방지덮개·용접방화포 등 비산방지조치를 하고, 가연물은 화재 위험이 없는 장소에 따로 보관하며 작업장 안에는 필요한 양만 둔다. 용해아세틸렌 용기는 세워 두고, 용기는 화기 부근에 두지 않는다.",
      basis: "안전보건규칙 제241조의2 제1항 제1호(11m 화재감시자), 제241조 제2항 제3호·제4호(방호조치·소화기구·비산방지덮개·용접방화포), 제236조 제2항(별도 보관·필요한 양), 제234조 제1호 나목·제9호(용해아세틸렌 세워 둠)",
    },
    {
      id: "si-v06",
      part: "video",
      area: "고소작업대",
      points: 12,
      prompt:
        "장면은 가공전선(대지전압 50 kV 이하) 아래에서 시저형 고소작업대에 올라 건물 간판을 정비하는 모습이다. (1) 이처럼 전로에 근접해 고소작업대 작업을 할 때 감전사고를 막기 위해 배치하는 사람을 쓰시오. (2) 절연용 방호구를 설치하지 않았다면 고소작업대(차량등)를 충전부로부터 최소 몇 cm 이상 이격시켜야 하는가? (3) 장면을 보고 고소작업대 사용 시 준수해야 할 사항 2가지를 쓰시오.",
      scene: {
        svg: liftSvg,
        alt: "건물 벽 옆에 시저형 고소작업대가 높이 올라가 있고, 안전모를 쓴 작업자가 작업대 난간 안에서 한 손을 들어 벽의 간판을 만지고 있다. 작업자 머리 위로 전주에서 이어진 가공전선이 지나간다. 고소작업대 옆 바닥으로 다른 사람이 지나가고 있다.",
        caption: "장면: 고소작업대 간판 정비",
      },
      blanks: [
        { kind: "text", label: "(1) 배치할 사람", accept: ["작업감시자", "작업 감시자", "감시인", "감시자"] },
        { kind: "number", label: "(2) 이격거리", answer: 300, abs: 0, unit: "cm 이상" },
        {
          kind: "list",
          label: "(3) 준수사항 (2가지)",
          count: 2,
          options: [
            ["안전대 착용", "안전대를 착용한다", "안전대"],
            ["관계자 외 출입 방지", "작업구역 출입 통제", "관계자 외 출입금지", "출입 통제", "출입금지 조치"],
            ["정격하중 초과 금지", "정격하중을 초과하여 싣거나 탑승하지 않음", "정격하중 준수"],
            ["적정 조도 유지", "조도 유지", "적정수준의 조도 유지"],
            ["작업대를 벗어나지 않음", "붐대 상승 시 작업대 이탈 금지", "작업대 이탈 금지"],
          ],
        },
      ],
      explanation:
        "작업자는 머리 위 가공전선 가까이에서 작업하면서 안전대를 걸지 않았고, 작업대 아래로 관계자가 아닌 사람이 지나가는데 출입 통제가 없다. 전로에 근접해 작업하면 작업감시자를 배치하는 등 감전사고 방지 조치를 한다. 충전전로 인근의 차량·기계장치는 충전부로부터 300 cm 이상(대지전압 50 kV 초과 시 10 kV마다 10 cm 추가) 이격한다. 고소작업대를 사용할 때는 안전모·안전대 등 보호구를 착용하고, 관계자 외 출입을 막고, 적정 조도를 유지하며, 정격하중을 초과하지 않고, 붐대를 올린 상태에서는 안전대를 연결한 경우가 아니면 작업대를 벗어나지 않는다.",
      basis: "안전보건규칙 제186조 제4항 제1호(안전모·안전대)·제2호(출입 방지)·제3호(조도)·제4호(작업감시자)·제7호(정격하중)·제8호(작업대 이탈), 제322조 제1항(300cm)",
    },
    {
      id: "si-v07",
      part: "video",
      area: "산업용 로봇",
      points: 13,
      prompt:
        "장면은 철망 울타리로 둘러싼 산업용 로봇 작업 구역이다. 로봇은 정지시키지 않고 작동 중이다. (1) 장면에서 위험 요소 2곳을 찾아 누르시오. (2) 예상되는 재해 형태를 쓰시오. (3) 로봇의 작동범위에서 수리·조정·청소 등의 작업을 할 때 해야 할 조치 2가지를 쓰시오.",
      scene: {
        svg: robotSvg,
        alt: "철망 울타리 너머에서 노란색 로봇 팔이 점선 화살표 방향으로 움직이고 있다. 울타리 왼쪽 출입문은 바깥쪽으로 열려 있다. 안전모를 쓴 작업자가 울타리 안 작업대 앞에 서서 로봇 팔 끝 아래의 가공물로 손을 뻗고 있다. 오른쪽 울타리 밖에는 로봇 제어반이 있다.",
        caption: "장면: 산업용 로봇 작업 구역",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "door", name: "울타리 출입문을 열어 둔 채 로봇을 운전함", x: 162, y: 300, r: 40 },
            { id: "inside", name: "로봇이 작동 중인 가동범위 안에 작업자가 들어감", x: 284, y: 282, r: 42 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["부딪힘", "충돌", "끼임", "협착", "부딪힘(충돌)", "끼임(협착)", "부딪힘·끼임"] },
        {
          kind: "list",
          label: "(3) 수리·청소 시 조치 (2가지)",
          count: 2,
          options: [
            ["로봇의 운전 정지", "운전 정지", "로봇 정지", "운전을 정지한다"],
            ["기동스위치를 열쇠로 잠그고 열쇠 별도 관리", "기동스위치 잠금", "열쇠 별도 관리", "기동스위치 잠금장치"],
            ["기동스위치에 작업 중 표지판 부착", "작업 중 표지판 부착", "표지판 부착", "작업중 표지"],
          ],
        },
      ],
      explanation:
        "울타리 출입문이 열린 채 로봇이 작동하고 있고, 작업자가 로봇 가동범위 안에 들어가 가공물을 만지고 있어 움직이는 로봇 팔에 부딪히거나 끼일 수 있다. 로봇 운전 중에는 높이 1.8 m 이상의 울타리로 근로자의 접근을 막고, 울타리를 둘 수 없는 구간에는 안전매트·광전자식 방호장치 등 감응형 방호장치를 설치한다. 작동범위에서 수리·검사·조정·청소·급유를 할 때는 로봇의 운전을 정지하고, 작업 동안 기동스위치를 열쇠로 잠가 열쇠를 별도 관리하거나 기동스위치에 작업 중 표지판을 붙여 다른 사람이 조작하지 못하게 한다.",
      basis: "안전보건규칙 제223조(1.8m 울타리·감응형 방호장치), 제224조(운전 정지·기동스위치 잠금·열쇠 별도 관리·표지판), 제222조(교시 시 조치)",
    },
    {
      id: "si-v08",
      part: "video",
      area: "차량계 건설기계",
      points: 12,
      prompt:
        "장면은 굴착기로 강관을 들어 옮기는 모습이다. (1) 장면에서 위험 요소 2곳을 찾아 누르시오. (2) 강관이 떨어질 때 예상되는 재해 형태를 쓰시오. (3) 굴착기로 인양작업을 할 때 준수해야 할 사항 2가지를 쓰시오.",
      scene: {
        svg: excavatorSvg,
        alt: "굴착기가 붐과 암을 뻗어 버킷에 와이어로프를 걸고 강관을 매달아 들고 있다. 와이어로프는 버킷 끝부분에 둥글게 감겨 있다. 매달린 강관 바로 아래에서 안전모를 쓴 작업자가 두 손을 들어 강관을 받치고 있다.",
        caption: "장면: 굴착기 강관 인양",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "tooth", name: "훅 등 달기구·해지장치 없이 버킷 이빨에 와이어로프를 직접 걸음", x: 458, y: 230, r: 32 },
            { id: "under", name: "인양물 바로 아래에 근로자가 출입함", x: 482, y: 318, r: 42 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["맞음", "물체에 맞음", "낙하물에 맞음", "낙하", "맞음(낙하)", "깔림"] },
        {
          kind: "list",
          label: "(3) 인양작업 준수사항 (2가지)",
          count: 2,
          options: [
            ["달기구가 부착된 굴착기 사용", "훅 등 달기구 사용", "달기구 부착", "인양용 훅 사용"],
            ["해지장치 사용", "해지장치", "훅 해지장치 사용"],
            ["작업설명서에 따라 인양", "제조사 작업설명서 준수", "작업설명서 준수"],
            ["신호하는 사람 지정", "신호수 지정", "신호수 배치", "신호수"],
            ["인양물과 접촉 우려 장소 출입 금지", "근로자 출입 금지", "인양물 아래 출입 금지", "출입 통제"],
            ["평평한 장소에서 작업", "지반 침하 우려 없는 평평한 장소", "평탄한 장소에서 작업"],
            ["정격하중 초과 금지", "정격하중 준수", "정격하중을 넘지 않을 것"],
          ],
        },
      ],
      explanation:
        "훅 같은 달기구 없이 버킷 이빨에 와이어로프를 바로 걸어 해지장치가 없고, 매달린 강관 바로 아래에서 작업자가 손으로 받치고 있다. 굴착기 인양작업은 퀵커플러나 작업장치에 훅·걸쇠 등 달기구가 부착되어 인양이 가능하게 제작되고, 제조사 정격하중이 확인되며, 달기구에 해지장치를 쓰는 등 낙하 우려가 없는 굴착기로만 한다. 작업할 때는 제조사 작업설명서에 따르고, 신호할 사람을 지정하며, 인양물과 접촉할 우려가 있는 장소에 근로자 출입을 금지하고, 지반 침하 우려가 없는 평평한 장소에서 정격하중을 넘지 않게 인양한다. 강관이 떨어지면 맞음 재해가 된다.",
      basis: "안전보건규칙 제221조의5 제1항 제1호~제3호(달기구·정격하중·해지장치), 제2항 제1호~제5호(작업설명서·신호·출입 금지·평평한 장소·정격하중)",
    },
  ],
};
