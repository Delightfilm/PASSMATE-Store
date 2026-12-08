import type { WrittenSet } from "../written-types";

/**
 * 산업안전기사 실기 답안 연습 (과목: 산업안전관리실무, 복합형: 필답형 + 작업형)
 * 근거: 산업안전보건기준에 관한 규칙 [시행 2026. 3. 2.] [고용노동부령 제450호] 법령 원문
 * (reports/practical-video-sources-20261204/law/산업안전보건기준에관한규칙_20260302.txt).
 * 재해율 계산은 표준 정의(도수율·강도율·연천인율)를 쓴다.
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
      (o.lanyard ? `<path d="M12 -48 Q ${(12 + o.lanyard[0]) / 2} ${Math.max(-48, o.lanyard[1]) + 14} ${o.lanyard[0]} ${o.lanyard[1]}" stroke="${HELMET}" stroke-width="3" fill="none"/><circle cx="${o.lanyard[0]}" cy="${o.lanyard[1]}" r="3.5" fill="none" stroke="${NAVY}" stroke-width="2"/>` : "")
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

/* ---------- 작업형 장면 ---------- */

const floor = (y = 370) =>
  `<rect x="0" y="${y}" width="640" height="${400 - y}" fill="${PALE}"/><line x1="0" y1="${y}" x2="640" y2="${y}" stroke="${NAVY}" stroke-width="2"/>`;

const scaffoldSvg = scene(
  // 건물 벽과 창
  `<rect x="96" y="16" width="448" height="354" rx="6" fill="#f1f5f9" stroke="${PALE}" stroke-width="2"/>` +
    [110, 470].map((x) => `<rect x="${x}" y="170" width="48" height="40" rx="4" fill="${LIGHT}" stroke="${GRAY}" stroke-width="1.5"/>`).join("") +
    floor() +
    // 아래 칸 가새
    `<path d="M150 286 L290 366 M290 286 L150 366 M290 286 L430 366 M430 286 L290 366" stroke="${GRAY}" stroke-width="3"/>` +
    // 비계 기둥과 맨 위 띠장
    [150, 290, 430].map((x) => `<line x1="${x}" y1="40" x2="${x}" y2="366" stroke="${NAVY}" stroke-width="6" stroke-linecap="round"/><rect x="${x - 13}" y="364" width="26" height="6" rx="2" fill="${NAVY}"/>`).join("") +
    `<line x1="150" y1="48" x2="430" y2="48" stroke="${GRAY}" stroke-width="4"/>` +
    // 작업발판 2개 층
    `<rect x="144" y="135" width="292" height="10" rx="3" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="144" y="275" width="292" height="10" rx="3" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 아래층 안전난간 (상부·중간 난간대, 발끝막이판)
    `<line x1="150" y1="215" x2="430" y2="215" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/>` +
    `<line x1="150" y1="243" x2="430" y2="243" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/>` +
    `<rect x="150" y="263" width="280" height="12" fill="${LIGHT}" stroke="${BLUE}" stroke-width="2"/>` +
    // 위층 작업자: 롤러로 벽 위쪽 작업
    `<line x1="249" y1="37" x2="251" y2="20" stroke="${NAVY}" stroke-width="3"/><rect x="234" y="8" width="34" height="12" rx="5" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    person({ x: 225, y: 135, helmet: true, harness: false, rArm: [24, -98], lArm: [-20, -46] }) +
    // 아래층 작업자: 안전대를 기둥에 걸고 작업
    person({ x: 372, y: 275, helmet: true, harness: true, lanyard: [56, -62], lArm: [-22, -56], rArm: [18, -42] }),
);

const openingSvg = scene(
  floor() +
    // 천장 슬래브와 기둥
    `<rect x="0" y="30" width="520" height="16" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="40" y="46" width="22" height="160" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="455" y="46" width="22" height="160" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    // 작업 바닥 슬래브 윗면(원근)과 개구부
    `<path d="M0 230 L520 230 L544 206 L0 206 Z" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M250 230 L340 230 L358 212 L268 212 Z" fill="${NAVY}"/>` +
    // 바닥 슬래브 앞면: 개구부에서 끊기고 오른쪽 끝은 건물 바깥
    `<rect x="0" y="230" width="250" height="18" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="340" y="230" width="180" height="18" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 아래층 기둥과 자재
    `<rect x="40" y="248" width="22" height="122" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="455" y="248" width="22" height="122" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="268" y="340" width="56" height="30" rx="3" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><rect x="278" y="318" width="36" height="22" rx="3" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    // 건물 밖 지면 표시
    `<path d="M540 370 L560 350 M570 370 L590 350 M600 370 L620 350" stroke="${GRAY}" stroke-width="2"/>` +
    // 상자를 들고 오른쪽으로 걷는 작업자
    person({ x: 160, y: 222, s: 1.05, helmet: true, lArm: [30, -76], rArm: [36, -66], lLeg: [-14, 0], rLeg: [12, 0] }) +
    `<rect x="181" y="114" width="50" height="40" rx="4" fill="#fde68a" stroke="${NAVY}" stroke-width="2"/><line x1="181" y1="132" x2="231" y2="132" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 이동 방향
    `<path d="M196 188 L228 188" stroke="${NAVY}" stroke-width="2.5"/><path d="M234 188 L224 182 L224 194 Z" fill="${NAVY}"/>`,
);

const ladderSvg = scene(
  floor() +
    // 천장과 조명기구
    `<rect x="0" y="22" width="640" height="26" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M305 48 L305 122 M385 48 L385 122" stroke="${NAVY}" stroke-width="2"/><rect x="290" y="122" width="110" height="12" rx="3" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    // 바닥에 고인 물
    `<ellipse cx="272" cy="372" rx="40" ry="7" fill="${LIGHT}" stroke="${BLUE}" stroke-width="2"/>` +
    // A형 이동식 사다리 (측면, 발판 높이 약 1.5 m)
    `<line x1="318" y1="280" x2="276" y2="368" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/>` +
    `<line x1="344" y1="280" x2="386" y2="368" stroke="${NAVY}" stroke-width="7" stroke-linecap="round"/>` +
    [302, 325, 348].map((y) => { const x = 318 - ((y - 280) * 42) / 88; return `<line x1="${x - 16}" y1="${y}" x2="${x + 4}" y2="${y}" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/>`; }).join("") +
    `<line x1="304" y1="325" x2="356" y2="325" stroke="${GRAY}" stroke-width="3"/>` +
    `<rect x="308" y="270" width="46" height="10" rx="3" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 사다리 맨 위에 선 작업자
    person({ x: 331, y: 270, helmet: false, lArm: [-14, -136], rArm: [16, -138], lLeg: [-7, 0], rLeg: [7, 0] }) +
    // 바닥의 공구함
    `<rect x="470" y="340" width="70" height="30" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><rect x="492" y="332" width="26" height="8" rx="2" fill="none" stroke="${NAVY}" stroke-width="2"/>`,
);

const pressSvg = scene(
  floor() +
    // 프레스 몸체
    `<rect x="330" y="320" width="200" height="50" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="480" y="80" width="50" height="240" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="330" y="70" width="200" height="56" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<circle cx="560" cy="98" r="24" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/><circle cx="560" cy="98" r="5" fill="${NAVY}"/>` +
    // 슬라이드와 상형, 볼스터와 하형
    `<rect x="350" y="126" width="84" height="92" rx="3" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="356" y="218" width="72" height="14" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="340" y="300" width="140" height="20" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="356" y="284" width="72" height="16" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    // 슬라이드 움직임
    `<path d="M452 140 L452 196" stroke="${NAVY}" stroke-width="3"/><path d="M452 204 L445 192 L459 192 Z" fill="${NAVY}"/><path d="M452 132 L445 144 L459 144 Z" fill="${NAVY}"/>` +
    // 발 스위치와 배선
    `<rect x="246" y="352" width="54" height="18" rx="4" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/><path d="M252 352 L296 340 L296 352" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M300 364 Q316 368 330 352" stroke="${NAVY}" stroke-width="2" fill="none"/>` +
    // 작업자: 손으로 소재를 금형 사이에 넣음, 왼발은 발 스위치 위
    person({ x: 300, y: 370, s: 1.28, helmet: false, rArm: [62, -72], lArm: [-16, -46], lLeg: [-12, -18], rLeg: [10, 0] }) +
    `<rect x="362" y="276" width="44" height="8" rx="2" fill="#fde68a" stroke="${NAVY}" stroke-width="1.5"/>`,
);

/** 컨베이어 장면은 1.3배로 키워 그린다: 화면 좌표 = 1.3 × 그림 좌표 + (-102, -127) */
const conveyorSvg = scene(
  `<rect x="0" y="0" width="640" height="354" fill="#f8fafc"/>` +
    floor(354) +
    `<g transform="translate(-102 -127) scale(1.3)">` +
    // 다리
    [150, 280].map((x) => `<line x1="${x}" y1="272" x2="${x}" y2="368" stroke="${NAVY}" stroke-width="6" stroke-linecap="round"/>`).join("") +
    `<line x1="462" y1="272" x2="462" y2="368" stroke="${NAVY}" stroke-width="6" stroke-linecap="round"/>` +
    // 벨트와 풀리
    `<path d="M110 228 L470 228 A22 22 0 0 1 470 272 L110 272 A22 22 0 0 1 110 228 Z" fill="${LIGHT}" stroke="${NAVY}" stroke-width="3"/>` +
    `<circle cx="110" cy="250" r="18" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/><circle cx="110" cy="250" r="4" fill="${NAVY}"/>` +
    `<circle cx="470" cy="250" r="18" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/><circle cx="470" cy="250" r="4" fill="${NAVY}"/>` +
    // 운반물과 진행 방향
    `<rect x="170" y="194" width="44" height="34" rx="3" fill="#fde68a" stroke="${NAVY}" stroke-width="2"/><rect x="280" y="194" width="44" height="34" rx="3" fill="#fde68a" stroke="${NAVY}" stroke-width="2"/>` +
    [120, 230, 340].map((x) => `<path d="M${x} 212 L${x + 36} 212" stroke="${BLUE}" stroke-width="3"/><path d="M${x + 42} 212 L${x + 32} 206 L${x + 32} 218 Z" fill="${BLUE}"/>`).join("") +
    // 구동 전동기와 노출된 V벨트
    `<rect x="330" y="318" width="54" height="40" rx="5" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/><rect x="320" y="358" width="74" height="10" rx="2" fill="${NAVY}"/>` +
    `<circle cx="372" cy="330" r="11" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>` +
    `<circle cx="470" cy="250" r="12" fill="none" stroke="${NAVY}" stroke-width="2"/>` +
    `<line x1="364" y1="321" x2="461" y2="242" stroke="${NAVY}" stroke-width="4"/><line x1="381" y1="338" x2="479" y2="258" stroke="${NAVY}" stroke-width="4"/>` +
    // 작업자: 운전 중인 끝 풀리 쪽으로 손을 넣음
    person({ x: 532, y: 368, s: 1.2, helmet: true, lArm: [-55, -114], rArm: [14, -42] }) +
    `</g>`,
);

const manholeSvg = scene(
  // 하늘 쪽 건물 윤곽
  `<rect x="30" y="40" width="100" height="170" fill="#f1f5f9" stroke="${PALE}" stroke-width="2"/><rect x="530" y="70" width="90" height="140" fill="#f1f5f9" stroke="${PALE}" stroke-width="2"/>` +
    // 지면 단면
    `<rect x="0" y="210" width="640" height="190" fill="${PALE}"/><line x1="0" y1="210" x2="260" y2="210" stroke="${NAVY}" stroke-width="2"/><line x1="360" y1="210" x2="640" y2="210" stroke="${NAVY}" stroke-width="2"/>` +
    // 맨홀 내부와 사다리
    `<rect x="260" y="210" width="100" height="190" fill="#f8fafc"/><line x1="260" y1="210" x2="260" y2="400" stroke="${NAVY}" stroke-width="3"/><line x1="360" y1="210" x2="360" y2="400" stroke="${NAVY}" stroke-width="3"/>` +
    `<line x1="276" y1="220" x2="276" y2="400" stroke="${GRAY}" stroke-width="5"/><line x1="344" y1="220" x2="344" y2="400" stroke="${GRAY}" stroke-width="5"/>` +
    [240, 272, 304, 336, 368].map((y) => `<line x1="276" y1="${y}" x2="344" y2="${y}" stroke="${GRAY}" stroke-width="5"/>`).join("") +
    // 열어 둔 맨홀 뚜껑
    `<ellipse cx="430" cy="206" rx="44" ry="8" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    // 내려가는 작업자
    person({ x: 310, y: 310, s: 1.3, helmet: true, lArm: [-24, -84], rArm: [24, -84], lLeg: [-10, 0], rLeg: [10, -22] }) +
    // 지상의 라바콘과 공구함
    `<path d="M160 210 L178 156 L196 210 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><rect x="150" y="206" width="56" height="7" rx="2" fill="${NAVY}"/>` +
    `<rect x="490" y="184" width="60" height="26" rx="4" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><rect x="509" y="176" width="22" height="8" rx="2" fill="none" stroke="${NAVY}" stroke-width="2"/>`,
);

const panelSvg = scene(
  `<rect x="0" y="0" width="640" height="370" fill="#f8fafc"/>` +
    floor() +
    // 분전반 함과 열린 문
    `<rect x="340" y="80" width="150" height="220" rx="4" fill="${PALE}" stroke="${NAVY}" stroke-width="3"/>` +
    `<path d="M490 82 L548 100 L548 282 L490 298 Z" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><circle cx="538" cy="190" r="4" fill="${NAVY}"/>` +
    // 주 차단기와 분기 차단기
    `<rect x="372" y="96" width="86" height="42" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><rect x="408" y="102" width="14" height="18" rx="2" fill="${NAVY}"/>` +
    [356, 384, 412, 440].map((x) => `<rect x="${x}" y="156" width="20" height="32" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><rect x="${x + 6}" y="160" width="8" height="10" rx="1" fill="${NAVY}"/>`).join("") +
    // 배선과 노출된 단자대
    [366, 394, 422, 450].map((x) => `<line x1="${x}" y1="188" x2="${x}" y2="236" stroke="${NAVY}" stroke-width="2"/>`).join("") +
    `<rect x="352" y="236" width="112" height="44" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>` +
    [366, 394, 422, 450].map((x) => `<rect x="${x - 7}" y="244" width="14" height="28" fill="${HELMET}" stroke="${NAVY}" stroke-width="1.5"/><circle cx="${x}" cy="252" r="3" fill="${NAVY}"/>`).join("") +
    // 작업자: 맨손으로 드라이버를 단자에 댐
    person({ x: 296, y: 370, s: 1.25, helmet: true, rArm: [62, -96], lArm: [-12, -40] }) +
    `<line x1="376" y1="250" x2="396" y2="254" stroke="${NAVY}" stroke-width="3" stroke-linecap="round"/><line x1="362" y1="247" x2="376" y2="250" stroke="${HELMET}" stroke-width="6" stroke-linecap="round"/>` +
    // 바닥: 물웅덩이를 지나는 이동전선과 작업등
    `<ellipse cx="170" cy="373" rx="56" ry="7" fill="${LIGHT}" stroke="${BLUE}" stroke-width="2"/>` +
    `<path d="M60 362 Q100 372 140 368 M156 368 Q200 368 236 364 Q250 360 256 330" stroke="${NAVY}" stroke-width="4" fill="none"/>` +
    `<path d="M140 368 L144 362 L148 372 L152 362 L156 368" stroke="${HELMET}" stroke-width="2.5" fill="none"/>` +
    `<path d="M148 352 L150 359 M140 356 L145 361 M157 356 L152 361" stroke="${RED}" stroke-width="2"/>` +
    `<rect x="248" y="312" width="18" height="22" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M36 346 L60 346 L66 366 L30 366 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/><circle cx="48" cy="342" r="8" fill="#fef3c7" stroke="${NAVY}" stroke-width="2"/>`,
);

const craneSvg = scene(
  floor() +
    // 아웃트리거
    `<path d="M40 330 L20 330 L20 362" stroke="${NAVY}" stroke-width="6" fill="none"/><rect x="8" y="362" width="26" height="8" fill="${NAVY}"/>` +
    `<path d="M220 330 L250 330 L250 362" stroke="${NAVY}" stroke-width="6" fill="none"/><rect x="237" y="362" width="26" height="8" fill="${NAVY}"/>` +
    // 차체와 바퀴
    `<rect x="40" y="306" width="190" height="40" rx="5" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M180 306 L180 270 L214 270 L230 290 L230 306 Z" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/><rect x="190" y="278" width="20" height="14" rx="2" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>` +
    [70, 110, 200].map((x) => `<circle cx="${x}" cy="352" r="15" fill="${NAVY}"/><circle cx="${x}" cy="352" r="5" fill="${GRAY}"/>`).join("") +
    // 선회체와 붐
    `<rect x="78" y="276" width="80" height="30" rx="4" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M108 282 L432 64 L440 76 L122 296 Z" fill="${HELMET}" stroke="${NAVY}" stroke-width="2"/>` +
    // 와이어로프와 훅 블록, 해지장치 없는 훅
    `<line x1="436" y1="72" x2="436" y2="110" stroke="${NAVY}" stroke-width="2.5"/>` +
    `<rect x="420" y="110" width="32" height="28" rx="4" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>` +
    `<path d="M436 138 L436 154 C436 174 460 176 460 158" stroke="${NAVY}" stroke-width="6" fill="none" stroke-linecap="round"/>` +
    // 줄걸이와 인양물
    `<path d="M440 170 L380 214 M440 170 L494 214" stroke="${NAVY}" stroke-width="2.5"/>` +
    `<rect x="366" y="214" width="140" height="22" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/><line x1="366" y1="225" x2="506" y2="225" stroke="${NAVY}" stroke-width="1.5"/>` +
    // 이동 방향
    `<path d="M520 224 L560 224" stroke="${NAVY}" stroke-width="2.5"/><path d="M566 224 L556 218 L556 230 Z" fill="${NAVY}"/>` +
    // 인양물 아래의 작업자
    person({ x: 440, y: 370, helmet: true, lArm: [-18, -46], rArm: [24, -116] }) +
    // 오른쪽 자재
    `<rect x="560" y="340" width="64" height="30" rx="2" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>`,
);

export const industrialSafetySet: WrittenSet = {
  slug: "산업안전기사",
  subject: "산업안전관리실무",
  timeLimitSeconds: 9000,
  parts: [
    { id: "written", name: "필답형", seconds: 5400, points: 55 },
    { id: "video", name: "작업형", seconds: 3600, points: 45 },
  ],
  items: [
    /* ===================== 필답형 ===================== */
    {
      id: "is-w01",
      part: "written",
      area: "추락 재해 예방",
      points: 5,
      prompt:
        "산업안전보건기준에 관한 규칙에 따른 안전난간의 구조 기준이다. (1) 안전난간의 구성 요소 4가지를 쓰시오. (2) 상부 난간대는 바닥면등으로부터 몇 cm 이상 지점에 설치하는가? (3) 발끝막이판은 바닥면등으로부터 몇 cm 이상의 높이를 유지하는가? (4) 안전난간은 가장 취약한 지점에서 가장 취약한 방향으로 작용하는 몇 kg 이상의 하중에 견뎌야 하는가?",
      blanks: [
        {
          kind: "list",
          label: "(1) 구성 요소 (4가지)",
          count: 4,
          options: [["상부 난간대", "상부난간"], ["중간 난간대", "중간난간"], ["발끝막이판", "발끝막이", "토보드"], ["난간기둥", "난간 지주"]],
        },
        { kind: "number", label: "(2) 상부 난간대 높이", answer: 90, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(3) 발끝막이판 높이", answer: 10, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(4) 견뎌야 하는 하중", answer: 100, abs: 0, unit: "kg 이상" },
      ],
      explanation:
        "안전난간은 상부 난간대, 중간 난간대, 발끝막이판, 난간기둥으로 구성한다. 상부 난간대는 바닥면등으로부터 90 cm 이상에 설치하고, 120 cm 이하에 설치하면 중간 난간대를 그 중간에, 120 cm 이상이면 중간 난간대를 2단 이상 균등하게 두어 상하 간격을 60 cm 이하로 한다. 발끝막이판은 10 cm 이상, 난간대는 지름 2.7 cm 이상의 금속제 파이프 등으로 하며, 가장 취약한 지점·방향의 100 kg 이상 하중에 견뎌야 한다.",
      basis: "안전보건규칙 제13조 제1호(구성), 제2호(상부 90cm 이상·중간 난간대·60cm 이하), 제3호(발끝막이판 10cm 이상), 제6호(지름 2.7cm), 제7호(100kg 이상)",
    },
    {
      id: "is-w02",
      part: "written",
      area: "추락 재해 예방",
      points: 5,
      prompt:
        "비계의 작업발판에 관한 기준이다. (1) 작업발판을 설치해야 하는 비계(달비계·달대비계·말비계 제외)의 높이는 몇 m 이상인가? (2) 작업발판의 폭은 몇 cm 이상인가? (3) 발판재료 간의 틈은 몇 cm 이하인가? (외줄비계·선박 건조작업 등의 예외는 제외한다) (4) 이동식비계 작업발판의 최대적재하중은 몇 kg을 초과하지 않도록 하는가?",
      blanks: [
        { kind: "number", label: "(1) 비계 높이", answer: 2, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(2) 작업발판 폭", answer: 40, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(3) 발판재료 간 틈", answer: 3, abs: 0, unit: "cm 이하" },
        { kind: "number", label: "(4) 이동식비계 최대적재하중", answer: 250, abs: 0, unit: "kg" },
      ],
      explanation:
        "비계(달비계·달대비계·말비계 제외)의 높이가 2 m 이상인 작업장소에는 폭 40 cm 이상, 발판재료 간 틈 3 cm 이하인 작업발판을 설치하고, 추락 위험이 있는 곳에는 안전난간을 설치한다. 작업발판재료는 둘 이상의 지지물에 연결하거나 고정해 뒤집히거나 떨어지지 않게 한다. 이동식비계는 바퀴를 브레이크·쐐기로 고정하고, 최상부 작업 시 안전난간을 설치하며, 작업발판의 최대적재하중은 250 kg을 넘지 않도록 한다.",
      basis: "안전보건규칙 제56조 각 호 외 부분(높이 2m 이상)·제2호(폭 40cm·틈 3cm)·제4호·제6호, 제68조 제1호·제3호·제5호(250kg)",
    },
    {
      id: "is-w03",
      part: "written",
      area: "통로",
      points: 5,
      prompt:
        "사다리식 통로를 설치할 때의 기준이다. 빈칸에 알맞은 수치를 쓰시오. (1) 발판과 벽 사이는 ○ cm 이상의 간격을 유지 (2) 폭은 ○ cm 이상 (3) 사다리의 상단은 걸쳐놓은 지점으로부터 ○ cm 이상 올라가도록 (4) 통로의 길이가 10 m 이상이면 ○ m 이내마다 계단참 설치 (5) 기울기는 ○도 이하 (고정식 사다리식 통로 제외)",
      blanks: [
        { kind: "number", label: "(1) 발판과 벽 사이 간격", answer: 15, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(2) 폭", answer: 30, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(3) 상단 돌출 길이", answer: 60, abs: 0, unit: "cm 이상" },
        { kind: "number", label: "(4) 계단참 간격", answer: 5, abs: 0, unit: "m 이내" },
        { kind: "number", label: "(5) 기울기", answer: 75, abs: 0, unit: "도 이하" },
      ],
      explanation:
        "사다리식 통로는 견고한 구조로 하고 발판 간격을 일정하게 하며, 발판과 벽 사이 15 cm 이상, 폭 30 cm 이상, 상단은 걸쳐놓은 지점에서 60 cm 이상 올라가게 한다. 길이가 10 m 이상이면 5 m 이내마다 계단참을 두고, 기울기는 75도 이하로 한다. 고정식 사다리식 통로는 90도 이하로 하되 높이 7 m 이상이면 바닥에서 2.5 m 지점부터 등받이울을 설치한다(이동이 곤란하면 개인용 추락 방지 시스템과 전신안전대).",
      basis: "안전보건규칙 제24조 제1항 제4호(15cm), 제5호(30cm), 제7호(60cm), 제8호(10m 이상·5m 이내), 제9호(75도·고정식 90도·7m·2.5m 등받이울)",
    },
    {
      id: "is-w04",
      part: "written",
      area: "보호구",
      points: 5,
      prompt:
        "사업주가 작업조건에 맞게 지급하고 착용하도록 해야 하는 보호구를 쓰시오. (1) 높이 또는 깊이 2 m 이상의 추락할 위험이 있는 장소에서 하는 작업 (2) 물체가 흩날릴 위험이 있는 작업 (3) 용접 시 불꽃이나 물체가 흩날릴 위험이 있는 작업 (4) 감전의 위험이 있는 작업 (5) 고열에 의한 화상 등의 위험이 있는 작업",
      blanks: [
        { kind: "text", label: "(1) 2 m 이상 추락 위험 장소", accept: ["안전대", "전신안전대", "전신 안전대"] },
        { kind: "text", label: "(2) 물체가 흩날리는 작업", accept: ["보안경"] },
        { kind: "text", label: "(3) 용접 불꽃·물체가 흩날리는 작업", accept: ["보안면", "용접용 보안면"] },
        { kind: "text", label: "(4) 감전 위험 작업", accept: ["절연용 보호구", "절연보호구"] },
        { kind: "text", label: "(5) 고열 화상 위험 작업", accept: ["방열복"] },
      ],
      explanation:
        "보호구는 작업하는 근로자 수 이상으로 지급하고 착용하도록 해야 한다. 물체의 낙하·비래 또는 추락 위험 작업은 안전모, 높이·깊이 2 m 이상의 추락 위험 장소는 안전대, 물체의 낙하·충격·끼임·감전·정전기 대전 위험은 안전화, 물체가 흩날리는 작업은 보안경, 용접 불꽃·물체가 흩날리는 작업은 보안면, 감전 위험은 절연용 보호구, 고열 화상 위험은 방열복, 선창 등 분진이 심한 하역작업은 방진마스크이다. 보안경(흩날림)과 보안면(용접)을 바꿔 쓰지 않도록 구별한다.",
      basis: "안전보건규칙 제32조 제1항 제1호~제8호(안전모·안전대·안전화·보안경·보안면·절연용 보호구·방열복·방진마스크)",
    },
    {
      id: "is-w05",
      part: "written",
      area: "밀폐공간",
      points: 5,
      prompt:
        "밀폐공간 작업의 '적정공기' 기준이다. 빈칸에 알맞은 수치를 쓰시오. 산소농도 ( ① )% 이상 ( ② )% 미만, 이산화탄소 농도 ( ③ )% 미만, 일산화탄소 농도 ( ④ )ppm 미만, 황화수소 농도 ( ⑤ )ppm 미만",
      blanks: [
        { kind: "number", label: "① 산소농도 하한", answer: 18, abs: 0, unit: "% 이상" },
        { kind: "number", label: "② 산소농도 상한", answer: 23.5, abs: 0, unit: "% 미만" },
        { kind: "number", label: "③ 이산화탄소", answer: 1.5, abs: 0, unit: "% 미만" },
        { kind: "number", label: "④ 일산화탄소", answer: 30, abs: 0, unit: "ppm 미만" },
        { kind: "number", label: "⑤ 황화수소", answer: 10, abs: 0, unit: "ppm 미만" },
      ],
      explanation:
        "적정공기는 산소 18% 이상 23.5% 미만, 이산화탄소 1.5% 미만, 일산화탄소 30 ppm 미만, 황화수소 10 ppm 미만인 공기이다. 산소결핍은 공기 중 산소농도가 18% 미만인 상태이다. 이산화탄소는 %, 일산화탄소·황화수소는 ppm 단위라는 점과 '이상·미만' 경계를 함께 외운다. 작업 시작 전(중단 후 재개 포함)에 지정된 사람이 산소·유해가스 농도를 측정해 적정공기 여부를 평가한다.",
      basis: "안전보건규칙 제618조 제3호(적정공기 18%·23.5%·1.5%·30ppm·10ppm), 제4호(산소결핍 18% 미만), 제619조의2 제1항(작업 시작 전 측정)",
    },
    {
      id: "is-w06",
      part: "written",
      area: "전기 안전",
      points: 5,
      prompt:
        "감전방지용 누전차단기에 관한 기준이다. (1) 누전차단기를 설치해야 하는 이동형 또는 휴대형 전기기계·기구의 대지전압 기준은 몇 V 초과인가? (2) 전기기계·기구에 설치하는 누전차단기의 정격감도전류는 몇 mA 이하인가? (3) 그 작동시간은 몇 초 이내인가? (4) 정격전부하전류가 50 A 이상인 전기기계·기구에 접속되는 누전차단기는 오작동 방지를 위해 정격감도전류를 몇 mA 이하로 할 수 있는가? (5) 그때 작동시간은 몇 초 이내로 할 수 있는가?",
      blanks: [
        { kind: "number", label: "(1) 대지전압 기준", answer: 150, abs: 0, unit: "V 초과" },
        { kind: "number", label: "(2) 정격감도전류", answer: 30, abs: 0, unit: "mA 이하" },
        { kind: "number", label: "(3) 작동시간", answer: 0.03, abs: 0, unit: "초 이내" },
        { kind: "number", label: "(4) 50 A 이상 기기의 정격감도전류", answer: 200, abs: 0, unit: "mA 이하" },
        { kind: "number", label: "(5) 50 A 이상 기기의 작동시간", answer: 0.1, abs: 0, unit: "초 이내" },
      ],
      explanation:
        "누전차단기 설치 대상은 대지전압 150 V 초과 이동형·휴대형 기기, 물 등 도전성 액체가 있는 습윤장소의 저압용 기기, 철판·철골 위 등 도전성이 높은 장소의 이동형·휴대형 기기, 임시배선 장소의 이동형·휴대형 기기이다. 정격감도전류 30 mA 이하, 작동시간 0.03초 이내가 원칙이며, 정격전부하전류 50 A 이상 기기는 200 mA 이하·0.1초 이내로 할 수 있다. 이중절연 구조, 절연대 위 등 감전 위험이 없는 장소, 비접지방식 전로는 적용하지 않는다.",
      basis: "안전보건규칙 제304조 제1항 제1호~제4호(150V 초과 등 대상), 제3항(적용 제외), 제5항 제1호(30mA·0.03초, 50A 이상 200mA·0.1초)",
    },
    {
      id: "is-w07",
      part: "written",
      area: "양중기",
      points: 5,
      prompt:
        "양중기 와이어로프 등 달기구의 안전계수는 달기구 절단하중의 값을 그 달기구에 걸리는 하중의 최대값으로 나눈 값이다. (1) 근로자가 탑승하는 운반구를 지지하는 달기와이어로프의 안전계수 기준은? (2) 화물의 하중을 직접 지지하는 달기와이어로프의 안전계수 기준은? (3) 절단하중이 60 kN인 달기와이어로프로 화물의 하중을 직접 지지할 때 걸 수 있는 하중의 최대값을 구하시오. (4) 와이어로프 지름의 감소가 공칭지름의 몇 %를 초과하면 사용할 수 없는가?",
      blanks: [
        { kind: "number", label: "(1) 탑승 운반구 지지", answer: 10, abs: 0, unit: "이상" },
        { kind: "number", label: "(2) 화물 하중 직접 지지", answer: 5, abs: 0, unit: "이상" },
        { kind: "number", label: "(3) 최대 하중", answer: 12, unit: "kN" },
        { kind: "number", label: "(4) 지름 감소 기준", answer: 7, abs: 0, unit: "% 초과" },
      ],
      showWork: true,
      explanation:
        "안전계수 기준은 근로자 탑승 운반구를 지지하는 달기와이어로프·달기체인 10 이상, 화물 하중을 직접 지지하는 것 5 이상, 훅·샤클·클램프·리프팅 빔 3 이상, 그 밖의 경우 4 이상이다. 안전계수 = 절단하중 ÷ 최대하중이므로 최대하중 = 60 kN ÷ 5 = 12 kN이다. 이음매가 있는 것, 한 꼬임에서 끊어진 소선 수가 10% 이상인 것, 지름 감소가 공칭지름의 7%를 초과하는 것, 꼬인 것, 심하게 변형·부식된 것, 열과 전기충격으로 손상된 것은 사용하지 않는다.",
      basis: "안전보건규칙 제163조 제1항 본문(안전계수 정의)·제1호(10)·제2호(5)·제3호(3)·제4호(4), 제166조(제63조 제1항 제1호 준용: 소선 10%·지름 7% 초과)",
    },
    {
      id: "is-w08",
      part: "written",
      area: "재해 통계",
      points: 5,
      prompt:
        "어느 사업장의 연평균 근로자는 400명이고, 1일 8시간씩 연간 300일 근무하였다. 이 기간에 재해가 6건 발생해 재해자 6명이 나왔고, 근로손실일수는 합계 1,200일이었다. (1) 도수율 (2) 강도율 (3) 연천인율을 구하시오. (도수율 = 재해건수 ÷ 연근로시간수 × 1,000,000, 강도율 = 근로손실일수 ÷ 연근로시간수 × 1,000, 연천인율 = 연간 재해자수 ÷ 연평균 근로자수 × 1,000)",
      blanks: [
        { kind: "number", label: "(1) 도수율", answer: 6.25 },
        { kind: "number", label: "(2) 강도율", answer: 1.25 },
        { kind: "number", label: "(3) 연천인율", answer: 15 },
      ],
      showWork: true,
      explanation:
        "연근로시간수 = 400명 × 8시간 × 300일 = 960,000시간이다. 도수율 = 6 ÷ 960,000 × 1,000,000 = 6.25로, 100만 근로시간당 재해건수이다. 강도율 = 1,200 ÷ 960,000 × 1,000 = 1.25로, 1,000 근로시간당 근로손실일수이다. 연천인율 = 6 ÷ 400 × 1,000 = 15로, 근로자 1,000명당 1년간 재해자수이다. 도수율은 건수, 연천인율은 사람 수를 쓰고 곱하는 수(100만·1,000·1,000)를 섞지 않는다.",
      basis: "재해율 표준 정의(도수율=재해건수/연근로시간×10^6, 강도율=근로손실일수/연근로시간×10^3, 연천인율=재해자수/연평균근로자수×10^3); 법령 원문 밖 일반 안전관리 개념, 계산은 검증 스크립트로 재계산",
    },
    {
      id: "is-w09",
      part: "written",
      area: "추락 재해 예방",
      points: 5,
      prompt:
        "추락방호망과 낙하물 방지망의 설치 기준이다. (1) 작업면으로부터 추락방호망 설치지점까지의 수직거리는 몇 m를 초과하지 않아야 하는가? (2) 추락방호망의 처짐은 짧은 변 길이의 몇 % 이상이 되도록 하는가? (3) 건축물 바깥쪽에 설치하는 추락방호망의 내민 길이는 벽면으로부터 몇 m 이상인가? (4) 낙하물 방지망의 내민 길이는 벽면으로부터 몇 m 이상인가? (5) 낙하물 방지망과 수평면의 각도 범위를 쓰시오(○도 이상 ○도 이하).",
      blanks: [
        { kind: "number", label: "(1) 수직거리", answer: 10, abs: 0, unit: "m 이하" },
        { kind: "number", label: "(2) 처짐", answer: 12, abs: 0, unit: "% 이상" },
        { kind: "number", label: "(3) 추락방호망 내민 길이", answer: 3, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(4) 낙하물 방지망 내민 길이", answer: 2, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(5) 각도 하한", answer: 20, abs: 0, unit: "도 이상" },
        { kind: "number", label: "(5) 각도 상한", answer: 30, abs: 0, unit: "도 이하" },
      ],
      explanation:
        "추락방호망은 작업면에서 가까운 지점에 수평으로 설치하고, 작업면에서 망까지의 수직거리는 10 m를 넘지 않게 하며, 망의 처짐은 짧은 변 길이의 12% 이상으로 한다. 건축물 바깥쪽에 설치할 때 내민 길이는 3 m 이상이며, 그물코 20 mm 이하 추락방호망은 낙하물 방지망을 설치한 것으로 본다. 낙하물 방지망·방호선반은 높이 10 m 이내마다 설치하고 내민 길이 2 m 이상, 수평면과의 각도 20도 이상 30도 이하로 한다. 추락방호망(3 m)과 낙하물 방지망(2 m)의 내민 길이를 구별한다.",
      basis: "안전보건규칙 제42조 제2항 제1호(10m 초과 금지)·제2호(12%)·제3호(3m·그물코 20mm), 제14조 제3항 제1호(10m 이내·2m 이상)·제2호(20도~30도)",
    },
    {
      id: "is-w10",
      part: "written",
      area: "차량계 하역운반기계",
      points: 5,
      prompt:
        "지게차 헤드가드와 운전위치 이탈 시 조치에 관한 기준이다. 헤드가드의 강도는 지게차 최대하중의 2배 값(4톤을 넘는 값은 4톤으로 한다)의 등분포정하중에 견딜 수 있어야 한다. (1) 최대하중 1.5톤인 지게차 헤드가드가 견뎌야 하는 등분포정하중은 몇 톤인가? (2) 최대하중 3톤인 지게차는 몇 톤인가? (3) 헤드가드 상부틀의 각 개구의 폭 또는 길이는 몇 cm 미만인가? (4) 운전자가 운전위치를 이탈할 때 지켜야 할 사항 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 최대하중 1.5톤", answer: 3, unit: "톤" },
        { kind: "number", label: "(2) 최대하중 3톤", answer: 4, unit: "톤" },
        { kind: "number", label: "(3) 상부틀 개구", answer: 16, abs: 0, unit: "cm 미만" },
        {
          kind: "list",
          label: "(4) 운전위치 이탈 시 조치 (2가지)",
          count: 2,
          options: [
            ["포크를 지면에 내린다", "포크를 가장 낮은 위치에 내린다", "포크를 지면에 내려 둔다", "포크를 가장 낮은 위치 또는 지면에 내려 둘 것", "포크 하강", "포크를 내린다", "포크를 바닥에 내린다"],
            ["원동기를 정지시키고 브레이크를 건다", "원동기 정지", "엔진 정지", "브레이크를 확실히 건다", "브레이크 체결", "주차 브레이크를 건다", "원동기를 정지시키고 브레이크를 확실히 거는 등 갑작스러운 이동을 방지"],
            ["시동키를 분리한다", "시동키 분리", "시동키를 뺀다", "키를 뺀다", "시동키를 운전대에서 분리", "열쇠 분리"],
          ],
        },
      ],
      showWork: true,
      explanation:
        "헤드가드 강도 기준은 최대하중의 2배 값이며 4톤을 넘으면 4톤으로 한다. 1.5톤 지게차는 1.5 × 2 = 3톤, 3톤 지게차는 3 × 2 = 6톤이지만 상한을 적용해 4톤이다. 상부틀 각 개구의 폭 또는 길이는 16 cm 미만이어야 한다. 운전위치를 이탈할 때는 포크 등을 가장 낮은 위치 또는 지면에 내려 두고, 원동기를 정지시키고 브레이크를 확실히 걸어 갑작스러운 이동을 막으며, 시동키를 운전대에서 분리한다(운전석 잠금 등으로 다른 사람이 운전하지 못하게 한 경우 제외).",
      basis: "안전보건규칙 제180조 제1호(최대하중 2배·4톤 상한)·제2호(개구 16cm 미만), 제99조 제1항 제1호~제3호(포크 하강·원동기 정지·브레이크·시동키 분리)",
    },
    {
      id: "is-w11",
      part: "written",
      area: "작업장 시설",
      points: 4,
      prompt:
        "근로자가 상시 작업하는 장소의 작업면 조도 기준이다(갱내 작업장과 감광재료를 취급하는 작업장은 제외한다). 빈칸에 알맞은 값을 쓰시오. (1) 초정밀작업 ○ lux 이상 (2) 정밀작업 ○ lux 이상 (3) 보통작업 ○ lux 이상 (4) 그 밖의 작업 ○ lux 이상",
      blanks: [
        { kind: "number", label: "(1) 초정밀작업", answer: 750, abs: 0, unit: "lux 이상" },
        { kind: "number", label: "(2) 정밀작업", answer: 300, abs: 0, unit: "lux 이상" },
        { kind: "number", label: "(3) 보통작업", answer: 150, abs: 0, unit: "lux 이상" },
        { kind: "number", label: "(4) 그 밖의 작업", answer: 75, abs: 0, unit: "lux 이상" },
      ],
      explanation:
        "상시 작업장의 작업면 조도는 초정밀작업 750 lux 이상, 정밀작업 300 lux 이상, 보통작업 150 lux 이상, 그 밖의 작업 75 lux 이상이다. 갱내 작업장과 감광재료를 취급하는 작업장은 이 기준을 적용하지 않는다. 750 → 300 → 150 → 75로 대략 절반씩 줄어드는 순서로 외우고, 채광·조명은 명암 차이가 심하지 않고 눈이 부시지 않게 한다.",
      basis: "안전보건규칙 제8조 제1호~제4호(750·300·150·75럭스, 갱내·감광재료 작업장 제외), 제7조(명암 차이·눈부심)",
    },
    {
      id: "is-w12",
      part: "written",
      area: "작업장 시설",
      points: 4,
      prompt:
        "별표 1의 위험물질을 제조·취급하는 작업장에 출입구 외에 설치하는 비상구의 기준이다. (1) 비상구는 출입구와 같은 방향에 있지 않고, 출입구로부터 몇 m 이상 떨어져 있어야 하는가? (2) 작업장의 각 부분으로부터 하나의 비상구 또는 출입구까지의 수평거리는 몇 m 이하인가? (3) 비상구의 너비는 몇 m 이상인가? (4) 비상구의 높이는 몇 m 이상인가? (5) 비상구의 문은 어느 방향으로 열리도록 하는가?",
      blanks: [
        { kind: "number", label: "(1) 출입구와의 거리", answer: 3, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(2) 수평거리", answer: 50, abs: 0, unit: "m 이하" },
        { kind: "number", label: "(3) 너비", answer: 0.75, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(4) 높이", answer: 1.5, abs: 0, unit: "m 이상" },
        { kind: "text", label: "(5) 문이 열리는 방향", accept: ["피난 방향", "피난 방향으로", "피난하는 방향", "대피 방향"] },
      ],
      explanation:
        "위험물질을 제조·취급하는 작업장과 그 작업장이 있는 건축물에는 출입구 외에 비상구를 1개 이상 둔다. 비상구는 출입구와 같은 방향에 있지 않고 출입구에서 3 m 이상 떨어지며, 작업장 각 부분에서 비상구 또는 출입구까지의 수평거리는 50 m 이하로 한다. 너비 0.75 m 이상, 높이 1.5 m 이상이고, 문은 피난 방향으로 열리며 실내에서 항상 열 수 있는 구조로 하고 항상 사용할 수 있게 유지한다. 바닥면의 가로·세로가 각 3 m 미만인 작업장은 예외이다.",
      basis: "안전보건규칙 제17조 제1항 각 호 외 부분(비상구 1개 이상, 가로·세로 3m 미만 예외)·제1호(3m 이상)·제2호(50m 이하)·제3호(0.75m·1.5m)·제4호(피난 방향·실내에서 항상 열 수 있는 구조), 제2항(항상 사용 가능 유지)",
    },
    {
      id: "is-w13",
      part: "written",
      area: "기계 방호",
      points: 5,
      prompt:
        "보일러의 폭발 사고를 예방하기 위한 기준이다. (1) 압력방출장치를 2개 이상 설치한 경우 1개는 최고사용압력 이하에서 작동하고, 다른 압력방출장치는 최고사용압력의 몇 배 이하에서 작동하도록 부착하는가? (2) 압력방출장치는 국가교정기관에서 교정받은 압력계로 매년 몇 회 이상 설정압력에서의 작동을 검사하는가? (3) 검사한 뒤 무엇으로 봉인하는가? (4) 최고사용압력과 상용압력 사이에서 버너 연소를 차단해 보일러 과열을 막는 장치는? (5) 압력방출장치·(4)의 장치 외에 정상 작동하도록 유지·관리해야 하는 보일러 방호장치 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 두 번째 압력방출장치 작동압력", answer: 1.05, abs: 0, unit: "배 이하" },
        { kind: "number", label: "(2) 작동 검사 횟수", answer: 1, abs: 0, unit: "회 이상 (매년)" },
        { kind: "text", label: "(3) 봉인 재료", accept: ["납", "납으로 봉인", "납 봉인"] },
        { kind: "text", label: "(4) 버너 연소 차단 장치", accept: ["압력제한스위치", "압력 제한 스위치"] },
        {
          kind: "list",
          label: "(5) 방호장치 (2가지)",
          count: 2,
          options: [["고저수위 조절장치", "고저수위조절장치", "고저수위 조절 장치"], ["화염 검출기", "화염검출기"]],
        },
      ],
      explanation:
        "보일러에는 규격에 맞는 압력방출장치를 1개 또는 2개 이상 설치해 최고사용압력 이하에서 작동하게 하고, 2개 이상이면 1개는 최고사용압력 이하, 다른 것은 최고사용압력의 1.05배 이하에서 작동하게 한다. 압력방출장치는 매년 1회 이상 교정받은 압력계로 설정압력에서 작동을 검사한 뒤 납으로 봉인한다(공정안전보고서 이행상태 평가가 우수한 사업장은 4년마다 1회 이상). 압력제한스위치는 최고사용압력과 상용압력 사이에서 버너 연소를 차단하고, 고저수위 조절장치는 경보등·경보음장치를 갖추고 자동으로 급수·단수되게 한다. 압력방출장치·압력제한스위치·고저수위 조절장치·화염 검출기의 기능을 정상으로 유지한다.",
      basis: "안전보건규칙 제116조 제1항(1개 또는 2개 이상, 최고사용압력 이하·1.05배 이하), 제2항(매년 1회 이상 검사·납 봉인, 우수 사업장 4년마다 1회 이상), 제117조(압력제한스위치), 제118조(고저수위 조절장치 경보·자동 급수·단수), 제119조(압력방출장치·압력제한스위치·고저수위 조절장치·화염 검출기 유지·관리)",
    },
    {
      id: "is-w14",
      part: "written",
      area: "양중기",
      points: 4,
      prompt:
        "양중기 방호장치의 조정 기준이다. (1) 크레인·이동식 크레인의 권과방지장치는 훅 등 달기구의 윗면과 드럼·상부 도르래·트롤리프레임 등 권상장치의 아랫면 간격이 몇 m 이상이 되도록 조정하는가? (2) 직동식 권과방지장치는 그 간격을 몇 m 이상으로 하는가? (3) 권과방지장치를 설치하지 않은 크레인에서 권상용 와이어로프가 지나치게 감기는 위험을 막는 조치 1가지를 쓰시오. (4) 과부하방지장치·권과방지장치·비상정지장치·제동장치 등이 정상 작동하도록 미리 조정해 두어야 하는 양중기 3가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 권과방지장치 간격", answer: 0.25, abs: 0, unit: "m 이상" },
        { kind: "number", label: "(2) 직동식 간격", answer: 0.05, abs: 0, unit: "m 이상" },
        {
          kind: "list",
          label: "(3) 권과방지장치가 없을 때 조치 (1가지)",
          count: 1,
          options: [
            ["권상용 와이어로프에 위험표시를 한다", "와이어로프에 위험표시", "위험표시"],
            ["경보장치를 설치한다", "경보장치 설치", "경보장치"],
          ],
        },
        {
          kind: "list",
          label: "(4) 방호장치를 조정해 두는 양중기 (3가지)",
          count: 3,
          options: [["크레인"], ["이동식 크레인", "이동식크레인"], ["리프트"], ["곤돌라"], ["승강기", "엘리베이터"]],
        },
      ],
      explanation:
        "크레인·이동식 크레인·리프트·곤돌라·승강기에는 과부하방지장치, 권과방지장치, 비상정지장치, 제동장치와 그 밖의 방호장치(승강기의 파이널 리미트 스위치, 속도조절기, 출입문 인터록 등)가 정상 작동하도록 미리 조정해 둔다. 크레인·이동식 크레인의 권과방지장치는 달기구 윗면(권상용 도르래가 있으면 그 윗면)과 권상장치 아랫면의 간격이 0.25 m 이상(직동식은 0.05 m 이상)이 되게 조정한다. 권과방지장치가 없는 크레인은 권상용 와이어로프에 위험표시를 하고 경보장치를 설치하는 등 지나치게 감기는 상황을 막는다.",
      basis: "안전보건규칙 제134조 제1항 제1호·제2호·제4호~제6호(크레인·이동식 크레인·리프트·곤돌라·승강기, 과부하방지·권과방지·비상정지·제동장치), 제2항(0.25m 이상, 직동식 0.05m 이상), 제3항(위험표시·경보장치)",
    },
    {
      id: "is-w15",
      part: "written",
      area: "양중기",
      points: 4,
      prompt:
        "양중기 달기 체인과 훅의 사용 기준이다. (1) 제조된 때의 길이가 1,000 mm인 달기 체인은 늘어난 길이가 몇 mm를 초과하면 사용할 수 없는가? (2) 링의 단면지름이 제조된 때 지름의 몇 %를 초과하여 감소하면 사용할 수 없는가? (3) 화물의 하중을 직접 지지하는 달기와이어로프와 일체형인 고리걸이 훅의 안전계수는 얼마 이상이어야 하는가? (4) 달기구에 견고하게 붙어 있어야 하는 표식은 무엇인가?",
      blanks: [
        { kind: "number", label: "(1) 사용 한계 길이", answer: 1050, abs: 0, unit: "mm 초과 시 사용 금지" },
        { kind: "number", label: "(2) 링 단면지름 감소", answer: 10, abs: 0, unit: "% 초과" },
        { kind: "number", label: "(3) 일체형 훅의 안전계수", answer: 5, abs: 0, unit: "이상" },
        { kind: "text", label: "(4) 달기구 표식", accept: ["최대허용하중", "최대허용하중 등의 표식", "최대허용하중 표식", "최대 허용하중"] },
      ],
      showWork: true,
      explanation:
        "달기 체인은 길이가 제조된 때 길이의 5%를 초과한 것, 링의 단면지름이 제조된 때 지름의 10%를 초과하여 감소한 것, 균열이 있거나 심하게 변형된 것을 사용하지 않는다. 1,000 mm × 1.05 = 1,050 mm이므로 1,050 mm를 넘으면 쓸 수 없다. 훅·샤클의 안전계수는 일반적으로 3 이상이지만, 달기 와이어로프·달기 체인과 일체형인 고리걸이 훅·샤클은 사용하는 와이어로프·체인의 안전계수와 같은 값 이상이어야 하므로 화물을 직접 지지하는 경우 5 이상이다. 달기구는 최대허용하중 등의 표식이 견고하게 붙어 있는 것을 사용한다.",
      basis: "안전보건규칙 제167조(제63조 제1항 제2호 준용: 가목 5% 초과, 나목 링 단면지름 10% 초과 감소, 다목 균열·변형), 제164조(일체형 훅·샤클은 와이어로프·체인 안전계수와 같은 값 이상), 제163조 제1항 제2호(5 이상)·제3호(3 이상)·제2항(최대허용하중 표식); 1,000×1.05 재계산",
    },
    {
      id: "is-w16",
      part: "written",
      area: "기계 방호",
      points: 4,
      prompt:
        "컨베이어·이송용 롤러 등(컨베이어등)의 위험 방지 기준이다. (1) 정전·전압강하 등에 따른 화물·운반구의 이탈과 역주행을 막기 위해 갖추는 장치는? (2) 컨베이어등에서 화물이 떨어져 근로자가 위험해질 우려가 있을 때 설치하는 것은? (3) 운전 중인 컨베이어등 위로 근로자를 넘어가게 할 때 설치하는 것은? (4) 동일선상에 구간별로 설치된 컨베이어로 중량물을 운반할 때 중량물 충돌에 대비해 설치하는 것은?",
      blanks: [
        { kind: "text", label: "(1) 이탈·역주행 방지", accept: ["이탈 및 역주행 방지장치", "역주행 방지장치", "역주행방지장치", "이탈 방지장치", "이탈 및 역주행을 방지하는 장치"] },
        { kind: "text", label: "(2) 화물 낙하 방지", accept: ["덮개 또는 울", "덮개나 울", "덮개", "울"] },
        { kind: "text", label: "(3) 컨베이어 위 통행", accept: ["건널다리", "건널 다리"] },
        { kind: "text", label: "(4) 중량물 충돌 대비", accept: ["스토퍼", "stopper"] },
      ],
      explanation:
        "컨베이어등에는 정전·전압강하 등으로 화물이나 운반구가 이탈하거나 역주행하지 않도록 방지장치를 갖춘다(무동력 또는 수평 상태로만 사용해 위험이 없으면 제외). 화물이 떨어질 우려가 있으면 덮개 또는 울을 설치하고, 운전 중인 컨베이어 위로 근로자가 넘어가야 하면 건널다리를 설치한다. 동일선상의 구간별 컨베이어로 중량물을 운반하면 충돌에 대비한 스토퍼를 설치하거나 작업자 출입을 금지한다. 근로자의 신체 일부가 말려드는 등의 위험이 있으면 즉시 정지할 수 있는 비상정지장치도 둔다.",
      basis: "안전보건규칙 제191조(이탈·역주행 방지장치, 무동력·수평 예외), 제193조(덮개 또는 울), 제195조 제1항(건널다리)·제2항(스토퍼 또는 출입 금지), 제192조(비상정지장치)",
    },
    {
      id: "is-w17",
      part: "written",
      area: "화재·폭발 예방",
      points: 4,
      prompt:
        "아세틸렌 용접장치와 가스집합용접장치에 관한 기준이다. (1) 아세틸렌 용접장치로 금속의 용접·용단 또는 가열작업을 할 때 게이지 압력이 몇 kPa를 초과하는 아세틸렌을 발생시켜 사용해서는 안 되는가? (2) 아세틸렌 용접장치의 취관마다 설치하는 장치는? (3) 가스용기가 발생기와 분리되어 있는 아세틸렌 용접장치에서 (2)의 장치를 추가로 설치하는 위치는? (4) 용해아세틸렌의 가스집합용접장치 배관·부속기구에는 구리나 구리 함유량이 몇 % 이상인 합금을 사용해서는 안 되는가?",
      blanks: [
        { kind: "number", label: "(1) 아세틸렌 압력 한도", answer: 127, abs: 0, unit: "kPa" },
        { kind: "text", label: "(2) 취관마다 설치하는 장치", accept: ["안전기"] },
        { kind: "text", label: "(3) 설치 위치", accept: ["발생기와 가스용기 사이", "가스용기와 발생기 사이", "발생기와 가스용기의 사이"] },
        { kind: "number", label: "(4) 구리 함유량", answer: 70, abs: 0, unit: "% 이상" },
      ],
      explanation:
        "아세틸렌 용접장치로 용접·용단·가열작업을 할 때는 게이지 압력 127 kPa를 초과하는 아세틸렌을 발생시켜 사용하지 않는다. 취관마다 안전기를 설치하되, 주관 및 취관에 가장 가까운 분기관마다 안전기를 붙였다면 예외이다. 가스용기가 발생기와 분리된 장치는 발생기와 가스용기 사이에도 안전기를 둔다. 용해아세틸렌의 가스집합용접장치 배관·부속기구에는 구리나 구리 함유량 70% 이상의 합금을 쓰지 않는다.",
      basis: "안전보건규칙 제285조(게이지 압력 127kPa 초과 금지), 제289조 제1항(취관마다 안전기, 주관·분기관 예외)·제2항(발생기와 가스용기 사이), 제294조(구리 또는 구리 70% 이상 합금 사용 금지)",
    },
    {
      id: "is-w18",
      part: "written",
      area: "전기 안전",
      points: 4,
      prompt:
        "교류아크용접기 등에 관한 기준이다. (1) 정해진 장소에서 교류아크용접기(자동으로 작동되는 것 제외)를 사용할 때 설치해야 하는 감전 방지 장치는? (2) 그 장치를 설치해야 하는 장소 3가지를 쓰시오. (3) 아크용접(자동용접 제외)에 쓰는 용접봉 홀더는 한국산업표준에 적합하거나 그 이상의 어떤 성능 2가지를 갖춘 것을 사용하는가?",
      blanks: [
        { kind: "text", label: "(1) 설치 장치", accept: ["자동전격방지기", "자동 전격 방지기", "자동전격방지장치"] },
        {
          kind: "list",
          label: "(2) 설치 장소 (3가지)",
          count: 3,
          options: [
            ["도전체에 둘러싸인 장소", "선박의 이중 선체 내부", "밸러스트 탱크", "보일러 내부"],
            ["추락할 위험이 있는 높이 2미터 이상의 장소로 철골 등 도전성이 높은 물체에 접촉할 우려가 있는 장소", "높이 2m 이상 철골 등 도전성이 높은 물체에 접촉할 우려가 있는 장소", "2m 이상 철골 위", "높이 2m 이상 추락 위험 장소"],
            ["물이나 땀 등으로 도전성이 높은 습윤 상태에서 작업하는 장소", "도전성이 높은 습윤 상태에서 작업하는 장소", "습윤 상태 장소", "습윤한 장소"],
          ],
        },
        {
          kind: "list",
          label: "(3) 용접봉 홀더의 성능 (2가지)",
          count: 2,
          options: [["절연내력", "절연 내력"], ["내열성"]],
        },
      ],
      explanation:
        "교류아크용접기(자동 제외)를 선박의 이중 선체 내부·밸러스트 탱크·보일러 내부 등 도전체에 둘러싸인 장소, 추락 위험이 있는 높이 2 m 이상으로 철골 등 도전성이 높은 물체에 접촉할 우려가 있는 장소, 물·땀 등으로 도전성이 높은 습윤 상태에서 작업하는 장소에서 사용하면 자동전격방지기를 설치한다. 용접봉 홀더는 한국산업표준에 적합하거나 그 이상의 절연내력과 내열성을 갖춘 것을 쓴다. 누전차단기(제304조)와는 설치 목적과 대상이 다르다는 점을 구별한다.",
      basis: "안전보건규칙 제306조 제1항(홀더 절연내력·내열성), 제2항 제1호(도전체에 둘러싸인 장소)·제2호(높이 2m 이상·철골 등)·제3호(습윤 상태)",
    },
    {
      id: "is-w19",
      part: "written",
      area: "화재·폭발 예방",
      points: 4,
      prompt:
        "정전기로 인한 화재·폭발 방지 기준이다. (1) 위험물을 탱크로리에 주입하는 설비처럼 정전기에 의한 화재·폭발 위험이 있는 설비에서 정전기의 발생을 억제하거나 제거하는 조치 3가지를 쓰시오. (2) 인체에 대전된 정전기로 화재·폭발 위험이 있을 때의 조치 2가지를 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 설비의 정전기 조치 (3가지)",
          count: 3,
          options: [
            ["접지", "확실한 방법으로 접지", "접지를 한다"],
            ["도전성 재료 사용", "도전성 재료", "도전성 재료를 사용한다"],
            ["가습", "가습을 한다"],
            ["제전장치 사용", "제전장치", "점화원이 될 우려가 없는 제전장치"],
          ],
        },
        {
          kind: "list",
          label: "(2) 인체 대전 조치 (2가지)",
          count: 2,
          options: [
            ["정전기 대전방지용 안전화 착용", "대전방지용 안전화", "정전기 대전방지용 안전화"],
            ["제전복 착용", "제전복"],
            ["정전기 제전용구 사용", "제전용구", "제전용구 사용"],
            ["작업장 바닥 등에 도전성을 갖춘다", "바닥에 도전성", "작업장 바닥 도전성"],
          ],
        },
      ],
      explanation:
        "위험물 주입설비·위험물저장설비, 인화성 액체를 함유한 도료·접착제를 다루는 설비, 위험물 건조설비, 인화성 고체 설비, 드라이클리닝설비, 고압가스 이송·저장설비, 화약류 제조설비 등에서 정전기에 의한 화재·폭발 우려가 있으면 확실한 방법으로 접지하거나, 도전성 재료를 사용하거나, 가습 및 점화원이 될 우려가 없는 제전장치를 사용해 정전기를 억제·제거한다. 인체 대전에는 정전기 대전방지용 안전화와 제전복을 착용하게 하고 제전용구를 쓰거나 작업장 바닥 등에 도전성을 갖추게 한다. 생산공정상 정전기에 의한 감전 위험에도 같은 조치를 준용한다.",
      basis: "안전보건규칙 제325조 제1항 제1호~제10호(대상 설비, 접지·도전성 재료·가습·제전장치), 제2항(대전방지용 안전화·제전복·제전용구·바닥 도전성), 제3항(감전 위험 준용)",
    },
    {
      id: "is-w20",
      part: "written",
      area: "화학설비",
      points: 4,
      prompt:
        "화학설비와 위험물 저장탱크의 기준이다. (1) 별표 7의 화학설비 및 그 부속설비를 건축물 내부에 설치할 때 건축물의 바닥·벽·기둥·계단·지붕 등에 사용하는 재료는? (2) 인화성 액체·인화성 가스를 저장·취급하는 화학설비에서 증기나 가스를 대기로 방출할 때 외부 화염을 막기 위해 설비 상단에 설치하는 것은? (3) 인화점이 몇 ℃ 이상 몇 ℃ 이하인 인화성 액체를 저장·취급할 때는 화염방지 기능을 가진 인화방지망으로 (2)를 대신할 수 있는가? (4) 별표 1 제4호~제7호의 위험물을 액체 상태로 저장하는 저장탱크에 누출·확산을 막기 위해 설치하는 것은?",
      blanks: [
        { kind: "text", label: "(1) 건축물 재료", accept: ["불연성 재료", "불연성재료", "불연재"] },
        { kind: "text", label: "(2) 설비 상단 설치", accept: ["화염방지기", "화염 방지기"] },
        { kind: "number", label: "(3) 인화점 하한", answer: 38, abs: 0, unit: "℃ 이상" },
        { kind: "number", label: "(3) 인화점 상한", answer: 60, abs: 0, unit: "℃ 이하" },
        { kind: "text", label: "(4) 저장탱크 주위", accept: ["방유제"] },
      ],
      explanation:
        "화학설비와 부속설비를 건축물 내부에 둘 때는 건축물의 바닥·벽·기둥·계단·지붕 등에 불연성 재료를 쓴다. 인화성 액체·가스를 다루는 화학설비에서 증기·가스를 대기로 방출하면 설비 상단에 화염방지기를 설치하며, 대기로 연결된 통기관에 화염방지 기능이 있는 통기밸브가 있거나 인화점 38 ℃ 이상 60 ℃ 이하인 인화성 액체에 화염방지 기능의 인화방지망을 설치한 경우는 예외이다. 화염방지기는 한국산업표준의 화염방지장치 기준에 맞는 것을 설치하고 보수·유지한다. 별표 1 제4호~제7호 위험물의 액체 저장탱크에는 방유제를 설치한다.",
      basis: "안전보건규칙 제255조(불연성 재료), 제269조 제1항(설비 상단 화염방지기, 통기밸브·인화점 38~60도 인화방지망 예외)·제2항(한국산업표준), 제272조(방유제)",
    },
    {
      id: "is-w21",
      part: "written",
      area: "보건 관리",
      points: 4,
      prompt:
        "소음에 의한 건강장해 예방 기준이다. (1) '소음작업'은 1일 8시간 작업을 기준으로 몇 dB 이상의 소음이 발생하는 작업인가? (2) '강렬한 소음작업'에서 95 dB 이상의 소음은 1일 몇 시간 이상 발생하는 작업인가? (3) 같은 정의에서 110 dB 이상의 소음은 1일 몇 분 이상인가? (4) '충격소음작업'에서 130 dB을 초과하는 소음은 1일 몇 회 이상 발생하는 작업인가? (5) 소음작업 근로자에게 지급하는 청력보호구는 어떻게 지급하는가?",
      blanks: [
        { kind: "number", label: "(1) 소음작업", answer: 85, abs: 0, unit: "dB 이상" },
        { kind: "number", label: "(2) 95 dB 이상", answer: 4, abs: 0, unit: "시간 이상" },
        { kind: "number", label: "(3) 110 dB 이상", answer: 30, abs: 0, unit: "분 이상" },
        { kind: "number", label: "(4) 130 dB 초과", answer: 1000, abs: 0, unit: "회 이상" },
        { kind: "text", label: "(5) 지급 방법", accept: ["개인 전용", "근로자 개인 전용", "개인 전용으로 지급", "개인전용"] },
      ],
      explanation:
        "소음작업은 1일 8시간 기준 85 dB 이상의 소음이 발생하는 작업이다. 강렬한 소음작업은 90 dB 8시간, 95 dB 4시간, 100 dB 2시간, 105 dB 1시간, 110 dB 30분, 115 dB 15분 이상으로 5 dB마다 시간이 절반이 된다. 충격소음작업은 1초 이상 간격으로 발생하는 소음으로 120 dB 초과 1만 회, 130 dB 초과 1천 회, 140 dB 초과 1백 회 이상이다. 청력보호구는 근로자 개인 전용으로 지급하고 착용하게 하며, 강렬한 소음·충격소음 장소에는 기계 대체·밀폐·흡음·격리 등 소음 감소 조치를 먼저 한다.",
      basis: "안전보건규칙 제512조 제1호(85dB)·제2호 가목~바목(90/8h·95/4h·100/2h·105/1h·110/30분·115/15분)·제3호 가목~다목(120 1만회·130 1천회·140 1백회), 제513조(소음 감소 조치), 제516조 제1항·제2항(청력보호구 개인 전용)",
    },
    {
      id: "is-w22",
      part: "written",
      area: "보건 관리",
      points: 5,
      prompt:
        "근골격계부담작업의 유해요인 조사 기준이다. (1) 근골격계부담작업이 있으면 몇 년마다 유해요인조사를 하는가? (2) 신설되는 사업장은 신설일부터 몇 년 이내에 최초 조사를 하는가? (3) 근골격계부담작업에 해당하는 새로운 작업·설비를 도입한 경우 등에는 몇 개월 이내에 조사를 하는가? (4) 정기 유해요인조사의 조사 사항 3가지를 쓰시오. (5) 유해요인 조사에 참여시켜야 하는 사람은?",
      blanks: [
        { kind: "number", label: "(1) 정기 조사 주기", answer: 3, abs: 0, unit: "년마다" },
        { kind: "number", label: "(2) 신설 사업장 최초 조사", answer: 1, abs: 0, unit: "년 이내" },
        { kind: "number", label: "(3) 사유 발생 시 조사", answer: 1, abs: 0, unit: "개월 이내" },
        {
          kind: "list",
          label: "(4) 조사 사항 (3가지)",
          count: 3,
          options: [
            ["작업장 상황", "설비 작업공정 작업량 작업속도 등 작업장 상황"],
            ["작업조건", "작업시간 작업자세 작업방법 등 작업조건"],
            ["근골격계질환 징후와 증상 유무", "징후와 증상 유무", "근골격계질환 징후와 증상"],
          ],
        },
        { kind: "text", label: "(5) 참여시킬 사람", accept: ["근로자 대표 또는 해당 작업 근로자", "근로자 대표", "해당 작업 근로자", "근로자대표"] },
      ],
      explanation:
        "근골격계부담작업이 있으면 3년마다 설비·작업공정·작업량·작업속도 등 작업장 상황, 작업시간·작업자세·작업방법 등 작업조건, 작업과 관련된 근골격계질환 징후와 증상 유무를 조사한다. 신설 사업장은 신설일부터 1년 이내에 최초 조사를 한다. 근골격계질환자가 발생해 업무상 질병으로 인정받은 경우, 부담작업에 해당하는 새로운 작업·설비를 도입한 경우, 업무량·작업공정 등 작업환경을 변경한 경우에는 1개월 이내에 조사한다. 조사에는 근로자 대표 또는 해당 작업 근로자를 참여시키고, 면담·증상 설문조사·인간공학적 조사 등 적절한 방법으로 한다.",
      basis: "안전보건규칙 제657조 제1항(3년마다, 신설 1년 이내, 제1호~제3호 조사 사항)·제2항 제1호~제3호(1개월 이내)·제3항(근로자 대표 또는 해당 작업 근로자 참여), 제658조(면담·증상 설문조사·인간공학적 조사)",
    },

    /* ===================== 작업형 ===================== */
    {
      id: "is-v01",
      part: "video",
      area: "추락 재해 예방",
      points: 13,
      prompt:
        "장면은 높이 2 m가 넘는 강관비계의 작업발판 위에서 작업하는 모습이다. (1) 장면에서 추락 재해의 원인이 되는 위험 요소 2곳을 찾아 누르시오. (2) 예상되는 재해 형태를 쓰시오. (3) 이 재해를 막기 위한 안전조치 2가지를 쓰시오.",
      scene: {
        svg: scaffoldSvg,
        alt: "건물 앞에 세운 2층 구조의 강관비계. 아래층 작업발판에는 작업자 한 명이 기둥 쪽을 보며 서 있고, 위층 작업발판에는 다른 작업자가 롤러를 들어 벽 위쪽을 칠하고 있다.",
        caption: "장면: 강관비계 위 작업",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "rail", name: "위층 작업발판 끝에 안전난간(상부·중간 난간대, 발끝막이판)이 없음", x: 362, y: 92, r: 40 },
            { id: "harness", name: "위층 작업자가 안전대를 착용하지 않음", x: 225, y: 78, r: 32 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["추락", "떨어짐", "추락(떨어짐)", "떨어짐(추락)"] },
        {
          kind: "list",
          label: "(3) 안전조치 (2가지)",
          count: 2,
          options: [
            ["안전난간 설치", "안전난간을 설치한다", "작업발판 끝에 안전난간 설치", "안전난간"],
            ["안전대 착용", "안전대를 착용한다", "안전대 착용 및 부착설비 설치", "안전대 부착설비 설치", "안전대를 걸고 작업", "안전대"],
            ["추락방호망 설치", "추락방호망을 설치한다", "추락방호망"],
          ],
        },
      ],
      explanation:
        "아래층 작업발판에는 상부·중간 난간대와 발끝막이판이 있고 작업자가 안전대를 기둥에 걸고 있지만, 위층 작업발판 끝에는 안전난간이 없고 그 위 작업자는 안전대를 착용하지 않았다. 비계 높이 2 m 이상인 작업발판에는 추락 위험이 있는 장소에 안전난간을 설치하고, 설치가 곤란하거나 임시로 해체할 때에는 추락방호망을 설치하거나 안전대를 사용하게 한다. 높이 2 m 이상 추락 위험 장소에서는 안전대를 지급·착용시키고 안전대를 걸 수 있는 부착설비를 설치한다. 예상 재해는 추락(떨어짐)이다.",
      basis: "안전보건규칙 제56조 제4호(추락 위험 장소 안전난간·추락방호망·안전대), 제13조(안전난간 구성), 제32조 제1항 제2호(2m 이상 안전대), 제44조 제1항(안전대 부착설비), 제42조 제2항(추락방호망)",
    },
    {
      id: "is-v02",
      part: "video",
      area: "추락 재해 예방",
      points: 12,
      prompt:
        "장면은 공사 중인 건물의 위층 바닥에서 자재를 옮기는 모습이다. (1) 근로자가 추락할 위험이 있는 장소 2곳을 찾아 누르시오. (2) 예상되는 재해 형태를 쓰시오. (3) 이런 장소에 설치해야 하는 방호 조치를 2가지 쓰시오.",
      scene: {
        svg: openingSvg,
        alt: "공사 중인 건물 단면. 위층 바닥 슬래브 위에서 안전모를 쓴 작업자가 큰 상자를 얼굴 앞에 들고 오른쪽으로 걸어가고 있다. 아래층 바닥에는 자재가 쌓여 있고 오른쪽은 건물 바깥이다.",
        caption: "장면: 위층 바닥 자재 운반",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 추락 위험 장소 (2곳)",
          count: 2,
          spots: [
            { id: "opening", name: "바닥 개구부에 덮개·안전난간이 없음", x: 300, y: 224, r: 42 },
            { id: "edge", name: "바닥 슬래브 끝(건물 바깥쪽)에 안전난간이 없음", x: 526, y: 200, r: 36 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["추락", "떨어짐", "추락(떨어짐)", "떨어짐(추락)"] },
        {
          kind: "list",
          label: "(3) 방호 조치 (2가지)",
          count: 2,
          options: [
            ["안전난간", "안전난간 설치", "안전난간을 설치한다"],
            ["울타리", "울타리 설치", "울타리를 설치한다"],
            ["수직형 추락방망", "수직형 추락방망 설치", "수직형추락방망을 설치한다"],
            ["덮개", "덮개 설치", "덮개를 설치한다", "개구부 덮개 설치"],
          ],
        },
      ],
      explanation:
        "바닥 가운데의 개구부와 오른쪽 바닥 끝은 근로자가 추락할 위험이 있는 장소인데 아무 방호 조치가 없다. 게다가 작업자는 큰 상자로 앞이 가려진 채 개구부 쪽으로 걷고 있다. 작업발판·통로의 끝이나 개구부에는 안전난간, 울타리, 수직형 추락방망 또는 덮개 등(난간등)을 충분한 강도로 튼튼하게 설치하고, 덮개는 뒤집히거나 떨어지지 않게 설치하며 어두운 곳에서도 알아볼 수 있도록 개구부임을 표시한다. 난간등 설치가 매우 곤란하거나 임시로 해체할 때는 추락방호망을 설치하고, 그것도 곤란하면 안전대를 착용시킨다.",
      basis: "안전보건규칙 제43조 제1항(안전난간·울타리·수직형 추락방망·덮개, 덮개 고정·개구부 표시), 제2항(추락방호망·안전대), 제32조 제1항 제1호(안전모)",
    },
    {
      id: "is-v03",
      part: "video",
      area: "추락 재해 예방",
      points: 13,
      prompt:
        "장면은 실내에서 이동식 사다리(A형)를 사용해 천장 조명기구를 정비하는 모습이다. 작업자가 올라선 사다리 맨 위 발판은 바닥에서 약 1.5 m 높이이다. (1) 장면에서 이동식 사다리 작업 기준에 맞지 않는 위험 요소 3곳을 찾아 누르시오. (2) 이동식 사다리를 사용한 작업은 바닥면에서 높이 몇 m 이하의 장소에서만 하는가? (3) 작업 높이가 2 m 이상이면 안전모와 함께 착용해야 하는 보호구를 쓰시오.",
      scene: {
        svg: ladderSvg,
        alt: "실내 천장 아래에 A형 이동식 사다리가 펼쳐져 있다. 작업자 한 명이 사다리 위에 서서 두 손을 들어 천장의 조명기구를 만지고 있다. 사다리 왼쪽 다리 밑 바닥에는 물이 고여 있고, 오른쪽 바닥에는 공구함이 있다.",
        caption: "장면: 이동식 사다리 작업",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (3곳)",
          count: 3,
          spots: [
            { id: "top", name: "사다리 최상부 발판 위에 올라서서 작업함", x: 331, y: 274, r: 30 },
            { id: "head", name: "안전모를 착용하지 않음", x: 331, y: 166, r: 30 },
            { id: "floor", name: "사다리를 물이 고인 미끄러운 바닥에 설치함", x: 272, y: 366, r: 34 },
          ],
        },
        { kind: "number", label: "(2) 작업 높이 한도", answer: 3.5, abs: 0, unit: "m 이하" },
        { kind: "text", label: "(3) 함께 착용할 보호구", accept: ["안전대", "전신안전대", "전신 안전대"] },
      ],
      explanation:
        "작업자가 사다리의 맨 위 발판에 올라서 있고 안전모를 쓰지 않았으며, 사다리 다리가 물이 고인 미끄러운 바닥에 놓여 있다. 작업발판·추락방호망 설치가 곤란해 이동식 사다리로 작업할 때는 평탄하고 견고하며 미끄럽지 않은 바닥에 설치하고, 견고한 시설물에 고정·아웃트리거 설치·다른 근로자의 지지 중 하나 이상으로 넘어짐을 막는다. 바닥면에서 3.5 m 이하의 장소에서만 작업하고, 최상부 발판과 그 하단 디딤대에 올라서지 않으며(높이 1 m 이하 사다리만 예외이므로 이 장면의 약 1.5 m 사다리는 해당), 안전모를 쓰되 작업 높이가 2 m 이상이면 안전대를 함께 착용한다.",
      basis: "안전보건규칙 제42조 제4항 각 호 외 부분(3개 이상 버팀대), 제1호(평탄·견고·미끄럽지 않은 바닥), 제2호(넘어짐 방지), 제4호(3.5m 이하), 제5호(최상부 발판·하단 디딤대 금지), 제6호(안전모, 2m 이상 안전대 병용)",
    },
    {
      id: "is-v04",
      part: "video",
      area: "기계 방호",
      points: 13,
      prompt:
        "장면은 동력 프레스로 금속판을 가공하는 모습이다. 슬라이드는 위아래로 움직이고 있다. (1) 장면에서 위험 요소 2곳을 찾아 누르시오. (2) 예상되는 재해 형태를 쓰시오. (3) 이 작업의 위험을 줄이기 위한 방호 조치 2가지를 쓰시오.",
      scene: {
        svg: pressSvg,
        alt: "동력 프레스 앞에 작업자가 서 있다. 프레스 위쪽의 슬라이드에는 상하 이동 화살표가 그려져 있고, 작업자는 오른손으로 금속판을 아래쪽 금형 위에 올려놓고 있다. 작업자의 왼발 아래 바닥에는 프레스와 선으로 연결된 페달 장치가 있다.",
        caption: "장면: 프레스 작업",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "die", name: "방호장치·덮개 없이 손이 금형 사이(위험한계)에 들어감", x: 388, y: 262, r: 40 },
            { id: "foot", name: "발 스위치로 작동시켜 손이 위험한계에 있는 채로 슬라이드가 내려올 수 있음", x: 274, y: 356, r: 32 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["끼임", "협착", "끼임(협착)", "협착(끼임)"] },
        {
          kind: "list",
          label: "(3) 방호 조치 (2가지)",
          count: 2,
          options: [
            ["덮개 설치", "덮개를 설치한다", "방호덮개 설치", "위험한계에 덮개 설치", "덮개"],
            ["방호장치 설치", "양수조작식 방호장치 설치", "감응형 방호장치 설치", "광전자식 방호장치 설치", "양수조작식 안전장치", "감응형 안전장치", "광전자식 안전장치", "방호장치"],
            ["발 스위치 제거", "발스위치를 제거한다", "풋스위치 제거"],
          ],
        },
      ],
      explanation:
        "작업자가 맨손을 상형과 하형 사이(위험한계)에 넣고 있는데 덮개나 방호장치가 없고, 프레스를 발 스위치로 작동시키고 있어 손이 금형 사이에 있는 채로 슬라이드가 내려올 수 있다. 프레스·전단기는 신체 일부가 위험한계에 들어가지 않도록 덮개 등 방호 조치를 하고, 작업 성질상 곤란하면 양수조작식·감응형 등 프레스의 종류·능력·정지성능에 맞는 방호장치를 설치한다. 발 스위치 때문에 방호장치를 쓰지 않을 우려가 있으면 발 스위치를 제거한다. 금형 부착·해체·조정 작업에는 안전블록을 사용한다. 예상 재해는 끼임(협착)이다.",
      basis: "안전보건규칙 제103조 제1항(덮개 등 방호 조치), 제2항(양수조작식·감응형 방호장치), 제4항(발 스위치 제거), 제104조(금형조정 안전블록)",
    },
    {
      id: "is-v05",
      part: "video",
      area: "기계 방호",
      points: 12,
      prompt:
        "장면은 운전 중인 벨트 컨베이어의 끝부분을 작업자가 손으로 점검·청소하는 모습이다. (1) 장면에서 끼임 위험이 있는 곳 2곳을 찾아 누르시오. (2) 정비·청소 작업 시 해야 할 안전조치 2가지를 쓰시오. (3) 근로자의 신체 일부가 말려드는 등 위험할 때 즉시 컨베이어의 운전을 정지시킬 수 있도록 설치하는 장치의 이름을 쓰시오.",
      scene: {
        svg: conveyorSvg,
        alt: "벨트 컨베이어 위로 상자 두 개가 화살표 방향인 오른쪽으로 움직이고 있다. 오른쪽 끝 풀리 옆에 선 작업자가 왼손을 풀리 윗부분으로 뻗고 있다. 컨베이어 아래에는 전동기가 있고 전동기 풀리와 끝 풀리가 벨트 두 줄로 이어져 있다.",
        caption: "장면: 컨베이어 점검",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "nip", name: "운전 중인 풀리와 벨트가 맞물리는 곳에 손을 넣음", x: 504, y: 172, r: 42 },
            { id: "drive", name: "전동기 구동 벨트·풀리에 덮개·울이 없음", x: 441, y: 255, r: 42 },
          ],
        },
        {
          kind: "list",
          label: "(2) 정비·청소 시 안전조치 (2가지)",
          count: 2,
          options: [
            ["운전 정지", "운전을 정지한다", "기계 정지", "컨베이어 정지", "정지 후 작업"],
            ["기동장치에 잠금장치", "기동장치 잠금", "잠금장치 설치", "열쇠 별도 관리", "표지판 설치", "기동장치 잠금 및 표지판 설치"],
            ["덮개 설치", "울 설치", "덮개 또는 울 설치", "벨트 덮개 설치", "회전부 덮개 설치"],
          ],
        },
        { kind: "text", label: "(3) 장치 이름", accept: ["비상정지장치", "비상 정지장치", "비상정지스위치", "비상정지버튼"] },
      ],
      explanation:
        "작업자가 운전 중인 풀리와 벨트가 맞물리는 곳에 손을 넣고 있고, 전동기와 풀리를 잇는 구동 벨트가 덮개 없이 드러나 있다. 동력 기계의 정비·청소·급유·검사·수리 작업으로 근로자가 위험해질 우려가 있으면 운전을 정지하고, 다른 사람이 운전하지 못하도록 기동장치에 잠금장치를 하고 열쇠를 별도 관리하거나 표지판을 설치한다. 원동기·회전축·풀리·벨트 등 위험 부위에는 덮개·울 등을 설치한다. 컨베이어에는 말려드는 등 위험할 때와 비상시 즉시 운전을 정지시킬 수 있는 비상정지장치를 설치한다.",
      basis: "안전보건규칙 제92조 제1항(운전 정지)·제2항(기동장치 잠금·열쇠 별도 관리·표지판), 제87조 제1항(원동기·풀리·벨트 덮개·울), 제192조(비상정지장치)",
    },
    {
      id: "is-v06",
      part: "video",
      area: "밀폐공간",
      points: 12,
      prompt:
        "장면은 근로자가 오수 맨홀(밀폐공간) 안으로 혼자 내려가는 모습이다. 작업 전에 산소·유해가스 농도를 측정하지 않았고, 송풍기 등 환기설비나 외부의 다른 근로자는 보이지 않는다. (1) 예상되는 재해 형태를 쓰시오. (2) 밀폐공간 작업 시 사업주가 해야 할 조치 3가지를 쓰시오. (3) 측정 결과 적정공기가 아니고 폭발 등의 위험으로 환기할 수도 없을 때 근로자에게 지급하여 착용시키는 호흡용 보호구를 1가지 쓰시오.",
      scene: {
        svg: manholeSvg,
        alt: "도로 단면. 뚜껑을 열어 둔 맨홀 안 사다리를 안전모를 쓴 작업자가 혼자 내려가고 있다. 지상에는 라바콘과 공구함, 열어 둔 맨홀 뚜껑만 있다.",
        caption: "장면: 맨홀 진입",
      },
      blanks: [
        { kind: "text", label: "(1) 재해 형태", accept: ["산소결핍", "질식", "산소결핍증", "산소결핍 질식", "질식(산소결핍)", "산소결핍(질식)"] },
        {
          kind: "list",
          label: "(2) 사업주의 조치 (3가지)",
          count: 3,
          options: [
            ["산소 및 유해가스 농도 측정", "산소농도 측정", "유해가스 농도 측정", "가스 농도 측정", "산소와 유해가스 농도 측정", "작업 전 농도 측정"],
            ["환기", "환기 실시", "작업 전과 작업 중 환기", "환기한다", "환기장치 가동", "송풍기로 환기"],
            ["감시인 배치", "감시인을 배치한다", "외부에 감시인 배치", "감시인"],
            ["안전대 착용", "구명밧줄 착용", "안전대나 구명밧줄 착용", "안전대"],
            ["인원 점검", "입장 및 퇴장 시 인원 점검", "출입 인원 점검"],
            ["연락 설비 설치", "외부와 연락할 수 있는 설비 설치", "통신설비 설치"],
            ["대피용 기구 비치", "구출용 기구 비치", "사다리 및 섬유로프 비치"],
            ["출입금지 표지 게시", "관계 근로자 외 출입금지"],
          ],
        },
        { kind: "text", label: "(3) 호흡용 보호구", accept: ["공기호흡기", "송기마스크", "공기호흡기 또는 송기마스크"] },
      ],
      explanation:
        "밀폐공간에서는 산소결핍·유해가스로 질식할 수 있다(재해 형태: 산소결핍, 질식). 작업 시작 전에 지정된 사람이 산소·유해가스 농도를 측정해 적정공기 여부를 평가하고, 작업 전과 작업 중에 적정공기가 유지되도록 환기한다. 폭발·산화 등으로 환기할 수 없거나 매우 곤란하면 공기호흡기 또는 송기마스크를 지급해 착용시킨다. 입장·퇴장 때마다 인원을 점검하고, 외부에 감시인을 배치하며 작업장과 감시인 사이에 연락 설비를 둔다. 추락 우려가 있으면 안전대·구명밧줄 등을 착용시키고, 공기호흡기·송기마스크·사다리·섬유로프 등 대피용 기구를 갖춘다. 밀폐공간에는 관계 근로자가 아닌 사람의 출입을 금지하고 출입금지 표지를 게시한다.",
      basis: "안전보건규칙 제619조의2 제1항(측정)·제3항(환기 또는 공기호흡기·송기마스크), 제620조 제1항(작업 전·중 환기, 환기 불가 시 공기호흡기·송기마스크), 제621조(인원 점검), 제622조(출입금지 표지), 제623조 제1항·제3항(감시인·연락 설비), 제624조(안전대·구명밧줄), 제625조(대피용 기구), 제618조(산소결핍)",
    },
    {
      id: "is-v07",
      part: "video",
      area: "전기 안전",
      points: 13,
      prompt:
        "장면은 분전반 문을 열고 단자대의 배선을 정비하는 모습이다. 분전반의 전원은 차단하지 않은 상태이다. (1) 장면에서 감전 위험 요소 2곳을 찾아 누르시오. (2) 예상되는 재해 형태를 쓰시오. (3) 이 작업 전에 해야 할 전로 차단(정전) 절차나 감전 방지 조치를 2가지 쓰시오.",
      scene: {
        svg: panelSvg,
        alt: "벽에 붙은 분전반의 문이 열려 있고, 안에는 주 차단기와 분기 차단기, 아래쪽 단자대가 보인다. 안전모를 쓴 작업자가 오른손에 드라이버를 쥐고 단자대에 대고 있다. 왼쪽 바닥에는 물웅덩이가 있고, 작업등에서 나온 이동전선이 웅덩이를 지나 벽 콘센트로 이어진다.",
        caption: "장면: 분전반 작업",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "live", name: "전원이 살아 있는 단자대에 절연장갑 없이 맨손·공구로 접촉", x: 384, y: 254, r: 40 },
            { id: "cord", name: "물웅덩이를 지나는 이동전선의 절연피복이 손상됨", x: 150, y: 364, r: 32 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["감전", "감전재해", "전기감전"] },
        {
          kind: "list",
          label: "(3) 정전 절차·감전 방지 조치 (2가지)",
          count: 2,
          options: [
            ["전원 차단", "전로 차단", "전원을 차단한다", "차단기 개방", "정전 후 작업"],
            ["잠금장치 및 꼬리표 부착", "잠금장치 부착", "꼬리표 부착", "잠금장치와 꼬리표 부착", "LOTO"],
            ["검전기로 충전 여부 확인", "검전기 확인", "검전기 사용", "검전"],
            ["잔류전하 방전", "잔류전하를 방전한다", "방전"],
            ["단락 접지", "단락 접지기구로 접지", "단락접지기구 사용"],
            ["절연용 보호구 착용", "절연장갑 착용", "절연장갑", "절연용 보호구"],
            ["손상된 전선 교체", "이동전선 교체", "절연피복 보수", "전선 교체"],
          ],
        },
      ],
      explanation:
        "작업자가 전원이 살아 있는 단자대에 절연장갑 없이 공구를 대고 있고, 바닥의 이동전선은 피복이 손상된 채 물웅덩이를 지나고 있다. 노출 충전부 또는 그 부근에서 작업할 때는 작업 전에 전로를 차단한다. 그 절차는 도면 등으로 모든 전원 확인 → 전원 차단 후 단로기 등 개방·확인 → 차단장치에 잠금장치·꼬리표 부착 → 잔류전하 방전 → 검전기로 충전 여부 확인 → 필요하면 단락 접지기구로 접지이다. 충전전로를 취급하면 작업에 맞는 절연용 보호구를 착용시킨다. 절연피복이 손상된 배선·이동전선은 감전 방지 조치를 하고, 습윤한 장소의 이동전선은 충분한 절연효과가 있는 것을 쓴다.",
      basis: "안전보건규칙 제319조 제1항(전로 차단)·제2항 제1호~제6호(확인·개방·잠금장치·꼬리표·방전·검전기·단락 접지), 제321조 제1항 제3호(절연용 보호구), 제313조 제1항(절연피복 손상), 제314조(습윤 장소 이동전선)",
    },
    {
      id: "is-v08",
      part: "video",
      area: "양중기",
      points: 12,
      prompt:
        "장면은 이동식 크레인으로 강재를 인양해 옮기는 모습이다. (1) 장면에서 위험 요소 2곳을 찾아 누르시오. (2) 인양물이 떨어질 때 예상되는 재해 형태를 쓰시오. (3) 이 작업의 안전조치 2가지를 쓰시오.",
      scene: {
        svg: craneSvg,
        alt: "아웃트리거를 편 트럭 탑재형 이동식 크레인이 붐 끝의 와이어로프와 훅으로 강재를 매달아 오른쪽으로 옮기고 있다. 훅에는 줄걸이 두 줄이 걸려 있다. 인양 중인 강재 바로 아래에 안전모를 쓴 작업자가 한 손을 들고 서 있다.",
        caption: "장면: 이동식 크레인 인양",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 위험 요소 (2곳)",
          count: 2,
          spots: [
            { id: "below", name: "인양 중인 하물 바로 아래에 근로자가 있음(출입 통제 안 됨)", x: 440, y: 292, r: 42 },
            { id: "hook", name: "훅에 줄걸이 이탈을 막는 해지장치가 없음", x: 448, y: 156, r: 28 },
          ],
        },
        { kind: "text", label: "(2) 재해 형태", accept: ["맞음", "물체에 맞음", "낙하", "낙하물에 맞음", "낙하·비래", "비래"] },
        {
          kind: "list",
          label: "(3) 안전조치 (2가지)",
          count: 2,
          options: [
            ["출입 통제", "근로자 출입 통제", "하물 아래 출입 금지", "인양물 아래 출입금지", "작업반경 내 출입금지", "하물이 머리 위로 통과하지 않도록 한다"],
            ["해지장치 사용", "해지장치 설치", "훅 해지장치 사용", "해지장치"],
            ["신호수 배치", "신호방법을 정하고 신호", "일정한 신호방법에 따라 신호", "신호수"],
          ],
        },
      ],
      explanation:
        "인양 중인 강재 바로 아래에 작업자가 서 있고, 훅에는 줄걸이가 벗겨지는 것을 막는 해지장치가 없다. 크레인 작업에서는 미리 근로자의 출입을 통제해 인양 중인 하물이 작업자 머리 위로 지나가지 않게 하고, 이동식 크레인으로 하물을 운반할 때는 해지장치를 사용한다. 양중기 작업은 일정한 신호방법을 정해 신호하고 운전자는 그 신호에 따른다. 지브 경사각은 명세서 범위에서 사용하고, 화물 하중을 직접 지지하는 와이어로프는 안전계수 5 이상인 것을 쓴다. 하물이 떨어지면 '물체에 맞음(낙하)' 재해가 된다.",
      basis: "안전보건규칙 제146조 제1항 제4호(출입 통제·머리 위 통과 금지), 제149조(이동식 크레인 해지장치), 제40조 제1항 제1호(양중기 신호), 제150조(경사각), 제163조 제1항 제2호(안전계수 5)",
    },
  ],
};
