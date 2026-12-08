import type { WrittenSet } from "../written-types";

/**
 * 무대조명 2급 실기 연습 (과목: 무대조명 Ⅰ·Ⅱ, 100점 만점)
 * 근거: 국립극장 2026년도 실기 출제기준(조명디자인·조명장비 운용·조명작업 실행·컨트롤 시스템 운용·조명전기·작업안전),
 *       2026 공지 장비(컨벤셔널·무빙라이트·전원 배전반·전원 커넥터·콘트롤 시스템),
 *       passmate-store-pdf/_production/jobs/official-stage-lighting-2/draft 원고(사실 검수 완료본).
 * 2급 응시 후기는 없어 출제기준과 원고만으로 3급(주소·고보·필터·케이블)보다 한 단계 깊게
 * 패치·유니버스·16비트·큐 타이밍·트래킹·선로·네트워크·삼상 배분·전압강하·디머·고소작업을 다뤘다. 장면은 PASSMATE 자체 그림이다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const OPEN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>`;
const BG = `<rect width="640" height="400" fill="#ffffff"/><rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>`;
const NAVY = "#1e3a5f";

/* ---------- 도면 기호 ---------- */
type Kind = "P" | "F";
function prof(x: number, y: number) {
  return `<rect x="${x - 15}" y="${y - 11}" width="30" height="17" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><path d="M${x - 7} ${y + 6} L${x + 7} ${y + 6} L${x + 5} ${y + 15} L${x - 5} ${y + 15} Z" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>`;
}
function fres(x: number, y: number) {
  return `<circle cx="${x}" cy="${y + 1}" r="14" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><circle cx="${x}" cy="${y + 1}" r="7" fill="#dbeafe" stroke="${NAVY}" stroke-width="1.5"/>`;
}
const sym = (k: Kind, x: number, y: number) => (k === "P" ? prof(x, y) : fres(x, y));

/* ---------- 04 도면과 현장 대조 (3번 기종, 5번 색이 다름) ---------- */
const XS = [110, 190, 270, 350, 430, 510];
const PLOT_KIND: Kind[] = ["P", "P", "P", "F", "F", "P"];
const PLOT_COLOR = [1, 2, 1, 2, 1, 2];
const RIG_KIND: Kind[] = ["P", "P", "F", "F", "F", "P"];
const RIG_COLOR = [1, 2, 1, 2, 2, 2];
function row(kinds: Kind[], colors: number[], yBar: number) {
  return `<line x1="70" y1="${yBar}" x2="560" y2="${yBar}" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>` +
    XS.map((x, i) =>
      `<text x="${x}" y="${yBar - 18}" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">${i + 1}</text>` +
      sym(kinds[i], x, yBar + 12) +
      `<rect x="${x - 21}" y="${yBar + 33}" width="42" height="20" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/><text x="${x}" y="${yBar + 48}" font-size="13" fill="${NAVY}" text-anchor="middle">색 ${colors[i]}</text>`,
    ).join("");
}
const SCENE_PLOT_RIG = `${OPEN}${BG}
<text x="34" y="46" font-size="17" font-weight="700" fill="${NAVY}">조명도 — 1st 전기 배튼</text>
<g transform="translate(400 24)"><rect x="0" y="0" width="210" height="40" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>${prof(24, 20)}<text x="46" y="26" font-size="13" fill="${NAVY}">프로파일</text>${fres(128, 19)}<text x="150" y="26" font-size="13" fill="${NAVY}">프레넬</text></g>
${row(PLOT_KIND, PLOT_COLOR, 98)}
<line x1="30" y1="194" x2="610" y2="194" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6 5"/>
<text x="34" y="224" font-size="17" font-weight="700" fill="#2563eb">현장 설치 모습</text>
${row(RIG_KIND, RIG_COLOR, 266)}
<text x="320" y="368" font-size="13" fill="#475569" text-anchor="middle">숫자는 기구 번호, 아래 표는 색 필터 번호</text>
</svg>`;

/* ---------- 09 큐 시간표 ---------- */
const T0 = 150, PX = 38; // 0 s 위치, 1 s당 px
const tx = (s: number) => T0 + s * PX;
const ATTR = [
  { name: "강도", delay: 1, fade: 4 },
  { name: "색", delay: 3, fade: 5 },
  { name: "위치", delay: 0, fade: 6 },
];
const SCENE_TIMELINE = `${OPEN}${BG}
<text x="34" y="48" font-size="17" font-weight="700" fill="${NAVY}">Q7 속성별 시간 (GO = 0 s)</text>
${Array.from({ length: 13 }, (_, s) => `<line x1="${tx(s)}" y1="80" x2="${tx(s)}" y2="${s % 2 === 0 ? 312 : 306}" stroke="${s === 0 ? "#f59e0b" : "#e2e8f0"}" stroke-width="${s === 0 ? 3 : 1.5}"/>` + (s % 2 === 0 ? `<text x="${tx(s)}" y="332" font-size="14" fill="${NAVY}" text-anchor="middle">${s}</text>` : "")).join("")}
<text x="${tx(12) + 8}" y="332" font-size="13" fill="#475569">s</text>
<text x="${tx(0)}" y="74" font-size="13" font-weight="700" fill="#b45309" text-anchor="middle">GO</text>
${ATTR.map((a, i) => {
  const y = 96 + i * 70;
  return `<text x="40" y="${y + 25}" font-size="16" font-weight="700" fill="${NAVY}">${a.name}</text>` +
    (a.delay > 0 ? `<rect x="${tx(0)}" y="${y + 6}" width="${a.delay * PX}" height="26" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>` : "") +
    `<rect x="${tx(a.delay)}" y="${y + 6}" width="${a.fade * PX}" height="26" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>` +
    `<text x="${tx(0) + 4}" y="${y + 52}" font-size="13" fill="#475569">딜레이 ${a.delay} s · 페이드 ${a.fade} s</text>`;
}).join("")}
<rect x="372" y="352" width="22" height="14" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/><text x="400" y="364" font-size="13" fill="${NAVY}">딜레이</text>
<rect x="460" y="352" width="22" height="14" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="488" y="364" font-size="13" fill="${NAVY}">페이드</text>
</svg>`;

/* ---------- 10 DMX 선로 (Y자 분기, 기구 5 쪽 종단 없음) ---------- */
function box(x: number, y: number, w: number, h: number, label: string, fill = "#ffffff") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${NAVY}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" font-size="14" font-weight="700" fill="${NAVY}" text-anchor="middle">${label}</text>`;
}
const cable = (d: string) => `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>`;
const SCENE_DMX = `${OPEN}${BG}
<text x="34" y="46" font-size="17" font-weight="700" fill="${NAVY}">DMX 선로 구성 (한 유니버스)</text>
${cable("M130 200 L170 200")}${cable("M248 200 L282 200")}${cable("M360 200 L402 200")}
${cable("M416 194 L440 130 L456 130")}${cable("M416 206 L440 290 L456 290")}${cable("M526 130 L546 130")}
${box(34, 176, 96, 48, "콘솔 OUT", "#dbeafe")}
${box(170, 176, 78, 48, "기구 1")}
${box(282, 176, 78, 48, "기구 2")}
<circle cx="410" cy="200" r="8" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/>
<text x="410" y="238" font-size="13" fill="#475569" text-anchor="middle">Y자 케이블</text>
${box(456, 106, 70, 48, "기구 3")}
${box(546, 106, 56, 48, "기구 4")}
<rect x="602" y="122" width="12" height="16" rx="3" fill="${NAVY}"/>
<text x="580" y="174" font-size="12" fill="#475569" text-anchor="middle">종단 플러그</text>
${box(456, 266, 70, 48, "기구 5")}
<circle cx="533" cy="290" r="6" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="544" y="295" font-size="12" fill="#475569">THRU</text>
<text x="320" y="364" font-size="13" fill="#475569" text-anchor="middle">파란 선: DMX 케이블 · 각 기구는 IN → THRU로 연결</text>
</svg>`;

/* ---------- 11 조명 네트워크 ---------- */
const NODES = [
  { id: "A", ip: "10.20.30.100", y: 70 },
  { id: "B", ip: "10.20.30.126", y: 146 },
  { id: "C", ip: "10.20.30.130", y: 222 },
  { id: "D", ip: "10.20.30.65", y: 298 },
];
const SCENE_NET = `${OPEN}${BG}
<text x="34" y="46" font-size="17" font-weight="700" fill="${NAVY}">sACN 조명 네트워크 (모든 장비 /26)</text>
${cable("M164 198 L250 198")}
${NODES.map((n) => cable(`M360 198 L400 198 L400 ${n.y + 22} L440 ${n.y + 22}`)).join("")}
${box(34, 170, 130, 56, "콘솔", "#dbeafe")}
<text x="99" y="250" font-size="14" fill="${NAVY}" text-anchor="middle">10.20.30.70/26</text>
${box(250, 174, 110, 48, "스위치")}
${NODES.map((n) => box(440, n.y, 70, 44, `노드 ${n.id}`) + `<text x="518" y="${n.y + 27}" font-size="13" fill="${NAVY}">${n.ip}</text>`).join("")}
</svg>`;

/* ---------- 12 분전반 상별 부하 ---------- */
const PHASES: { name: string; loads: [number, number][] }[] = [
  { name: "L1", loads: [[1, 2.2], [4, 2.2]] },
  { name: "L2", loads: [[2, 1.1], [5, 1.1]] },
  { name: "L3", loads: [[3, 3.3], [6, 2.2], [9, 1.1]] },
];
const SCENE_PANEL = `${OPEN}${BG}
<text x="34" y="46" font-size="17" font-weight="700" fill="${NAVY}">조명 분전반 — 상별 회로 부하</text>
${PHASES.map((p, i) => {
  const x = 40 + i * 192;
  return `<rect x="${x}" y="70" width="176" height="230" rx="10" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>` +
    `<rect x="${x}" y="70" width="176" height="38" rx="10" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>` +
    `<text x="${x + 88}" y="96" font-size="18" font-weight="700" fill="${NAVY}" text-anchor="middle">${p.name}</text>` +
    p.loads.map(([c, kw], j) => `<text x="${x + 20}" y="${146 + j * 46}" font-size="15" fill="${NAVY}">회로 ${c}</text><text x="${x + 156}" y="${146 + j * 46}" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="end">${kw.toFixed(1)} kW</text>`).join("");
}).join("")}
<text x="320" y="334" font-size="14" fill="#475569" text-anchor="middle">상전압(선–중성선) 220 V · 모든 회로 동시 전부하 · 저항성 부하(역률 1)</text>
</svg>`;

const PROFILE_OPTS = ["포커스", "줌", "아이리스", "프레이밍 셔터", "프로스트"];
const COLORS = ["갈색", "흑색", "회색", "청색", "녹색-노란색"];

export const stageLighting2Set: WrittenSet = {
  slug: "무대조명-2급",
  subject: "무대조명 Ⅰ·Ⅱ",
  timeLimitSeconds: 3000,
  items: [
    {
      id: "sl2-01", area: "도면·패치", points: 3, showWork: true,
      prompt: "축척 1:50으로 그린 조명도에서 1st 전기 배튼의 기구 A와 기구 B 사이를 자로 재니 84 mm였습니다. 실제 간격을 구하고, 이 도면을 200 %로 확대 출력했을 때 종이의 실제 축척과 같은 두 기구 사이의 길이를 구하세요.",
      blanks: [
        { kind: "number", label: "실제 간격", answer: 4.2, abs: 0.01, unit: "m" },
        { kind: "number", label: "200 % 출력의 축척 1:n의 n", answer: 25, abs: 0 },
        { kind: "number", label: "200 % 출력에서 잰 길이", answer: 168, abs: 0.5, unit: "mm" },
      ],
      explanation: "1:50이면 실제 길이 = 도면 길이 × 50이라 84 × 50 = 4200 mm = 4.2 m예요. 200 %로 출력하면 종이 위 길이가 2배(168 mm)가 되므로 실제 축척은 1:25가 돼요. 도면에 적힌 '1:50' 글자는 출력 배율을 따라 바뀌지 않으니, 확대·축소 출력본은 축척 막대나 적힌 치수로 다시 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-20 표(축척 1:n, 72 mm×50=3.6 m, 1:50 도면 200% 출력 → 실제 1:25)",
    },
    {
      id: "sl2-02", area: "도면·패치", points: 4,
      prompt: "아래 패치표의 시작주소를 점검합니다. 기구 M1의 끝 주소, 같은 유니버스에서 M1과 W1이 겹치는 슬롯 수, W1을 겹치지 않게 M1 바로 뒤로 옮길 때의 시작주소를 구하고, W2와 M1의 관계를 고르세요. (점유 슬롯 수는 가상 모드 값)",
      table: {
        caption: "패치표",
        head: ["기구", "모드 점유 슬롯", "유니버스", "시작주소"],
        rows: [["M1 무빙", "18", "1", "101"], ["W1 LED 워시", "8", "1", "115"], ["W2 LED 워시", "8", "2", "101"]],
      },
      blanks: [
        { kind: "number", label: "M1 끝 주소", answer: 118, abs: 0 },
        { kind: "number", label: "M1·W1 겹치는 슬롯 수", answer: 4, abs: 0, unit: "슬롯" },
        { kind: "number", label: "W1의 새 시작주소", answer: 119, abs: 0 },
        { kind: "choice", label: "W2와 M1 (둘 다 시작 101)", options: ["같은 슬롯을 받으므로 주소 충돌이다", "유니버스가 달라 서로 다른 데이터라 충돌이 아니다"], answer: [1] },
      ],
      explanation: "끝 주소 = 시작 + 점유 − 1 = 101 + 18 − 1 = 118이에요. W1은 115~122를 쓰므로 115·116·117·118의 4슬롯이 M1과 겹쳐요. 겹침 없는 다음 시작은 101 + 18 = 119예요. W2는 시작주소 숫자가 같아도 유니버스 2라서 다른 데이터예요. 주소 충돌은 유니버스·시작·끝 범위를 함께 비교하고, 모드를 바꾸면 점유 수부터 다시 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-21 표(끝=시작+footprint−1, 다음 시작=시작+footprint) / 1-44 표(유니버스가 다르면 다른 데이터)",
    },
    {
      id: "sl2-03", area: "도면·패치", points: 3, showWork: true,
      prompt: "한 유니버스(데이터 슬롯 512개)에 가상 24슬롯 모드 기구를 주소 1부터 빈틈없이 이어서 패치합니다. 들어가는 기구 수와 남는 슬롯 수를 구하세요. 또 다른 빈 유니버스에서 가상 16슬롯 모드 기구의 시작주소를 501로 정하면 어떻게 되는지 고르세요.",
      blanks: [
        { kind: "number", label: "들어가는 기구 수", answer: 21, abs: 0, unit: "대" },
        { kind: "number", label: "남는 슬롯", answer: 8, abs: 0, unit: "슬롯" },
        { kind: "choice", label: "시작 501, 점유 16", options: ["501~516을 쓰며 정상이다", "끝 주소가 516이라 이 유니버스의 512를 넘어 둘 수 없다", "넘친 4슬롯은 다음 유니버스 1~4로 자동으로 이어진다"], answer: [1] },
      ],
      explanation: "512 ÷ 24 = 21.3이라 21대가 1~504를 쓰고 8슬롯(505~512)이 남아요. 24슬롯 기구 한 대를 더 넣기에는 모자라요. 시작 501에 16슬롯이면 끝은 501 + 16 − 1 = 516이라 512를 넘어요. 넘친 부분이 다음 유니버스로 이어진다고 가정하지 않고, 시작주소를 497 이하로 당기거나 다른 유니버스에 배치해요.",
      basis: "official-stage-lighting-2 CORE 1-44 표(24슬롯 21개 1~504, 8슬롯 남음) / 1-21 표(시작506·footprint8 → 끝513 범위 초과, 다음 유니버스 자동연결 가정 안 함)",
    },
    {
      id: "sl2-04", area: "도면·패치", points: 3,
      prompt: "위는 조명도, 아래는 현장에 설치된 1st 전기 배튼입니다. 도면과 다르게 설치된 기구 두 대를 아래 '현장 설치 모습'에서 찾아 표시하세요.",
      scene: {
        svg: SCENE_PLOT_RIG,
        alt: "위쪽 조명도와 아래쪽 현장 그림에 같은 배튼이 있고 1~6번 기구가 프로파일 또는 프레넬 기호로 그려져 있으며, 각 기구 아래에 색 필터 번호가 적혀 있다",
        caption: "장면: 조명도와 현장 대조",
      },
      blanks: [{
        kind: "spot", label: "도면과 다른 기구", count: 2,
        spots: [
          { id: "f3", name: "3번 기구(기종 다름)", x: 270, y: 292, r: 32 },
          { id: "f5", name: "5번 기구(색 필터 다름)", x: 430, y: 292, r: 32 },
        ],
      }],
      explanation: "3번은 도면에 프로파일인데 현장에는 프레넬이 걸려 있고, 5번은 도면의 색 1 대신 색 2 필터가 끼워져 있어요. 설치 뒤에는 기구 번호마다 기종·위치·색·회로·주소를 기구표와 하나씩 대조해요. 도면만 최신이고 기구표가 옛 상태인 경우도 있으니 어느 문서가 최신인지도 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-20 표(기구기호·번호, 다른문서 연결: 기구표·패치와 번호로 대조, 도면/표 불일치) / 1-22 표(기구표: 번호·형식·위치·회로·모드/주소 연결) / 출제기준 3 조명작업 실행(시설 오류검출)",
    },
    {
      id: "sl2-05", area: "장비·콘솔", points: 3,
      prompt: "고보를 넣은 프로파일 기구를 포커스하고 있습니다. 각 상황에서 먼저 조절할 기능을 고르세요.",
      blanks: [
        { kind: "choice", label: "무늬 크기는 알맞은데 윤곽이 흐릿하다", options: PROFILE_OPTS, answer: [0] },
        { kind: "choice", label: "줌을 가장 좁게 했는데도 원형 범위가 너무 크다", options: PROFILE_OPTS, answer: [2] },
        { kind: "choice", label: "프로시니엄 벽에 넘치는 한쪽 변을 직선으로 잘라야 한다", options: PROFILE_OPTS, answer: [3] },
        { kind: "choice", label: "초점은 맞았고, 투사 범위 전체를 무대 폭만큼 넓혀야 한다", options: PROFILE_OPTS, answer: [1] },
      ],
      explanation: "고보는 무늬, 포커스는 선명도, 줌은 투사 범위, 아이리스는 원형 개구, 셔터는 변을 잘라 경계를 맞춰요. 줌으로 범위를 바꾸면 초점이 다시 흐려질 수 있어(광학계에 따라 다름) 줌 다음에 포커스를 다시 확인해요. 프로스트는 경계를 부드럽게 퍼뜨리는 확산이라 선명한 고보와 목적이 달라요.",
      basis: "official-stage-lighting-2 CORE 1-33 표·암기TIP(고보 무늬, 아이리스 개구, 줌 범위, 포커스 선명도, 프레이밍셔터 변 절단, 프로스트 확산) / 1-29 표",
    },
    {
      id: "sl2-06", area: "장비·콘솔", points: 3, showWork: true,
      prompt: "빔 전각이 20°인 기구로 광축 거리 8 m의 수직 평면을 비춥니다. 빔 지름을 구하고, 이 방향의 광도가 12 800 cd일 때 정면(입사각 0°) 조도와, 같은 거리에서 광선과 면의 법선 사이 각이 60°일 때의 조도를 구하세요. (원형 원뿔·점광원 모형)",
      blanks: [
        { kind: "number", label: "빔 지름", answer: 2.821, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "정면 조도", answer: 200, abs: 1, unit: "lx" },
        { kind: "number", label: "법선과 60°일 때 조도", answer: 100, abs: 1, unit: "lx" },
      ],
      explanation: "지름 D = 2L·tan(전각/2) = 2 × 8 × tan10° ≈ 2.82 m예요. 전각 20°를 그대로 넣지 않고 반각 10°를 써요. 조도 E = I·cosθ/r²이라 정면은 12 800 ÷ 64 = 200 lx, 법선과 60°이면 cos60° = 0.5를 곱해 100 lx예요. 빔각은 최대 광도 50 % 경계라 원 밖이 어둡다는 뜻은 아니고, 실제 기구는 배광 자료로 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-8 표(D=2Ltan(α/2), 빔각 50%·필드각 10% 경계) / 1-3 표(E=I cosθ/r², θ는 법선 기준)",
    },
    {
      id: "sl2-07", area: "장비·콘솔", points: 3, showWork: true,
      prompt: "무빙라이트의 팬이 coarse/fine 두 슬롯의 16비트로 제어되는 모드에서 coarse = 128, fine = 0을 보냈습니다. 16비트 값을 구하세요. 또 가상으로 팬 범위 540°를 0~65535에 양 끝 포함 선형으로 대응시킬 때의 각도와, 같은 범위를 8비트 한 슬롯(0~255)으로만 제어할 때 한 단계의 각도 간격을 구하세요.",
      blanks: [
        { kind: "number", label: "16비트 값", answer: 32768, abs: 0 },
        { kind: "number", label: "대응 각도", answer: 270.0, abs: 0.1, unit: "°" },
        { kind: "number", label: "8비트 한 단계 간격", answer: 2.118, tolerance: 0.01, unit: "°" },
      ],
      explanation: "16비트 값 n = 256 × coarse + fine = 256 × 128 + 0 = 32768이에요. 540 × 32768 ÷ 65535 ≈ 270.0°로 범위의 가운데쯤이에요. 8비트는 540 ÷ 255 ≈ 2.12°씩 끊기지만 16비트는 약 0.008°씩이라 느린 움직임이 매끄러워요. 다만 코드 간격이 실제 기계 정밀도는 아니고, 실제 범위·슬롯 순서는 그 기구의 모드 문서로 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-32 표(n=256×coarse+fine, 8bit 256·16bit 65536 코드, 가상 480° 양끝포함 선형매핑 480/255·480/65535, 실제 정밀도와 구별)",
    },
    {
      id: "sl2-08", area: "장비·콘솔", points: 4,
      prompt: "트래킹 방식 콘솔에서 채널 21의 강도를 아래처럼 기록했습니다(빈칸은 새 명령 없음). 다른 소스·Block·수동값은 없다고 할 때 물음에 답하세요.",
      table: {
        caption: "채널 21 강도 기록",
        head: ["큐", "Q1", "Q2", "Q3", "Q4", "Q5"],
        rows: [["기록값(%)", "30", "60", "", "", "20"]],
      },
      blanks: [
        { kind: "number", label: "Q4 재생 시 채널 21", answer: 60, abs: 0, unit: "%" },
        { kind: "number", label: "Q2를 45로 Track 수정 뒤 Q3", answer: 45, abs: 0, unit: "%" },
        { kind: "number", label: "Q2를 45로 Cue Only 수정 뒤 Q3", answer: 60, abs: 0, unit: "%" },
        { kind: "number", label: "동등 조건 HTP: 서브마스터 70·큐 45", answer: 70, abs: 0, unit: "%" },
      ],
      explanation: "트래킹에서는 새 명령이 없는 큐가 앞의 값을 이어받아 Q3·Q4 모두 60이에요. Q2를 Track으로 고치면 다음 명시값(Q5) 전까지 Q3·Q4도 45가 되고, Cue Only로 고치면 Q2만 45가 되고 Q3은 원래 60을 유지해요. HTP는 같은 조건에서 높은 값(70)이 이기고, LTP라면 마지막 유효 명령이 이겨요. 콘솔마다 강도의 기본 병합 방식이 다르니(예: Eos 큐 강도는 기본 LTP) 설정을 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-48 표(HTP 높은값, LTP 최근유효명령, Eos cue intensity 기본 LTP, tracking 이어받음, Track/Cue Only 수정 비교 예제)",
    },
    {
      id: "sl2-09", area: "장비·콘솔", points: 4, showWork: true,
      prompt: "그림은 Q7의 속성별 딜레이·페이드입니다. Q7의 모든 변화가 끝나는 시각(GO 기준)을 구하세요. 또 Eos 계열 정의(follow는 큐 실행 시점 기준, hang은 큐 완료 시점 기준)로 Q7에 follow 4 s를 걸 때와, 대신 hang 2 s를 걸 때 Q8이 자동 실행되는 시각(Q7 GO 기준)을 구하세요.",
      scene: {
        svg: SCENE_TIMELINE,
        alt: "0초부터 12초까지의 시간 축 위에 강도·색·위치 세 줄이 있고, 각 줄에 점선 딜레이 막대와 파란 페이드 막대, 딜레이와 페이드 초가 적혀 있다",
        caption: "장면: Q7 시간표",
      },
      blanks: [
        { kind: "number", label: "Q7 완료 시각", answer: 8, abs: 0, unit: "s" },
        { kind: "number", label: "follow 4 s일 때 Q8 실행", answer: 4, abs: 0, unit: "s" },
        { kind: "number", label: "hang 2 s일 때 Q8 실행", answer: 10, abs: 0, unit: "s" },
      ],
      explanation: "속성마다 끝나는 시각은 딜레이 + 페이드라 강도 5 s, 색 8 s, 위치 6 s예요. 동시에 진행되므로 더하지 않고 가장 늦은 8 s가 큐 완료예요. follow는 GO부터 세서 4 s에 Q8이 시작돼 Q7이 끝나기 전에 겹치고, hang은 완료(8 s)부터 세서 10 s에 시작해요. 다른 콘솔은 같은 이름이라도 기준이 다를 수 있어 설명서로 확인하고 리허설로 장면을 맞춰요.",
      basis: "official-stage-lighting-2 CORE 1-23 표(딜레이+페이드, 동시변화는 마지막 완료) / 1-49 표(Eos follow 실행기준·hang 완료기준, 예제 follow4s→4s, hang2s→완료+2)",
    },
    {
      id: "sl2-10", area: "장비·콘솔", points: 3,
      prompt: "그림의 DMX 선로에서 일부 기구가 불규칙하게 깜박입니다. 선로 구성이 잘못된 곳 두 군데를 찾아 표시하고, DMX 선로 끝 종단의 대표 저항값을 고르세요.",
      scene: {
        svg: SCENE_DMX,
        alt: "콘솔 출력에서 기구 1, 기구 2를 지나 Y자 케이블로 두 갈래가 나뉘고, 위 갈래는 기구 3과 기구 4(뒤에 종단 플러그), 아래 갈래는 기구 5(THRU 단자)로 이어진다",
        caption: "장면: DMX 선로",
      },
      blanks: [
        { kind: "spot", label: "잘못 구성된 곳", count: 2, spots: [
          { id: "y", name: "Y자 케이블 분기", x: 410, y: 210, r: 32 },
          { id: "t5", name: "기구 5 THRU(종단 없음)", x: 550, y: 290, r: 28 },
        ] },
        { kind: "choice", label: "종단 저항(대표)", options: ["75 Ω", "120 Ω", "600 Ω", "10 kΩ"], answer: [1] },
      ],
      explanation: "DMX는 한 선로를 기구에서 기구로 잇는 데이지 체인이 기본이고, 수동 Y자 케이블은 반사·부하 조건을 바꿔 분배기 역할을 못 해요. 갈래가 필요하면 활성 분배기(스플리터)를 쓰고 출력 선로마다 끝에 종단을 둬요. 지금은 기구 5 쪽 선로 끝에 종단이 없어요. 종단은 Data+와 Data− 사이 대표 120 Ω이고, 케이블 도체 저항이 120 Ω이라는 뜻은 아니에요. 기구 내장·자동 종단은 기종 문서로 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-45 표(daisy chain, 수동Y분기 ≠ 분배, 활성분배 출력별 종단, 종단 데이터+/− 대표120Ω, 도체저항 아님)",
    },
    {
      id: "sl2-11", area: "장비·콘솔", points: 3,
      prompt: "그림처럼 콘솔과 노드 4대가 모두 /26 설정으로 스위치에 연결돼 있습니다. 콘솔과 같은 서브넷이 아닌 노드를 고르고, /26의 서브넷 마스크 마지막 옥텟과, sACN 유니버스 515의 대표 IPv4 멀티캐스트 그룹 주소를 쓰세요.",
      scene: {
        svg: SCENE_NET,
        alt: "콘솔이 스위치에 연결되고, 스위치에서 노드 A, B, C, D로 선이 나뉘며 각 노드 옆에 IP 주소가 적혀 있다",
        caption: "장면: 조명 네트워크",
      },
      blanks: [
        { kind: "choice", label: "콘솔과 다른 서브넷", options: ["노드 A", "노드 B", "노드 C", "노드 D"], answer: [2] },
        { kind: "number", label: "/26 마스크 마지막 옥텟 (255.255.255.?)", answer: 192, abs: 0 },
        { kind: "text", label: "유니버스 515의 sACN 그룹 주소", accept: ["239.255.2.3"] },
      ],
      explanation: "/26은 앞 26비트가 네트워크라 마스크가 255.255.255.192이고, 마지막 옥텟이 64개씩 묶여요. 콘솔 .70은 .64~.127 범위라 .65·.100·.126은 같은 서브넷, .130은 .128 네트워크라 달라요. 앞 세 숫자가 같다고 같은 서브넷은 아니에요. sACN 그룹은 239.255.(u÷256의 몫).(나머지)라 515 = 2 × 256 + 3 → 239.255.2.3이에요. 그룹 주소는 콘솔 자신의 IP가 아니에요.",
      basis: "official-stage-lighting-2 CORE 1-47 표(sACN 239.255.hi.lo, hi=u//256·lo=u%256 예제, /26 mask 255.255.255.192 범위 64~127, .130은 128/26 다른 네트워크)",
    },
    {
      id: "sl2-12", area: "조명전기", points: 4, showWork: true,
      prompt: "그림의 조명 분전반 부하를 점검합니다. L3 상전류를 구하고, 회로 하나만 L3에서 L2로 옮겨 세 상을 고르게 하려면 어느 회로를 옮길지 고르세요. 옮긴 뒤 각 상전류와, 한국전기설비규정(KEC)의 중성선(N) 전선 색도 답하세요.",
      scene: {
        svg: SCENE_PANEL,
        alt: "분전반 그림에 L1, L2, L3 세 칸이 있고 각 칸에 회로 번호와 kW 부하가 적혀 있다. 아래에 상전압 220 V, 동시 전부하, 저항성 부하라는 조건이 있다",
        caption: "장면: 분전반 상별 부하",
      },
      blanks: [
        { kind: "number", label: "L3 상전류", answer: 30, abs: 0.1, unit: "A" },
        { kind: "choice", label: "L2로 옮길 회로", options: ["회로 3 (3.3 kW)", "회로 6 (2.2 kW)", "회로 9 (1.1 kW)"], answer: [1] },
        { kind: "number", label: "옮긴 뒤 각 상전류", answer: 20, abs: 0.1, unit: "A" },
        { kind: "choice", label: "중성선(N) 색", options: COLORS, answer: [3] },
      ],
      explanation: "상별 합계는 L1 4.4 kW, L2 2.2 kW, L3 6.6 kW예요. 역률 1이면 I = P/V라 L3은 6600 ÷ 220 = 30 A예요. 전체 13.2 kW를 셋으로 나누면 4.4 kW씩이니 L3의 2.2 kW(회로 6)를 L2로 옮기면 세 상 모두 4.4 kW, 20 A가 돼요. 실제로는 동시 사용·LED 전원의 고조파 때문에 중성선 전류가 0이 아닐 수 있어 상별로 측정해요. KEC 전선 색은 L1 갈색, L2 흑색, L3 회색, N 청색, 보호도체 녹색-노란색이에요.",
      basis: "official-stage-lighting-2 CORE 1-38 표(단상 I=P/(V·PF)) / 1-39 표(부하분배: 상별 입력 확인, 중성선 이상 균형 0·불균형/고조파 전류) / 한국전기설비규정 121.2 전선 식별",
    },
    {
      id: "sl2-13", area: "조명전기", points: 3, showWork: true,
      prompt: "가상 저항률 ρ = 0.02 Ω·mm²/m, 단면적 2.5 mm²인 단상 연장 케이블(편도 30 m, 두 도체 동일)로 16 A 저항성 부하에 전원 230 V를 보냅니다. 리액턴스·온도 변화를 무시한 단순 모형으로 왕복 저항, 전압강하, 전압강하율, 도체 손실을 구하세요.",
      blanks: [
        { kind: "number", label: "왕복 저항", answer: 0.48, abs: 0.005, unit: "Ω" },
        { kind: "number", label: "전압강하", answer: 7.68, tolerance: 0.01, unit: "V" },
        { kind: "number", label: "전압강하율 (전원 기준)", answer: 3.339, tolerance: 0.01, unit: "%" },
        { kind: "number", label: "도체 손실", answer: 122.88, tolerance: 0.01, unit: "W" },
      ],
      explanation: "R = ρL/A에서 단상은 왕복 60 m라 0.02 × 60 ÷ 2.5 = 0.48 Ω이에요. ΔV = IR = 16 × 0.48 = 7.68 V, 비율은 7.68 ÷ 230 × 100 ≈ 3.34 %예요. 손실은 I²R = 256 × 0.48 ≈ 122.9 W로, 전류가 2배면 손실은 4배가 돼요. 왕복을 이미 넣었으면 2를 또 곱하지 않아요. 이 계산이 전선의 허용전류나 시공 적합성을 정해 주지는 않아요.",
      basis: "official-stage-lighting-2 CORE 1-40 표(R=ρL/A, 단상 왕복=편도합, ΔV=IRloop, ΔV%=100ΔV/Vsource, Ploss=I²R, 가상ρ 0.020 예제, 허용전류 별도)",
    },
    {
      id: "sl2-14", area: "조명전기", points: 3, showWork: true,
      prompt: "이상적인 전방위상(leading-edge) 디머에 정현파 220 V, 고정 저항 부하 48.4 Ω(전부 도통 시 1000 W)을 연결했습니다. 점호각 α = 90°일 때 부하 전력과 출력 실효전압을 구하세요. 또 이 디머 회로에 LED 기구를 연결하려 할 때 옳은 판단을 고르세요. (전력비 g = 1 − α/π + sin2α/(2π))",
      blanks: [
        { kind: "number", label: "부하 전력", answer: 500, abs: 1, unit: "W" },
        { kind: "number", label: "출력 실효전압", answer: 155.56, tolerance: 0.01, unit: "V" },
        { kind: "choice", label: "LED 기구 연결", options: ["'디밍 가능' 표시만 있으면 어떤 디머에도 연결해도 된다", "기구·드라이버가 그 입력 디밍 방식을 지원하는지 제조사 문서로 확인하고, 데이터 디밍 기구라면 문서가 요구하는 전원 회로에 연결한다", "콘솔을 50 %로 두면 전압·전력·광량이 모두 50 %가 된다"], answer: [1] },
      ],
      explanation: "α = 90°(π/2)이면 g = 1 − 0.5 + sin180°/(2π) = 0.5라 전력은 500 W예요. 실효전압은 √g배라 220 × √0.5 ≈ 155.6 V로, 전력 50 %가 전압 50 %는 아니에요. 광량은 광원 응답에 따라 또 달라요. LED는 라인 디밍을 지원하는 드라이버인지, 데이터로 밝기를 조절하고 일정 전원이 필요한지 문서로 구별하고, 실제 낮은 레벨 페이드 결과도 따로 시험해요.",
      basis: "official-stage-lighting-2 CORE 1-42 표(g=1−α/π+sin2α/(2π), Vrms비=√g, α=90° g=0.5 예제, 50% 명령≠전압/전력/광량 50%) / 1-43 표(데이터 디밍·라인 디밍, dimmable 라벨만으로 보장 아님)",
    },
    {
      id: "sl2-15", area: "안전", points: 3,
      prompt: "배튼에 무빙라이트를 매달고 포커스하는 작업입니다. 옳은 것을 모두 고르세요.",
      blanks: [{
        kind: "choice", label: "옳은 것", multi: true,
        options: [
          "콘솔에서 강도를 0 %로 했으면 전기적으로 격리된 상태라 바로 전원 커넥터 작업을 해도 된다",
          "안전 와이어(추가 확보)가 걸려 있어도 클램프·주 지지가 손상됐다면 주 지지를 따로 바로잡는다",
          "추락 위험 높이 2 m 이상에서 안전대를 착용시켰다면 안전대를 안전하게 걸 수 있는 설비를 갖춘다",
          "상부 작업 중 아래 통로는 안전모를 쓴 사람이면 통제 없이 지나가도 된다",
          "reset이나 자체 시험으로 헤드가 움직이기 전에 주변 사람·케이블·장애물을 확인하고 알린다",
          "높이가 2 m 미만이면 열린 가장자리라도 추락 방호를 검토하지 않아도 된다",
        ],
        answer: [1, 2, 4],
      }],
      explanation: "강도 0 %·blackout은 제어 상태일 뿐 전기적 격리가 아니라서 차단·재투입 방지·검전을 따로 해요. 안전 와이어는 추가 확보라서 손상된 주 지지를 대신하지 못해요. 2 m 이상에서 안전대를 쓰면 걸 설비가 필요하지만, 2 m 미만이라고 방호를 면제받는 것은 아니에요. 아래 통로는 안전모와 별개로 구역·시간을 통제하고, 기구 움직임 전에는 주변을 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-54 표(제어정지≠격리, 차단·재투입방지·검전) / 1-55 표·예제(안전대부착설비 2m 이상 조건·2m 미만 면제 아님, 안전와이어≠주지지 보완, 하부 통행 조정, 팬/틸트·reset 범위)",
    },
    {
      id: "sl2-16", area: "도면·패치", points: 3, showWork: true,
      prompt: "연기구역 계획입니다. (1) 가로 2.5 m·세로 2.0 m 구역 하나의 면적, (2) 같은 크기 구역을 4열×3행으로 나눌 때 구역 수, (3) 지름 2.0 m 원형 조사면의 중심 간격이 1.6 m일 때 한 직선 방향의 기하 겹침, (4) 같은 평가면 표본 조도 100·150·150·200 lx의 균일도 U = E최소/E평균을 구하세요.",
      blanks: [
        { kind: "number", label: "구역 면적", answer: 5, abs: 0.01, unit: "m²" },
        { kind: "number", label: "구역 수", answer: 12, abs: 0, unit: "개" },
        { kind: "number", label: "기하 겹침", answer: 0.4, abs: 0.01, unit: "m" },
        { kind: "number", label: "균일도 U", answer: 0.667, abs: 0.005 },
      ],
      explanation: "면적 2.5 × 2.0 = 5 m², 구역 4 × 3 = 12개예요(필요한 기구 수가 12대라는 뜻은 아님). 겹침 = 지름 − 중심 간격 = 2.0 − 1.6 = 0.4 m이지만 기하 겹침일 뿐 조도 겹침이나 균일도를 보장하지 않아요. 표본 평균 = 600 ÷ 4 = 150 lx, U = 100 ÷ 150 ≈ 0.667이에요. 최소/최대 같은 다른 정의와 섞지 않아요.",
      basis: "official-stage-lighting-2 CORE 1-17 표·예제(구역2.4×2.0→4.8m², 4열×3행→12구역≠기구12, 지름1.8·간격1.5→겹침0.3 조도 보장 아님, U=E최소/E평균 120~200→평균160·U0.75)",
    },
    {
      id: "sl2-17", area: "도면·패치", points: 3, showWork: true,
      prompt: "반입·설치 일정입니다. (1) 단계를 차례로 60·120·45·90분 진행할 때 총 시간(분), (2) 자원·공간이 겹치지 않는 독립 작업 A 80분과 B 50분을 동시에 시작할 때 둘 다 끝나는 시간, (3) 같은 A·B를 순서대로 할 때의 시간을 구하세요.",
      blanks: [
        { kind: "number", label: "직렬 총 시간", answer: 315, abs: 0, unit: "분" },
        { kind: "number", label: "동시 진행", answer: 80, abs: 0, unit: "분" },
        { kind: "number", label: "순서대로", answer: 130, abs: 0, unit: "분" },
      ],
      explanation: "직렬은 더해서 60 + 120 + 45 + 90 = 315분(5시간 15분)이에요. 독립 작업을 동시에 시작하면 긴 쪽인 80분에 둘 다 끝나고, 순서대로면 80 + 50 = 130분이에요. 달력에 겹쳐 놓았다고 실제로 동시 작업이 가능한 것은 아니어서 자원·공간·의존 조건을 확인하고, 예비 시간을 안전 확인 생략의 근거로 쓰지 않아요.",
      basis: "official-stage-lighting-2 CORE 1-24 표·예제(직렬 일정 합 510분, 독립 A90·B60 동시→90분, 순서대로→150분, 병행은 독립성·자원·공간 확인, 예비 시간≠안전확인 생략)",
    },
    {
      id: "sl2-18", area: "도면·패치", points: 3,
      prompt: "RDM 검색 결과 15개 장치가 발견됐습니다. 기록과 일치 11개, 설정 불일치 3개, 위치 미확인 1개입니다. 추가 확인이 필요한 장치 수를 쓰고, 이어지는 상황의 판단을 고르세요.",
      blanks: [
        { kind: "number", label: "추가 확인 대상", answer: 4, abs: 0, unit: "개" },
        { kind: "choice", label: "장치 모드는 바꿨는데 콘솔은 이전 모드", options: ["주소 숫자가 같으면 출력도 같다", "속성 해석과 점유 범위를 다시 대조한다"], answer: [1] },
        { kind: "choice", label: "검색에는 안 보이는데 DMX 레벨로는 동작", options: ["관리 응답 경로와 지원 조건을 따로 확인한다", "기구 고장으로 확정한다"], answer: [0] },
      ],
      explanation: "불일치 3 + 미확인 1 = 4개를 추가 확인해요. 검색된 수와 확인 완료 수는 다른 값이에요. 모드가 바뀌면 같은 주소라도 속성 해석과 점유 범위가 달라질 수 있어요. RDM 미발견이 곧 기구 고장이나 DMX 출력 불가를 뜻하지 않으니 관리 응답 경로(제어기·분배기·게이트웨이 지원)를 따로 봐요.",
      basis: "official-stage-lighting-2 CORE 1-46 표·예제(발견12: 일치9·불일치2·미확인1→추가확인3, 모드 변경·콘솔 이전 모드→속성/점유 재대조, 미발견·DMX 동작→관리 응답 경로 별도 확인)",
    },
    {
      id: "sl2-19", area: "장비·콘솔", points: 4, showWork: true,
      prompt: "초점거리 20 cm인 수렴렌즈의 얇은 렌즈 모형(1/f = 1/do + 1/di, m = −di/do)입니다. 물체거리가 (1) 60 cm, (2) 10 cm일 때 상거리와 배율을 구하세요.",
      blanks: [
        { kind: "number", label: "(1) 상거리", answer: 30, abs: 0.1, unit: "cm" },
        { kind: "number", label: "(1) 배율", answer: -0.5, abs: 0.01 },
        { kind: "number", label: "(2) 상거리", answer: -20, abs: 0.1, unit: "cm" },
        { kind: "number", label: "(2) 배율", answer: 2, abs: 0.01 },
      ],
      explanation: "(1) 1/di = 1/20 − 1/60 = 2/60 → di = 30 cm, m = −30/60 = −0.5로 도립·축소 실상이에요. (2) 1/di = 1/20 − 1/10 = −1/20 → di = −20 cm, m = 2로 정립·확대 허상이에요. 물체가 초점에 있으면(do = f) 유한한 상거리가 나오지 않아요. 길이 단위를 통일하고 부호 규약을 함께 읽어요.",
      basis: "official-stage-lighting-2 CORE 1-7 표·예제(1/f=1/do+1/di, m=−di/do, f10·do30→di15·m−0.5 도립 축소 실상, do5→di−10·m2 정립 확대 허상, do=f 유한 상 없음)",
    },
    {
      id: "sl2-20", area: "장비·콘솔", points: 4, showWork: true,
      prompt: "LED 기구의 PWM이 주기 0.25 ms, 켜짐 0.1 ms입니다. (1) 주파수, (2) 듀티, (3) 켜짐 전류 0.5 A·꺼짐 0 A일 때 이상 평균 전류를 구하세요. (4) 주변 30 °C, 열발생 5 W, 접합-주변 열저항 4 °C/W일 때 정상상태 모형의 접합온도를 구하세요.",
      blanks: [
        { kind: "number", label: "주파수", answer: 4000, abs: 1, unit: "Hz" },
        { kind: "number", label: "듀티", answer: 0.4, abs: 0.005 },
        { kind: "number", label: "평균 전류", answer: 0.2, abs: 0.005, unit: "A" },
        { kind: "number", label: "접합온도", answer: 50, abs: 0.5, unit: "°C" },
      ],
      explanation: "f = 1/T = 1 ÷ 0.00025 s = 4000 Hz, D = 0.1 ÷ 0.25 = 0.4(40 %), Iavg = 0.4 × 0.5 = 0.2 A예요. Tj = 30 + 5 × 4 = 50 °C예요. 평균 전류는 기구 전원 입력전류나 광속 40 %를 보장하지 않고, 같은 듀티라도 주기가 바뀌면 주파수가 달라져요. 열발생량은 전기 입력전력과 구분해요.",
      basis: "official-stage-lighting-2 CORE 1-27 표·예제(T0.5ms·Ton0.2ms→2000Hz·D0.4, Ion0.6·D0.4→0.24A, Ta35·P6W·Rθ4→Tj59℃, 입력전류·광속 보장 아님)",
    },
    {
      id: "sl2-21", area: "장비·콘솔", points: 4, showWork: true,
      prompt: "팔로스폿으로 광축에 수직인 면 15 m 거리에서 지름 1 m를 비춥니다(원추 모형). (1) 기하 전체각, (2) 같은 전체각으로 21 m 거리일 때 지름, (3) 같은 광도·입사 조건에서 15 m → 21 m로 멀어질 때 점광원 모형의 조도비를 구하세요.",
      blanks: [
        { kind: "number", label: "전체각", answer: 3.82, abs: 0.05, unit: "°" },
        { kind: "number", label: "21 m 지름", answer: 1.4, abs: 0.01, unit: "m" },
        { kind: "number", label: "조도비", answer: 0.51, abs: 0.005 },
      ],
      explanation: "전체각 = 2 atan(0.5 ÷ 15) ≈ 3.82°예요. 같은 각이면 지름은 거리에 비례해 1 × 21/15 = 1.4 m, 조도는 거리 제곱에 반비례해 (15/21)² ≈ 0.51배예요. 크기 조절(아이리스·줌), 선명도(포커스), 밝기는 서로 다른 기능이고, 특정 제품의 줌 정격이 아닌 기하 모형이에요.",
      basis: "official-stage-lighting-2 CORE 1-31 표·예제(12m·지름1m→2atan(0.5/12)≈4.77°, 같은 각 18m→1.5m, 조도비 (12/18)²≈0.444, 크기·포커스·밝기 기능 구별)",
    },
    {
      id: "sl2-22", area: "장비·콘솔", points: 3, showWork: true,
      prompt: "(1) 기본 8시험색의 개별 연색지수가 70, 80, 90, 85, 75, 95, 80, 85인 가상 광원의 Ra를 구하세요. (2) 한 파장의 입사 방사량 100(상대단위)이 투과율 0.7인 필터와 0.4인 필터를 차례로 지날 때 통과량을 구하세요. (3) 2700 K와 5600 K 백색 중 일반적으로 따뜻한 쪽으로 설명하는 것을 고르세요.",
      blanks: [
        { kind: "number", label: "Ra", answer: 82.5, abs: 0.05 },
        { kind: "number", label: "통과량", answer: 28, abs: 0.1, unit: "상대단위" },
        { kind: "choice", label: "따뜻한 쪽", options: ["5600 K", "2700 K"], answer: [1] },
      ],
      explanation: "Ra는 8개 개별 지수의 평균이라 660 ÷ 8 = 82.5예요. 평균 하나가 모든 물체색의 같은 재현을 보장하지 않아요. 필터는 같은 파장에서 투과율을 곱해 100 × 0.7 × 0.4 = 28이에요. 2700 K가 따뜻한 쪽, 5600 K가 차가운 쪽이고, 색온도는 광원의 실제 온도나 발열이 아니에요.",
      basis: "official-stage-lighting-2 CORE 1-12 표·예제(Ra=기본8시험색 평균 80…90→85, 2700K 따뜻·5600K 차가움, 색온도≠실제 온도) / 1-13 표·예제(S후=S전×T, 100×0.6×0.5→30)",
    },
    {
      id: "sl2-23", area: "장비·콘솔", points: 3,
      prompt: "콘솔·출력 장애 상황입니다. 알맞은 판단을 고르세요.",
      blanks: [
        { kind: "choice", label: "ping은 성공, 일부 유니버스만 무응답", options: ["망 전체가 정상이므로 기구 고장", "프로토콜·그룹·매핑·하위 선로를 나눠 확인"], answer: [1] },
        { kind: "choice", label: "기구 출력값이 변하지 않고 park 상태", options: ["콘솔 소유권·상태와 데이터 경로를 구별", "전원을 다시 넣으면 해결"], answer: [0] },
        { kind: "choice", label: "점검 10항목 중 8개 확인·2개 미확인", options: ["80 %이므로 사용 승인", "미확인 2개를 결과 기록에 남김"], answer: [1] },
      ],
      explanation: "ping 성공은 IP 응답일 뿐이라 프로토콜·멀티캐스트 그룹·유니버스 매핑·하위 DMX 선로를 층별로 확인해요. park 상태라면 데이터 경로가 아니라 콘솔의 논리 상태 문제일 수 있어 전원 재투입을 공통 해결책으로 삼지 않아요. 미확인 항목은 비율로 덮지 않고 기록에 남겨요.",
      basis: "official-stage-lighting-2 CORE 1-50 표·예제(ping 성공·일부 유니버스 무응답→프로토콜/그룹/매핑/하위선로, park→콘솔 소유권·상태와 데이터경로 구별·전원 재투입 공통해결 아님, 10항목 중 2 미확인 기록 유지)",
    },
    {
      id: "sl2-24", area: "장비·콘솔", points: 3,
      prompt: "텅스텐·할로겐 광원에 대한 설명입니다. 맞는 것을 고르세요.",
      blanks: [
        { kind: "choice", label: "콘솔 강도 50%", options: ["광속 50 %", "전압 50 %", "광속·전압의 50 %로 고정할 수 없음"], answer: [2] },
        { kind: "choice", label: "할로겐 사이클", options: ["끊어진 필라멘트를 복구한다", "증발한 텅스텐의 재부착 반응이며 단선 수리가 아니다"], answer: [1] },
        { kind: "choice", label: "같은 전력 표기의 두 램프", options: ["소켓·광중심·자세를 따로 확인", "바로 교환해도 된다"], answer: [0] },
      ],
      explanation: "콘솔 50 %의 결과는 디머 곡선·부하·램프 응답에 따라 달라 광속이나 전압 50 %로 고정하지 않아요. 할로겐 사이클은 증발한 텅스텐과 할로겐의 반응으로 재부착되는 과정이고 끊어진 필라멘트를 고치지 않아요. 전력이 같아도 소켓·광중심·자세가 다르면 교환 적합성을 따로 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-25 표·예제(콘솔 50%≠광속/전압 50%, 할로겐 사이클≠단선 수리, 같은 전력이라도 소켓·광중심·자세 확인)",
    },
    {
      id: "sl2-25", area: "조명전기", points: 4, showWork: true,
      prompt: "고정 옴성 저항 20 Ω과 30 Ω이 있습니다. (1) 직렬로 직류 100 V에 연결할 때 합성저항, 전류, 각 저항 전압, (2) 병렬로 직류 60 V에 연결할 때 합성저항과 전체 전류를 구하세요.",
      blanks: [
        { kind: "number", label: "직렬 합성저항", answer: 50, abs: 0.01, unit: "Ω" },
        { kind: "number", label: "직렬 전류", answer: 2, abs: 0.01, unit: "A" },
        { kind: "number", label: "20 Ω 전압", answer: 40, abs: 0.1, unit: "V" },
        { kind: "number", label: "30 Ω 전압", answer: 60, abs: 0.1, unit: "V" },
        { kind: "number", label: "병렬 합성저항", answer: 12, abs: 0.01, unit: "Ω" },
        { kind: "number", label: "병렬 전체 전류", answer: 5, abs: 0.01, unit: "A" },
      ],
      explanation: "직렬: Req = 20 + 30 = 50 Ω, I = 100 ÷ 50 = 2 A, V₁ = 2 × 20 = 40 V, V₂ = 60 V(합 100 V). 병렬: Req = 20 × 30 ÷ (20 + 30) = 12 Ω, 가지 전류 60/20 = 3 A와 60/30 = 2 A의 합 5 A예요(60 ÷ 12 = 5 A와 일치). 직렬은 같은 전류, 병렬은 같은 전압이에요.",
      basis: "official-stage-lighting-2 CORE 1-36 표·예제(직렬 Req=ΣR·전압분배, 병렬 R1R2/(R1+R2)·같은 전압, 10/15Ω 직렬50V→25Ω·2A·20V·30V, 병렬30V→6Ω·3A·2A·5A)",
    },
    {
      id: "sl2-26", area: "조명전기", points: 4, showWork: true,
      prompt: "(1) 60 Hz, 실효값 220 V 정현파의 주기(ms)와 최대값을 구하세요. (2) R = 8 Ω, XL = 10 Ω, XC = 4 Ω인 직렬 모형의 임피던스 크기와 위상각(φ = atan((XL−XC)/R)), 실효값 100 V를 걸 때 전류를 구하세요.",
      blanks: [
        { kind: "number", label: "주기", answer: 16.67, abs: 0.02, unit: "ms" },
        { kind: "number", label: "최대값", answer: 311.13, tolerance: 0.005, unit: "V" },
        { kind: "number", label: "|Z|", answer: 10, abs: 0.05, unit: "Ω" },
        { kind: "number", label: "위상각", answer: 36.87, abs: 0.1, unit: "°" },
        { kind: "number", label: "전류", answer: 10, abs: 0.05, unit: "Arms" },
      ],
      explanation: "T = 1/60 s ≈ 16.67 ms, 최대값 = √2 × 220 ≈ 311.13 V예요. 리액턴스 차 X = 10 − 4 = 6 Ω, |Z| = √(8² + 6²) = 10 Ω, φ = atan(6/8) ≈ 36.87°(유도성, 전류가 늦음), I = 100 ÷ 10 = 10 A예요. 리액턴스를 저항과 산술합하지 않고, √2 관계는 순수 정현파에만 써요.",
      basis: "official-stage-lighting-2 CORE 1-37 표·예제(T=1/f, V̂=√2Vrms 40Hz·150V→0.025s·212.13V, |Z|=√[R²+(XL−XC)²], R12·XL20·XC11→15Ω·36.87°·10A, 산술합 금지)",
    },
    {
      id: "sl2-27", area: "조명전기", points: 3, showWork: true,
      prompt: "(1) 검출 범위에서 나가는 전류가 10.03 A, 돌아오는 전류가 10.00 A일 때 잔류전류(mA)를 구하세요. (2) 예상 고장전류 10 kA인 곳에 차단능력 6 kA인 기기를 단독으로 쓰는 것이 용량 조건을 충족하는지, (3) 조명 화면의 강도 0%가 전기적 격리를 뜻하는지 고르세요.",
      blanks: [
        { kind: "number", label: "잔류전류", answer: 30, abs: 0.5, unit: "mA" },
        { kind: "choice", label: "차단능력 6 kA", options: ["충족한다", "충족하지 못한다"], answer: [1] },
        { kind: "choice", label: "강도 0%", options: ["광량 명령일 뿐 전기적 격리가 아니다", "전원 단자가 무전압이다"], answer: [0] },
      ],
      explanation: "잔류전류는 방향을 포함한 합이라 10.03 − 10.00 = 0.03 A = 30 mA예요(법정 감도·차단 동작 판정은 별도). 정격 A와 차단용량 kA는 다른 정격이고, 6 kA < 10 kA라 단독 용량 조건을 충족하지 못해요. 강도 0 %·콘솔 off는 광량 명령이라 차단·재투입 방지·검전으로 격리를 따로 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-41 표·예제(잔류전류 5.04/5.00→40mA·법정감도 아님, 정격 A≠차단용량 kA, 8kA 대 6kA 단독 조건 미충족, 강도0%≠전기적 격리)",
    },
    {
      id: "sl2-28", area: "안전", points: 4,
      prompt: "공연법령의 안전관리 기준입니다. (1) 800석 공연장의 안전관리담당자 최소 인원과 (2) 각 분야 무대예술전문인의 최소 등급, (3) 공연장 밖에서 예상 관람 인원 3,000명인 공연의 안전관리담당자 최소 인원, (4) 그 공연의 공연비용이 2억원일 때 안전관리비 최소액(만원)을 구하세요.",
      blanks: [
        { kind: "number", label: "800석 담당자", answer: 1, abs: 0, unit: "명 이상" },
        { kind: "number", label: "800석 전문인 등급", answer: 2, abs: 0, unit: "급 이상" },
        { kind: "number", label: "3,000명 담당자", answer: 2, abs: 0, unit: "명 이상" },
        { kind: "number", label: "안전관리비", answer: 242, abs: 0.5, unit: "만원" },
      ],
      explanation: "800석은 500~1,000석 미만이라 안전총괄책임자 1명 + 담당자 1명 이상이고, 전문인 배치 대상 공연장이면 800~1,000석 미만이라 각 분야 2급 이상 1명 이상이에요. 공연장 밖 3,000명은 '이상' 구간에 들어가 총괄 1명 + 담당 2명 이상, 관리비는 공연비용의 1.21 % 이상이라 2억원 × 0.0121 = 242만원이에요. 안전조직표와 전문인 배치표의 경계가 다르니 따로 읽고, 실제 적용 전 현행 법령을 확인해요.",
      basis: "official-stage-lighting-2 CORE 1-52 표·예제(공연장 500~1000석 미만 총괄1+담당1, 전문인 800~1000석 미만 2급 이상, 공연장 밖 3000명 이상 총괄1+담당2·관리비 1.21%, 800석·3000명 예제) / 공연법 시행령 제9조의3제1항·별표 1의2(500~1천석 미만 공연장 담당 1명 이상, 공연장 외 3천명 이상 담당 2명 이상), 제21조제2항·별표 3(800~1천석 미만 각 분야 2급 이상 1명 이상), 제9조의2제1항제2호나목(공연장 외 3천명 이상: 공연비용의 1.21퍼센트 이상) — 국가법령정보센터 현행(대통령령 제36615호, 2026. 8. 28. 시행) 원문 대조 2026-12-08",
    },
    {
      id: "sl2-29", area: "안전", points: 3,
      prompt: "위험성평가 연습용 점수 모형(가능성 × 심각도)으로 상부 포커스 작업을 평가합니다. (1) 가능성 5 × 심각도 4의 점수, (2) 대책 뒤 가능성 2 × 심각도 4의 점수를 쓰고, (3) 대책을 검토하는 우선순위에서 가장 먼저 볼 것을 고르세요.",
      blanks: [
        { kind: "number", label: "대책 전", answer: 20, abs: 0 },
        { kind: "number", label: "대책 후", answer: 8, abs: 0 },
        { kind: "choice", label: "가장 먼저 검토", options: ["보호구", "관리적 대책", "공학적 대책", "제거·대체"], answer: [3] },
      ],
      explanation: "5 × 4 = 20, 2 × 4 = 8이에요. 이 점수는 연습용 점수 모형이라 법정 통일 척도나 허용 기준이 아니고, 점수가 내려간 것만으로 대책이 실제로 이행됐다고 확정하지 않아요. 대책은 제거·대체 → 공학적 → 관리적 → 보호구 순으로 검토하고, 상부 작업과 아래 통행이 겹치면 구역·시간·접근을 조정해요.",
      basis: "official-stage-lighting-2 CORE 1-53 표·예제(대책 순서 제거/대체→공학적→관리적→보호구, 가능성4×심각도4→16·대책 후 2×4→8, 점수≠이행 확정, 상부 포커스·아래 통행 조정)",
    },
    {
      id: "sl2-30", area: "안전", points: 3, showWork: true,
      prompt: "정적 모형 계산입니다(실제 설치 정격 아님). (1) 길이 3 m 바의 왼쪽 끝에서 1 m 위치에 120 N 점하중이 있을 때 양 끝 지지 반력, (2) 1000 N 중심 하중을 수평 기준각 60°의 대칭 두 다리로 들 때 각 다리 장력, (3) 질량 10 kg의 중량(g = 9.81 m/s²)을 구하세요.",
      blanks: [
        { kind: "number", label: "왼쪽 반력", answer: 80, abs: 0.1, unit: "N" },
        { kind: "number", label: "오른쪽 반력", answer: 40, abs: 0.1, unit: "N" },
        { kind: "number", label: "다리 장력", answer: 577.35, tolerance: 0.005, unit: "N" },
        { kind: "number", label: "중량", answer: 98.1, abs: 0.05, unit: "N" },
      ],
      explanation: "R왼쪽 = W(L − a)/L = 120 × 2/3 = 80 N, R오른쪽 = Wa/L = 120 × 1/3 = 40 N(합 120 N)이에요. 대칭 두 다리는 T = W/(2 sinθ) = 1000 ÷ (2 × sin60°) ≈ 577.35 N으로 각이 낮을수록 커져요. 중량 = 10 × 9.81 = 98.1 N이고 kg와 N을 같은 숫자로 보지 않아요. 이상 계산만으로 현장 매달기를 승인하지 않아요.",
      basis: "official-stage-lighting-2 CORE 1-60 표·예제(Rleft=W(L−a)/L·Rright=Wa/L 80N·4m·1.5m→50/30N, T=W/(2sinθ) 900N·45°→636.40N, 8kg→78.48N, 이상 계산≠현장 승인)",
    },
  ],
};
