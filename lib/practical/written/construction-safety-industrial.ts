import type { WrittenSet } from "../written-types";

/**
 * 건설안전산업기사 실기 답안 연습 (과목: 건설안전실무, 복합형: 필답형 60점 + 작업형 40점)
 * 근거: 산업안전보건기준에 관한 규칙 [시행 2026. 3. 2.] 법령 원문
 * (reports/practical-video-sources-20261204/law/산업안전보건기준에관한규칙_20260302.txt).
 * 재해 통계 계산은 표준 정의(도수율·강도율·종합재해지수·환산강도율)를 쓴다.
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
const WALL = "#f1f5f9";

const limb = (a: P, b: P, color: string, width: number) =>
  `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

/** 작업자 한 명. (x, y)는 발 위치, 팔·다리 끝점은 발 기준 좌표(키 약 105) */
function person(o: {
  x: number;
  y: number;
  s?: number;
  helmet?: boolean;
  harness?: boolean;
  shield?: boolean;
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
      (o.lanyard ? `<path d="M12 -48 Q ${(12 + o.lanyard[0]) / 2} ${Math.max(-48, o.lanyard[1]) + 14} ${o.lanyard[0]} ${o.lanyard[1]}" stroke="${HELMET}" stroke-width="3" fill="none"/><circle cx="${o.lanyard[0]}" cy="${o.lanyard[1]}" r="3.5" fill="none" stroke="${NAVY}" stroke-width="2"/>` : "")
    : "";
  const arms = limb([-11, -76], lArm, BLUE, 7) + limb([11, -76], rArm, BLUE, 7) + hand(lArm) + hand(rArm);
  const head = `<circle cx="0" cy="-94" r="11" fill="${SKIN}" stroke="${NAVY}" stroke-width="2"/>`;
  const top = o.helmet
    ? `<path d="M-12 -97 A12 12 0 0 1 12 -97 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><rect x="-16" y="-99" width="32" height="5" rx="2" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>`
    : `<path d="M-11.5 -95 A11.5 11.5 0 0 1 11.5 -95 Q0 -100 -11.5 -95 Z" fill="${NAVY}"/>`;
  const shield = o.shield ? `<rect x="4" y="-104" width="12" height="22" rx="3" fill="${NAVY}" stroke="${NAVY}" stroke-width="1.5"/><rect x="9" y="-98" width="5" height="6" rx="1" fill="${GRAY}"/>` : "";
  return `<g transform="translate(${o.x} ${o.y}) scale(${s})">${legs}${torso}${harness}${arms}${head}${top}${shield}</g>`;
}

const scene = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" font-family="Malgun Gothic, Noto Sans KR, sans-serif"><rect width="640" height="400" fill="#ffffff"/>${body}</svg>`;

const floor = (y = 370) =>
  `<rect x="0" y="${y}" width="640" height="${400 - y}" fill="${PALE}"/><line x1="0" y1="${y}" x2="640" y2="${y}" stroke="${NAVY}" stroke-width="2"/>`;

/* ---------- 작업형 장면 ---------- */

/** 슬레이트 지붕 (앞에서 내려다본 경사 지붕면) */
const roofSvg = scene(
  floor() +
    // 건물 벽과 창
    `<rect x="40" y="300" width="560" height="70" fill="${WALL}" stroke="${NAVY}" stroke-width="2"/>` +
    [80, 190, 410, 520].map((x) => `<rect x="${x}" y="318" width="52" height="32" rx="3" fill="${LIGHT}" stroke="${GRAY}" stroke-width="1.5"/>`).join("") +
    // 지붕면과 골 모양 슬레이트
    `<path d="M40 300 L600 300 L556 110 L84 110 Z" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    Array.from({ length: 27 }, (_, k) => {
      const xb = 40 + (k + 1) * 20;
      const xt = 84 + ((k + 1) * 20 * 472) / 560;
      return `<line x1="${xt.toFixed(1)}" y1="113" x2="${xb}" y2="298" stroke="${GRAY}" stroke-width="1.5"/>`;
    }).join("") +
    `<rect x="80" y="103" width="480" height="9" rx="3" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 지붕면 가운데의 밝은 판
    `<path d="M300 230 L384 230 L376 164 L308 164 Z" fill="${LIGHT}" stroke="${BLUE}" stroke-width="2.5"/>` +
    `<path d="M320 216 L334 180 M340 216 L354 180" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>` +
    // 처마 홈통
    `<rect x="36" y="300" width="568" height="7" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 왼쪽 작업자: 슬레이트 위를 걸어감 (발밑 균열)
    `<path d="M168 246 L178 240 L174 234 L186 228" stroke="${NAVY}" stroke-width="1.8" fill="none"/>` +
    person({ x: 190, y: 240, s: 0.9, helmet: true, lLeg: [-14, 0], rLeg: [12, -3], lArm: [-20, -48], rArm: [22, -56] }) +
    `<rect x="203" y="174" width="34" height="12" rx="3" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 오른쪽 작업자: 처마 끝에서 홈통 손질
    person({ x: 514, y: 296, s: 0.95, helmet: true, rArm: [28, -16], lArm: [-14, -40] }),
);

/** 가설 계단 단면: 디딤판 i(1~10)의 윗면 y = 370 - 20i, x = 110 + 31(i-1) ~ 110 + 31i */
const tread = (i: number) => ({ x1: 110 + 31 * (i - 1), x2: 110 + 31 * i, y: 370 - 20 * i });
const stairSvg = scene(
  `<rect x="0" y="22" width="640" height="18" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    floor() +
    // 위층 슬래브와 기둥, 위층 안전난간
    `<rect x="420" y="170" width="220" height="18" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="590" y="188" width="22" height="182" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    [440, 535, 630].map((x) => `<line x1="${x}" y1="170" x2="${x}" y2="98" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>`).join("") +
    `<line x1="440" y1="98" x2="630" y2="98" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/><line x1="440" y1="134" x2="630" y2="134" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>` +
    // 계단 몸체
    `<path d="M110 370 ${Array.from({ length: 10 }, (_, k) => `V${370 - 20 * (k + 1)} H${110 + 31 * (k + 1)}`).join(" ")} L420 190 L150 370 Z" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    // 아래쪽 계단 난간 (위쪽 구간은 비어 있음)
    [1, 4, 7].map((i) => { const t = tread(i); const x = t.x1 + 15; return `<line x1="${x}" y1="${t.y}" x2="${x}" y2="${t.y - 72}" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>`; }).join("") +
    `<line x1="125" y1="278" x2="311" y2="158" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/><line x1="125" y1="314" x2="311" y2="194" stroke="${BLUE}" stroke-width="4" stroke-linecap="round"/>` +
    // 천장에 매단 덕트
    `<line x1="258" y1="40" x2="258" y2="118" stroke="${NAVY}" stroke-width="2"/><line x1="312" y1="40" x2="312" y2="118" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="244" y="118" width="82" height="27" rx="4" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 아래 디딤판에 쌓아 둔 자재
    `<rect x="144" y="303" width="26" height="27" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="2"/><rect x="148" y="287" width="20" height="16" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="2"/>` +
    [118, 128, 138].map((x) => `<circle cx="${x}" cy="344" r="5" fill="${PALE}" stroke="${NAVY}" stroke-width="1.5"/>`).join("") +
    // 계단을 오르는 작업자
    person({ x: 220, y: 290, s: 1.1, helmet: true, lLeg: [-7, 0], rLeg: [16, -18], lArm: [-18, -44], rArm: [20, -48] }),
);

/** 말비계 (A형 지주 두 개 위에 작업발판) */
function trestle(cx: number, brace: boolean) {
  const leg = (side: number) => limb([cx + side * 12, 252], [cx + side * 42, 364], NAVY, 6);
  return (
    leg(-1) +
    leg(1) +
    `<rect x="${cx - 22}" y="246" width="44" height="8" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="${cx - 52}" y="363" width="18" height="7" rx="2" fill="${NAVY}"/><rect x="${cx + 34}" y="363" width="18" height="7" rx="2" fill="${NAVY}"/>` +
    (brace ? limb([cx - 29, 316], [cx + 29, 316], NAVY, 4) : "")
  );
}
const trestleSvg = scene(
  `<rect x="0" y="20" width="640" height="20" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    floor() +
    trestle(210, true) +
    trestle(440, false) +
    // 작업발판
    `<rect x="122" y="236" width="400" height="10" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="2"/>` +
    // 발판 위 페인트통
    `<path d="M318 214 L346 214 L343 236 L321 236 Z" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><path d="M320 214 Q332 202 344 214" stroke="${NAVY}" stroke-width="1.5" fill="none"/>` +
    // 롤러 자루와 롤러
    `<line x1="164" y1="90" x2="176" y2="48" stroke="${NAVY}" stroke-width="3"/><rect x="160" y="40" width="34" height="10" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    // 발판 왼쪽 끝에 선 작업자
    person({ x: 148, y: 236, s: 1.05, helmet: true, rArm: [16, -138], lArm: [-18, -46] }),
);

/** 이동식비계 (바퀴 달린 틀비계 두 단) */
const towerSvg = scene(
  `<rect x="430" y="10" width="210" height="360" fill="${WALL}" stroke="${PALE}" stroke-width="2"/>` +
    [60, 200].map((y) => `<rect x="490" y="${y}" width="90" height="70" rx="4" fill="${LIGHT}" stroke="${GRAY}" stroke-width="1.5"/>`).join("") +
    floor() +
    // 기둥·수평재·가새
    [270, 370].map((x) => `<line x1="${x}" y1="190" x2="${x}" y2="348" stroke="${NAVY}" stroke-width="6" stroke-linecap="round"/>`).join("") +
    [348, 270, 190].map((y) => `<line x1="270" y1="${y}" x2="370" y2="${y}" stroke="${NAVY}" stroke-width="4"/>`).join("") +
    `<path d="M270 348 L370 270 M270 270 L370 190" stroke="${GRAY}" stroke-width="3"/>` +
    // 작업발판 두 단
    `<rect x="262" y="263" width="116" height="8" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="262" y="183" width="116" height="8" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 바퀴
    [[270, 282], [370, 358]].map(([px, wx]) => `<path d="M${px} 348 L${wx} 350" stroke="${NAVY}" stroke-width="4"/><circle cx="${wx}" cy="359" r="10" fill="${NAVY}"/><circle cx="${wx}" cy="359" r="3.5" fill="${GRAY}"/>`).join("") +
    // 맨 위 발판 위의 접이식 사다리
    limb([332, 183], [344, 140], NAVY, 4) +
    limb([362, 183], [350, 140], NAVY, 4) +
    `<line x1="336" y1="168" x2="358" y2="168" stroke="${NAVY}" stroke-width="3"/><line x1="340" y1="154" x2="354" y2="154" stroke="${NAVY}" stroke-width="3"/>` +
    `<rect x="338" y="135" width="18" height="6" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 붓을 든 작업자
    `<line x1="414" y1="70" x2="428" y2="62" stroke="${NAVY}" stroke-width="3"/>` +
    person({ x: 347, y: 135, s: 0.95, helmet: true, rArm: [70, -68], lArm: [-16, -44] }),
);

/** 작업의자형 달비계 (건물 단면) */
const chairSvg = scene(
  // 건물 내부와 옥상 슬래브, 파라펫, 외벽
  `<rect x="0" y="90" width="336" height="280" fill="${WALL}"/>` +
    [180, 275].map((y) => `<line x1="0" y1="${y}" x2="336" y2="${y}" stroke="${GRAY}" stroke-width="3"/>`).join("") +
    `<rect x="0" y="70" width="360" height="20" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="336" y="44" width="24" height="26" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="336" y="90" width="24" height="280" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    floor() +
    // 옥상 고정점
    `<rect x="180" y="65" width="22" height="5" rx="1" fill="${NAVY}"/><circle cx="191" cy="58" r="7" fill="none" stroke="${NAVY}" stroke-width="3"/>` +
    // 작업용 섬유로프(남색)와 구명줄(파랑)
    `<path d="M196 56 L358 42 L422 148" stroke="${NAVY}" stroke-width="3.5" fill="none"/>` +
    `<path d="M197 61 L361 47 L374 370" stroke="${BLUE}" stroke-width="3" fill="none"/>` +
    // 작업대와 매단 줄
    `<circle cx="422" cy="150" r="4" fill="none" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M420 153 L382 250 M424 153 L442 250" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="378" y="248" width="66" height="9" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="2"/>` +
    // 앉아서 벽을 칠하는 작업자 (안전대 착용, 죔줄을 구명줄에 체결)
    limb([416, 246], [386, 252], NAVY, 8) +
    limb([386, 252], [378, 288], NAVY, 8) +
    `<ellipse cx="374" cy="290" rx="6.5" ry="3.5" fill="${NAVY}"/>` +
    `<rect x="405" y="198" width="24" height="48" rx="8" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M411 199 L411 236 M423 199 L423 236" stroke="${HELMET}" stroke-width="4"/><rect x="403" y="230" width="28" height="7" rx="2" fill="${HELMET}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<path d="M405 234 Q388 232 369 222" stroke="${HELMET}" stroke-width="3" fill="none"/><rect x="363" y="216" width="11" height="12" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>` +
    limb([410, 206], [380, 196], BLUE, 7) +
    `<line x1="380" y1="196" x2="366" y2="182" stroke="${NAVY}" stroke-width="3"/><rect x="361" y="166" width="10" height="30" rx="3" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<circle cx="380" cy="196" r="4.8" fill="${SKIN}" stroke="${NAVY}" stroke-width="1.5"/>` +
    `<circle cx="417" cy="186" r="11" fill="${SKIN}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M405 183 A12 12 0 0 1 429 183 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><rect x="401" y="181" width="32" height="5" rx="2" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>` +
    // 작업대에 매단 페인트통
    `<line x1="436" y1="257" x2="436" y2="272" stroke="${NAVY}" stroke-width="2"/><path d="M426 272 L446 272 L444 292 L428 292 Z" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>`,
);

/** 고소작업대(시저형)로 이동하는 장면 */
const liftSvg = scene(
  `<rect x="0" y="0" width="640" height="30" fill="${PALE}"/><line x1="0" y1="30" x2="640" y2="30" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="60" y="40" width="520" height="12" rx="6" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    [120, 300, 480].map((x) => `<line x1="${x}" y1="30" x2="${x}" y2="40" stroke="${NAVY}" stroke-width="2"/>`).join("") +
    floor() +
    // 하부 차체와 바퀴
    `<rect x="190" y="322" width="140" height="26" rx="4" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    [212, 308].map((x) => `<circle cx="${x}" cy="356" r="13" fill="${NAVY}"/><circle cx="${x}" cy="356" r="4" fill="${GRAY}"/>`).join("") +
    // 시저 팔
    [[322, 272], [272, 222], [222, 174]].map(([a, b]) => `<path d="M205 ${a} L315 ${b} M315 ${a} L205 ${b}" stroke="${HELMET}" stroke-width="7" stroke-linecap="round"/><circle cx="260" cy="${(a + b) / 2}" r="4" fill="${NAVY}"/>`).join("") +
    // 작업대와 난간
    `<rect x="180" y="160" width="160" height="14" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    [184, 260, 336].map((x) => `<line x1="${x}" y1="160" x2="${x}" y2="112" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`).join("") +
    `<line x1="184" y1="112" x2="336" y2="112" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/><line x1="184" y1="136" x2="336" y2="136" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>` +
    // 작업대 위 작업자
    person({ x: 236, y: 160, s: 0.95, helmet: true, harness: true, lanyard: [26, -26], rArm: [26, -70], lArm: [-14, -44] }) +
    // 이동 방향
    [326, 340].map((y) => `<path d="M140 ${y} L172 ${y}" stroke="${NAVY}" stroke-width="2.5"/><path d="M178 ${y} L168 ${y - 6} L168 ${y + 6} Z" fill="${NAVY}"/>`).join("") +
    // 앞쪽 바닥의 팔레트와 흩어진 자재
    `<rect x="418" y="356" width="76" height="14" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="2"/><rect x="428" y="336" width="56" height="20" rx="2" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<line x1="398" y1="366" x2="432" y2="358" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/><line x1="500" y1="366" x2="526" y2="362" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/>`,
);

/** 콘크리트 펌프카 타설 */
const pumpSvg = scene(
  // 지면
  `<rect x="0" y="344" width="640" height="56" fill="${PALE}"/><line x1="0" y1="344" x2="640" y2="344" stroke="${NAVY}" stroke-width="2"/>` +
    // 공사 중인 건물: 기둥과 슬래브
    `<rect x="440" y="196" width="200" height="14" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    [462, 600].map((x) => `<rect x="${x}" y="210" width="20" height="134" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>`).join("") +
    // 전봇대와 전선
    `<rect x="314" y="112" width="10" height="232" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/><rect x="296" y="108" width="46" height="6" rx="2" fill="${NAVY}"/>` +
    `<path d="M0 108 Q160 130 300 112 M0 122 Q160 144 338 114" stroke="${NAVY}" stroke-width="2" fill="none"/>` +
    // 차체·운전석·바퀴
    `<rect x="40" y="290" width="200" height="30" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M196 290 L196 252 L232 252 L250 274 L250 290 Z" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><rect x="206" y="260" width="22" height="14" rx="2" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>` +
    [70, 110, 220].map((x) => `<circle cx="${x}" cy="330" r="14" fill="${NAVY}"/><circle cx="${x}" cy="330" r="4.5" fill="${GRAY}"/>`).join("") +
    // 왼쪽 아웃트리거: 받침판 위
    `<path d="M40 300 L16 300 L16 336" stroke="${NAVY}" stroke-width="6" fill="none"/><rect x="2" y="336" width="28" height="8" fill="${NAVY}"/>` +
    // 오른쪽 아웃트리거: 받침 없이 무른 땅에 박힘
    `<path d="M240 300 L284 300 L284 356" stroke="${NAVY}" stroke-width="6" fill="none"/>` +
    `<path d="M262 344 Q284 364 306 344" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><path d="M254 350 L264 346 M304 346 L314 352 M280 368 L284 360" stroke="${NAVY}" stroke-width="1.8"/>` +
    // 선회대와 붐
    `<rect x="100" y="270" width="54" height="22" rx="4" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    limb([130, 274], [276, 64], HELMET, 11) +
    limb([276, 64], [470, 54], HELMET, 9) +
    `<circle cx="276" cy="64" r="7" fill="${NAVY}"/>` +
    // 끝단 호스와 호스를 잡은 작업자
    `<path d="M470 54 Q486 100 472 140" stroke="${NAVY}" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    person({ x: 470, y: 196, s: 0.95, helmet: true, lArm: [-6, -60], rArm: [8, -62], lLeg: [-12, 0], rLeg: [10, 0] }) +
    // 슬래브 위에 부은 콘크리트
    `<path d="M520 196 Q540 184 570 188 Q596 182 620 196 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>`,
);

/** 위층 용접 작업 (건물 단면) */
const weldSvg = scene(
  `<rect x="0" y="20" width="640" height="16" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    floor() +
    // 위층 바닥 슬래브와 개구부
    `<rect x="0" y="196" width="300" height="16" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="364" y="196" width="276" height="16" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    // 철골 기둥(H형강)
    `<rect x="236" y="36" width="18" height="160" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/><line x1="245" y1="36" x2="245" y2="196" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 아래층 기둥
    `<rect x="560" y="212" width="22" height="158" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    // 용접기와 케이블
    `<rect x="40" y="160" width="48" height="36" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><circle cx="54" cy="176" r="5" fill="${NAVY}"/>` +
    `<path d="M88 186 Q140 196 196 150" stroke="${NAVY}" stroke-width="2.5" fill="none"/>` +
    // 용접하는 작업자 (보안면 착용)
    person({ x: 190, y: 196, s: 1.0, helmet: false, shield: true, rArm: [42, -60], lArm: [34, -52] }) +
    `<line x1="232" y1="136" x2="240" y2="140" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>` +
    // 불꽃과 튀는 불티
    `<circle cx="244" cy="141" r="6" fill="${HELMET}"/><circle cx="244" cy="141" r="3" fill="#ffffff"/>` +
    [[262, 136, 272, 130], [262, 148, 274, 152], [256, 158, 262, 168]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${RED}" stroke-width="2.5" stroke-linecap="round"/>`).join("") +
    [[282, 160], [298, 176], [312, 192], [322, 214], [328, 240], [334, 268], [338, 296]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 2.6 : 3.2}" fill="${i % 2 ? HELMET : RED}"/>`).join("") +
    // 아래층에 쌓아 둔 단열재
    [370, 352, 334].map((y, i) => `<rect x="${304 + i * 6}" y="${y - 18}" width="${110 - i * 12}" height="18" rx="2" fill="#fef3c7" stroke="${NAVY}" stroke-width="2"/>`).join("") +
    `<path d="M318 361 L398 361 M324 343 L392 343" stroke="${GRAY}" stroke-width="1.5"/>` +
    // 아래층 종이상자
    `<rect x="440" y="334" width="44" height="36" rx="2" fill="${WOOD}" stroke="${NAVY}" stroke-width="2"/><line x1="440" y1="346" x2="484" y2="346" stroke="${NAVY}" stroke-width="1.5"/>`,
);

export const constructionSafetyIndustrialSet: WrittenSet = {
  slug: "건설안전산업기사",
  subject: "건설안전실무",
  timeLimitSeconds: 6600,
  parts: [
    { id: "written", name: "필답형", seconds: 3600, points: 60 },
    { id: "video", name: "작업형", seconds: 3000, points: 40 },
  ],
  items: [
    /* ===================== 필답형 ===================== */
    {
      id: "ci-w01",
      part: "written",
      area: "가설통로",
      points: 5,
      prompt:
        "가설통로를 설치할 때의 준수사항이다. (1) 경사는 몇 도 이하로 하는가? (계단을 설치하거나 높이 2 m 미만으로 튼튼한 손잡이를 설치한 경우 제외) (2) 경사가 몇 도를 초과하면 미끄러지지 않는 구조로 하는가? (3) 수직갱에 가설된 통로의 길이가 15 m 이상이면 몇 m 이내마다 계단참을 설치하는가? (4) 건설공사에 사용하는 높이 8 m 이상인 비계다리에는 몇 m 이내마다 계단참을 설치하는가? (5) 추락할 위험이 있는 장소에 설치해야 하는 것은?",
      blanks: [
        { kind: "number", label: "(1) 경사 한도", answer: 30, abs: 0, unit: "도 이하" },
        { kind: "number", label: "(2) 미끄럼 방지 구조 기준 경사", answer: 15, abs: 0, unit: "도 초과" },
        { kind: "number", label: "(3) 수직갱 통로 계단참 간격", answer: 10, abs: 0, unit: "m 이내" },
        { kind: "number", label: "(4) 비계다리 계단참 간격", answer: 7, abs: 0, unit: "m 이내" },
        { kind: "text", label: "(5) 추락 위험 장소 설치물", accept: ["안전난간", "안전 난간"] },
      ],
      explanation:
        "가설통로는 견고한 구조로 하고 경사는 30도 이하로 한다. 계단을 설치하거나 높이 2 m 미만의 가설통로에 튼튼한 손잡이를 단 경우는 예외이다. 경사가 15도를 초과하면 미끄러지지 않는 구조로 하고, 추락할 위험이 있는 장소에는 안전난간을 설치하되 작업상 부득이하면 필요한 부분만 임시로 해체할 수 있다. 수직갱에 가설된 통로는 길이 15 m 이상이면 10 m 이내마다, 건설공사에 쓰는 높이 8 m 이상의 비계다리는 7 m 이내마다 계단참을 설치한다. 15 m·10 m(수직갱)와 8 m·7 m(비계다리)를 짝지어 외운다.",
      basis: "안전보건규칙 제23조 제1호~제6호(견고, 경사 30도 이하·예외, 15도 초과 미끄럼 방지, 안전난간, 수직갱 15m 이상 10m 이내 계단참, 비계다리 8m 이상 7m 이내 계단참)",
    },
    {
      id: "ci-w02",
      part: "written",
      area: "가설통로",
      points: 5,
      prompt:
        "작업장에 계단을 설치할 때의 기준이다. (1) 계단 및 계단참은 매제곱미터당 몇 kg 이상의 하중에 견딜 수 있는 강도로 하는가? (2) 그 안전율은 얼마 이상인가? (3) 계단의 폭은 몇 m 이상인가? (급유용·보수용·비상용·나선형 계단 등 예외 제외) (4) 높이가 3 m를 초과하는 계단에는 높이 몇 m 이내마다 계단참을 설치하는가? (5) 그 계단참의 진행방향 길이는 몇 m 이상인가?",
      blanks: [
        { kind: "number", label: "(1) 견뎌야 하는 하중", answer: 500, abs: 0, unit: "kg/m² 이상" },
        { kind: "number", label: "(2) 안전율", answer: 4, abs: 0, unit: "이상" },
        { kind: "number", label: "(3) 계단 폭", answer: 1, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(4) 계단참 설치 간격", answer: 3, abs: 0, unit: "m 이내" },
        { kind: "number", label: "(5) 계단참 길이", answer: 1.2, abs: 0, unit: "m 이상" },
      ],
      explanation:
        "계단 및 계단참은 매제곱미터당 500 kg 이상의 하중에 견디는 강도로 설치하고, 안전율(재료의 파괴응력도와 허용응력도의 비율)은 4 이상으로 한다. 계단 폭은 1 m 이상이며, 급유용·보수용·비상용 계단, 나선형 계단, 높이 1 m 미만의 이동식 계단은 예외이다. 높이 3 m를 초과하는 계단에는 높이 3 m 이내마다 진행방향으로 길이 1.2 m 이상의 계단참을 둔다. 계단에는 손잡이 외의 물건을 설치하거나 쌓아 두지 않고, 바닥면에서 높이 2 m 이내의 공간에 장애물이 없게 하며, 높이 1 m 이상인 계단의 개방된 측면에는 안전난간을 설치한다.",
      basis: "안전보건규칙 제26조 제1항(500kg/m², 안전율 4), 제27조 제1항(폭 1m·예외)·제2항(물건 적치 금지), 제28조(3m 초과 시 3m 이내마다 1.2m 이상 계단참), 제29조(2m 이내 장애물 금지), 제30조(1m 이상 개방 측면 안전난간)",
    },
    {
      id: "ci-w03",
      part: "written",
      area: "비계",
      points: 5,
      prompt:
        "비계의 조립·해체와 점검에 관한 기준이다. (1) 관리감독자의 지휘에 따라 조립·해체·변경 작업을 해야 하는 비계는 달비계 또는 높이 몇 m 이상의 비계인가? (2) 비계재료의 연결·해체작업을 할 때 설치하는 발판의 폭은 몇 cm 이상인가? (3) 재료·기구 또는 공구 등을 올리거나 내릴 때 근로자가 사용하게 하는 것 1가지를 쓰시오. (4) 비·눈 등 기상상태의 악화로 작업을 중지시킨 후 그 비계에서 작업을 시작하기 전에 점검할 사항 3가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 비계 높이 기준", answer: 5, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(2) 발판 폭", answer: 20, abs: 0, unit: "cm 이상" },
        { kind: "text", label: "(3) 올리거나 내릴 때 쓰는 것", accept: ["달줄", "달포대", "달줄 또는 달포대", "달줄 달포대"] },
        {
          kind: "list",
          label: "(4) 작업 시작 전 점검사항 (3가지)",
          count: 3,
          options: [
            ["발판 재료의 손상 여부 및 부착 또는 걸림 상태", "발판 재료의 손상 여부", "발판재료 손상", "발판 손상 여부", "발판의 부착 또는 걸림 상태"],
            ["해당 비계의 연결부 또는 접속부의 풀림 상태", "연결부 또는 접속부의 풀림 상태", "연결부 풀림", "접속부 풀림 상태"],
            ["연결 재료 및 연결 철물의 손상 또는 부식 상태", "연결 철물의 손상 또는 부식 상태", "연결철물 손상", "연결 철물 부식"],
            ["손잡이의 탈락 여부", "손잡이 탈락", "손잡이 탈락 여부"],
            ["기둥의 침하 변형 변위 또는 흔들림 상태", "기둥의 침하", "기둥 침하", "기둥의 변형 또는 흔들림 상태", "기둥 흔들림"],
            ["로프의 부착 상태 및 매단 장치의 흔들림 상태", "로프의 부착 상태", "로프 부착 상태", "매단 장치의 흔들림 상태"],
          ],
        },
      ],
      explanation:
        "달비계 또는 높이 5 m 이상의 비계를 조립·해체·변경할 때는 관리감독자의 지휘에 따라 작업하게 하고, 시기·범위·절차를 근로자에게 알리며, 작업구역에는 관계 근로자가 아닌 사람의 출입을 금지하고 게시한다. 비·눈 등으로 날씨가 몹시 나쁘면 작업을 중지시키고, 비계재료의 연결·해체 작업에는 폭 20 cm 이상의 발판을 설치하고 안전대를 사용하게 하며, 재료·공구를 올리고 내릴 때는 달줄이나 달포대를 쓰게 한다. 악천후로 작업을 중지시킨 후나 조립·해체·변경 후에는 발판 재료의 손상·걸림, 연결부·접속부의 풀림, 연결 재료·철물의 손상·부식, 손잡이 탈락, 기둥의 침하·변형·변위·흔들림, 로프의 부착 상태와 매단 장치의 흔들림을 점검한다.",
      basis: "안전보건규칙 제57조 제1항 각 호 외 부분(달비계·5m 이상)·제1호~제6호(지휘·주지·출입금지·악천후 중지·20cm 발판·달줄 달포대), 제58조 제1호~제6호(점검사항)",
    },
    {
      id: "ci-w04",
      part: "written",
      area: "비계",
      points: 5,
      prompt:
        "달비계에 관한 기준이다. (1) 곤돌라형 달비계에 사용할 수 없는 달기 체인은 길이가 제조된 때 길이의 몇 %를 초과한 것인가? (2) 링의 단면지름이 제조된 때 지름의 몇 %를 초과하여 감소한 것인가? (3) 곤돌라형 달비계의 작업발판 폭은 몇 cm 이상인가? (4) 작업의자형 달비계에 사용해서는 안 되는 작업용 섬유로프 또는 안전대의 섬유벨트 조건 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 달기 체인 늘어남", answer: 5, abs: 0, unit: "% 초과" },
        { kind: "number", label: "(2) 링 단면지름 감소", answer: 10, abs: 0, unit: "% 초과" },
        { kind: "number", label: "(3) 작업발판 폭", answer: 40, abs: 0, unit: "cm 이상" },
        {
          kind: "list",
          label: "(4) 사용 금지 조건 (2가지)",
          count: 2,
          options: [
            ["꼬임이 끊어진 것", "꼬임이 끊어짐", "꼬임 끊어짐"],
            ["심하게 손상되거나 부식된 것", "심하게 손상된 것", "심하게 부식된 것", "손상 부식"],
            ["2개 이상의 작업용 섬유로프 또는 섬유벨트를 연결한 것", "2개 이상을 연결한 것", "두 개 이상 연결한 것", "연결한 것"],
            ["작업높이보다 길이가 짧은 것", "작업 높이보다 짧은 것", "길이가 짧은 것"],
          ],
        },
      ],
      explanation:
        "곤돌라형 달비계에는 길이가 제조 시보다 5%를 초과해 늘어난 달기 체인, 링의 단면지름이 제조 시보다 10%를 초과해 감소한 달기 체인, 균열이 있거나 심하게 변형된 달기 체인을 쓰지 않는다. 작업발판은 폭 40 cm 이상으로 틈새 없이 하고, 구명줄을 설치해 근로자의 안전줄을 체결하게 한다. 작업의자형 달비계에는 꼬임이 끊어진 것, 심하게 손상되거나 부식된 것, 2개 이상의 작업용 섬유로프 또는 섬유벨트를 연결한 것, 작업높이보다 길이가 짧은 것을 사용하지 않는다. 달기 체인 기준(5%·10%)은 와이어로프의 지름 감소 기준(7%)과 구별한다.",
      basis: "안전보건규칙 제63조 제1항 제2호 가목(5%)·나목(10%)·다목, 제6호(작업발판 40cm), 제10호(구명줄·안전줄 체결), 제1호 다목(와이어로프 7%), 제63조 제2항 제9호 가목~라목(섬유로프·섬유벨트 사용 금지)",
    },
    {
      id: "ci-w05",
      part: "written",
      area: "낙하·비래 재해 예방",
      points: 5,
      prompt:
        "작업으로 인하여 물체가 떨어지거나 날아올 위험이 있는 경우의 조치이다. (1) 산업안전보건기준에 관한 규칙에 규정된 위험 방지 조치 3가지를 쓰시오. (2) 높이가 몇 m 이상인 장소로부터 물체를 투하할 때 적당한 투하설비를 설치하거나 감시인을 배치하는가? (3) 낙하물 방지망과 함께 한국산업표준의 성능기준에 적합한 것을 사용해야 하는 망의 이름을 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 위험 방지 조치 (3가지)",
          count: 3,
          options: [
            ["낙하물 방지망 설치", "낙하물 방지망", "낙하물방지망 설치"],
            ["수직보호망 설치", "수직보호망", "수직 보호망 설치"],
            ["방호선반 설치", "방호선반", "방호 선반 설치"],
            ["출입금지구역의 설정", "출입금지구역 설정", "출입금지구역", "출입 금지"],
            ["보호구의 착용", "보호구 착용", "안전모 착용"],
          ],
        },
        { kind: "number", label: "(2) 투하 높이 기준", answer: 3, abs: 0, unit: "m 이상" },
        { kind: "text", label: "(3) 성능기준 적합 망", accept: ["수직보호망", "수직 보호망"] },
      ],
      explanation:
        "작업으로 인해 물체가 떨어지거나 날아올 위험이 있으면 낙하물 방지망·수직보호망 또는 방호선반의 설치, 출입금지구역의 설정, 보호구의 착용 등 필요한 조치를 한다. 낙하물 방지망과 수직보호망은 한국산업표준의 성능기준에 적합한 것을 쓴다. 높이 3 m 이상인 장소에서 물체를 투하할 때는 적당한 투하설비를 설치하거나 감시인을 배치한다. 작업장 바닥·도로·통로 등에서 낙하물이 근로자에게 위험을 미칠 우려가 있으면 보호망을 설치하는 등 필요한 조치를 한다.",
      basis: "안전보건규칙 제14조 제1항(보호망), 제2항(낙하물 방지망·수직보호망·방호선반·출입금지구역·보호구, 한국산업표준 성능기준), 제15조(3m 이상 투하설비·감시인)",
    },
    {
      id: "ci-w06",
      part: "written",
      area: "양중기",
      points: 5,
      prompt:
        "건설용 리프트에 관한 기준이다. (1) 리프트의 운반구 이탈 등의 위험을 방지하기 위해 설치하는 방호장치 3가지를 쓰시오. (2) 순간풍속이 초당 몇 m를 초과하는 바람이 불어올 우려가 있을 때 건설용 리프트(지하 설치 제외)의 받침 수를 증가시키는 등 붕괴 방지 조치를 하는가? (3) 관계 근로자가 아닌 사람이 리프트를 임의로 조작하지 못하도록 조작반에 설치하는 것은? (4) 리프트의 설치·조립·수리·점검 또는 해체 작업을 할 때 선임하여 그 지휘하에 작업하게 하는 사람은?",
      blanks: [
        {
          kind: "list",
          label: "(1) 방호장치 (3가지)",
          count: 3,
          options: [
            ["권과방지장치", "권과 방지장치", "권과방지"],
            ["과부하방지장치", "과부하 방지장치", "과부하방지"],
            ["비상정지장치", "비상 정지장치", "비상정지"],
          ],
        },
        { kind: "number", label: "(2) 순간풍속 기준", answer: 35, abs: 0, unit: "m/s 초과" },
        { kind: "text", label: "(3) 조작반 설치물", accept: ["잠금장치", "잠금 장치"] },
        { kind: "text", label: "(4) 선임하는 사람", accept: ["작업을 지휘하는 사람", "작업지휘자", "작업 지휘자", "지휘자"] },
      ],
      explanation:
        "리프트에는 운반구 이탈 등의 위험을 막기 위해 권과방지장치, 과부하방지장치, 비상정지장치 등을 설치한다. 운반구 내부에만 탑승조작장치가 있는 리프트를 사람이 타지 않은 채 작동시키지 않고, 조작반에 잠금장치를 설치해 관계 근로자가 아닌 사람의 임의 조작을 막는다. 순간풍속이 초당 35 m를 초과하는 바람이 불어올 우려가 있으면 건설용 리프트(지하 설치 제외)의 받침 수를 늘리는 등 붕괴 방지 조치를 하고, 운반구를 주행로 위에 달아 올린 상태로 정지시켜 두지 않는다. 설치·조립·수리·점검·해체 작업은 작업을 지휘하는 사람을 선임해 그 지휘하에 하고, 작업구역 출입을 금지·표시하며, 악천후에는 작업을 중지시킨다.",
      basis: "안전보건규칙 제151조(권과방지장치·과부하방지장치·비상정지장치), 제152조 제1항·제2항(무인작동 제한·조작반 잠금장치), 제154조 제2항(순간풍속 35m 초과), 제155조(운반구 정지위치), 제156조 제1항 제1호~제3호(지휘자 선임·출입금지·악천후 중지)",
    },
    {
      id: "ci-w07",
      part: "written",
      area: "건설기계·장비",
      points: 5,
      prompt:
        "고소작업대에 관한 기준이다. (1) 작업대를 와이어로프 또는 체인으로 올리거나 내리는 경우 와이어로프 또는 체인의 안전율은 얼마 이상인가? (2) 절단하중이 45 kN인 체인을 그 안전율 기준에 맞춰 쓸 때 걸 수 있는 하중의 최대값을 구하시오. (안전율 = 절단하중 ÷ 걸리는 하중의 최대값) (3) 작업대에 표시해야 하는 것을 쓰시오. (4) 고소작업대를 사용할 때 준수해야 할 사항 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 안전율", answer: 5, abs: 0, unit: "이상" },
        { kind: "number", label: "(2) 최대 하중", answer: 9, unit: "kN" },
        { kind: "text", label: "(3) 작업대 표시 사항", accept: ["정격하중", "정격 하중", "정격하중(안전율 5 이상)"] },
        {
          kind: "list",
          label: "(4) 사용 시 준수사항 (2가지)",
          count: 2,
          options: [
            ["작업자가 안전모와 안전대 등 보호구를 착용", "안전모 안전대 착용", "보호구 착용", "안전대 착용"],
            ["관계자가 아닌 사람의 작업구역 출입 방지", "관계자 외 출입 금지", "출입 통제"],
            ["적정수준의 조도 유지", "적정 조도 유지", "조도 유지"],
            ["전로에 근접하여 작업할 때 작업감시자 배치", "작업감시자 배치", "감전 방지 조치"],
            ["작업대를 정기적으로 점검", "작업대 정기 점검", "붐과 작업대 이상 유무 확인"],
            ["전환스위치를 다른 물체로 고정하지 않음", "전환스위치 고정 금지"],
            ["정격하중을 초과하여 싣거나 탑승하지 않음", "정격하중 초과 금지", "과적 금지"],
            ["붐대를 상승시킨 상태에서 작업대를 벗어나지 않음", "작업대 이탈 금지"],
          ],
        },
      ],
      showWork: true,
      explanation:
        "작업대를 와이어로프나 체인으로 올리고 내리는 고소작업대는 로프·체인이 끊어져도 작업대가 떨어지지 않는 구조로 하고 그 안전율은 5 이상이다. 최대 하중 = 절단하중 ÷ 안전율 = 45 kN ÷ 5 = 9 kN이다. 작업대에는 정격하중(안전율 5 이상)을 표시한다. 사용할 때는 안전모·안전대 등 보호구 착용, 관계자 외 출입 방지, 적정 조도 유지, 전로 근접 작업 시 작업감시자 배치 등 감전 방지, 작업대의 정기 점검, 전환스위치를 다른 물체로 고정하지 않기, 정격하중 초과 적재·탑승 금지, 붐대를 올린 상태에서 작업대를 벗어나지 않기(안전대 부착설비에 안전대를 연결한 경우 제외)를 지킨다.",
      basis: "안전보건규칙 제186조 제1항 제1호(와이어로프·체인 안전율 5 이상)·제5호(정격하중 표시), 제4항 제1호~제8호(사용 시 준수사항); 최대하중 = 절단하중/안전율은 검증 스크립트로 재계산",
    },
    {
      id: "ci-w08",
      part: "written",
      area: "화재 예방",
      points: 5,
      prompt:
        "건설현장에서 용접·용단 작업을 할 때의 화재 예방 기준이다. (1) 작업반경 몇 m 이내에 건물구조 자체나 내부에 가연성물질이 있는 장소에서 용접·용단 작업을 하면 화재감시자를 지정해 배치하는가? (2) 화재감시자의 업무 2가지를 쓰시오. (3) 사업주가 화재감시자에게 지급해야 하는 대피용 방연장비 등 2가지를 쓰시오. (4) 통풍이나 환기가 충분하지 않은 장소에서 화재위험작업을 할 때 통풍 또는 환기를 위하여 사용해서는 안 되는 것은?",
      blanks: [
        { kind: "number", label: "(1) 작업반경", answer: 11, abs: 0, unit: "m 이내" },
        {
          kind: "list",
          label: "(2) 화재감시자 업무 (2가지)",
          count: 2,
          options: [
            ["가연성물질이 있는지 여부의 확인", "가연성물질 확인", "가연성 물질 유무 확인"],
            ["가스 검지 및 경보 장치의 작동 여부 확인", "가스검지 경보장치 작동 확인", "가스 검지 경보 장치 확인"],
            ["화재 발생 시 근로자의 대피 유도", "대피 유도", "근로자 대피 유도"],
          ],
        },
        {
          kind: "list",
          label: "(3) 지급 장비 (2가지)",
          count: 2,
          options: [
            ["확성기"],
            ["휴대용 조명기구", "휴대용 조명", "손전등"],
            ["화재 대피용 마스크", "화재대피용 마스크", "대피용 마스크", "방연 마스크"],
          ],
        },
        { kind: "text", label: "(4) 사용 금지 물질", accept: ["산소", "O2"] },
      ],
      explanation:
        "작업반경 11 m 이내에 건물구조 자체나 내부(개구부로 개방된 부분 포함)에 가연성물질이 있는 장소, 작업반경 11 m 이내 바닥 하부의 가연성물질이 11 m 이상 떨어져 있어도 불꽃에 쉽게 발화될 우려가 있는 장소, 금속 칸막이·벽·천장·지붕의 반대쪽 면에 가연성물질이 인접해 열전도·열복사로 발화될 우려가 있는 장소에서 용접·용단을 하면 화재감시자를 배치한다. 화재감시자는 가연성물질 유무 확인, 가스 검지·경보 장치 작동 확인, 화재 시 대피 유도를 하며, 사업주는 확성기·휴대용 조명기구·화재 대피용 마스크 등 대피용 방연장비를 지급한다. 통풍·환기가 부족한 곳에서 화재위험작업을 할 때 환기용으로 산소를 쓰면 연소가 격렬해지므로 금지한다.",
      basis: "안전보건규칙 제241조의2 제1항 제1호~제3호(11m·화재감시자 배치), 제2항 제1호~제3호(업무), 제3항(확성기·휴대용 조명기구·화재 대피용 마스크), 제241조 제1항(산소 사용 금지)",
    },
    {
      id: "ci-w09",
      part: "written",
      area: "해체·철근 작업",
      points: 5,
      prompt:
        "철근조립 작업과 구축물 해체작업에 관한 기준이다. (1) 양중기로 철근을 운반할 때는 몇 군데 이상 묶어서 수평으로 운반하는가? (2) 철근조립 작업위치의 높이가 몇 m 이상이면 작업발판을 설치하거나 안전대를 착용하게 하는가? (3) 구축물 등의 해체작업을 할 때 사전조사 결과를 고려해 작성하고 그에 따라 작업해야 하는 서류는? (4) (3)의 서류를 작성한 해체작업에서 지정해 그 서류에 따라 작업을 지휘하게 하는 사람은? (5) 구축물 등을 무너뜨리는 작업 중에 작업 반경 내에서 해야 하는 조치를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 묶는 곳 수", answer: 2, abs: 0, unit: "군데 이상" },
        { kind: "number", label: "(2) 작업위치 높이", answer: 2, abs: 0, unit: "m 이상" },
        { kind: "text", label: "(3) 작성 서류", accept: ["작업계획서", "작업 계획서", "해체작업계획서", "해체 작업계획서"] },
        { kind: "text", label: "(4) 지정하는 사람", accept: ["작업지휘자", "작업 지휘자", "작업을 지휘하는 사람"] },
        {
          kind: "text",
          label: "(5) 무너뜨리는 작업 중 조치",
          accept: ["관계 근로자가 아닌 사람의 출입 금지", "관계근로자 외 출입금지", "관계자 외 출입금지", "출입금지", "출입 금지", "관계 근로자 외 출입 금지"],
        },
      ],
      explanation:
        "철근조립 등의 작업에서 양중기로 철근을 운반할 때는 두 군데 이상 묶어서 수평으로 운반하고, 작업위치 높이가 2 m 이상이면 작업발판을 설치하거나 안전대를 착용하게 한다. 구축물·건축물 등의 해체작업은 사전조사를 하고 그 결과를 기록·보존하며, 조사 결과를 고려한 작업계획서를 작성해 그 계획에 따라 작업하게 하고 내용을 근로자에게 알린다. 해체작업의 작업계획서를 작성한 경우 작업지휘자를 지정해 계획서에 따라 지휘하게 한다. 무너뜨리는 작업 전에는 넘어지는 위치·파편 비산거리를 고려해 작업 반경 내에 사람이 없는지 확인하고, 작업 중에는 작업 반경 내에 관계 근로자가 아닌 사람의 출입을 금지한다.",
      basis: "안전보건규칙 제333조 제2항 제1호(두 군데 이상 수평 운반)·제2호(2m 이상 작업발판·안전대), 제38조 제1항 제10호·제2항(해체작업 사전조사·작업계획서·주지), 제39조 제1항(제10호 작업 작업지휘자), 제384조 제1항(작업 반경 내 확인·출입금지)",
    },
    {
      id: "ci-w10",
      part: "written",
      area: "재해 통계",
      points: 5,
      prompt:
        "어느 건설현장의 연평균 근로자는 300명이고, 1일 8시간씩 연간 250일 근무하였다. 이 기간에 재해가 3건 발생했고 근로손실일수는 합계 450일이었다. (1) 도수율 (2) 강도율 (3) 종합재해지수 (4) 환산강도율을 구하시오. (도수율 = 재해건수 ÷ 연근로시간수 × 1,000,000, 강도율 = 근로손실일수 ÷ 연근로시간수 × 1,000, 종합재해지수 = √(도수율 × 강도율), 환산강도율은 평생 근로시간을 100,000시간으로 보아 강도율 × 100)",
      blanks: [
        { kind: "number", label: "(1) 도수율", answer: 5 },
        { kind: "number", label: "(2) 강도율", answer: 0.75 },
        { kind: "number", label: "(3) 종합재해지수", answer: 1.936 },
        { kind: "number", label: "(4) 환산강도율", answer: 75, unit: "일" },
      ],
      showWork: true,
      explanation:
        "연근로시간수 = 300명 × 8시간 × 250일 = 600,000시간이다. 도수율 = 3 ÷ 600,000 × 1,000,000 = 5, 강도율 = 450 ÷ 600,000 × 1,000 = 0.75이다. 종합재해지수는 도수율과 강도율을 함께 본 지표로 √(5 × 0.75) = √3.75 ≈ 1.94이다. 환산강도율은 근로자 한 사람이 평생(100,000시간) 일할 때 예상되는 근로손실일수로, 0.75 × 100 = 75일이다. 같은 방식으로 환산도수율은 도수율 ÷ 10 = 0.5건이 된다. 도수율은 100만 시간, 강도율은 1,000시간 기준이라는 점을 섞지 않는다.",
      basis: "재해율 표준 정의(도수율=재해건수/연근로시간×10^6, 강도율=근로손실일수/연근로시간×10^3, 종합재해지수=√(도수율×강도율), 환산강도율=강도율×100(평생 10만 시간)); 법령 원문 밖 일반 안전관리 개념, 계산은 검증 스크립트로 재계산",
    },
    {
      id: "ci-w11",
      part: "written",
      area: "추락 재해 예방",
      points: 4,
      prompt:
        "승강설비와 울타리 등에 관한 기준이다. (1) 높이 또는 깊이가 몇 m를 초과하는 장소에서 작업할 때 건설용 리프트 등 승강설비를 설치하는가? (2) 근로자가 굴러 떨어져 화상·질식 위험이 있는 케틀·호퍼·피트 등에는 높이 몇 cm 이상의 울타리를 설치하는가? (3) 수상 또는 선박건조 작업에서 근로자가 물에 빠질 위험이 있을 때 작업 장소에 비치하는 것 1가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 승강설비 기준", answer: 2, abs: 0, unit: "m 초과" },
        { kind: "number", label: "(2) 울타리 높이", answer: 90, abs: 0, unit: "cm 이상" },
        {
          kind: "list",
          label: "(3) 비치하는 것 (1가지)",
          count: 1,
          options: [["구명을 위한 배", "구명용 배", "구명보트"], ["구명장구", "구명 장구", "구명조끼"]],
        },
      ],
      explanation:
        "높이 또는 깊이가 2 m를 초과하는 장소에서 작업하면 근로자가 안전하게 오르내릴 수 있는 건설용 리프트 등 승강설비를 설치한다(작업 성질상 곤란하면 예외). 작업 중이나 통행 시 굴러 떨어져 화상·질식 위험이 있는 케틀·호퍼·피트 등에는 높이 90 cm 이상의 울타리를 설치한다. 수상·선박건조 작업에서 물에 빠질 위험이 있으면 구명을 위한 배나 구명장구를 비치하는 등 필요한 조치를 한다. 승강설비 기준(2 m 초과)과 작업발판·안전대 기준(2 m 이상)의 '초과'·'이상'을 구별한다.",
      basis: "안전보건규칙 제46조(2m 초과 승강설비, 곤란 시 예외), 제47조(구명을 위한 배·구명장구), 제48조(케틀·호퍼·피트 90cm 이상 울타리)",
    },
    {
      id: "ci-w12",
      part: "written",
      area: "비계",
      points: 4,
      prompt:
        "비계 재료와 달대비계 등에 관한 기준이다. (1) 비계의 재료로 사용해서는 안 되는 것은? (2) 강관비계의 재료는 무엇에서 정하는 기준 이상의 것을 사용하는가? (3) 바깥지름·두께가 같거나 비슷하지만 강도가 다른 강관을 같은 사업장에서 쓸 때 하는 조치는? (4) 달비계 또는 달대비계 위에서 근로자에게 사용하게 해서는 안 되는 것 2가지를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 사용 금지 재료", accept: ["변형 부식 또는 심하게 손상된 것", "변형되거나 부식된 것", "심하게 손상된 것", "변형 부식 손상된 것"] },
        { kind: "text", label: "(2) 강관 재료 기준", accept: ["한국산업표준", "KS", "한국산업표준에서 정하는 기준"] },
        { kind: "text", label: "(3) 강도 식별 조치", accept: ["색 또는 기호를 표시", "색이나 기호 표시", "색 또는 기호 표시", "강도 표시"] },
        {
          kind: "list",
          label: "(4) 사용 금지 (2가지)",
          count: 2,
          options: [["높은 디딤판", "디딤판"], ["사다리"]],
        },
      ],
      explanation:
        "비계 재료는 변형·부식되거나 심하게 손상된 것을 쓰지 않고, 강관비계 재료는 한국산업표준에서 정하는 기준 이상의 것을 쓴다. 바깥지름·두께가 같거나 비슷한데 강도가 다른 강관을 함께 쓰면 색 또는 기호를 표시하는 등 강도를 알아볼 수 있게 한다. 달대비계는 하중에 충분히 견딜 수 있게 조립하고, 달비계·달대비계 위에서 높은 디딤판이나 사다리를 써서 작업하게 하지 않는다.",
      basis: "안전보건규칙 제54조 제1항(변형·부식·손상 재료 금지)·제2항(한국산업표준), 제61조(색 또는 기호 표시), 제65조(달대비계 하중), 제66조(높은 디딤판·사다리 사용 금지)",
    },
    {
      id: "ci-w13",
      part: "written",
      area: "비계",
      points: 4,
      prompt:
        "걸침비계의 구조 기준이다. (1) 걸침비계에 관한 이 기준이 적용되는 작업은? (2) 매달림부재의 안전율은 얼마 이상인가? (3) 작업발판 밑 부분에 띠장·장선으로 쓰는 수평부재 간 결속에 사용하지 않는 것은? (4) 작업발판의 최대적재하중은 무엇에 따라 설계한 값인가?",
      blanks: [
        { kind: "text", label: "(1) 적용 작업", accept: ["선박 및 보트 건조작업", "선박 보트 건조작업", "선박 건조작업", "선박 및 보트 건조"] },
        { kind: "number", label: "(2) 매달림부재 안전율", answer: 4, abs: 0, unit: "이상" },
        { kind: "text", label: "(3) 결속 금지 재료", accept: ["철선"] },
        { kind: "text", label: "(4) 최대적재하중 근거", accept: ["구조검토", "구조검토에 따라 설계", "구조 검토"] },
      ],
      explanation:
        "선박 및 보트 건조작업에서 걸침비계를 설치할 때는 지지점이 되는 매달림부재의 고정부를 구조물에서 이탈하지 않게 견고히 고정하고, 매달림부재의 안전율은 4 이상으로 한다. 비계재료 사이는 움직임·뒤집힘이 없도록 철물이나 철선으로 결속하되, 작업발판 밑의 띠장·장선 수평부재 간 결속에는 철선을 쓰지 않는다. 작업발판에는 구조검토에 따라 설계한 최대적재하중을 넘겨 싣지 않고 이를 근로자에게 알린다.",
      basis: "안전보건규칙 제66조의2 각 호 외 부분(선박 및 보트 건조작업)·제1호(고정부)·제2호(철물·철선 결속, 수평부재 간 철선 금지)·제3호(안전율 4 이상)·제4호(구조검토 최대적재하중)",
    },
    {
      id: "ci-w14",
      part: "written",
      area: "건설기계·장비",
      points: 4,
      prompt:
        "차량계 건설기계의 위험 방지 기준이다. (1) 필요한 조명이 없는 장소에서 사용하는 차량계 건설기계에 갖추는 것은? (2) 토사등이 떨어질 우려가 있는 위험한 장소에서 사용할 때 견고한 낙하물 보호구조를 갖춰야 하는 차량계 건설기계 3가지를 쓰시오. (3) 차량계 건설기계가 넘어지거나 굴러떨어질 우려가 있을 때의 조치 2가지를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 갖추는 것", accept: ["전조등"] },
        {
          kind: "list",
          label: "(2) 낙하물 보호구조 대상 (3가지)",
          count: 3,
          options: [
            ["불도저"], ["트랙터"], ["굴착기", "굴삭기"], ["로더"], ["스크레이퍼"], ["덤프트럭"], ["모터그레이더"], ["롤러"], ["천공기"], ["항타기"], ["항발기"],
          ],
        },
        {
          kind: "list",
          label: "(3) 전도 방지 조치 (2가지)",
          count: 2,
          options: [
            ["유도하는 사람 배치", "유도자 배치", "유도자"],
            ["지반의 부동침하 방지", "부동침하 방지"],
            ["갓길의 붕괴 방지", "갓길 붕괴 방지"],
            ["도로 폭의 유지", "도로 폭 유지"],
          ],
        },
      ],
      explanation:
        "차량계 건설기계에는 전조등을 갖추되, 필요한 조명이 있는 장소에서 쓰면 예외이다. 토사등이 떨어질 우려가 있는 위험한 장소에서 불도저·트랙터·굴착기·로더·스크레이퍼·덤프트럭·모터그레이더·롤러·천공기·항타기 및 항발기를 쓰면 견고한 낙하물 보호구조를 갖춘다. 넘어지거나 굴러떨어질 우려가 있으면 유도하는 사람을 배치하고 지반의 부동침하 방지, 갓길 붕괴 방지, 도로 폭 유지 등의 조치를 한다.",
      basis: "안전보건규칙 제197조(전조등, 조명 있는 장소 예외), 제198조(낙하물 보호구조 대상 기계), 제199조(유도자·부동침하·갓길 붕괴·도로 폭)",
    },
    {
      id: "ci-w15",
      part: "written",
      area: "건설기계·장비",
      points: 4,
      prompt:
        "차량계 건설기계의 이송과 수리 작업 기준이다. (1) 차량계 건설기계를 화물자동차 등에 싣거나 내리는 작업은 어떤 장소에서 하는가? (2) 붐·암 등을 올리고 그 밑에서 수리·점검작업을 할 때 근로자가 사용하게 하는 것 1가지를 쓰시오. (3) 차량계 건설기계의 수리나 부속장치 장착·제거작업을 할 때 지정하는 사람은? (4) 차량계 건설기계는 근로자가 위험해질 우려가 없는 경우가 아니면 어떤 용도에만 사용하는가?",
      blanks: [
        { kind: "text", label: "(1) 싣고 내리는 장소", accept: ["평탄하고 견고한 장소", "평탄하고 견고한 곳", "평탄 견고한 장소"] },
        {
          kind: "list",
          label: "(2) 붐 강하 방지 (1가지)",
          count: 1,
          options: [["안전지지대", "안전 지지대"], ["안전블록", "안전 블록"]],
        },
        { kind: "text", label: "(3) 지정하는 사람", accept: ["작업을 지휘하는 사람", "작업지휘자", "작업 지휘자"] },
        { kind: "text", label: "(4) 사용 용도", accept: ["주된 용도", "주용도", "그 기계의 주된 용도"] },
      ],
      explanation:
        "차량계 건설기계를 자주 또는 견인으로 화물자동차 등에 싣고 내릴 때는 평탄하고 견고한 장소에서 하고, 발판은 충분한 길이·폭·강도를 가진 것을 적당한 경사로 견고하게 설치하며, 자루·가설대는 충분한 폭·강도와 적당한 경사를 확보한다. 붐·암을 올리고 그 밑에서 수리·점검할 때는 안전지지대 또는 안전블록 등을 쓰게 한다. 수리나 부속장치 장착·제거작업은 작업을 지휘하는 사람을 지정해 작업순서를 정하고 지휘하며 안전지지대·안전블록 사용 상황을 점검하게 한다. 차량계 건설기계는 주된 용도에만 사용한다.",
      basis: "안전보건규칙 제201조 제1호(평탄·견고한 장소)·제2호(발판)·제3호(자루·가설대), 제204조(주용도 외 사용 제한), 제205조(안전지지대·안전블록), 제206조 제1호·제2호(작업지휘자 지정)",
    },
    {
      id: "ci-w16",
      part: "written",
      area: "건설기계·장비",
      points: 5,
      prompt:
        "항타기·항발기의 조립·해체 기준이다. (1) 항타기·항발기에 사용하는 권상기에 부착하는 것 1가지를 쓰시오. (2) 조립·해체할 때 점검해야 하는 사항 3가지를 쓰시오. (3) 권상용 와이어로프의 안전계수 기준은 얼마 이상인가? (4) 절단하중이 100 kN인 권상용 와이어로프에 걸 수 있는 하중의 최대값은 몇 kN인가?",
      blanks: [
        {
          kind: "list",
          label: "(1) 권상기 부착 장치 (1가지)",
          count: 1,
          options: [["쐐기장치"], ["역회전방지용 브레이크", "역회전 방지용 브레이크", "역회전방지 브레이크"]],
        },
        {
          kind: "list",
          label: "(2) 조립·해체 시 점검사항 (3가지)",
          count: 3,
          options: [
            ["본체 연결부의 풀림 또는 손상의 유무", "본체 연결부 풀림", "본체 연결부 손상"],
            ["권상용 와이어로프 드럼 및 도르래의 부착상태", "와이어로프 부착상태", "도르래 부착상태"],
            ["권상장치의 브레이크 및 쐐기장치 기능", "브레이크 기능", "쐐기장치 기능"],
            ["권상기의 설치상태", "권상기 설치상태"],
            ["리더의 버팀 방법 및 고정상태", "리더 버팀 방법", "리더 고정상태"],
            ["본체 부속장치 및 부속품의 강도", "부속품 강도"],
            ["본체 부속장치 및 부속품의 손상 마모 변형 부식", "손상 마모 변형 부식", "부속품 마모"],
          ],
        },
        { kind: "number", label: "(3) 안전계수", answer: 5, abs: 0, unit: "이상" },
        { kind: "number", label: "(4) 최대 하중", answer: 20, unit: "kN" },
      ],
      showWork: true,
      explanation:
        "항타기·항발기를 조립·해체할 때는 권상기에 쐐기장치 또는 역회전방지용 브레이크를 부착하고, 권상기가 들리거나 미끄러지거나 흔들리지 않게 설치하며, 그 밖의 사항은 제조사의 설치·해체 작업 설명서를 따른다. 점검사항은 본체 연결부의 풀림·손상, 권상용 와이어로프·드럼·도르래의 부착상태, 권상장치 브레이크·쐐기장치 기능, 권상기 설치상태, 리더의 버팀 방법·고정상태, 본체·부속장치·부속품의 강도와 손상·마모·변형·부식이다. 권상용 와이어로프 안전계수는 5 이상이므로 최대 하중 = 절단하중 ÷ 안전계수 = 100 ÷ 5 = 20 kN이다.",
      basis: "안전보건규칙 제207조 제1항 제1호~제3호(쐐기장치·역회전방지용 브레이크, 설치, 제조사 설명서)·제2항 제1호~제7호(점검사항), 제211조(안전계수 5 이상); 100÷5 재계산",
    },
    {
      id: "ci-w17",
      part: "written",
      area: "거푸집·동바리",
      points: 4,
      prompt:
        "동바리 조립 시의 안전조치다. (1) 상부·하부의 동바리는 어떻게 위치시켜 깔판·받침목에 고정하는가? (2) 동바리의 이음에 사용하는 재료의 조건은? (3) 거푸집 형상에 따른 부득이한 경우를 제외하고 깔판이나 받침목은 몇 단 이상 끼우지 않는가? (4) 깔판이나 받침목을 이어서 사용할 때의 조치는? (5) 거푸집 및 동바리에 사용하는 부재의 재료는 무엇에서 정하는 기준 이상의 것을 사용하는가?",
      blanks: [
        { kind: "text", label: "(1) 상하 동바리 위치", accept: ["동일 수직선상", "동일 수직선상에 위치", "같은 수직선상"] },
        { kind: "text", label: "(2) 이음 재료", accept: ["같은 품질의 재료", "같은 품질", "동일 품질의 재료"] },
        { kind: "number", label: "(3) 깔판·받침목", answer: 2, abs: 0, unit: "단 이상 금지" },
        { kind: "text", label: "(4) 이어 사용할 때", accept: ["단단히 연결", "단단히 연결한다", "견고하게 연결"] },
        { kind: "text", label: "(5) 재료 기준", accept: ["한국산업표준", "KS", "한국산업표준에서 정하는 기준"] },
      ],
      explanation:
        "동바리는 받침목·깔판·콘크리트 타설·말뚝박기 등으로 침하를 막고, 상하 고정과 미끄러짐 방지를 하며, 상부·하부의 동바리를 동일 수직선상에 두어 깔판·받침목에 고정한다. 이음은 같은 품질의 재료로 하고, 강재 접속부·교차부는 볼트·클램프 등 전용철물로 연결한다. 깔판·받침목은 부득이한 경우를 빼고 2단 이상 끼우지 않으며, 이어서 쓸 때는 단단히 연결한다. 거푸집·동바리 부재 재료는 한국산업표준에서 정하는 기준 이상의 것을 쓰고, 거푸집 형상과 콘크리트 타설방법에 맞는 견고한 구조로 한다.",
      basis: "안전보건규칙 제332조 제1호~제3호(침하 방지·상하 고정·동일 수직선상)·제6호(같은 품질)·제7호(전용철물)·제8호(2단 이상 금지)·제9호(단단히 연결), 제329조(한국산업표준), 제330조(견고한 구조)",
    },
    {
      id: "ci-w18",
      part: "written",
      area: "철골 작업",
      points: 5,
      prompt:
        "철골작업의 기준이다. (1) 풍속이 초당 몇 m 이상이면 철골작업을 중지하는가? (2) 강우량이 시간당 몇 mm 이상이면 중지하는가? (3) 강설량이 시간당 몇 cm 이상이면 중지하는가? (4) 근로자가 수직방향으로 이동하는 철골부재에 설치하는 고정된 승강로의 답단 간격은 몇 cm 이내인가? (5) 들어 올린 철골은 언제까지 걸이로프 등에서 분리해서는 안 되는가?",
      blanks: [
        { kind: "number", label: "(1) 풍속", answer: 10, abs: 0, unit: "m/s 이상" },
        { kind: "number", label: "(2) 강우량", answer: 1, abs: 0, unit: "mm/h 이상" },
        { kind: "number", label: "(3) 강설량", answer: 1, abs: 0, unit: "cm/h 이상" },
        { kind: "number", label: "(4) 답단 간격", answer: 30, abs: 0, unit: "cm 이내" },
        {
          kind: "text",
          label: "(5) 분리 시기",
          accept: ["볼트를 체결하는 등 견고한 구조가 되기 전까지", "볼트 체결 전까지", "접합부가 충분히 지지되기 전까지", "볼트를 체결하기 전까지"],
        },
      ],
      explanation:
        "풍속 초당 10 m 이상, 강우량 시간당 1 mm 이상, 강설량 시간당 1 cm 이상이면 철골작업을 중지한다. 수직방향으로 이동하는 철골부재에는 답단 간격 30 cm 이내의 고정된 승강로를 두고, 수평·수직 철골이 연결되는 부분에는 연결작업용 작업발판 등을 설치한다. 철골의 접합부가 충분히 지지되도록 볼트를 체결하거나 그 이상의 견고한 구조가 되기 전에는 들어 올린 철골을 걸이로프 등에서 분리하지 않는다. 풍속·강우량·강설량 기준은 모두 '이상'이고 단위(m/s, mm/h, cm/h)가 다르다는 점을 구별한다.",
      basis: "안전보건규칙 제383조 제1호(10m/s 이상)·제2호(1mm/h 이상)·제3호(1cm/h 이상), 제381조(답단 30cm 이내, 연결부 작업발판), 제380조(볼트 체결 전 걸이로프 분리 금지)",
    },
    {
      id: "ci-w19",
      part: "written",
      area: "건설기계·장비",
      points: 4,
      prompt:
        "공사용 가설도로와 굴착기계등의 기준이다. (1) 공사용 가설도로를 설치할 때 준수사항 3가지를 쓰시오. (2) 굴착기계등의 사용으로 가스도관·지중전선로 등 지하 공작물이 파손되어 근로자가 위험해질 우려가 있으면 어떻게 하는가? (3) 굴착기계등의 운행경로와 토석 적재장소의 출입방법은 어떻게 하는가?",
      blanks: [
        {
          kind: "list",
          label: "(1) 가설도로 준수사항 (3가지)",
          count: 3,
          options: [
            ["견고하게 설치", "장비와 차량이 안전하게 운행할 수 있도록 견고하게 설치"],
            ["도로와 작업장이 접한 곳에 울타리 설치", "울타리 설치", "울타리"],
            ["배수를 위한 경사 또는 배수시설 설치", "배수시설 설치", "배수를 위해 경사지게 설치", "배수시설"],
            ["차량의 속도제한 표지 부착", "속도제한 표지", "속도제한 표지 부착"],
          ],
        },
        { kind: "text", label: "(2) 지하 공작물 파손 우려 시", accept: ["굴착작업을 중지", "그 기계를 사용한 굴착작업을 중지", "작업 중지", "굴착작업 중지"] },
        { kind: "text", label: "(3) 운행경로·출입방법", accept: ["정하여 관계 근로자에게 주지", "미리 정하여 주지", "정하고 근로자에게 알린다", "주지"] },
      ],
      explanation:
        "공사용 가설도로는 장비와 차량이 안전하게 다닐 수 있도록 견고하게 설치하고, 도로와 작업장이 접한 곳에는 울타리 등을 두며, 배수를 위해 경사지게 하거나 배수시설을 설치하고, 차량의 속도제한 표지를 부착한다. 굴착기계등으로 가스도관·지중전선로 등 지하 공작물이 파손될 우려가 있으면 그 기계를 사용한 굴착작업을 중지하고, 굴착기계등의 운행경로와 토석 적재장소의 출입방법을 정해 관계 근로자에게 알린다.",
      basis: "안전보건규칙 제379조 제1호~제4호(견고·울타리·배수·속도제한 표지), 제342조 제1호(지하 공작물 파손 우려 시 굴착작업 중지)·제2호(운행경로·출입방법 주지)",
    },
    {
      id: "ci-w20",
      part: "written",
      area: "양중기",
      points: 4,
      prompt:
        "양중기의 표시와 크레인 사용 기준이다. (1) 양중기(승강기 제외)에서 운전자·작업자가 보기 쉬운 곳에 부착하는 것 2가지를 쓰시오. (2) 달기구에는 무엇만 표시하는가? (3) 훅걸이용 와이어로프 등이 훅에서 벗겨지는 것을 막는 장치는? (4) 크레인의 운전실 또는 운전대를 통하는 통로의 끝과 건설물 등 벽체의 간격은 몇 m 이하로 하는가?",
      blanks: [
        {
          kind: "list",
          label: "(1) 부착하는 표시 (2가지)",
          count: 2,
          options: [["정격하중"], ["운전속도"], ["경고표시", "경고 표시"]],
        },
        { kind: "text", label: "(2) 달기구 표시", accept: ["정격하중", "정격하중만"] },
        { kind: "text", label: "(3) 이탈 방지 장치", accept: ["해지장치", "해지 장치"] },
        { kind: "number", label: "(4) 벽체와의 간격", answer: 0.3, abs: 0, unit: "m 이하" },
      ],
      explanation:
        "양중기(승강기 제외)와 달기구에는 운전자·작업자가 보기 쉬운 곳에 정격하중·운전속도·경고표시 등을 붙이되, 달기구는 정격하중만 표시한다. 양중기에는 적재하중을 초과하는 하중을 걸지 않는다. 크레인은 훅걸이용 와이어로프 등이 훅에서 벗겨지지 않게 해지장치를 갖춘 것을 쓰고 짐을 운반할 때 사용한다. 운전실·운전대로 통하는 통로 끝과 벽체, 거더 통로 끝과 거더, 거더 통로로 통하는 통로 끝과 벽체의 간격은 0.3 m 이하로 한다(추락 위험이 없으면 예외).",
      basis: "안전보건규칙 제133조(정격하중·운전속도·경고표시, 달기구는 정격하중만), 제135조(적재하중 초과 금지), 제137조(해지장치), 제145조 제1호~제3호(0.3m 이하, 추락 위험 없으면 예외)",
    },
    {
      id: "ci-w21",
      part: "written",
      area: "거푸집·동바리",
      points: 4,
      prompt:
        "콘크리트 타설작업의 준수사항이다. (1) 당일 작업을 시작하기 전에 점검하는 것은? (2) 작업 중 거푸집·동바리의 변형·변위·침하를 확인하기 위해 배치하는 사람은? (3) 작업 중 이상이 있으면 하는 조치 2가지를 쓰시오. (4) 거푸집·동바리는 무엇을 준수하여 해체하는가? (5) 편심이 발생하지 않도록 콘크리트를 어떻게 타설하는가?",
      blanks: [
        {
          kind: "text",
          label: "(1) 작업 전 점검",
          accept: ["거푸집 및 동바리의 변형 변위 및 지반의 침하 유무", "거푸집 동바리 변형 변위와 지반 침하", "변형 변위 침하 유무", "거푸집과 동바리의 변형 변위 및 지반 침하"],
        },
        { kind: "text", label: "(2) 배치하는 사람", accept: ["감시자"] },
        {
          kind: "list",
          label: "(3) 이상 시 조치 (2가지)",
          count: 2,
          options: [["작업 중지", "작업을 중지"], ["근로자 대피", "근로자를 대피시킨다", "대피"]],
        },
        { kind: "text", label: "(4) 해체 기준", accept: ["설계도서상의 콘크리트 양생기간", "양생기간", "콘크리트 양생기간", "설계도서상 양생기간"] },
        { kind: "text", label: "(5) 타설 방법", accept: ["골고루 분산하여 타설", "분산 타설", "골고루 분산"] },
      ],
      explanation:
        "콘크리트 타설작업은 당일 작업 시작 전에 거푸집·동바리의 변형·변위와 지반의 침하 유무 등을 점검해 이상이 있으면 보수한다. 작업 중에는 감시자를 배치하는 등으로 변형·변위·침하를 확인하고 이상이 있으면 작업을 중지하고 근로자를 대피시킨다. 거푸집 붕괴 우려가 있으면 충분히 보강하고, 설계도서상의 콘크리트 양생기간을 지켜 거푸집·동바리를 해체하며, 편심이 생기지 않도록 골고루 분산해 타설한다. 펌프카 등 타설장비 사용 기준(제335조)과 함께 정리한다.",
      basis: "안전보건규칙 제334조 제1호(작업 전 점검·보수)·제2호(감시자, 작업 중지·대피)·제3호(보강)·제4호(양생기간)·제5호(분산 타설)",
    },
    {
      id: "ci-w22",
      part: "written",
      area: "화재 예방",
      points: 4,
      prompt:
        "화재 위험이 있는 작업의 장소 기준이다. (1) 이 기준에서 '인화성이 있는 액체'는 1기압에서 인화점이 섭씨 몇 도 미만인 액체인가? (2) '화재위험작업'의 예 2가지를 쓰시오. (3) 화재위험작업을 할 때 합성섬유·톱밥·종이류 등 가연성 물질은 어떻게 보관하는가? (4) 위험물이 있어 폭발·화재 우려가 있는 장소 또는 그 상부에서 사용해서는 안 되는 것은?",
      blanks: [
        { kind: "number", label: "(1) 인화점", answer: 250, abs: 0, unit: "℃ 미만" },
        {
          kind: "list",
          label: "(2) 화재위험작업 (2가지)",
          count: 2,
          options: [
            ["용접", "용접작업"],
            ["용단", "용단작업"],
            ["금속의 가열", "금속 가열"],
            ["연삭숫돌에 의한 건식연마작업", "건식연마", "연삭숫돌 건식연마"],
          ],
        },
        {
          kind: "text",
          label: "(3) 가연성 물질 보관",
          accept: ["화재위험이 없는 장소에 별도로 보관", "화재위험이 없는 장소에 별도 보관", "별도 보관", "별도로 보관하고 필요한 양만 둔다"],
        },
        {
          kind: "text",
          label: "(4) 사용 금지",
          accept: ["불꽃이나 아크를 발생하거나 고온으로 될 우려가 있는 화기 기계 기구 및 공구", "불꽃이나 아크를 발생하는 화기", "화기", "불꽃 아크를 발생하는 기계 기구"],
        },
      ],
      explanation:
        "합성섬유·합성수지·면·양모·천조각·톱밥·짚·종이류나 인화성 액체(1기압에서 인화점 250 ℃ 미만)를 다량 취급하는 장소·설비는 화재 예방에 적절한 배치 구조로 한다. 용접·용단·금속의 가열 등 화기를 쓰는 작업이나 연삭숫돌에 의한 건식연마작업처럼 불꽃이 생길 우려가 있는 화재위험작업을 할 때는 이 물질들을 화재위험이 없는 장소에 별도로 보관·저장하고 작업장 안에는 필요한 양만 둔다. 위험물이 있어 폭발·화재 우려가 있는 장소나 그 상부에서는 불꽃·아크를 내거나 고온이 될 우려가 있는 화기·기계·기구·공구를 쓰지 않는다.",
      basis: "안전보건규칙 제236조 제1항(가연성 물질·인화점 250도 미만 액체, 배치 구조)·제2항(화재위험작업 정의, 별도 보관·필요한 양), 제239조(위험물 장소·상부 화기 등 사용 금지)",
    },

    /* ===================== 작업형 ===================== */
    {
      id: "ci-v01",
      part: "video",
      area: "추락 재해 예방",
      points: 13,
      prompt:
        "장면은 슬레이트로 덮은 공장 지붕 위에서 보수 작업을 하는 모습이다. (1) 장면에서 추락하거나 넘어질 위험 요소 3곳을 찾아 누르시오. (2) 슬레이트 등 강도가 약한 재료로 덮은 지붕 위에서 작업할 때 설치하는 발판의 폭은 몇 cm 이상인가? (3) 지붕 가장자리에 안전난간을 설치하기 곤란한 경우 우선 설치해야 하는 설비를 쓰시오.",
      scene: {
        svg: roofSvg,
        alt: "공장 건물의 경사진 슬레이트 지붕을 앞에서 내려다본 모습. 지붕 왼쪽에서 안전모를 쓴 작업자가 지붕면을 걸어 올라가고 있고, 지붕 가운데에는 밝은 색의 사각형 판이 있다. 오른쪽 처마 끝에서는 다른 작업자가 홈통을 손질하고 있다.",
        caption: "장면: 슬레이트 지붕 위 보수 작업",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (3곳)",
          count: 3,
          spots: [
            { id: "slate", name: "슬레이트 지붕 위를 발판 없이 직접 밟고 다님", x: 190, y: 220, r: 34 },
            { id: "skylight", name: "채광창에 견고한 구조의 덮개가 없음", x: 342, y: 197, r: 40 },
            { id: "edge", name: "지붕 가장자리(처마)에 안전난간이 없음", x: 528, y: 292, r: 36 },
          ],
        },
        { kind: "number", label: "(2) 발판 폭", answer: 30, abs: 0, unit: "cm 이상" },
        { kind: "text", label: "(3) 설치할 설비", accept: ["추락방호망", "추락 방호망", "추락방지망", "추락방망"] },
      ],
      explanation:
        "왼쪽 작업자는 약한 슬레이트를 발판 없이 직접 밟아 발밑이 갈라지고 있고, 지붕 가운데 채광창에는 덮개가 없으며, 오른쪽 처마 끝에는 안전난간이 없다. 지붕 위에서 추락하거나 넘어질 위험이 있으면 지붕 가장자리에 안전난간을 설치하고, 채광창에는 견고한 구조의 덮개를 설치하며, 슬레이트 등 강도가 약한 재료로 덮은 지붕에는 폭 30 cm 이상의 발판을 설치한다. 가장자리에 안전난간을 설치하기 곤란하면 추락방호망을 설치하고, 그것도 곤란하면 안전대를 착용하게 하는 등 추락 위험을 막는다. 예상 재해는 지붕재를 밟아 뚫거나 처마 끝에서 떨어지는 추락(떨어짐)이다.",
      basis: "안전보건규칙 제45조 제1항 제1호(가장자리 안전난간)·제2호(채광창 덮개)·제3호(슬레이트 30cm 발판), 제2항(추락방호망, 곤란 시 안전대)",
    },
    {
      id: "ci-v02",
      part: "video",
      area: "가설통로",
      points: 13,
      prompt:
        "장면은 공사 중인 건물에서 높이 약 3 m의 가설 계단을 올라가는 모습이다. (1) 장면에서 계단 설치·유지 기준에 맞지 않는 위험 요소 3곳을 찾아 누르시오. (2) 계단의 개방된 측면에 안전난간을 설치해야 하는 계단의 높이 기준은 몇 m 이상인가? (3) 계단을 설치할 때 바닥면으로부터 높이 몇 m 이내의 공간에 장애물이 없도록 하는가? (4) 이 장면에서 예상되는 재해 형태 1가지를 쓰시오.",
      scene: {
        svg: stairSvg,
        alt: "공사 중인 건물 단면. 왼쪽 아래에서 오른쪽 위층 바닥까지 가설 계단이 이어지고, 안전모를 쓴 작업자가 계단 중간을 오르고 있다. 계단 아래쪽 디딤판에는 상자와 파이프가 놓여 있고, 천장에는 덕트가 매달려 있다. 위층 바닥 끝에는 난간이 있다.",
        caption: "장면: 가설 계단 통행",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (3곳)",
          count: 3,
          spots: [
            { id: "goods", name: "계단 디딤판에 자재를 쌓아 둠", x: 150, y: 318, r: 32 },
            { id: "duct", name: "계단 위 2 m 이내 공간에 덕트(장애물)가 있음", x: 285, y: 132, r: 30 },
            { id: "rail", name: "계단 위쪽 구간의 개방된 측면에 안전난간이 없음", x: 374, y: 158, r: 34 },
          ],
        },
        { kind: "number", label: "(2) 안전난간 설치 계단 높이", answer: 1, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(3) 장애물이 없어야 하는 높이", answer: 2, abs: 0, unit: "m 이내" },
        { kind: "text", label: "(4) 예상 재해 형태", accept: ["넘어짐", "전도", "넘어짐(전도)", "전도(넘어짐)", "부딪힘", "충돌", "부딪힘(충돌)", "추락", "떨어짐", "추락(떨어짐)", "떨어짐(추락)"] },
      ],
      explanation:
        "아래쪽 디딤판에 상자와 파이프가 놓여 있어 걸려 넘어질 수 있고, 작업자 앞쪽 계단 위에는 머리 높이로 덕트가 매달려 있으며, 계단 위쪽 구간은 개방된 측면에 난간이 끊겨 있다. 계단에는 손잡이 외의 물건을 설치하거나 쌓아 두지 않고, 계단을 설치할 때는 바닥면으로부터 높이 2 m 이내의 공간에 장애물이 없도록 한다(급유용·보수용·비상용·나선형 계단은 예외). 높이 1 m 이상인 계단의 개방된 측면에는 안전난간을 설치한다. 예상 재해는 넘어짐(전도)과 부딪힘, 계단 옆으로의 추락(떨어짐)이다.",
      basis: "안전보건규칙 제27조 제2항(손잡이 외 물건 적치 금지), 제29조(바닥면 2m 이내 장애물 금지·예외), 제30조(1m 이상 개방 측면 안전난간)",
    },
    {
      id: "ci-v03",
      part: "video",
      area: "비계",
      points: 12,
      prompt:
        "장면은 실내 천장 도장을 위해 말비계를 조립해 작업하는 모습이다. (1) 장면에서 말비계 기준에 맞지 않는 위험 요소 2곳을 찾아 누르시오. (2) 지주부재와 수평면의 기울기는 몇 도 이하로 하는가? (3) 말비계의 높이가 2 m를 초과하면 작업발판의 폭을 몇 cm 이상으로 하는가? (4) 지주부재의 하단에 해야 하는 조치를 쓰시오.",
      scene: {
        svg: trestleSvg,
        alt: "실내 바닥에 A형 지주 두 개를 세우고 그 위에 긴 작업발판을 걸친 말비계. 안전모를 쓴 작업자가 작업발판 위에 서서 롤러로 천장을 칠하고 있고, 발판 가운데에는 페인트통이 있다.",
        caption: "장면: 말비계 위 천장 도장",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "end", name: "작업발판 끝부분에 올라서서 작업함", x: 148, y: 205, r: 40 },
            { id: "brace", name: "오른쪽 지주부재 사이를 고정하는 보조부재가 없음", x: 440, y: 314, r: 40 },
          ],
        },
        { kind: "number", label: "(2) 지주부재 기울기", answer: 75, abs: 0, unit: "도 이하" },
        { kind: "number", label: "(3) 작업발판 폭", answer: 40, abs: 0, unit: "cm 이상" },
        { kind: "text", label: "(4) 지주부재 하단 조치", accept: ["미끄럼 방지장치", "미끄럼방지장치", "미끄럼 방지 장치", "미끄럼 방지"] },
      ],
      explanation:
        "작업자가 지주 바깥으로 나온 작업발판 끝부분에 서 있어 발판이 들리거나 뒤집힐 수 있고, 왼쪽 지주와 달리 오른쪽 지주에는 지주부재 사이를 고정하는 보조부재가 없어 다리가 벌어질 수 있다. 말비계는 지주부재 하단에 미끄럼 방지장치를 하고 근로자가 양측 끝부분에 올라서서 작업하지 않게 하며, 지주부재와 수평면의 기울기를 75도 이하로 하고 지주부재 사이를 고정하는 보조부재를 설치한다. 말비계 높이가 2 m를 초과하면 작업발판 폭을 40 cm 이상으로 한다. 예상 재해는 발판에서의 추락(떨어짐)이다.",
      basis: "안전보건규칙 제67조 제1호(미끄럼 방지장치·양측 끝부분 금지), 제2호(75도 이하·보조부재), 제3호(2m 초과 시 폭 40cm 이상)",
    },
    {
      id: "ci-v04",
      part: "video",
      area: "비계",
      points: 13,
      prompt:
        "장면은 이동식비계를 조립해 건물 외벽 위쪽을 칠하는 모습이다. (1) 장면에서 이동식비계 기준에 맞지 않는 위험 요소 3곳을 찾아 누르시오. (2) 이동식비계의 뜻밖의 갑작스러운 이동 또는 전도를 방지하기 위한 조치 2가지를 쓰시오.",
      scene: {
        svg: towerSvg,
        alt: "바퀴가 달린 두 단짜리 이동식비계가 건물 외벽 옆에 서 있다. 맨 위 작업발판에는 작은 접이식 사다리가 놓여 있고, 안전모를 쓴 작업자가 그 위에 올라가 붓으로 외벽 위쪽을 칠하고 있다.",
        caption: "장면: 이동식비계 위 외벽 도장",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (3곳)",
          count: 3,
          spots: [
            { id: "wheel", name: "바퀴를 브레이크·쐐기 등으로 고정하지 않음", x: 320, y: 356, r: 42 },
            { id: "top", name: "비계 최상부 작업발판에 안전난간이 없음", x: 278, y: 168, r: 30 },
            { id: "ladder", name: "작업발판 위에서 사다리를 사용해 작업함", x: 347, y: 160, r: 30 },
          ],
        },
        {
          kind: "list",
          label: "(2) 이동·전도 방지 조치 (2가지)",
          count: 2,
          options: [
            ["브레이크로 바퀴를 고정", "브레이크 고정", "바퀴 브레이크", "브레이크"],
            ["쐐기로 바퀴를 고정", "쐐기 고정", "바퀴 쐐기", "쐐기"],
            ["비계의 일부를 견고한 시설물에 고정", "견고한 시설물에 고정", "시설물에 고정", "벽에 고정"],
            ["아웃트리거 설치", "아웃트리거", "전도방지용 지지대 설치"],
          ],
        },
      ],
      explanation:
        "바퀴에 브레이크나 쐐기가 없어 비계가 움직일 수 있고, 맨 위 작업발판에는 안전난간이 없으며, 작업자는 작업발판 위에 사다리를 놓고 올라가 있다. 이동식비계는 바퀴를 브레이크·쐐기 등으로 고정한 다음 비계의 일부를 견고한 시설물에 고정하거나 아웃트리거를 설치해 갑작스러운 이동이나 전도를 막는다. 승강용 사다리는 견고하게 설치하고, 최상부에서 작업할 때는 안전난간을 설치하며, 작업발판은 항상 수평을 유지하고 그 위에서 안전난간을 딛거나 받침대·사다리를 사용해 작업하지 않는다. 작업발판의 최대적재하중은 250 kg을 넘지 않도록 한다.",
      basis: "안전보건규칙 제68조 제1호(브레이크·쐐기 고정, 시설물 고정·아웃트리거), 제2호(승강용사다리), 제3호(최상부 안전난간), 제4호(받침대·사다리 사용 금지), 제5호(250kg)",
    },
    {
      id: "ci-v05",
      part: "video",
      area: "비계",
      points: 12,
      prompt:
        "장면은 작업의자형 달비계에 앉아 건물 외벽을 칠하는 모습이다. 남색 줄은 작업대를 매단 작업용 섬유로프, 파란 줄은 구명줄이다. (1) 장면에서 로프 설치 기준에 맞지 않는 위험 요소 2곳을 찾아 누르시오. (2) 예상되는 재해 형태를 쓰시오. (3) 작업용 섬유로프와 구명줄을 설치·관리할 때 지켜야 할 사항 2가지를 쓰시오.",
      scene: {
        svg: chairSvg,
        alt: "건물 단면. 옥상 바닥의 고리에서 남색 줄과 파란 줄이 나와 옥상 끝 난간벽을 넘어 외벽 아래로 내려간다. 남색 줄에 매단 나무 작업대에 안전모와 안전대를 착용한 작업자가 앉아 롤러로 외벽을 칠하고 있고, 안전대의 죔줄은 파란 줄에 연결되어 있다.",
        caption: "장면: 작업의자형 달비계 외벽 도장",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "anchor", name: "작업용 섬유로프와 구명줄을 같은 고정점 하나에 결속함", x: 192, y: 60, r: 34 },
            { id: "edge", name: "로프가 옥상 끝 모서리에 닿는 부분에 보호 덮개가 없음", x: 358, y: 46, r: 30 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["추락", "떨어짐", "추락(떨어짐)", "떨어짐(추락)"] },
        {
          kind: "list",
          label: "(3) 설치·관리 사항 (2가지)",
          count: 2,
          options: [
            ["작업용 섬유로프와 구명줄은 다른 고정점에 결속", "서로 다른 고정점에 결속", "다른 고정점에 결속", "고정점 분리"],
            ["2개 이상의 견고한 고정점에 풀리지 않도록 결속", "2개 이상의 고정점에 결속", "두 개 이상 고정점"],
            ["로프에 보호 덮개를 씌움", "보호 덮개 설치", "보호덮개", "모서리 보호 조치"],
            ["고정점 로프에 경고표지 부착", "경고표지 부착", "작업 중 경고표지"],
            ["근로자의 조종 없이는 작업대가 하강하지 않도록 함", "임의 하강 방지"],
          ],
        },
      ],
      explanation:
        "옥상 고리 하나에 작업용 섬유로프와 구명줄을 함께 묶어 고정점이 풀리거나 부서지면 두 줄이 동시에 떨어지고, 두 줄이 옥상 끝의 각진 모서리에 그대로 걸려 마모·절단될 수 있다. 작업의자형 달비계는 작업용 섬유로프를 2개 이상의 견고한 고정점에 풀리지 않게 결속하고, 작업용 섬유로프와 구명줄은 다른 고정점에 결속한다. 로프가 구조물 끝부분이나 날카로운 물체에 절단·마모될 우려가 있으면 보호 덮개를 씌우고, 고정점의 로프는 다른 사람이 풀지 못하게 하고 작업 중임을 알리는 경고표지를 붙인다. 구명줄을 설치하고 근로자의 안전줄을 구명줄에 체결하게 한다. 예상 재해는 추락(떨어짐)이다.",
      basis: "안전보건규칙 제63조 제2항 제3호(2개 이상 견고한 고정점), 제4호(다른 고정점), 제6호(조종 없이 하강 금지), 제7호(경고표지), 제8호(보호 덮개), 제10호(구명줄·안전줄 체결)",
    },
    {
      id: "ci-v06",
      part: "video",
      area: "건설기계·장비",
      points: 12,
      prompt:
        "장면은 실내 천장 배관 작업에 쓰는 고소작업대(시저형)를 다른 위치로 옮기는 모습이다. 화살표는 이동 방향이다. (1) 장면에서 이동 중 위험 요소 2곳을 찾아 누르시오. (2) 고소작업대를 이동할 때 준수해야 할 사항 3가지를 쓰시오. (3) 작업대를 가장 낮게 내린 상태에서 작업자를 태우고 짧은 구간을 이동하려면 배치해야 하는 사람은?",
      scene: {
        svg: liftSvg,
        alt: "실내 바닥에서 시저형 고소작업대가 오른쪽으로 움직이고 있다. 작업대는 높이 올라가 있고 그 위에 안전모와 안전대를 착용한 작업자가 서 있다. 작업대 진행 방향 바닥에는 팔레트와 자재가 놓여 있다.",
        caption: "장면: 고소작업대 이동",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "raised", name: "작업대를 올린 채 작업자를 태우고 이동함", x: 258, y: 128, r: 42 },
            { id: "path", name: "이동통로에 장애물(팔레트·자재)이 있음", x: 456, y: 356, r: 38 },
          ],
        },
        {
          kind: "list",
          label: "(2) 이동 시 준수사항 (3가지)",
          count: 3,
          options: [
            ["작업대를 가장 낮게 내림", "작업대를 가장 낮게 내린다", "작업대 최저 위치", "작업대 하강"],
            ["작업자를 태우고 이동하지 않음", "작업자 탑승 이동 금지", "작업자를 태우고 이동하지 말 것", "탑승 이동 금지"],
            ["이동통로의 요철상태 또는 장애물의 유무 확인", "이동통로 요철 확인", "장애물 유무 확인", "이동통로 확인"],
          ],
        },
        { kind: "text", label: "(3) 배치하는 사람", accept: ["유도하는 사람", "유도자", "유도원", "신호수"] },
      ],
      explanation:
        "작업대를 높이 올린 채 작업자를 태우고 이동하고 있어 무게중심이 높아 넘어지기 쉽고, 진행 방향 바닥의 팔레트와 자재에 바퀴가 걸리면 전도될 수 있다. 고소작업대를 이동할 때는 작업대를 가장 낮게 내리고, 작업자를 태우고 이동하지 않으며, 이동통로의 요철상태와 장애물 유무를 확인한다. 이동 중 전도 등을 막기 위해 유도하는 사람을 배치하고 짧은 구간을 이동하는 경우에만 작업대를 가장 낮게 내린 상태에서 작업자를 태우고 이동할 수 있다. 설치할 때는 아웃트리거나 브레이크를 확실히 사용해 갑작스러운 이동을 막는다.",
      basis: "안전보건규칙 제186조 제3항 제1호(가장 낮게)·제2호(태우고 이동 금지, 유도하는 사람·짧은 구간 예외)·제3호(요철·장애물 확인), 제2항 제2호(아웃트리거·브레이크)",
    },
    {
      id: "ci-v07",
      part: "video",
      area: "건설기계·장비",
      points: 13,
      prompt:
        "장면은 콘크리트 펌프카로 위층 슬래브에 콘크리트를 타설하는 모습이다. (1) 장면에서 위험 요소 3곳을 찾아 누르시오. (2) 콘크리트 펌프카 등 콘크리트타설장비를 사용할 때 준수해야 할 사항 2가지를 쓰시오.",
      scene: {
        svg: pumpSvg,
        alt: "왼쪽에 아웃트리거를 편 콘크리트 펌프카가 서 있고, 붐이 비스듬히 올라가 오른쪽 공사 중인 건물 위층 슬래브 위까지 뻗어 있다. 붐 아래쪽에는 전봇대와 전선이 지나간다. 붐 끝 호스를 안전모를 쓴 작업자가 슬래브 끝에서 잡고 있다.",
        caption: "장면: 콘크리트 펌프카 타설",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (3곳)",
          count: 3,
          spots: [
            { id: "wire", name: "붐이 전선에 근접함(감전 위험)", x: 236, y: 124, r: 34 },
            { id: "outrigger", name: "아웃트리거가 받침 없이 무른 지반에 침하됨", x: 284, y: 344, r: 32 },
            { id: "edge", name: "호스를 잡은 작업자가 선 슬래브 끝에 안전난간이 없음", x: 452, y: 188, r: 32 },
          ],
        },
        {
          kind: "list",
          label: "(2) 준수사항 (2가지)",
          count: 2,
          options: [
            ["작업 시작 전 장비를 점검하고 이상 시 보수", "작업 전 장비 점검", "장비 점검 및 보수", "사전 점검"],
            ["호스의 요동 선회로 인한 추락 방지를 위해 안전난간 설치", "안전난간 설치", "슬래브 끝 안전난간 설치"],
            ["붐 조정 시 주변 전선 등에 의한 위험 예방 조치", "전선 접촉 방지 조치", "전선과 이격", "감전 방지 조치"],
            ["지반 침하나 아웃트리거 손상에 의한 전도 방지 조치", "전도 방지 조치", "지반 침하 방지", "아웃트리거 받침 보강", "받침판 설치"],
          ],
        },
      ],
      explanation:
        "붐이 전선 바로 옆을 지나 감전 위험이 있고, 오른쪽 아웃트리거는 받침 없이 무른 땅에 박혀 가라앉아 장비가 넘어질 수 있으며, 호스 끝을 잡은 작업자는 안전난간이 없는 슬래브 끝에 서 있어 호스가 요동하면 떨어질 수 있다. 콘크리트 플레이싱 붐·분배기·펌프카 등 콘크리트타설장비는 작업 시작 전에 점검해 이상을 즉시 보수하고, 건축물 난간 등에서 작업하는 근로자가 호스의 요동·선회로 추락하지 않도록 안전난간 설치 등의 조치를 하며, 붐을 조정할 때 주변 전선 등에 의한 위험을 예방하고, 지반 침하나 아웃트리거 등 지지구조물 손상으로 넘어질 우려가 있으면 이를 방지하는 조치를 한다.",
      basis: "안전보건규칙 제335조 제1호(작업 전 점검·보수), 제2호(호스 요동 추락 방지 안전난간), 제3호(붐 조정 시 전선 위험 예방), 제4호(지반 침하·아웃트리거 전도 방지)",
    },
    {
      id: "ci-v08",
      part: "video",
      area: "화재 예방",
      points: 12,
      prompt:
        "장면은 공사 중인 건물 위층에서 철골 기둥을 용접하는 모습이다. 아래층에는 단열재와 상자가 쌓여 있다. (1) 장면에서 화재 위험 요소 2곳을 찾아 누르시오. (2) 이 장소에서 용접 작업을 할 때 지정하여 용접 장소에 배치해야 하는 사람은? (3) 가연성물질이 있는 장소에서 화재위험작업을 할 때 준수해야 할 사항 2가지를 쓰시오.",
      scene: {
        svg: weldSvg,
        alt: "건물 단면. 위층 바닥에서 보안면을 쓴 작업자가 철골 기둥을 용접하고 있고, 불티가 튀어 위층 바닥의 뚫린 부분을 지나 아래층으로 떨어지고 있다. 아래층 바닥에는 단열재 판과 상자가 쌓여 있다.",
        caption: "장면: 위층 철골 용접",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 화재 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "opening", name: "불티가 떨어지는 바닥 개구부에 용접방화포 등 비산방지 조치가 없음", x: 332, y: 204, r: 32 },
            { id: "fuel", name: "불티가 떨어지는 아래층에 가연성 단열재가 방호 조치 없이 쌓여 있음", x: 360, y: 344, r: 36 },
          ],
        },
        { kind: "text", label: "(2) 배치할 사람", accept: ["화재감시자", "화재 감시자"] },
        {
          kind: "list",
          label: "(3) 준수사항 (2가지)",
          count: 2,
          options: [
            ["작업 준비 및 작업 절차 수립", "작업 절차 수립", "작업 준비"],
            ["작업장 내 위험물의 사용 보관 현황 파악", "위험물 현황 파악", "위험물 사용 보관 현황 파악"],
            ["인근 가연성물질에 대한 방호조치 및 소화기구 비치", "가연성물질 방호조치", "소화기구 비치", "소화기 비치"],
            ["용접불티 비산방지덮개 용접방화포 등 비산방지조치", "불티 비산방지조치", "용접방화포 설치", "비산방지덮개 설치"],
            ["인화성 액체의 증기 및 인화성 가스가 남아 있지 않도록 환기", "환기 조치", "인화성 가스 환기"],
            ["작업근로자에 대한 화재예방 및 피난교육 등 비상조치", "화재예방 및 피난교육", "피난교육"],
          ],
        },
      ],
      explanation:
        "용접 불티가 위층 바닥의 뚫린 부분으로 그대로 떨어지는데 방화포나 비산방지덮개가 없고, 그 아래층에는 불붙기 쉬운 단열재가 덮개 없이 쌓여 있다. 작업반경 11 m 이내에 가연성물질이 있는 장소에서 용접·용단을 하면 화재감시자를 지정해 배치한다. 가연성물질이 있는 장소의 화재위험작업은 작업 준비·절차 수립, 위험물 사용·보관 현황 파악, 인근 가연성물질 방호조치와 소화기구 비치, 용접불티 비산방지덮개·용접방화포 등 비산방지조치, 인화성 증기·가스가 남지 않도록 환기, 화재예방·피난교육 등 비상조치를 지키고, 작업 시작 전에 이를 확인한 뒤 작업하게 한다.",
      basis: "안전보건규칙 제241조 제2항 제1호~제6호(화재위험작업 준수사항), 제3항(작업 시작 전 확인), 제241조의2 제1항 제1호·제2호(11m, 화재감시자 배치)",
    },
  ],
};
