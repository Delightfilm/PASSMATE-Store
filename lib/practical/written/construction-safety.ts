import type { WrittenSet } from "../written-types";

/**
 * 건설안전기사 실기 답안 연습 (과목: 건설안전실무, 복합형: 필답형 + 작업형)
 * 근거: 산업안전보건기준에 관한 규칙 [시행 2026. 3. 2.] [고용노동부령 제450호] 법령 원문
 * (reports/practical-video-sources-20261204/law/산업안전보건기준에관한규칙_20260302.txt).
 * 법령 원문 파일에 본문이 없는 별표(굴착면 기울기 별표 11, 강관비계 조립간격 별표 5)의 수치는 쓰지 않았다.
 * 재해 통계 계산은 표준 정의(도수율·강도율·종합재해지수)를 문제에 함께 제시한다.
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

const limb = (a: P, b: P, color: string, width: number) =>
  `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

/** 작업자 한 명. (x, y)는 발 위치, 팔·다리 끝점은 발 기준 좌표(키 약 105) */
function person(o: {
  x: number;
  y: number;
  s?: number;
  helmet?: boolean;
  harness?: boolean;
  lArm?: P;
  rArm?: P;
  lLeg?: P;
  rLeg?: P;
  lanyard?: P;
}) {
  const s = o.s ?? 1;
  const lArm = o.lArm ?? [-16, -42];
  const rArm = o.rArm ?? [16, -42];
  const lLeg = o.lLeg ?? [-8, 0];
  const rLeg = o.rLeg ?? [8, 0];
  const shoe = (p: P) => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="6.5" ry="3.5" fill="${NAVY}"/>`;
  const hand = (p: P) => `<circle cx="${p[0]}" cy="${p[1]}" r="4.8" fill="${SKIN}" stroke="${NAVY}" stroke-width="1.5"/>`;
  const legs = limb([-5, -40], lLeg, NAVY, 8) + limb([5, -40], rLeg, NAVY, 8) + shoe(lLeg) + shoe(rLeg);
  const torso = `<rect x="-13" y="-82" width="26" height="46" rx="8" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>`;
  const harness = o.harness
    ? `<path d="M-7 -81 L-7 -46 M7 -81 L7 -46" stroke="${HELMET}" stroke-width="4" fill="none"/><rect x="-15" y="-51" width="30" height="7" rx="2" fill="${HELMET}" stroke="${NAVY}" stroke-width="1.5"/>` +
      (o.lanyard ? `<path d="M12 -48 Q ${(12 + o.lanyard[0]) / 2} ${Math.max(-48, o.lanyard[1]) + 14} ${o.lanyard[0]} ${o.lanyard[1]}" stroke="${HELMET}" stroke-width="3" fill="none"/><path d="M${o.lanyard[0] - 4} ${o.lanyard[1]} a4 5 0 1 0 8 0" stroke="${NAVY}" stroke-width="2" fill="none"/>` : "")
    : "";
  const arms = limb([-11, -76], lArm, BLUE, 7) + limb([11, -76], rArm, BLUE, 7) + hand(lArm) + hand(rArm);
  const head = `<circle cx="0" cy="-94" r="11" fill="${SKIN}" stroke="${NAVY}" stroke-width="2"/>`;
  const top = o.helmet
    ? `<path d="M-12 -97 A12 12 0 0 1 12 -97 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><rect x="-16" y="-99" width="32" height="5" rx="2" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>`
    : `<path d="M-11.5 -95 A11.5 11.5 0 0 1 11.5 -95 Q0 -100 -11.5 -95 Z" fill="${NAVY}"/>`;
  return `<g transform="translate(${o.x} ${o.y}) scale(${s})">${legs}${torso}${harness}${arms}${head}${top}</g>`;
}

const scene = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" font-family="Malgun Gothic, Noto Sans KR, sans-serif"><rect width="640" height="400" fill="#ffffff"/>${body}</svg>`;

const floor = (y = 370) =>
  `<rect x="0" y="${y}" width="640" height="${400 - y}" fill="${PALE}"/><line x1="0" y1="${y}" x2="640" y2="${y}" stroke="${NAVY}" stroke-width="2"/>`;

/** 흙 단면의 점 무늬 */
const dots = (pts: P[]) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${GRAY}"/>`).join("");

/** 세로 치수선 */
const dimV = (x: number, y1: number, y2: number, label: string, side: 1 | -1 = 1) =>
  `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${NAVY}" stroke-width="1.5"/>` +
  `<path d="M${x} ${y1} l-5 9 h10 Z M${x} ${y2} l-5 -9 h10 Z" fill="${NAVY}"/>` +
  `<line x1="${x - 8}" y1="${y1}" x2="${x + 8}" y2="${y1}" stroke="${NAVY}" stroke-width="1.5"/><line x1="${x - 8}" y1="${y2}" x2="${x + 8}" y2="${y2}" stroke="${NAVY}" stroke-width="1.5"/>` +
  `<text x="${x + side * 10}" y="${(y1 + y2) / 2 + 6}" font-size="17" font-weight="700" fill="${NAVY}" text-anchor="${side === 1 ? "start" : "end"}">${label}</text>`;

/* ---------- 작업형 장면 ---------- */

/** v01 흙막이 없는 노천 굴착면 */
const excavationSvg = scene(
  // 왼쪽 원지반: 거의 수직인 굴착면
  `<path d="M0 120 L252 120 L268 340 L268 400 L0 400 Z" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M20 190 Q120 182 240 196 M20 262 Q130 254 248 270" stroke="${GRAY}" stroke-width="2" stroke-dasharray="7 6" fill="none"/>` +
    dots([[60, 150], [120, 160], [180, 148], [90, 225], [160, 232], [210, 220], [70, 300], [140, 310], [200, 296], [110, 360], [190, 370], [240, 350]]) +
    // 굴착 바닥과 오른쪽 완경사면
    `<rect x="268" y="340" width="372" height="60" fill="${PALE}"/><line x1="268" y1="340" x2="520" y2="340" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M520 340 L600 210 L640 210 L640 400 L520 400 Z" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    dots([[580, 260], [610, 300], [560, 330], [620, 370], [330, 372], [420, 380], [480, 366]]) +
    // 굴착면 윗부분의 균열과 튀어나온 돌
    `<path d="M236 120 L229 138 L240 156 L231 176 L238 190" stroke="${NAVY}" stroke-width="2.5" fill="none" stroke-linejoin="round"/>` +
    `<path d="M206 120 L212 136 L204 152" stroke="${NAVY}" stroke-width="2.5" fill="none" stroke-linejoin="round"/>` +
    `<path d="M252 138 L272 146 L276 162 L256 168 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M256 182 L278 186 L280 202 L259 205 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M240 110 L258 104 L266 118 L246 122 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 굴착 깊이
    dimV(34, 120, 340, "약 3 m") +
    // 굴착면 바로 아래에서 삽질하는 작업자
    person({ x: 300, y: 340, helmet: true, lArm: [-14, -60], rArm: [20, -40], lLeg: [-10, 0], rLeg: [10, 0] }) +
    `<line x1="290" y1="290" x2="332" y2="330" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/><path d="M328 324 L344 334 L336 344 L322 334 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 오른쪽 위 지상의 라바콘과 사다리
    `<path d="M600 210 L612 176 L624 210 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><rect x="594" y="206" width="36" height="6" rx="2" fill="${NAVY}"/>` +
    `<line x1="470" y1="340" x2="520" y2="226" stroke="${GRAY}" stroke-width="5"/><line x1="490" y1="340" x2="540" y2="226" stroke="${GRAY}" stroke-width="5"/>` +
    [0.2, 0.4, 0.6, 0.8].map((t) => `<line x1="${470 + 50 * t}" y1="${340 - 114 * t}" x2="${490 + 50 * t}" y2="${340 - 114 * t}" stroke="${GRAY}" stroke-width="4"/>`).join(""),
);

/** v02 흙막이 지보공 점검 */
const shoringSvg = scene(
  // 양쪽 배면 흙
  `<rect x="0" y="90" width="108" height="310" fill="${PALE}"/><line x1="0" y1="90" x2="108" y2="90" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M532 90 L556 90 Q585 112 614 90 L640 90 L640 400 L532 400 Z" fill="${PALE}"/><path d="M532 90 L556 90 Q585 112 614 90 L640 90" stroke="${NAVY}" stroke-width="2" fill="none"/>` +
    `<path d="M582 101 L587 116 L580 128" stroke="${NAVY}" stroke-width="2.5" fill="none"/>` +
    dots([[30, 130], [70, 170], [40, 220], [80, 270], [30, 330], [70, 370], [570, 150], [610, 200], [580, 260], [620, 320], [570, 370]]) +
    // 굴착 바닥
    `<rect x="108" y="372" width="424" height="28" fill="${PALE}"/><line x1="108" y1="372" x2="532" y2="372" stroke="${NAVY}" stroke-width="2"/>` +
    // H-말뚝
    `<rect x="100" y="76" width="10" height="310" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="530" y="76" width="10" height="310" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 흙막이판 (왼쪽 아래 두 장이 빠짐)
    [96, 122, 148, 174, 200, 226, 252, 278].map((y) => `<rect x="110" y="${y}" width="10" height="24" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>`).join("") +
    [344].map((y) => `<rect x="110" y="${y}" width="10" height="24" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>`).join("") +
    [96, 122, 148, 174, 200, 226, 252, 278, 304, 330, 344].map((y) => `<rect x="520" y="${y}" width="10" height="${y === 344 ? 28 : 24}" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>`).join("") +
    // 빠진 판 사이로 흘러내린 흙
    `<path d="M108 304 L120 304 L120 344 L108 344 Z" fill="${PALE}"/><path d="M120 312 Q150 330 176 372 L120 372 Z" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    dots([[134, 350], [150, 362], [114, 322]]) +
    `<rect x="132" y="360" width="22" height="6" rx="2" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5" transform="rotate(-18 143 363)"/>` +
    // 띠장
    [150, 250].map((y) => `<rect x="120" y="${y - 10}" width="16" height="20" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/><rect x="504" y="${y - 10}" width="16" height="20" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>`).join("") +
    // 버팀대: 위는 곧고 아래는 휘어 있음
    `<rect x="136" y="144" width="368" height="12" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M136 244 L320 276 L504 244 L504 256 L320 290 L136 256 Z" fill="${BLUE}" stroke="${NAVY}" stroke-width="2" stroke-linejoin="round"/>` +
    // 바닥의 작업자
    person({ x: 420, y: 372, helmet: true, lArm: [-16, -46], rArm: [24, -70] }) +
    `<rect x="438" y="282" width="18" height="24" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><line x1="442" y1="290" x2="452" y2="290" stroke="${NAVY}" stroke-width="1.5"/><line x1="442" y1="297" x2="452" y2="297" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 지상 안전난간
    `<line x1="10" y1="62" x2="96" y2="62" stroke="${BLUE}" stroke-width="4"/><line x1="20" y1="62" x2="20" y2="90" stroke="${BLUE}" stroke-width="4"/><line x1="86" y1="62" x2="86" y2="90" stroke="${BLUE}" stroke-width="4"/>`,
);

/** v03 파이프 서포트 동바리와 슬래브 콘크리트 타설 */
const pipeSupport = (x: number, top: number, bottom: number, joints: number[] = []) =>
  `<rect x="${x - 9}" y="${top}" width="18" height="6" rx="1" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
  (joints.length
    ? `<rect x="${x - 6}" y="${top + 6}" width="12" height="${bottom - top - 12}" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>`
    : `<rect x="${x - 4}" y="${top + 6}" width="8" height="${(bottom - top) * 0.45}" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>` +
      `<rect x="${x - 6}" y="${top + 6 + (bottom - top) * 0.45 - 4}" width="12" height="${bottom - top - 6 - (bottom - top) * 0.45 - 2}" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>`) +
  joints.map((j) => `<rect x="${x - 9}" y="${j - 6}" width="18" height="12" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>`).join("") +
  `<rect x="${x - 11}" y="${bottom - 6}" width="22" height="6" rx="1" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>`;

const formworkSvg = scene(
  floor(360) +
    // 거푸집 널과 멍에
    `<rect x="70" y="86" width="500" height="10" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="70" y="96" width="500" height="10" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="62" y="44" width="8" height="52" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><rect x="570" y="44" width="8" height="52" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    // 타설된 콘크리트: 왼쪽에 한꺼번에 쌓임
    `<path d="M70 86 L70 50 Q110 30 150 34 Q200 40 240 76 Q300 84 570 84 L570 86 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    dots([[100, 60], [130, 48], [170, 52], [200, 66], [120, 74]]) +
    // 펌프카 호스
    `<path d="M0 14 Q80 6 130 22 L150 30" stroke="${NAVY}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M0 14 Q80 6 130 22 L150 30" stroke="${GRAY}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    // 동바리 5개 (두 번째는 세 개를 이음, 네 번째는 받침목을 여러 단 겹침)
    pipeSupport(130, 106, 360) +
    pipeSupport(230, 106, 360, [178, 270]) +
    pipeSupport(330, 106, 360) +
    pipeSupport(430, 106, 318) +
    `<rect x="408" y="318" width="44" height="14" fill="#fde68a" stroke="${NAVY}" stroke-width="1.5"/><rect x="412" y="332" width="40" height="14" fill="#fde68a" stroke="${NAVY}" stroke-width="1.5"/><rect x="406" y="346" width="46" height="14" fill="#fde68a" stroke="${NAVY}" stroke-width="1.5"/>` +
    pipeSupport(530, 106, 360) +
    // 수평연결재
    `<line x1="124" y1="226" x2="536" y2="226" stroke="${NAVY}" stroke-width="3"/>` +
    // 높이 치수
    dimV(604, 96, 360, "4.2 m", -1) +
    // 슬래브 위 작업자
    person({ x: 480, y: 84, s: 0.66, helmet: true, lArm: [-26, -40], rArm: [-20, -30] }) +
    `<line x1="463" y1="58" x2="455" y2="82" stroke="${NAVY}" stroke-width="3"/>`,
);

/** v04 타워크레인 인양 */
const lattice = (x1: number, x2: number, y1: number, y2: number, step: number, vertical: boolean) => {
  let d = "";
  if (vertical) {
    for (let y = y2; y > y1; y -= step) d += `M${x1} ${y} L${x2} ${y - step / 2} L${x1} ${y - step} `;
  } else {
    for (let x = x1; x < x2; x += step) d += `M${x} ${y2} L${x + step / 2} ${y1} L${x + step} ${y2} `;
  }
  return `<path d="${d}" stroke="${NAVY}" stroke-width="1.5" fill="none"/>`;
};

const towerCraneSvg = scene(
  floor(370) +
    // 기초와 마스트
    `<rect x="78" y="354" width="64" height="16" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<line x1="96" y1="354" x2="96" y2="84" stroke="${NAVY}" stroke-width="4"/><line x1="124" y1="354" x2="124" y2="84" stroke="${NAVY}" stroke-width="4"/>` +
    lattice(96, 124, 84, 354, 30, true) +
    // 운전실과 선회부
    `<rect x="86" y="72" width="48" height="14" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/><rect x="128" y="78" width="26" height="22" rx="3" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    // 정상부와 지브·카운터지브
    `<path d="M98 58 L110 18 L122 58" stroke="${NAVY}" stroke-width="3" fill="none"/>` +
    `<line x1="124" y1="58" x2="626" y2="58" stroke="${NAVY}" stroke-width="3"/><line x1="124" y1="72" x2="626" y2="72" stroke="${NAVY}" stroke-width="3"/>` +
    lattice(124, 614, 58, 72, 24, false) +
    `<line x1="14" y1="62" x2="96" y2="62" stroke="${NAVY}" stroke-width="3"/><line x1="14" y1="72" x2="96" y2="72" stroke="${NAVY}" stroke-width="3"/>` +
    `<rect x="18" y="72" width="40" height="34" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<line x1="110" y1="18" x2="420" y2="58" stroke="${NAVY}" stroke-width="1.5"/><line x1="110" y1="18" x2="30" y2="62" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 트롤리·와이어로프·훅
    `<rect x="388" y="72" width="28" height="10" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<line x1="398" y1="82" x2="398" y2="178" stroke="${NAVY}" stroke-width="2"/><line x1="406" y1="82" x2="406" y2="178" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="392" y="176" width="20" height="14" rx="3" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><path d="M402 190 l0 8 a6 6 0 1 1 -6 6" stroke="${NAVY}" stroke-width="3" fill="none"/>` +
    // 줄걸이와 철골 보 묶음
    `<path d="M402 200 L352 226 M402 200 L452 226" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="340" y="226" width="124" height="10" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/><rect x="340" y="236" width="124" height="10" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>` +
    // 이동 방향
    `<path d="M300 112 L250 112" stroke="${NAVY}" stroke-width="2.5"/><path d="M242 112 L254 105 L254 119 Z" fill="${NAVY}"/>` +
    // 하물 아래를 지나는 작업자
    person({ x: 400, y: 370, helmet: true, lLeg: [-12, 0], rLeg: [12, 0], lArm: [-18, -40], rArm: [20, -44] }) +
    // 풍속 표시판
    `<line x1="562" y1="330" x2="562" y2="370" stroke="${NAVY}" stroke-width="4"/>` +
    `<rect x="500" y="248" width="124" height="84" rx="8" fill="${NAVY}"/>` +
    `<text x="562" y="276" font-size="15" fill="#ffffff" text-anchor="middle">순간풍속</text>` +
    `<text x="562" y="314" font-size="28" font-weight="700" fill="${HELMET}" text-anchor="middle">16 m/s</text>` +
    // 왼쪽 작업자
    person({ x: 220, y: 370, s: 0.95, helmet: true, lArm: [-18, -42], rArm: [16, -40] }),
);

/** v05 철골 보 설치 */
const column = (x: number) =>
  `<rect x="${x}" y="58" width="22" height="312" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><line x1="${x + 5}" y1="58" x2="${x + 5}" y2="370" stroke="${NAVY}" stroke-width="1.5"/><line x1="${x + 17}" y1="58" x2="${x + 17}" y2="370" stroke="${NAVY}" stroke-width="1.5"/>`;

const steelSvg = scene(
  floor(370) +
    column(118) +
    column(478) +
    // 안전대 부착설비(수평 구명줄)
    `<line x1="129" y1="66" x2="489" y2="66" stroke="${HELMET}" stroke-width="3"/>` +
    // 보와 양끝 접합판
    `<rect x="140" y="104" width="338" height="22" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><line x1="140" y1="109" x2="478" y2="109" stroke="${NAVY}" stroke-width="1.5"/><line x1="140" y1="121" x2="478" y2="121" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<rect x="140" y="98" width="28" height="34" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    [[148, 106], [160, 106], [148, 124], [160, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${NAVY}"/>`).join("") +
    `<rect x="450" y="98" width="28" height="34" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    [[458, 106], [470, 106], [458, 124], [470, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>`).join("") +
    // 크레인 훅과 걸이로프 (오른쪽 로프는 이미 풀려 늘어짐)
    `<line x1="300" y1="0" x2="300" y2="26" stroke="${NAVY}" stroke-width="3"/><rect x="290" y="24" width="20" height="14" rx="3" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><path d="M300 38 l0 6 a6 6 0 1 1 -6 6" stroke="${NAVY}" stroke-width="3" fill="none"/>` +
    `<path d="M298 52 L228 104" stroke="${NAVY}" stroke-width="2.5"/>` +
    `<path d="M302 52 Q350 90 392 84" stroke="${NAVY}" stroke-width="2.5" fill="none"/><path d="M388 80 a5 5 0 1 0 8 6" stroke="${NAVY}" stroke-width="2.5" fill="none"/>` +
    // 보 위의 작업자: 로프를 풀어 들고 있음 (안전대는 구명줄에 걸려 있음)
    person({ x: 410, y: 104, s: 0.85, helmet: true, harness: true, lanyard: [-32, -45], lArm: [-26, -24], rArm: [14, -36] }) +
    // 기둥을 맨손으로 오르는 작업자
    person({ x: 100, y: 312, s: 0.9, helmet: true, lArm: [18, -108], rArm: [22, -92], lLeg: [16, -14], rLeg: [8, 0] }) +
    // 바닥 자재
    `<rect x="250" y="352" width="140" height="10" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/><rect x="262" y="342" width="116" height="10" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>`,
);

/** v06 굴착기 후진 */
const excavatorSvg = scene(
  floor(360) +
    // 하부 주행체
    `<rect x="210" y="324" width="190" height="36" rx="18" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    [232, 270, 305, 340, 378].map((x) => `<circle cx="${x}" cy="342" r="10" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>`).join("") +
    // 상부 선회체, 카운터웨이트, 운전실
    `<rect x="222" y="266" width="170" height="56" rx="6" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M222 272 L198 276 L198 318 L222 322 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="300" y="200" width="66" height="68" rx="6" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><rect x="310" y="208" width="48" height="36" rx="3" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<circle cx="334" cy="226" r="8" fill="${SKIN}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 붐·암·버킷
    `<path d="M360 270 L436 150 L450 158 L378 278 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M436 150 L520 176 L516 190 L432 164 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M506 182 L566 186 L572 226 Q540 236 508 222 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 버킷 안에 올라탄 사람
    person({ x: 538, y: 214, s: 0.72, helmet: true, lArm: [-20, -50], rArm: [24, -48] }) +
    `<path d="M508 200 L572 204" stroke="${NAVY}" stroke-width="2"/>` +
    // 후진 방향 표시
    `<path d="M300 380 L230 380" stroke="${NAVY}" stroke-width="3"/><path d="M220 380 L234 372 L234 388 Z" fill="${NAVY}"/>` +
    // 뒤쪽 작업자
    person({ x: 136, y: 360, helmet: true, lArm: [-14, -60], rArm: [14, -64] }) +
    `<rect x="116" y="266" width="40" height="30" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><line x1="122" y1="276" x2="150" y2="276" stroke="${NAVY}" stroke-width="1.5"/><line x1="122" y1="286" x2="146" y2="286" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 흙더미
    `<path d="M560 360 Q600 300 640 300 L640 360 Z" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    dots([[590, 340], [615, 322], [625, 348]]),
);

/** v07 인화성 가스 위험 터널 */
const tunnelSvg = scene(
  `<rect x="0" y="0" width="640" height="400" fill="${GRAY}"/>` +
    // 터널 내부 (말굽형)
    `<path d="M120 372 L120 210 A200 180 0 0 1 520 210 L520 372 Z" fill="#f1f5f9" stroke="${NAVY}" stroke-width="3"/>` +
    // 록볼트
    [-160, -135, -110, -90, -70, -45, -20].map((deg) => {
      const r = (deg * Math.PI) / 180;
      const cx = 320, cy = 210, rx = 200, ry = 180;
      const x1 = cx + rx * Math.cos(r), y1 = cy + ry * Math.sin(r);
      const x2 = cx + (rx + 34) * Math.cos(r), y2 = cy + (ry + 34) * Math.sin(r);
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${NAVY}" stroke-width="3"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4" fill="${NAVY}"/>`;
    }).join("") +
    // 강아치 지보공
    `<path d="M134 372 L134 212 A186 166 0 0 1 506 212 L506 372" stroke="${BLUE}" stroke-width="6" fill="none"/>` +
    // 바닥
    `<rect x="120" y="356" width="400" height="16" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    // 벽에 설치한 측정 장치와 켜진 등
    `<rect x="440" y="214" width="46" height="58" rx="6" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><rect x="448" y="240" width="30" height="16" rx="2" fill="${LIGHT}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<circle cx="463" cy="227" r="7" fill="${RED}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<path d="M476 218 L488 210 M478 227 L492 227 M476 236 L488 244" stroke="${RED}" stroke-width="2"/>` +
    // 천공 작업자 두 명
    person({ x: 230, y: 356, helmet: true, lArm: [28, -64], rArm: [36, -58], lLeg: [-12, 0], rLeg: [10, 0] }) +
    `<rect x="250" y="286" width="70" height="12" rx="4" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/><line x1="320" y1="292" x2="372" y2="292" stroke="${NAVY}" stroke-width="3"/>` +
    person({ x: 380, y: 356, s: 0.95, helmet: true, lArm: [-20, -44], rArm: [18, -40] }) +
    // 분진 (반투명)
    `<g fill="${GRAY}" opacity="0.35"><ellipse cx="260" cy="200" rx="90" ry="40"/><ellipse cx="380" cy="170" rx="80" ry="34"/><ellipse cx="320" cy="270" rx="120" ry="34"/><ellipse cx="200" cy="300" rx="60" ry="24"/></g>`,
);

/** v08 갱 폼 인양 (외벽 입면) */
const gangUnit = (x: number, top: number) =>
  // 거푸집 판넬과 격자
  `<rect x="${x}" y="${top}" width="200" height="150" fill="${LIGHT}" stroke="${NAVY}" stroke-width="3"/>` +
  [50, 100, 150].map((d) => `<line x1="${x + d}" y1="${top}" x2="${x + d}" y2="${top + 150}" stroke="${GRAY}" stroke-width="2"/>`).join("") +
  [50, 100].map((d) => `<line x1="${x}" y1="${top + d}" x2="${x + 200}" y2="${top + d}" stroke="${GRAY}" stroke-width="2"/>`).join("") +
  // 아래 작업발판용 케이지: 기둥·난간·발판
  [0, 100, 200].map((d) => `<line x1="${x + d}" y1="${top + 150}" x2="${x + d}" y2="${top + 232}" stroke="${NAVY}" stroke-width="3"/>`).join("") +
  `<line x1="${x}" y1="${top + 190}" x2="${x + 200}" y2="${top + 190}" stroke="${BLUE}" stroke-width="4"/>` +
  `<rect x="${x - 4}" y="${top + 224}" width="208" height="9" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>`;

const gangformSvg = scene(
  // 건물 외벽과 층 구분선
  `<rect x="20" y="0" width="600" height="400" fill="#f1f5f9" stroke="${PALE}" stroke-width="2"/>` +
    [130, 270].map((y) => `<line x1="20" y1="${y}" x2="620" y2="${y}" stroke="${GRAY}" stroke-width="2" stroke-dasharray="10 8"/>`).join("") +
    // 왼쪽: 벽에 고정된 갱 폼 (크레인에 걸려 있지 않음)
    gangUnit(50, 120) +
    [[84, 258], [150, 258]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${NAVY}"/><circle cx="${x}" cy="${y}" r="2.5" fill="${PALE}"/>`).join("") +
    `<circle cx="218" cy="258" r="7" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="120" y="340" width="16" height="7" rx="2" fill="${NAVY}" transform="rotate(-12 128 343)"/>` +
    person({ x: 196, y: 344, s: 0.85, helmet: true, harness: true, rArm: [26, -98], lArm: [-16, -40] }) +
    `<line x1="214" y1="260" x2="226" y2="270" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>` +
    // 오른쪽: 크레인 훅에 매달려 올라가는 갱 폼
    `<rect x="446" y="0" width="28" height="16" rx="3" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><path d="M460 16 l0 6 a6 6 0 1 1 -6 6" stroke="${NAVY}" stroke-width="3" fill="none"/>` +
    `<path d="M456 30 L366 60 M456 30 L554 60" stroke="${NAVY}" stroke-width="2.5"/>` +
    gangUnit(360, 60) +
    // 케이지 안에 탄 작업자
    person({ x: 470, y: 284, s: 0.85, helmet: true, harness: true, lArm: [-22, -60], rArm: [22, -60] }) +
    // 올라가는 방향
    `<path d="M596 230 L596 140" stroke="${NAVY}" stroke-width="3"/><path d="M596 128 L588 142 L604 142 Z" fill="${NAVY}"/>`,
);

export const constructionSafetySet: WrittenSet = {
  slug: "건설안전기사",
  subject: "건설안전실무",
  timeLimitSeconds: 8400,
  parts: [
    { id: "written", name: "필답형", seconds: 5400, points: 60 },
    { id: "video", name: "작업형", seconds: 3000, points: 40 },
  ],
  items: [
    /* ===================== 필답형 ===================== */
    {
      id: "cs-w01",
      part: "written",
      area: "철골 작업",
      points: 5,
      prompt:
        "철골작업의 안전 기준이다. 다음 중 어느 하나에 해당하면 철골작업을 중지해야 한다. 풍속이 초당 ( ① ) m 이상인 경우, 강우량이 시간당 ( ② ) mm 이상인 경우, 강설량이 시간당 ( ③ ) cm 이상인 경우. (4) 철골을 조립할 때 접합부가 충분히 지지되도록 무엇을 체결하거나 같은 수준 이상의 견고한 구조가 되기 전에는 들어 올린 철골을 걸이로프에서 분리해서는 안 되는가? (5) 철골작업을 할 때 근로자의 주요 이동통로에 설치해야 하는 고정된 설비의 이름을 쓰시오(안전대 부착설비 등을 갖춘 경우는 제외).",
      blanks: [
        { kind: "number", label: "① 풍속", answer: 10, abs: 0, unit: "m/s 이상" },
        { kind: "number", label: "② 강우량", answer: 1, abs: 0, unit: "mm/h 이상" },
        { kind: "number", label: "③ 강설량", answer: 1, abs: 0, unit: "cm/h 이상" },
        { kind: "text", label: "(4) 체결할 것", accept: ["볼트", "볼트 체결", "볼트를 체결"] },
        { kind: "text", label: "(5) 이동통로 설비", accept: ["가설통로", "고정된 가설통로", "가설 통로"] },
      ],
      explanation:
        "철골작업은 풍속이 초당 10 m 이상, 강우량이 시간당 1 mm 이상, 강설량이 시간당 1 cm 이상이면 중지한다. 세 기준 모두 '이상'이므로 기준값과 같아도 중지 대상이다. 철골을 조립할 때는 접합부가 충분히 지지되도록 볼트를 체결하거나 그 이상의 견고한 구조가 되기 전에 들어 올린 철골을 걸이로프 등에서 분리하지 않는다. 근로자의 주요 이동통로에는 고정된 가설통로를 설치하되, 안전대 부착설비 등을 갖춘 경우에는 예외이다. 수직방향으로 이동하는 철골부재에는 답단 간격 30 cm 이내의 고정된 승강로를 둔다.",
      basis: "안전보건규칙 제383조 제1호~제3호(10m/s·1mm/h·1cm/h), 제380조(볼트 체결 전 걸이로프 분리 금지), 제382조(고정된 가설통로, 제44조 부착설비 시 예외), 제381조(답단 30cm)",
    },
    {
      id: "cs-w02",
      part: "written",
      area: "양중기",
      points: 5,
      prompt:
        "타워크레인의 안전 기준이다. (1) 순간풍속이 초당 몇 m를 초과하면 타워크레인의 설치·수리·점검 또는 해체 작업을 중지하는가? (2) 순간풍속이 초당 몇 m를 초과하면 타워크레인의 운전작업을 중지하는가? (3) 타워크레인을 자립고 이상의 높이로 설치할 때 원칙적으로 어디에 지지하도록 하는가? (4) 지지할 곳이 없어 와이어로프로 지지할 때 와이어로프 설치각도는 수평면에서 몇 도 이내로 하는가? (5) 이때 지지점은 몇 개소 이상으로 하는가?",
      blanks: [
        { kind: "number", label: "(1) 설치·해체 등 중지", answer: 10, abs: 0, unit: "m/s 초과" },
        { kind: "number", label: "(2) 운전작업 중지", answer: 15, abs: 0, unit: "m/s 초과" },
        { kind: "text", label: "(3) 지지 위치", accept: ["건축물 등의 벽체", "벽체", "건축물의 벽체", "건축물 벽체", "건축물 등 벽체"] },
        { kind: "number", label: "(4) 설치각도", answer: 60, abs: 0, unit: "도 이내" },
        { kind: "number", label: "(5) 지지점", answer: 4, abs: 0, unit: "개소 이상" },
      ],
      explanation:
        "순간풍속이 초당 10 m를 초과하면 타워크레인의 설치·수리·점검·해체 작업을, 초당 15 m를 초과하면 운전작업을 중지한다. 설치·해체 기준이 운전 기준보다 엄격하다는 점을 구별한다. 자립고 이상의 높이로 설치할 때는 건축물 등의 벽체에 지지하고, 지지할 벽체가 없는 등 부득이한 경우에만 와이어로프로 지지한다. 와이어로프 지지 시에는 전용 지지프레임을 쓰고, 설치각도는 수평면에서 60도 이내, 지지점은 4개소 이상으로 하여 같은 각도로 설치하며, 가공전선에 근접하지 않도록 한다.",
      basis: "안전보건규칙 제37조 제2항(10m/s 초과 설치·수리·점검·해체 중지, 15m/s 초과 운전 중지), 제142조 제1항(벽체 지지 원칙), 제3항 제2호(전용 지지프레임)·제3호(60도 이내·4개소 이상)·제5호(가공전선)",
    },
    {
      id: "cs-w03",
      part: "written",
      area: "거푸집·동바리",
      points: 5,
      prompt:
        "거푸집 및 동바리의 조립과 조립·해체 작업 기준이다. (1) 기둥·보·벽체·슬래브 등의 거푸집 및 동바리를 조립하거나 해체하는 작업 시 준수사항을 3가지 쓰시오. (2) 거푸집 및 동바리를 조립할 때 구조를 검토한 후 작성하는 조립도에 명시해야 하는 사항을 2가지 쓰시오. (3) 동바리로 사용하는 조립강주는 높이가 몇 m를 초과하면 수평연결재를 설치하는가? (4) 그때 수평연결재는 높이 몇 m 이내마다 2개 방향으로 설치하는가?",
      blanks: [
        {
          kind: "list",
          label: "(1) 조립·해체 시 준수사항 (3가지)",
          count: 3,
          options: [
            ["관계 근로자가 아닌 사람의 출입 금지", "관계자 외 출입금지", "관계 근로자 외 출입 금지", "출입금지", "출입 금지", "작업구역 출입 금지"],
            ["악천후 시 작업 중지", "날씨가 몹시 나쁜 경우 작업 중지", "기상상태 불안정 시 작업 중지", "비 눈 등 악천후 시 작업 중지", "작업 중지"],
            ["달줄 사용", "달포대 사용", "달줄 또는 달포대 사용", "달줄이나 달포대 사용", "달줄 달포대 사용", "재료 공구를 올리거나 내릴 때 달줄 사용"],
            ["버팀목 설치", "버팀목을 설치", "인양장비에 매단 후 작업", "거푸집 및 동바리를 인양장비에 매단 후 작업", "버팀목 설치 및 인양장비에 매단 후 작업"],
          ],
        },
        {
          kind: "list",
          label: "(2) 조립도 명시 사항 (2가지)",
          count: 2,
          options: [
            ["재질", "부재의 재질"],
            ["단면규격", "단면 규격", "부재의 단면규격"],
            ["설치간격", "설치 간격", "부재의 설치간격"],
            ["이음방법", "이음 방법", "부재의 이음방법"],
          ],
        },
        { kind: "number", label: "(3) 조립강주 높이 기준", answer: 4, abs: 0, unit: "m 초과" },
        { kind: "number", label: "(4) 수평연결재 간격", answer: 4, abs: 0, unit: "m 이내" },
      ],
      explanation:
        "거푸집 및 동바리를 조립·해체할 때는 해당 구역에 관계 근로자가 아닌 사람의 출입을 금지하고, 비·눈 등 기상상태가 불안정해 날씨가 몹시 나쁘면 작업을 중지하며, 재료·기구·공구를 올리거나 내릴 때는 달줄·달포대 등을 사용하게 한다. 낙하·충격에 의한 돌발적 재해를 막기 위해 버팀목을 설치하고 거푸집 및 동바리를 인양장비에 매단 후에 작업한다. 조립 전에는 구조를 검토해 부재의 재질·단면규격·설치간격·이음방법을 명시한 조립도를 작성하고 그에 따라 조립한다. 조립강주 동바리는 높이가 4 m를 초과하면 높이 4 m 이내마다 수평연결재를 2개 방향으로 설치하고 변위를 막는다(파이프 서포트는 3.5 m 초과 시 2 m 이내마다).",
      basis: "안전보건규칙 제333조 제1항 제1호(출입금지)·제2호(악천후 중지)·제3호(달줄·달포대)·제4호(버팀목·인양장비에 매단 후 작업), 제331조 제1항·제2항(조립도: 재질·단면규격·설치간격·이음방법), 제332조의2 제3호(조립강주 4m 초과 4m 이내 2개 방향), 제1호 다목(파이프 서포트 3.5m·2m)",
    },
    {
      id: "cs-w04",
      part: "written",
      area: "비계",
      points: 5,
      prompt:
        "강관을 사용하여 비계를 구성할 때의 기준이다. (1) 비계기둥의 간격은 띠장 방향에서 몇 m 이하인가? (2) 장선 방향에서는 몇 m 이하인가? (3) 띠장 간격은 몇 m 이하인가? (4) 비계기둥의 제일 윗부분으로부터 몇 m 되는 지점 밑부분의 비계기둥을 2개의 강관으로 묶어 세우는가? (5) 비계기둥 간의 적재하중은 몇 kg을 초과하지 않도록 하는가?",
      blanks: [
        { kind: "number", label: "(1) 띠장 방향 기둥 간격", answer: 1.85, abs: 0, unit: "m 이하" },
        { kind: "number", label: "(2) 장선 방향 기둥 간격", answer: 1.5, abs: 0, unit: "m 이하" },
        { kind: "number", label: "(3) 띠장 간격", answer: 2, abs: 0, unit: "m 이하" },
        { kind: "number", label: "(4) 2개 강관으로 묶는 지점", answer: 31, abs: 0, unit: "m" },
        { kind: "number", label: "(5) 기둥 간 적재하중", answer: 400, abs: 0, unit: "kg 이하" },
      ],
      explanation:
        "강관비계의 비계기둥 간격은 띠장 방향 1.85 m 이하, 장선 방향 1.5 m 이하이다. 선박·보트 건조작업 등 기준을 지키기 곤란한 작업은 구조검토를 하고 조립도를 작성하면 두 방향 모두 2.7 m 이하로 할 수 있다. 띠장 간격은 2.0 m 이하이며 쌍기둥틀 등으로 보강하면 예외이다. 비계기둥 제일 윗부분에서 31 m 되는 지점 밑부분의 기둥은 2개의 강관으로 묶어 세우고(브라켓 등으로 같은 이상의 강도를 유지하면 예외), 비계기둥 간 적재하중은 400 kg을 넘지 않게 한다. 조립 시에는 밑받침철물·밑둥잡이, 교차 가새, 벽이음 및 버팀을 설치한다.",
      basis: "안전보건규칙 제60조 제1호(1.85m·1.5m, 예외 2.7m)·제2호(띠장 2.0m)·제3호(31m 2개 강관)·제4호(400kg), 제59조 제1호·제3호·제4호(밑받침철물·교차가새·벽이음)",
    },
    {
      id: "cs-w05",
      part: "written",
      area: "콘크리트 타설",
      points: 5,
      prompt:
        "콘크리트 타설작업과 타설장비 사용에 관한 준수사항이다. (1) 콘크리트 타설작업 시 준수사항을 3가지 쓰시오. (2) 콘크리트 플레이싱 붐·펌프카 등의 붐을 조정할 때 주변의 무엇에 의한 위험을 예방하는 조치를 하는가? (3) 작업 중 지반의 침하나 무엇 등 타설장비 지지구조물의 손상으로 장비가 넘어질 우려가 있으면 이를 방지하는 조치를 하는가?",
      blanks: [
        {
          kind: "list",
          label: "(1) 타설작업 준수사항 (3가지)",
          count: 3,
          options: [
            ["작업 전 거푸집 및 동바리 점검", "작업 시작 전 거푸집 동바리 점검", "거푸집 동바리 점검", "변형 변위 침하 점검", "작업 전 점검 및 보수", "당일 작업 시작 전 점검"],
            ["감시자 배치", "감시자를 배치", "작업 중 감시자 배치", "이상 시 작업 중지 및 대피", "작업 중지 후 근로자 대피"],
            ["보강조치", "충분한 보강조치", "거푸집 보강", "붕괴 우려 시 보강"],
            ["양생기간 준수", "양생기간 준수 후 해체", "설계도서상 양생기간 준수", "양생기간을 준수하여 해체"],
            ["분산 타설", "골고루 분산하여 타설", "편심 방지", "편심이 발생하지 않도록 타설", "편심이 생기지 않게 분산 타설"],
          ],
        },
        { kind: "text", label: "(2) 위험 원인", accept: ["전선", "주변의 전선", "전선 등", "가공전선", "전선 등에 의한 위험"] },
        { kind: "text", label: "(3) 지지구조물", accept: ["아웃트리거", "아웃트리거 등", "아웃리거"] },
      ],
      explanation:
        "콘크리트 타설작업은 당일 작업 시작 전에 거푸집 및 동바리의 변형·변위와 지반 침하 유무를 점검해 보수하고, 작업 중에는 감시자를 배치해 변형·변위·침하를 확인하며 이상이 있으면 작업을 중지하고 근로자를 대피시킨다. 거푸집 붕괴 우려가 있으면 충분히 보강하고, 설계도서상의 양생기간을 지켜 해체하며, 편심이 생기지 않도록 골고루 분산하여 타설한다. 타설장비는 작업 전 점검하고, 호스 요동·선회로 인한 추락을 막는 안전난간 등을 두며, 붐 조정 시 주변 전선 등에 의한 위험을 예방하고, 지반 침하나 아웃트리거 손상으로 넘어지지 않게 조치한다.",
      basis: "안전보건규칙 제334조 제1호~제5호(점검·감시자·보강·양생기간·편심 방지), 제335조 제1호~제4호(장비 점검·안전난간·전선·아웃트리거)",
    },
    {
      id: "cs-w06",
      part: "written",
      area: "굴착 작업",
      points: 5,
      prompt:
        "지반 굴착작업의 안전 기준이다. (1) 사전조사를 하고 작업계획서를 작성해야 하는 지반의 굴착작업은 굴착면의 높이가 몇 m 이상인 경우인가? (2) 굴착작업을 할 때 토사등의 붕괴 또는 낙하에 의한 위험을 미리 방지하기 위하여 점검해야 하는 사항 2가지를 쓰시오. (3) 비가 올 경우를 대비해 빗물 등의 침투에 의한 붕괴재해를 예방하기 위하여 굴착경사면에 비닐을 덮는 것 외에 설치하는 배수용 시설을 쓰시오. (4) 굴착작업으로 노출된 매설물 등의 방호작업을 지휘하도록 해야 하는 사람은?",
      blanks: [
        { kind: "number", label: "(1) 굴착면 높이", answer: 2, abs: 0, unit: "m 이상" },
        {
          kind: "list",
          label: "(2) 점검사항 (2가지)",
          count: 2,
          options: [
            ["부석 균열의 유무", "부석", "균열", "부석의 유무", "균열의 유무", "부석 균열 유무", "작업장소 및 그 주변의 부석 균열의 유무", "부석 및 균열의 유무"],
            ["함수 용수 및 동결의 유무 또는 상태의 변화", "함수", "용수", "동결", "함수의 유무", "용수의 유무", "동결의 유무", "함수 용수 동결 상태 변화", "함수 용수 및 동결 상태의 변화", "동결 상태의 변화"],
          ],
        },
        { kind: "text", label: "(3) 배수 시설", accept: ["측구", "측구 설치", "측구를 설치"] },
        { kind: "text", label: "(4) 지휘자", accept: ["관리감독자", "관리 감독자"] },
      ],
      explanation:
        "굴착면의 높이가 2 m 이상인 지반의 굴착작업은 지형·지반·지층 상태 등을 사전조사해 기록·보존하고 작업계획서를 작성해 그에 따라 작업한다. 굴착작업 때는 작업장소 및 그 주변의 부석·균열의 유무와 함수·용수 및 동결의 유무 또는 상태의 변화를 점검한다. 비에 대비해 측구를 설치하거나 굴착경사면에 비닐을 덮어 빗물 침투에 의한 붕괴를 예방한다. 매설물·조적벽·옹벽 등에 근접해 굴착할 때는 보강·이설하고, 노출된 매설물은 방호하거나 이설하며 그 방호작업은 관리감독자가 지휘한다.",
      basis: "안전보건규칙 제38조 제1항 제6호(굴착면 높이 2m 이상 사전조사·작업계획서), 제338조 제1호·제2호(부석·균열, 함수·용수·동결), 제339조 제2항(측구·비닐), 제341조 제1항~제3항(매설물 방호, 관리감독자 지휘)",
    },
    {
      id: "cs-w07",
      part: "written",
      area: "터널 작업",
      points: 5,
      prompt:
        "터널 지보공에 관한 기준이다. (1) 강아치 지보공을 조립할 때 따라야 할 사항을 2가지 쓰시오. (2) 터널 지보공을 설치한 후 수시로 점검해야 할 사항 중 '부재의 손상·변형·부식·변위 탈락의 유무 및 상태' 외의 것 2가지를 쓰시오. (3) 하중이 걸려 있는 터널 지보공의 부재를 해체할 때 그 하중을 무엇이 받도록 조치한 후에 해체하는가?",
      blanks: [
        {
          kind: "list",
          label: "(1) 강아치 지보공 조립 (2가지)",
          count: 2,
          options: [
            ["조립간격은 조립도에 따를 것", "조립간격은 조립도에 따른다", "조립도에 따른 조립간격", "조립간격 준수", "조립도에 따라 조립"],
            ["쐐기를 박는다", "쐐기 설치", "쐐기를 박아 아치작용 확보", "쐐기", "쐐기를 박는 등 아치작용 확보"],
            ["연결볼트 및 띠장으로 주재 상호 연결", "연결볼트 및 띠장 사용", "연결볼트", "띠장", "주재 상호 연결", "연결볼트와 띠장으로 연결"],
            ["출입구 부분에 받침대 설치", "받침대 설치", "받침대", "출입구 받침대"],
            ["널판 설치", "널판 등 설치", "널판", "낙하물 위험 시 널판 설치"],
          ],
        },
        {
          kind: "list",
          label: "(2) 수시 점검사항 (2가지)",
          count: 2,
          options: [
            ["부재의 긴압 정도", "부재의 긴압의 정도", "긴압 정도", "긴압의 정도", "긴압"],
            ["부재의 접속부 및 교차부의 상태", "접속부 및 교차부 상태", "접속부", "교차부", "접속부 상태", "교차부 상태", "부재의 접속부"],
            ["기둥침하의 유무 및 상태", "기둥 침하", "기둥침하", "기둥침하 유무", "기둥 침하의 유무 및 상태", "침하"],
          ],
        },
        { kind: "text", label: "(3) 하중을 받는 것", accept: ["터널 거푸집 및 동바리", "터널 거푸집 동바리", "터널거푸집 및 동바리", "거푸집 및 동바리", "거푸집 동바리"] },
      ],
      explanation:
        "강아치 지보공은 조립간격을 조립도에 따르고, 주재가 아치작용을 충분히 하도록 쐐기를 박는 등 조치하며, 연결볼트 및 띠장 등으로 주재 상호간을 튼튼하게 연결한다. 터널 출입구 부분에는 받침대를 설치하고, 낙하물 위험이 있으면 널판 등을 설치한다. 설치한 터널 지보공은 부재의 손상·변형·부식·변위 탈락의 유무 및 상태, 부재의 긴압 정도, 부재의 접속부 및 교차부의 상태, 기둥침하의 유무 및 상태를 수시로 점검해 이상이 있으면 즉시 보강·보수한다. 하중이 걸린 부재는 그 하중을 터널 거푸집 및 동바리가 받도록 한 뒤 해체한다.",
      basis: "안전보건규칙 제364조 제4호 가목~마목(강아치 지보공 조립), 제366조 제1호~제4호(수시 점검), 제365조(부재 해체 시 터널 거푸집 및 동바리가 하중을 받도록)",
    },
    {
      id: "cs-w08",
      part: "written",
      area: "발파·잠함",
      points: 5,
      prompt:
        "발파작업과 잠함 내부 작업의 기준이다. (1) 전기뇌관에 의한 발파에서 장전된 화약류가 폭발하지 않았을 때, 발파모선을 점화기에서 떼어 그 끝을 단락시키는 등 재점화되지 않도록 조치한 때부터 몇 분 이상 지나야 장전장소에 접근시킬 수 있는가? (2) 전기뇌관 외의 것에 의한 경우에는 점화한 때부터 몇 분 이상 지나야 하는가? (3) 전기뇌관 발파에서 점화하기 전에 화약류 장전 장소로부터 몇 m 이상 떨어진 안전한 장소에서 저항측정 및 도통시험을 하는가? (4) 잠함 또는 우물통 내부에서 굴착작업을 할 때 바닥으로부터 천장 또는 보까지의 높이는 몇 m 이상으로 하는가? (5) 잠함 등의 굴착 깊이가 몇 m를 초과하면 외부와 연락하기 위한 통신설비 등과 송기를 위한 설비를 설치하는가?",
      blanks: [
        { kind: "number", label: "(1) 전기뇌관", answer: 5, abs: 0, unit: "분 이상" },
        { kind: "number", label: "(2) 전기뇌관 외", answer: 15, abs: 0, unit: "분 이상" },
        { kind: "number", label: "(3) 도통시험 거리", answer: 30, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(4) 천장까지 높이", answer: 1.8, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(5) 굴착 깊이", answer: 20, abs: 0, unit: "m 초과" },
      ],
      explanation:
        "점화 후 장전된 화약류가 폭발하지 않았거나 폭발 여부를 확인하기 곤란하면, 전기뇌관은 발파모선을 점화기에서 떼어 단락시키는 등 재점화 방지 조치를 한 때부터 5분 이상, 전기뇌관 외의 것은 점화한 때부터 15분 이상 지난 뒤에 장전장소에 접근하게 한다. 전기뇌관 발파는 점화 전 장전 장소에서 30 m 이상 떨어진 안전한 곳에서 저항측정과 도통시험을 한다. 잠함·우물통 내부 굴착 시 바닥에서 천장 또는 보까지 1.8 m 이상을 확보하고, 굴착 깊이가 20 m를 초과하면 통신설비 등을 설치하고 송기설비로 필요한 양의 공기를 공급한다.",
      basis: "안전보건규칙 제348조 제5호 가목(5분)·나목(15분), 제6호(30m 저항측정·도통시험), 제376조 제2호(1.8m), 제377조 제1항 제3호(20m 초과 통신설비)·제2항(송기설비)",
    },
    {
      id: "cs-w09",
      part: "written",
      area: "재해 통계",
      points: 5,
      prompt:
        "어느 건설현장의 연평균 근로자는 250명이고, 1일 8시간씩 연간 300일 근무하였다. 이 기간에 재해가 9건 발생했으며, 그중 사망자가 1명이고 나머지 재해자들의 휴업일수는 합계 365일이었다. 사망자 1명의 근로손실일수는 7,500일로 보고, 휴업일수는 '휴업일수 × 연간 근로일수 ÷ 365'로 근로손실일수에 환산한다. (1) 총 근로손실일수 (2) 도수율 (3) 강도율 (4) 종합재해지수를 구하시오. (도수율 = 재해건수 ÷ 연근로시간수 × 1,000,000, 강도율 = 근로손실일수 ÷ 연근로시간수 × 1,000, 종합재해지수 = √(도수율 × 강도율))",
      blanks: [
        { kind: "number", label: "(1) 총 근로손실일수", answer: 7800, abs: 0, unit: "일" },
        { kind: "number", label: "(2) 도수율", answer: 15 },
        { kind: "number", label: "(3) 강도율", answer: 13 },
        { kind: "number", label: "(4) 종합재해지수", answer: 13.96 },
      ],
      showWork: true,
      explanation:
        "연근로시간수 = 250명 × 8시간 × 300일 = 600,000시간이다. 휴업일수 환산 = 365 × 300 ÷ 365 = 300일이므로 총 근로손실일수 = 7,500 + 300 = 7,800일이다. 도수율 = 9 ÷ 600,000 × 1,000,000 = 15, 강도율 = 7,800 ÷ 600,000 × 1,000 = 13이다. 종합재해지수 = √(15 × 13) = √195 ≒ 13.96이다. 도수율은 재해의 빈도(100만 근로시간당 건수), 강도율은 재해의 심각도(1,000 근로시간당 손실일수)를 나타내며, 종합재해지수는 두 값을 함께 본다. 사망 재해 한 건이 강도율을 크게 끌어올린다는 점을 확인한다.",
      basis: "재해율 표준 정의(도수율=재해건수/연근로시간×10^6, 강도율=근로손실일수/연근로시간×10^3, 종합재해지수=√(도수율×강도율), 사망 7,500일, 휴업일수×연간근로일수/365 환산)를 문제에 제시; 법령 원문 밖 일반 안전관리 개념, 계산은 검증 스크립트로 재계산",
    },
    {
      id: "cs-w10",
      part: "written",
      area: "차량계 건설기계",
      points: 5,
      prompt:
        "굴착기 작업장치와 굴착기를 사용한 화물 인양작업 기준이다. (1) 굴착기 퀵커플러에 버킷·브레이커 등 작업장치를 장착하거나 교환할 때 체결하고 확인해야 하는 것은? (2) 굴착기로 인양작업을 하려면 작업 중 인양물이 떨어질 우려가 없도록 달기구(훅 등)에 무엇을 사용해야 하는가? (3) 굴착기를 사용하여 인양작업을 할 때의 준수사항을 3가지 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 체결할 것", accept: ["잠금장치", "안전핀", "안전핀 등 잠금장치", "안전핀 잠금장치", "안전핀 등의 잠금장치"] },
        { kind: "text", label: "(2) 달기구 장치", accept: ["해지장치", "훅 해지장치", "해지 장치"] },
        {
          kind: "list",
          label: "(3) 인양작업 준수사항 (3가지)",
          count: 3,
          options: [
            ["제조사 작업설명서에 따라 인양", "작업설명서에 따라 인양", "작업설명서 준수", "제조사 작업설명서 준수"],
            ["신호하는 사람 지정", "신호수 지정", "신호수 배치", "신호자 지정", "사람을 지정하여 신호"],
            ["근로자 출입 금지", "출입 금지", "출입금지", "인양물 접촉 우려 장소 출입 금지"],
            ["평평한 장소에서 작업", "지반 침하 우려 없는 평평한 장소", "평탄한 장소에서 작업", "침하 우려가 없는 장소에서 작업"],
            ["정격하중 초과 금지", "정격하중을 넘지 않을 것", "인양물 무게는 정격하중 이하", "정격하중 이내"],
          ],
        },
      ],
      explanation:
        "퀵커플러에 버킷·브레이커·크램셸 등 작업장치를 장착·교환할 때는 안전핀 등 잠금장치를 체결하고 확인한다. 굴착기 인양작업은 달기구가 부착되는 등 인양이 가능하도록 제작되고, 제조사가 정한 정격하중이 확인되며, 달기구에 해지장치를 사용해 낙하 우려가 없는 굴착기로만 한다. 인양할 때는 제조사 작업설명서에 따르고, 사람을 지정해 신호하게 하며, 인양물과 접촉할 우려가 있는 장소에 근로자 출입을 금지하고, 지반 침하 우려가 없는 평평한 장소에서 작업하며, 화물 무게가 정격하중을 넘지 않게 한다. 달기구의 안전계수 등은 양중기 기준을 준용한다.",
      basis: "안전보건규칙 제221조의4(퀵커플러 안전핀 등 잠금장치), 제221조의5 제1항 제1호~제3호(달기구·정격하중·해지장치), 제2항 제1호~제5호(작업설명서·신호·출입금지·평평한 장소·정격하중), 제3항(제163조~제170조 준용)",
    },
    {
      id: "cs-w11",
      part: "written",
      area: "비계",
      points: 5,
      prompt:
        "강관틀비계를 조립해 사용할 때의 기준이다. (1) 높이가 20 m를 초과하거나 중량물 적재를 수반하는 작업을 할 때 주틀 간의 간격은 몇 m 이하로 하는가? (2) 주틀 간에 교차 가새를 설치하고 최상층 및 몇 층 이내마다 수평재를 설치하는가? (3) 벽이음은 수직방향으로 몇 m 이내마다 하는가? (4) 벽이음은 수평방향으로 몇 m 이내마다 하는가? (5) 길이가 띠장 방향으로 4 m 이하이고 높이가 10 m를 초과하면 몇 m 이내마다 띠장 방향으로 버팀기둥을 설치하는가?",
      blanks: [
        { kind: "number", label: "(1) 주틀 간 간격", answer: 1.8, abs: 0, unit: "m 이하" },
        { kind: "number", label: "(2) 수평재 설치 간격", answer: 5, abs: 0, unit: "층 이내" },
        { kind: "number", label: "(3) 벽이음 수직방향", answer: 6, abs: 0, unit: "m 이내" },
        { kind: "number", label: "(4) 벽이음 수평방향", answer: 8, abs: 0, unit: "m 이내" },
        { kind: "number", label: "(5) 버팀기둥 간격", answer: 10, abs: 0, unit: "m 이내" },
      ],
      explanation:
        "강관틀비계는 비계기둥 밑둥에 밑받침 철물을 쓰고, 고저차가 있으면 조절형 밑받침철물로 수평·수직을 유지한다. 높이 20 m 초과나 중량물 적재 작업이면 주틀 간 간격을 1.8 m 이하로 하고, 주틀 간에 교차 가새를 두며 최상층 및 5층 이내마다 수평재를 설치한다. 벽이음은 수직 6 m·수평 8 m 이내마다 하고, 띠장 방향 길이 4 m 이하·높이 10 m 초과이면 10 m 이내마다 띠장 방향으로 버팀기둥을 둔다. 강관비계(제60조)의 비계기둥 간격과 섞지 않는다.",
      basis: "안전보건규칙 제62조 제1호(밑받침 철물·조절형)·제2호(20m 초과 1.8m 이하)·제3호(교차 가새, 최상층 및 5층 이내 수평재)·제4호(수직 6m·수평 8m 벽이음)·제5호(4m 이하·10m 초과, 10m 이내 버팀기둥)",
    },
    {
      id: "cs-w12",
      part: "written",
      area: "비계",
      points: 4,
      prompt:
        "시스템 비계의 구조와 조립 기준이다. (1) 비계 밑단의 수직재와 받침철물 연결부의 겹침길이는 받침철물 전체길이의 얼마 이상인가? (2) 경사진 바닥에 설치할 때 밑받침 철물의 바닥면을 수평으로 유지하기 위해 쓰는 것 1가지를 쓰시오. (3) 비계 작업 근로자에게 금지하는 동시 작업은? (4) 작업발판에 부착하고 근로자에게 주지시키는 표지판의 내용은? (5) 벽 연결재의 설치간격은 무엇에 따라 설치하는가?",
      blanks: [
        { kind: "text", label: "(1) 겹침길이", accept: ["3분의 1", "1/3", "3분의1"] },
        {
          kind: "list",
          label: "(2) 경사진 바닥 (1가지)",
          count: 1,
          options: [["피벗형 받침 철물", "피벗형 받침철물", "피벗형"], ["쐐기"]],
        },
        { kind: "text", label: "(3) 금지하는 동시 작업", accept: ["같은 수직면상의 위와 아래 동시 작업", "같은 수직면상 상하 동시 작업", "상하 동시 작업", "위아래 동시 작업"] },
        { kind: "text", label: "(4) 표지판 내용", accept: ["최대적재하중", "최대 적재하중", "최대적재하중이 표기된 표지판"] },
        { kind: "text", label: "(5) 벽 연결재 간격 기준", accept: ["제조사가 정한 기준", "제조사 기준", "제조사가 정한 기준에 따라"] },
      ],
      explanation:
        "시스템 비계는 수직재·수평재·가새재를 견고하게 연결하고, 밑단의 수직재와 받침철물을 밀착시켜 연결부 겹침길이를 받침철물 전체길이의 3분의 1 이상으로 한다. 수평재는 수직재와 직각으로 설치하며, 벽 연결재 설치간격은 제조사가 정한 기준을 따른다. 경사진 바닥에서는 피벗형 받침 철물이나 쐐기로 밑받침 철물 바닥면을 수평으로 유지하고, 가공전로 근처에서는 이설하거나 절연용 방호구를 설치한다. 근로자는 지정된 통로로 이동하고 같은 수직면상의 위와 아래 동시 작업을 금지하며, 작업발판에는 제조사가 정한 최대적재하중을 넘겨 싣지 않고 그 하중을 표기한 표지판을 붙인다.",
      basis: "안전보건규칙 제69조 제1호~제5호(연결 구조·겹침길이 3분의 1 이상·직각 수평재·연결철물·제조사 기준 벽 연결재), 제70조 제1호~제6호(밑받침·피벗형 받침 철물 또는 쐐기·가공전로·지정 통로·상하 동시 작업 금지·최대적재하중 표지판), 제55조(최대적재하중 초과 적재 금지)",
    },
    {
      id: "cs-w13",
      part: "written",
      area: "항타기·항발기",
      points: 4,
      prompt:
        "동력을 사용하는 항타기·항발기의 무너짐 방지 기준이다. (1) 연약한 지반에 설치할 때 아웃트리거·받침 등 지지구조물의 침하를 막기 위해 쓰는 것은? (2) 아웃트리거·받침 등 지지구조물이 미끄러질 우려가 있을 때 고정에 쓰는 것은? (3) 궤도나 차로 이동하는 항타기·항발기가 불시에 이동하는 것을 막기 위해 쓰는 것은? (4) 상단 부분은 무엇으로 고정하여 안정시키는가?",
      blanks: [
        { kind: "text", label: "(1) 침하 방지", accept: ["깔판 받침목", "깔판", "받침목", "깔판이나 받침목", "깔판 또는 받침목"] },
        { kind: "text", label: "(2) 미끄럼 방지", accept: ["말뚝 또는 쐐기", "말뚝이나 쐐기", "말뚝", "쐐기"] },
        { kind: "text", label: "(3) 불시 이동 방지", accept: ["레일 클램프 및 쐐기", "레일 클램프", "레일클램프", "레일 클램프와 쐐기"] },
        { kind: "text", label: "(4) 상단 고정", accept: ["버팀대 버팀줄", "버팀대", "버팀줄", "버팀대나 버팀줄", "버팀대 또는 버팀줄"] },
      ],
      explanation:
        "동력을 사용하는 항타기·항발기는 연약한 지반에서 깔판·받침목 등으로 지지구조물의 침하를 막고, 시설·가설물 위에 설치할 때는 내력을 확인해 부족하면 보강한다. 지지구조물이 미끄러질 우려가 있으면 말뚝 또는 쐐기로 고정하고, 궤도·차로 이동하는 것은 레일 클램프 및 쐐기 등으로 불시 이동을 막는다. 상단은 버팀대·버팀줄로 고정해 안정시키고 하단은 견고한 버팀·말뚝 또는 철골 등으로 고정한다.",
      basis: "안전보건규칙 제209조 제1호(깔판·받침목)·제2호(내력 확인·보강)·제3호(말뚝 또는 쐐기)·제4호(레일 클램프 및 쐐기)·제5호(상단 버팀대·버팀줄, 하단 버팀·말뚝·철골)",
    },
    {
      id: "cs-w14",
      part: "written",
      area: "항타기·항발기",
      points: 5,
      prompt:
        "항타기·항발기의 권상용 와이어로프와 권상장치 기준이다. (1) 권상용 와이어로프의 안전계수는 얼마 이상인가? (2) 권상용 와이어로프는 추·해머가 최저 위치에 있을 때(또는 널말뚝을 빼내기 시작할 때)를 기준으로 권상장치 드럼에 적어도 몇 회 감기고 남을 길이여야 하는가? (3) 권상장치 드럼폭이 0.8 m일 때, 드럼축과 권상장치로부터 첫 번째 도르래 축 간의 거리는 최소 몇 m인가? (와이어로프가 꼬일 우려가 있는 구조) (4) 권상장치에 하중을 건 상태로 정지해 둘 때 확실히 정지시키는 방법 1가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 안전계수", answer: 5, abs: 0, unit: "이상" },
        { kind: "number", label: "(2) 드럼에 감기는 횟수", answer: 2, abs: 0, unit: "회" },
        { kind: "number", label: "(3) 드럼축과 첫 도르래 축 거리", answer: 12, unit: "m 이상" },
        {
          kind: "list",
          label: "(4) 정지 방법 (1가지)",
          count: 1,
          options: [["쐐기장치", "쐐기장치로 제동"], ["역회전방지용 브레이크", "역회전 방지용 브레이크", "역회전방지 브레이크"]],
        },
      ],
      showWork: true,
      explanation:
        "항타기·항발기의 권상용 와이어로프는 안전계수 5 이상이어야 하고, 이음매가 있거나 소선이 10% 이상 끊어진 것 등은 쓰지 않는다. 길이는 추·해머가 최저 위치에 있을 때 등을 기준으로 드럼에 적어도 2회 감기고 남을 만큼으로 하고, 드럼과 추·해머에 클램프·클립 등으로 견고하게 고정한다. 드럼축과 첫 번째 도르래 축 간 거리는 드럼폭의 15배 이상이므로 0.8 m × 15 = 12 m 이상이며, 도르래는 드럼 중심을 지나고 축과 수직면상에 있어야 한다(로프가 꼬일 우려가 없는 구조는 예외). 하중을 건 채 정지할 때는 쐐기장치 또는 역회전방지용 브레이크로 제동하고, 드럼에 로프가 꼬였으면 하중을 걸지 않는다.",
      basis: "안전보건규칙 제211조(안전계수 5 이상), 제210조(제63조 제1항 제1호 준용), 제212조 제1호(2회 감기고 남는 길이)·제2호·제3호(클램프·클립 고정), 제216조 제2항(드럼폭 15배 이상)·제3항·제4항, 제217조 제2항(꼬인 경우 하중 금지)·제3항(쐐기장치·역회전방지용 브레이크); 0.8×15 재계산",
    },
    {
      id: "cs-w15",
      part: "written",
      area: "구축물 안전",
      points: 4,
      prompt:
        "구축물등의 안전성 평가와 계측장치 기준이다. (1) 구축물등에 구조검토·안전진단 등 안전성 평가를 해야 하는 경우 3가지를 쓰시오. (2) 계측장치를 설치해 계측결과로 안전성을 검토해야 하는 경우 1가지를 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 안전성 평가 사유 (3가지)",
          count: 3,
          options: [
            ["인근 굴착 항타작업으로 침하 균열이 발생하여 붕괴 위험이 예상될 때", "인근 굴착으로 침하 균열 발생", "인근 굴착 항타작업"],
            ["지진 동해 부동침하 등으로 균열 비틀림이 발생했을 때", "지진", "동해", "부동침하"],
            ["자체 무게 적설 풍압 등 부가 하중으로 붕괴 위험이 있을 때", "적설", "풍압"],
            ["화재 등으로 내력이 심하게 저하됐을 때", "화재로 내력 저하", "내력 저하"],
            ["오랜 기간 사용하지 않던 구축물등을 재사용할 때", "장기간 미사용 구축물 재사용", "재사용"],
            ["주요구조부의 설계 시공 방법을 변경할 때", "주요구조부 변경", "설계 및 시공 방법 변경"],
          ],
        },
        {
          kind: "list",
          label: "(2) 계측장치 설치 사유 (1가지)",
          count: 1,
          options: [
            ["유해위험방지계획서 심사 시 계측시공을 지시받은 경우", "계측시공 지시"],
            ["토사등이나 구축물등의 붕괴로 근로자가 위험해질 우려가 있는 경우", "붕괴 위험 우려"],
            ["설계도서에서 계측장치를 설치하도록 한 경우", "설계도서에 계측장치 설치 규정", "설계도서"],
          ],
        },
      ],
      explanation:
        "구축물등은 설계도면·시방서·구조설계도서·해체계획서 등 설계도서를 지켜 무너짐 등을 예방한다. 인근 굴착·항타작업으로 침하·균열이 생겨 붕괴가 예상될 때, 지진·동해·부동침하 등으로 균열·비틀림이 생겼을 때, 자체 무게·적설·풍압 등 하중으로 붕괴 위험이 있을 때, 화재 등으로 내력이 크게 떨어졌을 때, 오래 쓰지 않던 구축물등을 다시 쓸 때, 주요구조부의 설계·시공 방법을 바꿀 때, 그 밖의 잠재위험이 예상될 때 안전성 평가를 한다. 유해위험방지계획서 심사에서 계측시공을 지시받은 경우, 해당 건설공사에서 토사등·구축물등의 붕괴 위험이 있는 경우, 설계도서에 계측장치 설치가 있는 경우에는 계측장치를 설치해 결과를 확인한다.",
      basis: "안전보건규칙 제51조(설계도서 준수), 제52조 제1호~제7호(안전성 평가 사유), 제53조 제1호~제3호(계측장치 설치 사유)",
    },
    {
      id: "cs-w16",
      part: "written",
      area: "터널 작업",
      points: 4,
      prompt:
        "터널건설작업의 화재 예방 기준이다. (1) 터널 내부에서 금속의 용접·용단·가열작업을 할 때의 화재 예방 조치 2가지를 쓰시오. (2) 터널 내부의 화기나 아크를 사용하는 장소에 지정하는 사람은? (3) 터널 내부에서 근로자의 화기·성냥·라이터 휴대를 금지할 때 그 내용을 게시하는 곳은? (4) 터널 내부에서 소화설비를 설치하는 장소 2가지를 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 용접 등 작업 시 조치 (2가지)",
          count: 2,
          options: [
            ["인화성 물질 제거 또는 불연성 덮개 또는 격벽 설치", "부근의 인화성 물질 제거", "불연성 덮개", "불티 비산 방지 격벽 설치", "격벽 설치"],
            ["소화설비의 설치장소와 사용방법을 주지", "소화설비 위치와 사용방법 주지", "소화설비 사용방법 주지"],
            ["작업 종료 후 불티에 의한 화재 위험 확인", "작업 종료 후 화재 위험 확인", "작업 후 불티 확인"],
          ],
        },
        { kind: "text", label: "(2) 지정하는 사람", accept: ["방화담당자", "방화 담당자"] },
        { kind: "text", label: "(3) 게시 장소", accept: ["터널의 출입구 부근의 보기 쉬운 장소", "터널 출입구 부근", "출입구 부근 보기 쉬운 장소", "터널 출입구"] },
        {
          kind: "list",
          label: "(4) 소화설비 설치 장소 (2가지)",
          count: 2,
          options: [
            ["화기나 아크를 사용하는 장소", "화기 사용 장소", "아크 사용 장소"],
            ["배전반 설치 장소", "배전반"],
            ["변압기 설치 장소", "변압기"],
            ["차단기 설치 장소", "차단기"],
          ],
        },
      ],
      explanation:
        "터널 내부에서 용접·용단·가열작업을 할 때는 부근의 넝마·나무부스러기·종이부스러기·인화성 액체를 제거하거나 불연성 덮개를 씌우거나 불티 비산을 막는 격벽을 두고, 근로자에게 소화설비의 위치와 사용방법을 알리며, 작업 후 불티에 의한 화재 위험을 확인한다. 화기·아크를 쓰는 장소에는 방화담당자를 지정해 사용 상황을 감시하고 불 찌꺼기를 확인하게 한다(제356조 조치를 마친 곳은 예외). 화기·성냥·라이터 휴대 금지 내용은 터널 출입구 부근의 보기 쉬운 곳에 게시하고, 화기·아크 사용 장소와 배전반·변압기·차단기 설치 장소에는 소화설비를 둔다. 인화성 가스가 분출할 위험이 있으면 보링에 의한 가스 제거 등을 한다.",
      basis: "안전보건규칙 제355조(보링에 의한 가스 제거), 제356조 제1호~제3호(인화성 물질 제거·덮개·격벽, 소화설비 주지, 종료 후 확인), 제357조(점화물질 휴대 금지·출입구 부근 게시), 제358조 제1호·제2호(방화담당자 업무), 제359조(소화설비 장소)",
    },
    {
      id: "cs-w17",
      part: "written",
      area: "터널 작업",
      points: 4,
      prompt:
        "터널의 낙반·지반 붕괴 방지와 터널 지보공 기준이다. (1) 낙반 등으로 근로자가 위험해질 우려가 있을 때의 조치 2가지를 쓰시오. (2) 터널 출입구 부근의 지반 붕괴·토사 낙하 위험이 있을 때 설치하는 것 1가지를 쓰시오. (3) 터널 지보공의 재료로 사용해서는 안 되는 것은? (4) 터널 지보공을 조립할 때 미리 구조를 검토한 뒤 작성해 그에 따라 조립하는 것은?",
      blanks: [
        {
          kind: "list",
          label: "(1) 낙반 방지 조치 (2가지)",
          count: 2,
          options: [["터널 지보공 설치", "터널 지보공", "지보공 설치"], ["록볼트 설치", "록볼트"], ["부석의 제거", "부석 제거"]],
        },
        {
          kind: "list",
          label: "(2) 출입구 부근 (1가지)",
          count: 1,
          options: [["흙막이 지보공", "흙막이지보공"], ["방호망"]],
        },
        { kind: "text", label: "(3) 사용 금지 재료", accept: ["변형 부식 또는 심하게 손상된 것", "변형되거나 부식된 것", "심하게 손상된 것", "변형 부식 손상된 것"] },
        { kind: "text", label: "(4) 작성하는 것", accept: ["조립도"] },
      ],
      explanation:
        "터널 건설작업에서 낙반 위험이 있으면 터널 지보공과 록볼트를 설치하고 부석을 제거한다. 출입구 부근의 지반 붕괴나 토사 낙하 위험에는 흙막이 지보공이나 방호망을 설치한다. 터널 지보공 재료는 변형·부식되거나 심하게 손상된 것을 쓰지 않고, 지반의 지질·지층·함수·용수·균열·부식 상태와 굴착 방법에 맞는 견고한 구조로 한다. 조립할 때는 미리 구조를 검토해 재료의 재질·단면규격·설치간격·이음방법을 명시한 조립도를 작성하고 그에 따라 조립한다.",
      basis: "안전보건규칙 제351조(터널 지보공·록볼트·부석 제거), 제352조(흙막이 지보공·방호망), 제361조(변형·부식·손상 재료 금지), 제362조(지질·지층·함수·용수·균열·부식 고려), 제363조 제1항(조립도 작성)·제2항(재질·단면규격·설치간격·이음방법)",
    },
    {
      id: "cs-w18",
      part: "written",
      area: "교량 작업",
      points: 4,
      prompt:
        "교량의 설치·해체 또는 변경작업 기준이다. (1) 재료·기구·공구를 올리거나 내릴 때 근로자가 사용하게 하는 것 1가지를 쓰시오. (2) 중량물 부재를 크레인 등으로 인양할 때 인양용 로프는 부재에 몇 군데 이상 결속하는가? (3) 걸이로프는 언제까지 해제하지 않는가? (4) 자재·부재의 낙하·전도·붕괴 위험이 있을 때의 조치 2가지를 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 사용하게 하는 것 (1가지)",
          count: 1,
          options: [["달줄"], ["달포대"]],
        },
        { kind: "number", label: "(2) 결속 개소", answer: 2, abs: 0, unit: "군데 이상" },
        { kind: "text", label: "(3) 걸이로프 해제 시기", accept: ["중량물이 안전하게 거치되기 전까지", "안전하게 거치되기 전까지", "거치되기 전까지", "중량물이 안전하게 거치될 때까지"] },
        {
          kind: "list",
          label: "(4) 낙하·붕괴 위험 시 조치 (2가지)",
          count: 2,
          options: [
            ["출입금지구역의 설정", "출입금지구역 설정"],
            ["좌굴 또는 변형 방지를 위한 보강재 부착", "보강재 부착", "좌굴 방지 보강재"],
          ],
        },
      ],
      explanation:
        "교량의 설치·해체·변경작업에서는 작업구역에 관계 근로자가 아닌 사람의 출입을 금지하고, 재료·기구·공구를 올리고 내릴 때 달줄·달포대 등을 쓰게 한다. 중량물 부재는 인양용 고리를 견고하게 설치하고 인양용 로프를 부재에 두 군데 이상 결속해 인양하며, 중량물이 안전하게 거치되기 전까지 걸이로프를 해제하지 않는다. 자재·부재의 낙하·전도·붕괴 위험이 있으면 출입금지구역을 설정하고 자재·가설시설의 좌굴·변형을 막는 보강재를 부착한다.",
      basis: "안전보건규칙 제369조 제1호(출입 금지)·제2호(달줄·달포대)·제3호(인양용 고리, 두 군데 이상 결속, 거치 전 걸이로프 해제 금지)·제4호(출입금지구역 설정·보강재 부착)",
    },
    {
      id: "cs-w19",
      part: "written",
      area: "중량물 취급",
      points: 4,
      prompt:
        "중량물 취급 기준이다. (1) 중량물을 운반하거나 취급할 때 원칙적으로 사용하는 것은? (2) 드럼통 등 구를 위험이 있는 중량물의 동요나 이동을 조절하는 데 쓰는 것 1가지를 쓰시오. (3) 구를 위험이 있는 중량물을 보관하는 장소가 경사면이면 근로자의 출입을 어디로 제한하는가?",
      blanks: [
        { kind: "text", label: "(1) 사용하는 것", accept: ["하역운반기계 운반용구", "하역운반기계", "운반용구", "하역운반기계등"] },
        {
          kind: "list",
          label: "(2) 동요·이동 조절 (1가지)",
          count: 1,
          options: [["구름멈춤대", "구름 멈춤대"], ["쐐기"]],
        },
        { kind: "text", label: "(3) 경사면의 출입 제한", accept: ["경사면 아래", "경사면 아래로", "경사면 아래쪽"] },
      ],
      explanation:
        "중량물은 하역운반기계·운반용구를 사용해 운반·취급하되, 작업 성질상 곤란하면 예외로 한다. 드럼통처럼 구를 위험이 있는 중량물은 구름멈춤대·쐐기 등으로 동요나 이동을 조절하고, 구를 위험이 있는 방향 앞 일정거리 이내로 근로자 출입을 제한한다. 보관·작업 장소가 경사면이면 경사면 아래로의 출입을 제한한다.",
      basis: "안전보건규칙 제385조(하역운반기계·운반용구 사용, 곤란 시 예외), 제386조 제1호(구름멈춤대·쐐기)·제2호(구를 방향 앞 출입 제한, 경사면 아래 출입 제한)",
    },
    {
      id: "cs-w20",
      part: "written",
      area: "거푸집·동바리",
      points: 4,
      prompt:
        "거푸집과 동바리를 조립할 때의 안전조치다. (1) 거푸집이 콘크리트 하중이나 외력에 견디고 넘어지지 않도록 설치하는 것 2가지를 쓰시오. (2) 거푸집이 곡면일 때 버팀대 부착 등으로 막는 현상은? (3) 동바리의 침하를 방지하기 위한 조치 2가지를 쓰시오. (4) 개구부 상부에 동바리를 설치할 때 설치하는 것은? (5) 강재의 접속부·교차부는 무엇을 사용해 단단히 연결하는가?",
      blanks: [
        {
          kind: "list",
          label: "(1) 거푸집 조립 시 설치 (2가지)",
          count: 2,
          options: [["긴결재"], ["버팀대"], ["지지대"]],
        },
        { kind: "text", label: "(2) 곡면 거푸집", accept: ["부상", "거푸집의 부상", "떠오름", "부상 방지"] },
        {
          kind: "list",
          label: "(3) 동바리 침하 방지 (2가지)",
          count: 2,
          options: [["받침목이나 깔판의 사용", "받침목", "깔판"], ["콘크리트 타설"], ["말뚝박기", "말뚝 박기"]],
        },
        { kind: "text", label: "(4) 개구부 상부", accept: ["견고한 받침대", "받침대"] },
        { kind: "text", label: "(5) 접속부·교차부 연결", accept: ["볼트 클램프 등 전용철물", "전용철물", "볼트", "클램프", "전용 철물"] },
      ],
      explanation:
        "거푸집은 콘크리트 하중이나 외력에 견디고 넘어지지 않도록 견고한 긴결재·버팀대·지지대를 설치하고, 곡면 거푸집은 버팀대 부착 등으로 부상(浮上)을 막는다. 동바리는 받침목·깔판 사용, 콘크리트 타설, 말뚝박기 등으로 침하를 방지하고, 상하 고정·미끄러짐 방지를 하며, 상부·하부 동바리를 동일 수직선상에 두어 깔판·받침목에 고정한다. 개구부 상부의 동바리에는 상부하중을 견디는 견고한 받침대를 두고, U헤드 등 단판이 없는 동바리 상단에 멍에를 올릴 때는 단판을 설치한다. 이음은 같은 품질의 재료로 하고, 강재 접속부·교차부는 볼트·클램프 등 전용철물로 단단히 연결한다.",
      basis: "안전보건규칙 제331조의2 제1호(긴결재·버팀대·지지대)·제2호(곡면 거푸집 부상 방지), 제332조 제1호(침하 방지)·제2호·제3호(동일 수직선상)·제4호(개구부 상부 받침대)·제5호(U헤드 단판)·제6호(같은 품질)·제7호(전용철물)",
    },
    {
      id: "cs-w21",
      part: "written",
      area: "양중기",
      points: 4,
      prompt:
        "크레인의 폭풍 대비와 조립 작업 기준이다. (1) 순간풍속이 초당 몇 m를 초과하는 바람이 불어올 우려가 있으면 옥외 주행 크레인의 이탈방지장치를 작동시키는 등 이탈 방지 조치를 하는가? (2) 같은 풍속을 초과하는 바람이 분 뒤 또는 몇 이상 진도의 지진이 있은 뒤에 옥외 양중기를 쓰려면 미리 각 부위를 점검하는가? (3) 크레인의 설치·조립·수리·점검·해체 작업 시 조치 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 순간풍속", answer: 30, abs: 0, unit: "m/s 초과" },
        { kind: "text", label: "(2) 지진 진도", accept: ["중진", "중진 이상", "중진(中震)"] },
        {
          kind: "list",
          label: "(3) 조립 등 작업 시 조치 (2가지)",
          count: 2,
          options: [
            ["작업순서를 정하고 그 순서에 따라 작업", "작업순서 결정", "작업순서를 정한다"],
            ["관계 근로자가 아닌 사람의 출입 금지와 그 취지 표시", "출입 금지", "관계자 외 출입 금지"],
            ["악천후 시 작업 중지", "날씨가 몹시 나쁘면 작업 중지", "기상 불안정 시 작업 중지"],
            ["충분한 공간 확보와 장애물 제거", "작업장소 공간 확보", "장애물 제거"],
            ["기자재는 균형을 유지하며 들어 올리고 내림", "균형 유지"],
            ["충분한 응력을 갖는 기초 설치와 침하 방지", "기초 설치", "침하 방지"],
            ["규격품 조립용 볼트 사용과 대칭 순서 결합 분해", "규격품 볼트 사용", "대칭되는 곳을 차례로 결합"],
          ],
        },
      ],
      explanation:
        "순간풍속이 초당 30 m를 초과하는 바람이 예상되면 옥외 주행 크레인의 이탈방지장치를 작동시키고, 30 m/s 초과 바람이 불었거나 중진 이상 진도의 지진이 있은 뒤 옥외 양중기를 쓰려면 미리 각 부위의 이상을 점검한다. 크레인의 설치·조립·수리·점검·해체 작업에서는 작업순서를 정해 따르고, 관계자 외 출입을 금지하고 그 취지를 표시하며, 날씨가 몹시 나쁘면 작업을 중지한다. 충분한 공간을 확보하고, 기자재는 균형을 유지하며, 충분한 응력을 갖는 기초로 침하를 막고, 규격품 조립용 볼트를 써서 대칭되는 곳을 차례로 결합·분해한다. 타워크레인의 10 m/s·15 m/s 작업 중지 기준(제37조)과 구별한다.",
      basis: "안전보건규칙 제140조(순간풍속 30m/s 초과 이탈방지장치), 제143조(30m/s 초과·중진 이상 지진 후 점검), 제141조 제1호~제7호(조립 등 작업 시 조치), 제37조 제2항(10m/s·15m/s)",
    },
    {
      id: "cs-w22",
      part: "written",
      area: "굴착 작업",
      points: 4,
      prompt:
        "채석작업의 위험 방지 기준이다. (1) 지명한 점검자는 발파 후 무엇을 점검하는가? (2) 갱내 채석작업에서 토사등의 낙하나 측벽 붕괴 위험이 있을 때 동바리 또는 버팀대를 설치한 뒤 천장을 어떤 형태로 하는가? (3) 채석작업(갱내 제외)에서 붕괴·낙하 위험이 있는 토석·입목 등에 대한 조치 1가지를 쓰시오. (4) 굴착기계등의 운행경로를 유효하게 유지하기 위한 조치 1가지를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 발파 후 점검", accept: ["발파 장소와 그 주변의 부석 및 균열의 유무와 상태", "부석 및 균열의 유무와 상태", "부석과 균열", "부석 균열 유무"] },
        { kind: "text", label: "(2) 천장 형태", accept: ["아치형", "아치"] },
        {
          kind: "list",
          label: "(3) 토석·입목 조치 (1가지)",
          count: 1,
          options: [["미리 제거", "토석 입목 제거", "제거"], ["방호망 설치", "방호망"]],
        },
        {
          kind: "list",
          label: "(4) 운행경로 유지 (1가지)",
          count: 1,
          options: [["감시인 배치", "감시인"], ["작업 중임을 표시", "작업 중 표시"]],
        },
      ],
      explanation:
        "채석작업은 점검자를 지명해 당일 작업 시작 전에 작업장소와 주변 지반의 부석·균열 유무와 상태, 함수·용수·동결상태의 변화를 점검하고, 발파 후에는 발파 장소와 그 주변의 부석·균열 유무와 상태를 점검하게 한다. 갱외 채석작업은 붕괴·낙하 위험이 있는 토석·입목 등을 미리 제거하거나 방호망을 설치하고, 갱내 채석작업은 동바리 또는 버팀대를 설치한 뒤 천장을 아치형으로 하는 등 낙반을 막는다. 굴착기계등의 운행경로와 토석 적재장소 출입방법을 미리 정해 알리고, 경로 유지를 위해 감시인을 배치하거나 작업 중임을 표시한다.",
      basis: "안전보건규칙 제370조 제1호(작업 시작 전 점검)·제2호(발파 후 부석·균열 점검), 제372조(토석·입목 제거·방호망), 제373조(동바리·버팀대, 아치형 천장), 제374조 제1항(운행경로 주지)·제2항(감시인 배치·작업 중 표시)",
    },

    /* ===================== 작업형 ===================== */
    {
      id: "cs-v01",
      part: "video",
      area: "굴착 작업",
      points: 13,
      prompt:
        "장면은 깊이 약 3 m로 지반을 굴착한 현장이다. 왼쪽 굴착면은 흙막이 없이 거의 수직으로 깎여 있다. (1) 토사의 붕괴·낙하 위험 요소 2곳을 찾아 누르시오. (2) 예상되는 재해 형태를 쓰시오. (3) 이 위험을 방지하기 위한 조치 2가지를 쓰시오.",
      scene: {
        svg: excavationSvg,
        alt: "단면으로 그린 굴착 현장. 왼쪽 원지반은 거의 수직으로 깎여 있고 윗부분 가장자리에 금이 간 선과 돌 몇 개가 보인다. 굴착 바닥에는 안전모를 쓴 작업자가 왼쪽 굴착면 바로 앞에서 삽질을 하고 있다. 오른쪽은 완만한 경사면이며 사다리가 걸쳐 있다.",
        caption: "장면: 노천 굴착 현장",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "crack", name: "굴착면 윗부분에 균열과 떨어질 듯한 돌(부석)이 있음", x: 244, y: 158, r: 42 },
            { id: "toe", name: "흙막이 지보공 없이 수직에 가까운 굴착면 바로 아래에서 작업함", x: 300, y: 278, r: 42 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["붕괴", "무너짐", "붕괴(무너짐)", "무너짐(붕괴)", "토사 붕괴", "토사붕괴", "붕괴 도괴", "도괴"] },
        {
          kind: "list",
          label: "(3) 방지 조치 (2가지)",
          count: 2,
          options: [
            ["흙막이 지보공 설치", "흙막이지보공 설치", "흙막이 설치", "흙막이 지보공", "흙막이"],
            ["방호망 설치", "방호망"],
            ["근로자 출입 금지", "출입 금지", "출입금지"],
            ["부석 제거", "부석을 제거", "낙하 위험 토석 제거", "토석 제거"],
            ["안전한 경사로 굴착", "굴착면 기울기 준수", "굴착면 기울기 기준 준수", "안전한 경사 유지", "기울기 기준 준수"],
            ["빗물 배제", "측구 설치", "비닐 덮기", "배수", "지하수 배제", "빗물 지하수 배제"],
          ],
        },
      ],
      explanation:
        "굴착면 윗부분에 금이 가고 떨어질 듯한 돌이 박혀 있으며, 흙막이 없이 거의 수직으로 깎은 굴착면 바로 아래에서 작업자가 일하고 있다. 굴착 때는 부석·균열과 함수·용수·동결 상태를 점검하고, 굴착면 기울기를 기준에 맞추거나 흙막이 등 붕괴 방지 조치를 한다. 토사 붕괴·낙하 위험이 있으면 미리 흙막이 지보공 설치, 방호망 설치, 근로자 출입 금지 등을 하고, 낙하 위험 토석을 제거하며 빗물·지하수를 배제한다(측구·비닐 덮기). 예상 재해는 붕괴(무너짐)이며 매몰로 이어질 수 있다.",
      basis: "안전보건규칙 제338조(부석·균열, 함수·용수·동결 점검), 제339조 제1항(기울기 기준 또는 흙막이 등)·제2항(측구·비닐), 제340조(흙막이 지보공·방호망·출입 금지), 제50조 제1호·제2호(안전한 경사·토석 제거·빗물 배제)",
    },
    {
      id: "cs-v02",
      part: "video",
      area: "흙막이 지보공",
      points: 13,
      prompt:
        "장면은 H-말뚝, 흙막이판, 띠장, 버팀대로 구성한 흙막이 지보공을 정기 점검하는 모습이다. (1) 점검에서 이상으로 판단해야 할 곳 3곳을 찾아 누르시오. (2) 흙막이 지보공의 정기 점검 사항을 2가지 쓰시오. (3) 정기 점검 외에 설계도서에 따라 실시하며, 그 분석 결과 토압의 증가 등 이상한 점을 발견하면 즉시 보강조치를 하게 되는 것은 무엇인가?",
      scene: {
        svg: shoringSvg,
        alt: "단면으로 그린 흙막이 굴착 현장. 양쪽 벽에 H-말뚝과 흙막이판이 세워져 있고 위아래 두 단의 띠장 사이를 가로 버팀대가 잇는다. 왼쪽 벽 아래쪽, 아래 단 버팀대, 오른쪽 벽 뒤 지표면의 모습이 서로 다르다. 굴착 바닥에서 작업자가 점검표를 들고 있다.",
        caption: "장면: 흙막이 지보공 점검",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 이상 부위 (3곳)",
          count: 3,
          spots: [
            { id: "strut", name: "아래 단 버팀대가 휘어 변형됨", x: 320, y: 284, r: 40 },
            { id: "lagging", name: "흙막이판이 탈락해 배면 토사가 흘러내림", x: 134, y: 330, r: 36 },
            { id: "settle", name: "흙막이 배면 지표면이 침하하고 균열이 생김", x: 585, y: 108, r: 38 },
          ],
        },
        {
          kind: "list",
          label: "(2) 정기 점검 사항 (2가지)",
          count: 2,
          options: [
            ["부재의 손상 변형 부식 변위 및 탈락의 유무와 상태", "부재의 손상", "부재 손상", "손상", "변형", "부식", "변위", "탈락", "부재의 변형", "부재의 탈락"],
            ["버팀대의 긴압의 정도", "버팀대의 긴압 정도", "버팀대 긴압", "긴압의 정도", "긴압 정도", "긴압"],
            ["부재의 접속부 부착부 및 교차부의 상태", "접속부", "부착부", "교차부", "접속부 상태", "부재의 접속부", "접속부 및 교차부 상태"],
            ["침하의 정도", "침하", "침하 정도"],
          ],
        },
        { kind: "text", label: "(3) 실시할 것", accept: ["계측", "계측관리", "계측 관리", "설계도서에 따른 계측"] },
      ],
      explanation:
        "아래 단 버팀대가 휘어 있고, 왼쪽 벽 아래 흙막이판이 빠져 배면 흙이 굴착 안으로 흘러들었으며, 오른쪽 벽 뒤 지표면이 내려앉아 금이 갔다. 흙막이 지보공을 설치하면 부재의 손상·변형·부식·변위 및 탈락의 유무와 상태, 버팀대의 긴압 정도, 부재의 접속부·부착부 및 교차부의 상태, 침하의 정도를 정기적으로 점검하고 이상이 있으면 즉시 보수한다. 이와 별도로 설계도서에 따른 계측을 하고, 계측 분석 결과 토압 증가 등 이상이 있으면 즉시 보강한다. 조립도에는 흙막이판·말뚝·버팀대·띠장의 배치·치수·재질·설치방법과 순서를 명시한다.",
      basis: "안전보건규칙 제347조 제1항 제1호~제4호(정기 점검)·제2항(계측·보강), 제346조(조립도 명시 사항), 제345조(변형·손상 재료 사용 금지)",
    },
    {
      id: "cs-v03",
      part: "video",
      area: "거푸집·동바리",
      points: 13,
      prompt:
        "장면은 높이 4.2 m의 슬래브 거푸집을 파이프 서포트 동바리로 받치고 펌프카 호스로 콘크리트를 타설하는 모습이다. (1) 위험 요소 3곳을 찾아 누르시오. (2) 이 동바리처럼 파이프 서포트의 높이가 3.5 m를 초과하면 수평연결재를 높이 몇 m 이내마다 설치하는가? (3) 파이프 서포트를 이어서 사용할 때는 몇 개 이상의 볼트 또는 전용철물을 사용하여 잇는가? (4) 이 상태로 타설을 계속할 때 예상되는 재해 형태를 쓰시오.",
      scene: {
        svg: formworkSvg,
        alt: "슬래브 거푸집 아래에 파이프 서포트 다섯 개가 세워져 있고 가운데 높이에 가로 연결재가 있다. 왼쪽에서 두 번째 서포트에는 이음 철물이 두 군데 있고, 네 번째 서포트 밑에는 나무 받침이 여러 장 쌓여 있다. 거푸집 위 왼쪽 끝에는 호스에서 나온 콘크리트가 높게 쌓여 있고, 오른쪽에는 작업자가 서 있다. 오른쪽 끝에 높이 4.2 m 치수가 표시되어 있다.",
        caption: "장면: 동바리와 콘크리트 타설",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (3곳)",
          count: 3,
          spots: [
            { id: "splice", name: "파이프 서포트를 3개 이어서 사용함", x: 230, y: 226, r: 42 },
            { id: "blocks", name: "깔판·받침목을 2단 이상 겹쳐 끼움", x: 430, y: 334, r: 34 },
            { id: "heap", name: "콘크리트를 한쪽에 몰아 타설해 편심이 생김", x: 150, y: 52, r: 40 },
          ],
        },
        { kind: "number", label: "(2) 수평연결재 간격", answer: 2, abs: 0, unit: "m 이내" },
        { kind: "number", label: "(3) 이음 볼트 수", answer: 4, abs: 0, unit: "개 이상" },
        { kind: "text", label: "(4) 재해 형태", accept: ["붕괴", "무너짐", "붕괴(무너짐)", "무너짐(붕괴)", "거푸집 붕괴", "동바리 붕괴", "붕괴 도괴", "도괴"] },
      ],
      explanation:
        "두 번째 동바리는 파이프 서포트 3개를 이어 만들었고, 네 번째 동바리 밑에는 받침목을 3단으로 겹쳤으며, 콘크리트를 거푸집 왼쪽 끝에 한꺼번에 쏟아 편심이 생겼다. 파이프 서포트는 3개 이상 이어서 사용하지 않고, 이을 때는 4개 이상의 볼트 또는 전용철물을 쓰며, 높이 3.5 m를 초과하면 높이 2 m 이내마다 수평연결재를 2개 방향으로 만들고 변위를 막는다. 깔판·받침목은 부득이한 경우 외에는 2단 이상 끼우지 않는다. 콘크리트는 편심이 생기지 않게 골고루 분산 타설하고, 감시자를 두어 변형·침하를 확인한다. 예상 재해는 거푸집·동바리의 붕괴(무너짐)이다.",
      basis: "안전보건규칙 제332조의2 제1호 가목(3개 이상 이음 금지)·나목(4개 이상 볼트)·다목(3.5m 초과 2m 이내 2개 방향 수평연결재), 제332조 제8호(깔판·받침목 2단 이상 금지), 제334조 제2호(감시자)·제5호(편심 방지)",
    },
    {
      id: "cs-v04",
      part: "video",
      area: "양중기",
      points: 13,
      prompt:
        "장면은 타워크레인으로 철골 보 묶음을 인양해 옮기는 모습이다. 오른쪽 표시판은 지금 측정된 순간풍속이다. (1) 위험 요소 2곳을 찾아 누르시오. (2) 타워크레인을 사용하여 작업할 때 타워크레인마다 근로자와 조종 작업을 하는 사람 사이에 각각 두어야 하는 사람은 누구인가? (3) 이 장면에서 해야 할 조치 2가지를 쓰시오.",
      scene: {
        svg: towerCraneSvg,
        alt: "왼쪽에 타워크레인이 서 있고 긴 지브 끝쪽 트롤리에서 내려온 와이어로프에 철골 보 묶음이 매달려 왼쪽으로 옮겨지고 있다. 매달린 보 묶음 바로 아래 바닥에 작업자가 걷고 있고, 왼쪽에도 작업자가 한 명 있다. 오른쪽 표시판에는 순간풍속이 16 m/s로 표시되어 있다.",
        caption: "장면: 타워크레인 인양",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "under", name: "인양 중인 하물이 작업자의 머리 위로 통과함", x: 401, y: 262, r: 42 },
            { id: "wind", name: "순간풍속이 초당 15 m를 초과했는데 운전작업을 계속함", x: 562, y: 292, r: 42 },
          ],
        },
        { kind: "text", label: "(2) 두어야 할 사람", accept: ["신호수", "신호업무를 담당하는 사람", "신호업무 담당자", "신호 담당자", "신호자", "신호하는 사람"] },
        {
          kind: "list",
          label: "(3) 조치 (2가지)",
          count: 2,
          options: [
            ["운전작업 중지", "운전 중지", "작업 중지", "크레인 운전 중지", "타워크레인 운전작업 중지"],
            ["출입 통제", "근로자 출입 통제", "출입 금지", "출입금지", "하물 아래 출입 금지", "작업반경 내 출입 통제"],
            ["신호수 배치", "신호수를 배치", "신호업무 담당자 배치", "신호수 지정"],
          ],
        },
      ],
      explanation:
        "매달린 철골 보 묶음이 바닥 작업자의 머리 위를 지나가고 있고, 표시판의 순간풍속 16 m/s는 타워크레인 운전작업 중지 기준인 초당 15 m를 넘는다. 크레인 작업 때는 미리 근로자 출입을 통제해 인양 중인 하물이 작업자의 머리 위로 통과하지 않게 하고, 하물이 보이지 않으면 신호하는 사람 없이 어떤 동작도 하지 않는다. 타워크레인마다 근로자와 조종 작업자 사이에 신호업무를 담당하는 사람을 각각 둔다. 순간풍속이 초당 15 m를 초과하면 운전작업을, 초당 10 m를 초과하면 설치·수리·점검·해체 작업을 중지한다.",
      basis: "안전보건규칙 제146조 제1항 제4호(머리 위 통과 금지)·제5호(하물 미확인 시 동작 금지)·제3항(타워크레인마다 신호업무 담당자), 제37조 제2항(15m/s 초과 운전 중지, 10m/s 초과 설치 등 중지)",
    },
    {
      id: "cs-v05",
      part: "video",
      area: "철골 작업",
      points: 12,
      prompt:
        "장면은 철골 기둥 사이에 보를 설치하는 철골 조립 작업이다. 보 양 끝 접합부의 볼트 상태를 비교해 보시오. (1) 위험 요소 2곳을 찾아 누르시오. (2) 근로자가 수직방향으로 이동하는 철골부재에 설치하는 고정된 승강로의 답단 간격은 몇 cm 이내인가? (3) 수평방향 철골과 수직방향 철골이 연결되는 부분에 연결작업을 위하여 설치하는 것은 무엇인가?",
      scene: {
        svg: steelSvg,
        alt: "두 철골 기둥 사이에 보가 걸쳐 있고 위쪽 크레인 훅에서 걸이로프 두 줄이 내려와 있다. 보 왼쪽 접합판의 볼트 구멍은 채워져 있고 오른쪽 접합판의 구멍은 비어 있다. 보 위에서 안전대를 구명줄에 건 작업자가 오른쪽 걸이로프를 풀어 들고 있고, 왼쪽 기둥에는 다른 작업자가 기둥을 손으로 잡고 오르고 있다.",
        caption: "장면: 철골 보 조립",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "bolt", name: "접합부 볼트를 체결하기 전에 걸이로프를 분리함", x: 452, y: 100, r: 42 },
            { id: "climb", name: "고정된 승강로 없이 철골 기둥을 타고 오름", x: 108, y: 246, r: 42 },
          ],
        },
        { kind: "number", label: "(2) 답단 간격", answer: 30, abs: 0, unit: "cm 이내" },
        { kind: "text", label: "(3) 설치할 것", accept: ["작업발판", "작업발판 등", "작업 발판"] },
      ],
      explanation:
        "보 오른쪽 접합부는 볼트 구멍이 비어 있는데 작업자가 걸이로프를 이미 풀었고, 다른 작업자는 승강 설비 없이 기둥을 손으로 잡고 오르고 있다. 철골을 조립할 때는 접합부가 충분히 지지되도록 볼트를 체결하거나 그 이상의 견고한 구조가 되기 전에 들어 올린 철골을 걸이로프에서 분리하지 않는다. 수직방향으로 이동하는 철골부재에는 답단 간격 30 cm 이내의 고정된 승강로를 설치하고, 수평·수직 철골의 연결 부분에는 작업발판 등을 설치한다. 주요 이동통로에는 고정된 가설통로를 두거나 안전대 부착설비를 갖추며, 풍속 10 m/s 이상이면 작업을 중지한다.",
      basis: "안전보건규칙 제380조(볼트 체결 전 걸이로프 분리 금지), 제381조(답단 30cm 이내 고정 승강로, 연결부 작업발판), 제382조(가설통로·안전대 부착설비), 제383조 제1호(10m/s)",
    },
    {
      id: "cs-v06",
      part: "video",
      area: "차량계 건설기계",
      points: 12,
      prompt:
        "장면은 굴착기가 작업 위치를 옮기기 위해 화살표 방향으로 후진하는 모습이다. (1) 위험 요소 2곳을 찾아 누르시오. (2) 굴착기가 근로자의 작업장소로 후진하여 접근할 우려가 있을 때 배치하여 굴착기를 유도하게 하는 사람은 누구인가? (3) 굴착기를 운전하는 사람이 좌우 및 후방을 확인할 수 있도록 굴착기에 갖춰야 하는 장치 2가지를 쓰시오.",
      scene: {
        svg: excavatorSvg,
        alt: "가운데에 굴착기가 있고 바닥의 화살표는 왼쪽을 가리킨다. 붐과 암이 오른쪽 위로 뻗어 있고 그 끝 버킷 안에 안전모를 쓴 사람이 서 있다. 굴착기 왼쪽 뒤편 바닥에는 다른 작업자가 굴착기 쪽을 보지 않고 서류를 들여다보고 있다. 오른쪽에는 흙더미가 있다.",
        caption: "장면: 굴착기 후진",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "bucket", name: "승차석이 아닌 버킷에 근로자가 탑승함", x: 538, y: 172, r: 42 },
            { id: "behind", name: "유도자 없이 후진하는 굴착기 뒤쪽에 근로자가 있음", x: 140, y: 300, r: 42 },
          ],
        },
        { kind: "text", label: "(2) 배치할 사람", accept: ["유도자", "유도하는 사람", "유도원"] },
        {
          kind: "list",
          label: "(3) 확인 장치 (2가지)",
          count: 2,
          options: [
            ["후사경", "백미러", "사이드미러"],
            ["후방영상표시장치", "후방 영상표시장치", "후방카메라", "후방 카메라", "후방영상장치", "후방 영상장치"],
          ],
        },
      ],
      explanation:
        "버킷 안에 사람이 타고 있고, 굴착기가 후진하는 방향에 근로자가 서류만 보며 서 있는데 유도자가 없다. 차량계 건설기계는 승차석이 아닌 위치에 근로자를 탑승시키지 않는다. 운전 중인 기계에 접촉될 위험이 있는 장소에는 근로자를 출입시키지 않고, 굴착기 등이 작업장소로 후진해 접근하거나 굴러떨어질 우려가 있으면 유도자를 배치해 유도하게 하며 운전자는 그 유도에 따른다. 굴착기에는 후사경과 후방영상표시장치 등을 갖추고 작업 전 부착상태와 작동 여부를 확인하며, 운전자는 좌석안전띠를 착용한다.",
      basis: "안전보건규칙 제202조(승차석 외 탑승 금지), 제200조 제1항·제2항(접촉 위험 장소 출입 금지·유도자), 제344조 제1항·제2항(굴착기계등 후진 시 유도자), 제221조의2 제1항·제2항(후사경·후방영상표시장치), 제221조의3(좌석안전띠)",
    },
    {
      id: "cs-v07",
      part: "video",
      area: "터널 작업",
      points: 12,
      prompt:
        "장면은 인화성 가스가 발생할 위험이 있는 터널 굴착 현장이다. 오른쪽 벽에 설치한 장치의 빨간 등이 켜져 있고, 터널 안은 분진으로 뿌옇다. (1) 측정 결과 인화성 가스가 있어 폭발·화재 위험이 있을 때, 인화성 가스 농도의 이상 상승을 조기에 파악하기 위하여 설치하는 장치는? (2) 그 장치에 대하여 당일 작업 시작 전에 점검해야 할 사항 3가지를 쓰시오. (3) 터널 내부의 시계가 배기가스나 분진 등으로 현저하게 제한될 때 시계를 유지하기 위한 조치 2가지를 쓰시오.",
      scene: {
        svg: tunnelSvg,
        alt: "말굽 모양 터널 단면. 벽을 따라 강아치 지보공이 세워져 있고 바깥 암반에는 록볼트가 박혀 있다. 작업자 두 명 중 한 명은 천공 장비를 잡고 있다. 오른쪽 벽의 상자 모양 장치에서 빨간 등이 켜져 있고, 터널 안에는 회색 분진이 떠 있다.",
        caption: "장면: 터널 굴착 현장",
      },
      blanks: [
        { kind: "text", label: "(1) 설치 장치", accept: ["자동경보장치", "자동 경보장치", "가스 자동경보장치", "인화성 가스 자동경보장치"] },
        {
          kind: "list",
          label: "(2) 작업 시작 전 점검사항 (3가지)",
          count: 3,
          options: [
            ["계기의 이상 유무", "계기 이상 유무", "계기", "계기의 이상"],
            ["검지부의 이상 유무", "검지부 이상 유무", "검지부", "검지부의 이상"],
            ["경보장치의 작동상태", "경보장치 작동상태", "경보장치", "경보장치의 작동 상태", "작동상태"],
          ],
        },
        {
          kind: "list",
          label: "(3) 시계 유지 조치 (2가지)",
          count: 2,
          options: [
            ["환기", "환기를 한다", "환기 실시", "환기설비 가동"],
            ["물 뿌리기", "물을 뿌린다", "살수", "물뿌리기", "살수 실시"],
          ],
        },
      ],
      explanation:
        "인화성 가스가 발생할 위험이 있는 터널공사는 농도 측정 담당자를 지명해 작업 시작 전에 가스 농도를 측정한다. 측정 결과 인화성 가스가 있어 폭발·화재 위험이 있으면 농도의 이상 상승을 조기에 알 수 있도록 자동경보장치를 설치하고, 당일 작업 시작 전에 계기의 이상 유무, 검지부의 이상 유무, 경보장치의 작동상태를 점검해 이상이 있으면 즉시 보수한다. 배기가스·분진으로 시계가 현저히 제한되면 환기를 하거나 물을 뿌린다. 낙반·출수 등 급박한 위험이 있으면 즉시 작업을 중지하고 대피시키며, 이를 알릴 비상벨 등 통신설비를 둔다.",
      basis: "안전보건규칙 제350조 제1항(담당자 지명·측정)·제2항(자동경보장치)·제4항 제1호~제3호(계기·검지부·경보장치 작동상태), 제353조(환기·물 뿌리기), 제360조 제1항·제2항(작업 중지·대피, 비상벨)",
    },
    {
      id: "cs-v08",
      part: "video",
      area: "거푸집·동바리",
      points: 12,
      prompt:
        "장면은 고층 건물 외벽에서 갱 폼(gang form)을 위층으로 옮기는 작업이다. 오른쪽 갱 폼은 크레인 훅에 매달려 올라가고 있고, 왼쪽 갱 폼은 아직 크레인에 걸지 않은 채 벽에 붙어 있다. (1) 위험 요소 2곳을 찾아 누르시오. (2) 갱 폼·슬립 폼·클라이밍 폼처럼 거푸집의 설치·해체, 철근 조립, 콘크리트 타설 등을 위하여 거푸집을 작업발판과 일체로 제작하여 사용하는 거푸집을 무엇이라 하는가? (3) 갱 폼의 조립·이동·양중·해체 작업 시 준수사항을 2가지 쓰시오.",
      scene: {
        svg: gangformSvg,
        alt: "건물 외벽 입면. 왼쪽에는 격자 무늬 거푸집 판넬과 그 아래 난간이 달린 작업 케이지가 벽에 붙어 있고, 케이지 발판 위 작업자가 판넬 아래쪽 볼트에 공구를 대고 있다. 발판 위에는 볼트 하나가 놓여 있다. 오른쪽에는 같은 구조의 갱 폼이 크레인 훅에 매달려 위쪽 화살표 방향으로 올라가고 있고, 그 케이지 안에 작업자가 서 있다.",
        caption: "장면: 갱 폼 인양",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "cage", name: "작업발판용 케이지에 근로자가 탄 상태로 갱 폼을 인양함", x: 470, y: 236, r: 42 },
            { id: "bolt", name: "인양장비에 매달기 전에 지지·고정철물을 해체함", x: 212, y: 262, r: 40 },
          ],
        },
        { kind: "text", label: "(2) 거푸집 이름", accept: ["작업발판 일체형 거푸집", "작업발판일체형거푸집", "작업발판 일체형", "작업발판 일체형 거푸집(갱폼 등)"] },
        {
          kind: "list",
          label: "(3) 준수사항 (2가지)",
          count: 2,
          options: [
            ["작업절차 주지", "작업범위 및 작업절차 주지", "조립등의 범위 및 작업절차를 근로자에게 주지", "작업절차를 근로자에게 주지", "작업 범위와 절차 주지"],
            ["이동통로 설치", "작업발판으로 출입할 수 있는 이동통로 설치", "구조물 내부에서 출입하는 이동통로 설치", "출입 이동통로 설치"],
            ["고정철물 수시점검", "지지 또는 고정철물 수시점검", "고정철물 이상 시 교체", "고정철물 점검 및 교체", "지지철물 수시점검"],
            ["인양장비에 매단 후 해체", "인양장비에 매단 후 작업", "매달기 전 고정철물 해체 금지", "인양장비에 매단 후 조립 해체"],
            ["케이지 탑승 인양 금지", "근로자 탑승 상태 인양 금지", "케이지에 근로자가 탑승한 상태에서 인양 금지", "탑승 상태로 인양 금지"],
          ],
        },
      ],
      explanation:
        "오른쪽 갱 폼은 작업발판용 케이지에 근로자가 탄 채로 인양되고 있고, 왼쪽에서는 크레인에 매달기 전에 판넬을 벽에 고정한 볼트를 풀고 있다. 갱 폼은 작업발판 일체형 거푸집의 하나이다. 갱 폼의 조립·이동·양중·해체 작업 때는 작업 범위와 절차를 미리 근로자에게 알리고, 구조물 내부에서 작업발판으로 안전하게 드나드는 이동통로를 설치하며, 지지·고정철물을 수시로 점검해 이상이 있으면 교체한다. 조립·해체는 갱 폼을 인양장비에 매단 후에 하고 그 전에 지지·고정철물을 먼저 풀지 않으며, 케이지에 근로자가 탄 상태로 인양하지 않는다.",
      basis: "안전보건규칙 제331조의3 제1항(작업발판 일체형 거푸집: 갱 폼·슬립 폼·클라이밍 폼 등), 제2항 제1호(작업절차 주지)·제2호(이동통로)·제3호(고정철물 수시점검·교체)·제4호(인양장비에 매단 후 작업, 매달기 전 고정철물 해체 금지)·제5호(케이지 탑승 인양 금지)",
    },
  ],
};
