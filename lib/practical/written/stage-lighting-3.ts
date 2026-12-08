import type { WrittenSet } from "../written-types";

/**
 * 무대조명 3급 실기 연습 (과목: 무대조명 Ⅰ, 작업형·필기형 혼용, 100점 만점 60점 이상)
 * 근거: 국립극장 2026년도 출제기준표(실기) 무대조명 6개 대분류, 제28회 실기 장비 공지(컨벤셔널·무빙·배전반·커넥터·콘트롤),
 *       passmate-store-pdf/_production/jobs/official-stage-lighting-3/draft 원고(사실 검수 완료본, 2급 원고 1-29 보조).
 * 응시 후기로 알려진 3급 형태 — 짧은 지필(용어·전선 색·옴의 법칙·빔 지름·직렬 회로)과 내린 배튼의 LED 프로파일 작업
 * (DMX 주소·모드, 고보·아이리스·초점, 필터 고르기, 케이블 제작·통전 시험) — 를 따랐다. 실제 문제는 옮기지 않았다.
 * 제품별 채널 수·메뉴는 넣지 않고, 모드 점유 슬롯·DIP 스위치 값·도체 저항률 등은 문제에서 조건으로 준다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const OPEN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>`;
const BG = `<rect width="640" height="400" fill="#ffffff"/><rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>`;
const title = (t: string) => `<text x="36" y="50" font-size="19" font-weight="700" fill="#1e3a5f">${t}</text>`;

/* ---------- sl3-02 주소 DIP 스위치 (10개, 모두 OFF) ---------- */
const DIP_X = Array.from({ length: 10 }, (_, i) => 86 + 52 * i);
const SCENE_DIP = `${OPEN}${BG}${title("기구 뒷면의 주소 DIP 스위치 (지금은 모두 OFF)")}
<rect x="52" y="112" width="536" height="176" rx="12" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<text x="64" y="140" font-size="16" font-weight="700" fill="#2563eb">ON ↑</text>
${DIP_X.map((x, i) => `<rect x="${x - 14}" y="160" width="28" height="70" rx="5" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/><rect x="${x - 11}" y="200" width="22" height="27" rx="3" fill="#1e3a5f"/><text x="${x}" y="260" font-size="17" font-weight="700" fill="#1e3a5f" text-anchor="middle">${i + 1}</text>`).join("")}
<text x="320" y="330" font-size="15" fill="#475569" text-anchor="middle">스위치를 위로 올리면 ON, 아래면 OFF</text>
</svg>`;

/* ---------- sl3-04 DMX 데이지 체인 ---------- */
const port = (x: number, y: number, label: string) =>
  `<circle cx="${x}" cy="${y}" r="10" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="#1e3a5f"/><text x="${x}" y="${y - 17}" font-size="13" fill="#1e3a5f" text-anchor="middle">${label}</text>`;
const fixtureBox = (x: number, name: string) =>
  `<rect x="${x}" y="130" width="110" height="112" rx="10" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/><text x="${x + 55}" y="160" font-size="16" font-weight="700" fill="#1e3a5f" text-anchor="middle">${name}</text>` +
  port(x + 22, 208, "IN") + port(x + 88, 208, "OUT");
const cable = (x1: number, x2: number) =>
  `<path d="M ${x1} 218 C ${x1} 262, ${x2} 262, ${x2} 218" fill="none" stroke="#2563eb" stroke-width="4"/>`;
const SCENE_DMX = `${OPEN}${BG}${title("콘솔에서 LED 기구 3대로 이어지는 DMX 선로")}
<rect x="34" y="130" width="120" height="112" rx="10" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="48" y="146" width="92" height="30" rx="4" fill="#1e3a5f"/><text x="94" y="167" font-size="14" fill="#ffffff" text-anchor="middle">콘솔</text>
${port(128, 208, "DMX OUT")}
${fixtureBox(196, "기구 1")}${fixtureBox(344, "기구 2")}${fixtureBox(492, "기구 3")}
${cable(128, 218)}${cable(284, 366)}${cable(432, 514)}
<rect x="36" y="312" width="250" height="56" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
<rect x="52" y="328" width="44" height="24" rx="5" fill="#f59e0b" stroke="#1e3a5f" stroke-width="2"/><rect x="96" y="334" width="10" height="12" fill="#1e3a5f"/>
<text x="120" y="345" font-size="14" fill="#1e3a5f">종단기 (약 120 Ω) 1개</text>
<text x="604" y="345" font-size="13" fill="#475569" text-anchor="end">기구에는 내부 종단 기능이 없어요</text>
</svg>`;

/* ---------- sl3-05 고보 방향 (F 모양) ---------- */
// F 모양: 중심 (0,0) 기준 40×60
const F_SHAPE = (fill: string) =>
  `<rect x="-20" y="-30" width="10" height="60" fill="${fill}"/><rect x="-20" y="-30" width="40" height="10" fill="${fill}"/><rect x="-20" y="-5" width="28" height="10" fill="${fill}"/>`;
const gobo = (cx: number, label: string, sx: number, sy: number) =>
  `<circle cx="${cx}" cy="210" r="48" fill="#1e3a5f" stroke="#94a3b8" stroke-width="3"/>` +
  `<g transform="translate(${cx} 210) scale(${sx * 0.9} ${sy * 0.9})">${F_SHAPE("#dbeafe")}</g>` +
  `<text x="${cx}" y="290" font-size="20" font-weight="700" fill="#1e3a5f" text-anchor="middle">${label}</text>`;
const SCENE_GOBO = `${OPEN}${BG}${title("고보를 어떤 방향으로 넣을까?")}
<rect x="34" y="78" width="200" height="240" rx="12" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<text x="134" y="104" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">원하는 투사 모양</text>
<rect x="58" y="118" width="152" height="152" rx="8" fill="#1e3a5f"/>
<circle cx="134" cy="194" r="62" fill="#334155"/>
<g transform="translate(134 194) scale(1.3)">${F_SHAPE("#f59e0b")}</g>
<text x="134" y="300" font-size="13" fill="#475569" text-anchor="middle">기구 뒤에서 벽 쪽을 볼 때</text>
<text x="440" y="104" font-size="15" font-weight="700" fill="#1e3a5f" text-anchor="middle">고보 (램프 쪽에서 빛이 나가는 방향으로 볼 때)</text>
${gobo(320, "A", 1, 1)}${gobo(440, "B", -1, -1)}${gobo(560, "C", -1, 1)}
<text x="440" y="340" font-size="14" fill="#475569" text-anchor="middle">밝은 부분이 빛이 지나가는 구멍이에요</text>
</svg>`;

/* ---------- sl3-06 LED 프로파일 옆모습 ---------- */
const SCENE_PROFILE = `${OPEN}${BG}${title("배튼에 매단 LED 프로파일 (옆모습)")}
<rect x="30" y="74" width="580" height="12" rx="6" fill="#94a3b8" stroke="#1e3a5f" stroke-width="2"/>
<rect x="183" y="68" width="34" height="34" rx="6" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="196" y="102" width="8" height="16" fill="#1e3a5f"/>
<path d="M 226 86 C 238 104, 218 128, 207 138" fill="none" stroke="#475569" stroke-width="2.5" stroke-dasharray="5 4"/>
<rect x="66" y="168" width="104" height="96" rx="10" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
${[0, 1, 2, 3, 4].map((i) => `<line x1="${78 + i * 20}" y1="176" x2="${78 + i * 20}" y2="256" stroke="#94a3b8" stroke-width="3"/>`).join("")}
<rect x="170" y="176" width="130" height="80" rx="6" fill="#dbeafe" stroke="#1e3a5f" stroke-width="2"/>
<rect x="193" y="118" width="14" height="98" rx="3" fill="#1e3a5f"/>
<circle cx="200" cy="216" r="13" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2.5"/>
<rect x="224" y="150" width="8" height="26" fill="#1e3a5f"/><rect x="214" y="144" width="28" height="8" rx="3" fill="#1e3a5f"/>
<rect x="252" y="150" width="8" height="26" fill="#1e3a5f"/><rect x="242" y="144" width="28" height="8" rx="3" fill="#1e3a5f"/>
<rect x="224" y="256" width="8" height="26" fill="#1e3a5f"/><rect x="214" y="280" width="28" height="8" rx="3" fill="#1e3a5f"/>
<rect x="252" y="256" width="8" height="26" fill="#1e3a5f"/><rect x="242" y="280" width="28" height="8" rx="3" fill="#1e3a5f"/>
<rect x="278" y="158" width="22" height="18" rx="2" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/><rect x="283" y="163" width="12" height="13" fill="#1e3a5f"/>
<rect x="300" y="188" width="176" height="56" rx="6" fill="#ffffff" stroke="#1e3a5f" stroke-width="2"/>
<rect x="302" y="196" width="70" height="40" fill="#e2e8f0"/>
<rect x="386" y="244" width="10" height="20" fill="#1e3a5f"/><circle cx="391" cy="272" r="10" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="476" y="160" width="12" height="112" rx="3" fill="#e2e8f0" stroke="#1e3a5f" stroke-width="2"/>
<rect x="490" y="160" width="6" height="112" rx="2" fill="#94a3b8"/>
<ellipse cx="478" cy="216" rx="5" ry="26" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
<path d="M 504 216 L 600 188 L 600 244 Z" fill="#f59e0b" fill-opacity="0.25"/>
<text x="320" y="340" font-size="14" fill="#475569" text-anchor="middle">빛은 오른쪽으로 나가요 · 점선은 안전 와이어</text>
</svg>`;

/* ---------- sl3-09 분광 투과율 그래프 ---------- */
const gx = (nm: number) => 90 + ((nm - 400) * 500) / 300;
const gy = (t: number) => 330 - t * 250;
const curve = (pts: [number, number][]) => pts.map(([nm, t]) => `${gx(nm).toFixed(1)},${gy(t).toFixed(1)}`).join(" ");
const CURVE_A: [number, number][] = [[400, 0.02], [560, 0.03], [590, 0.3], [620, 0.75], [650, 0.8], [700, 0.85]];
const CURVE_B: [number, number][] = [[400, 0.55], [440, 0.7], [470, 0.65], [500, 0.35], [530, 0.08], [560, 0.02], [700, 0.02]];
const CURVE_C: [number, number][] = [[400, 0.02], [470, 0.05], [500, 0.4], [530, 0.6], [560, 0.45], [600, 0.15], [650, 0.1], [700, 0.08]];
const SCENE_SPECTRUM = `${OPEN}${BG}${title("필터 A·B·C의 분광 투과율")}
${[0, 0.25, 0.5, 0.75, 1].map((t) => `<line x1="90" y1="${gy(t)}" x2="590" y2="${gy(t)}" stroke="#e2e8f0" stroke-width="1.5"/><text x="80" y="${gy(t) + 5}" font-size="13" fill="#475569" text-anchor="end">${t === 0 ? "0" : t === 1 ? "1.0" : t}</text>`).join("")}
<line x1="90" y1="330" x2="590" y2="330" stroke="#1e3a5f" stroke-width="2"/><line x1="90" y1="80" x2="90" y2="330" stroke="#1e3a5f" stroke-width="2"/>
${[400, 450, 500, 550, 600, 650, 700].map((nm) => `<line x1="${gx(nm)}" y1="330" x2="${gx(nm)}" y2="336" stroke="#1e3a5f" stroke-width="2"/><text x="${gx(nm)}" y="353" font-size="13" fill="#475569" text-anchor="middle">${nm}</text>`).join("")}
<text x="340" y="374" font-size="13" fill="#475569" text-anchor="middle">파장 (nm)</text>
<text x="610" y="72" font-size="13" fill="#475569" text-anchor="end">세로축: 투과율</text>
<line x1="${gx(650)}" y1="80" x2="${gx(650)}" y2="330" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
<polyline points="${curve(CURVE_A)}" fill="none" stroke="#1e3a5f" stroke-width="3"/>
<polyline points="${curve(CURVE_B)}" fill="none" stroke="#2563eb" stroke-width="3" stroke-dasharray="9 5"/>
<polyline points="${curve(CURVE_C)}" fill="none" stroke="#f59e0b" stroke-width="3"/>
<text x="${gx(690)}" y="${gy(0.85) - 10}" font-size="18" font-weight="700" fill="#1e3a5f" text-anchor="middle">A</text>
<text x="${gx(440)}" y="${gy(0.7) - 10}" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle">B</text>
<text x="${gx(530)}" y="${gy(0.6) - 10}" font-size="18" font-weight="700" fill="#b45309" text-anchor="middle">C</text>
<circle cx="${gx(650)}" cy="${gy(0.8)}" r="5" fill="#1e3a5f"/><text x="${gx(650) - 10}" y="${gy(0.8) + 22}" font-size="14" font-weight="700" fill="#1e3a5f" text-anchor="end">0.80</text>
<circle cx="${gx(650)}" cy="${gy(0.1)}" r="5" fill="#f59e0b" stroke="#1e3a5f" stroke-width="1.5"/><text x="${gx(650) + 10}" y="${gy(0.1) - 8}" font-size="14" font-weight="700" fill="#b45309">0.10</text>
</svg>`;

/* ---------- sl3-12 램프 두 개의 연결 A·B·C ---------- */
const lamp = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="16" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.5"/><path d="M ${x - 11} ${y - 11} L ${x + 11} ${y + 11} M ${x + 11} ${y - 11} L ${x - 11} ${y + 11}" stroke="#1e3a5f" stroke-width="2.5"/>`;
const supply = (x0: number) =>
  `<circle cx="${x0 + 26}" cy="130" r="7" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.5"/><circle cx="${x0 + 26}" cy="280" r="7" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.5"/>` +
  `<text x="${x0 + 26}" y="208" font-size="15" font-weight="700" fill="#2563eb" text-anchor="middle">220V</text><text x="${x0 + 26}" y="226" font-size="15" fill="#2563eb" text-anchor="middle">~</text>`;
const W = (d: string) => `<path d="${d}" fill="none" stroke="#1e3a5f" stroke-width="2.5"/>`;
const panel = (x0: number, label: string, body: string) =>
  `<rect x="${x0}" y="70" width="184" height="270" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>` +
  `<text x="${x0 + 92}" y="100" font-size="20" font-weight="700" fill="#1e3a5f" text-anchor="middle">${label}</text>` +
  supply(x0) + body;
// A: 두 갈래(병렬)
const P_A = (x0: number) =>
  W(`M ${x0 + 33} 130 H ${x0 + 160} M ${x0 + 33} 280 H ${x0 + 160} M ${x0 + 95} 130 V 189 M ${x0 + 95} 221 V 280 M ${x0 + 160} 130 V 189 M ${x0 + 160} 221 V 280`) +
  lamp(x0 + 95, 205) + lamp(x0 + 160, 205);
// B: 한 세로선(직렬)
const P_B = (x0: number) =>
  W(`M ${x0 + 33} 130 H ${x0 + 130} V 159 M ${x0 + 130} 191 V 219 M ${x0 + 130} 251 V 280 H ${x0 + 33}`) +
  lamp(x0 + 130, 175) + lamp(x0 + 130, 235);
// C: 위·아래 선에 하나씩(직렬)
const P_C = (x0: number) =>
  W(`M ${x0 + 33} 130 H ${x0 + 79} M ${x0 + 111} 130 H ${x0 + 160} V 280 H ${x0 + 111} M ${x0 + 79} 280 H ${x0 + 33}`) +
  lamp(x0 + 95, 130) + lamp(x0 + 95, 280);
const SCENE_CIRCUIT = `${OPEN}${BG}${title("같은 램프 두 개를 220 V 전원에 연결한 그림")}
${panel(30, "A", P_A(30))}${panel(228, "B", P_B(228))}${panel(426, "C", P_C(426))}
<text x="320" y="368" font-size="14" fill="#475569" text-anchor="middle">⊗ 램프 · ○ 전원 단자</text>
</svg>`;

const TERMS = ["아이리스", "프레이밍 셔터", "고보", "프로스트", "탑햇(스누트)", "도넛", "고스트 로드(더미 부하)"];
const COLORS = ["갈색", "흑색", "회색", "청색", "녹색-노란색"];
const FAULTS = ["정상", "L 단선", "N 단선", "PE 단선", "L–N 단락", "L–PE 단락"];

export const stageLighting3Set: WrittenSet = {
  slug: "무대조명-3급",
  subject: "무대조명 Ⅰ",
  timeLimitSeconds: 2400,
  items: [
    {
      id: "sl3-01", area: "DMX 컨트롤", points: 3,
      prompt: "LED 프로파일을 14슬롯을 쓰는 모드(Footprint 14)로 두고 DMX 시작주소를 121로 맞췄습니다. 이 기구가 쓰는 마지막 주소, 같은 기구를 빈틈없이 이어 패치할 때 다음 기구의 시작주소, 그리고 이 모드의 기구를 주소 1부터 빈틈없이 이어 붙일 때 한 유니버스에 들어가는 최대 대수를 구하세요.",
      blanks: [
        { kind: "number", label: "마지막 주소", answer: 134, abs: 0 },
        { kind: "number", label: "다음 기구 시작주소", answer: 135, abs: 0 },
        { kind: "number", label: "한 유니버스 최대 대수", answer: 36, abs: 0, unit: "대" },
      ],
      explanation: "마지막 주소 = 시작 + 점유 − 1 = 121 + 14 − 1 = 134, 다음 시작주소 = 121 + 14 = 135예요. 한 유니버스의 데이터 슬롯은 512개라 512 ÷ 14 = 36 … 8, 36대가 들어가고 8슬롯이 남아요. 이것은 주소 계산의 답이고, 선로에 실제로 연결할 수 있는 장치 수는 선로·분배 조건으로 따로 판단해요. 모드를 바꾸면 점유 슬롯이 달라지니 기구 본체와 콘솔 패치의 모드를 꼭 맞춰요.",
      basis: "official-stage-lighting-3 CORE 1-44 표(마지막=시작+Footprint−1, 다음=시작+Footprint, 512 데이터 슬롯, 12슬롯 42대 잔여8 예) / 1-21 모드와 footprint",
    },
    {
      id: "sl3-02", area: "DMX 컨트롤", points: 4,
      prompt: "이 기구의 주소 DIP 스위치는 1번=1, 2번=2, 3번=4, 4번=8, 5번=16, 6번=32, 7번=64, 8번=128, 9번=256의 값을 갖고, ON으로 올린 스위치 값의 합이 시작주소입니다(10번은 다른 기능이며 OFF로 둡니다). 시작주소를 37로 맞추려면 ON으로 올려야 할 스위치를 장면에서 모두 표시하세요. 또 이 기구를 8슬롯 모드로 쓸 때 마지막 주소를 구하세요.",
      scene: { svg: SCENE_DIP, alt: "가로로 놓인 DIP 스위치 블록에 1번부터 10번까지 스위치 10개가 있고 모두 아래(OFF)로 내려가 있다. 왼쪽 위에 ON 위쪽 화살표 표시가 있다", caption: "장면: 주소 DIP 스위치" },
      blanks: [
        { kind: "spot", label: "ON으로 올릴 스위치", count: 3, spots: [
          { id: "s1", name: "1번 스위치 (값 1)", x: 86, y: 195, r: 30 },
          { id: "s3", name: "3번 스위치 (값 4)", x: 190, y: 195, r: 30 },
          { id: "s6", name: "6번 스위치 (값 32)", x: 346, y: 195, r: 30 },
        ] },
        { kind: "number", label: "8슬롯 모드의 마지막 주소", answer: 44, abs: 0 },
      ],
      explanation: "37을 2진수로 나누면 32 + 4 + 1이라 6번(32)·3번(4)·1번(1)을 올려요(100101₂). 큰 값부터 빼 보면 37 − 32 = 5, 5 − 4 = 1, 1 − 1 = 0이에요. 8슬롯 모드면 마지막 주소는 37 + 8 − 1 = 44예요. 스위치 값의 배치와 남는 스위치의 기능은 기종마다 다르니 기구 표시나 설명서로 확인하고, 설정한 뒤 콘솔에서 실제로 반응하는지 시험해요.",
      basis: "2진 자리값(8bit 0~255, 256 코드: CORE 1-44 '한 슬롯의 값', 1-32 8bit·16bit) / 스위치 값 배치는 문제 조건(제품별) / CORE 1-44 마지막=시작+Footprint−1",
    },
    {
      id: "sl3-03", area: "DMX 컨트롤", points: 3,
      prompt: "같은 유니버스에 기구 A~D를 표처럼 패치했습니다. 주소가 겹치는 두 기구를 고르고, C만 옮겨서 B 바로 다음에 빈틈없이 붙일 때 C의 시작주소와, 그때 D의 마지막 주소를 구하세요.",
      table: { caption: "패치 표", head: ["기구", "모드 점유 (Footprint)", "시작주소"], rows: [["A", "10슬롯", "1"], ["B", "10슬롯", "11"], ["C", "16슬롯", "20"], ["D", "16슬롯", "37"]] },
      blanks: [
        { kind: "choice", label: "주소가 겹치는 기구", options: ["A와 B", "B와 C", "C와 D", "겹치는 기구 없음"], answer: [1] },
        { kind: "number", label: "C의 새 시작주소", answer: 21, abs: 0 },
        { kind: "number", label: "D의 마지막 주소", answer: 52, abs: 0 },
      ],
      explanation: "A 1~10, B 11~20, C 20~35, D 37~52라서 20번을 B와 C가 함께 써요. 그러면 B의 마지막 속성 값이 C의 첫 속성까지 움직여 서로 엉켜요. C를 B 다음인 21로 옮기면 21~36을 쓰고, D는 그대로 37~52라 빈틈없이 이어져요. 표만 고치지 말고 기구 본체 설정과 콘솔 패치를 함께 바꾼 뒤 기구마다 반응을 확인해요.",
      basis: "official-stage-lighting-3 CORE 1-44 주소 범위 계산 / 1-21 시작주소101·8슬롯 → 101~108, 다음 109 / 1-22 기구표와 실기구 대조",
    },
    {
      id: "sl3-04", area: "DMX 컨트롤", points: 3,
      prompt: "콘솔에서 LED 기구 3대를 차례로 이어(데이지 체인) DMX를 보냅니다. 선로 끝에 종단기를 꽂아야 할 곳을 장면에서 표시하세요. 또 무대 반대편 기구 하나를 더 연결해야 할 때 알맞은 방법을 고르세요.",
      scene: { svg: SCENE_DMX, alt: "왼쪽 콘솔의 DMX OUT에서 기구 1의 IN으로, 기구 1 OUT에서 기구 2 IN으로, 기구 2 OUT에서 기구 3 IN으로 케이블이 이어져 있다. 기구 3의 OUT은 비어 있다. 아래에 종단기 1개가 놓여 있다", caption: "장면: DMX 데이지 체인" },
      blanks: [
        { kind: "spot", label: "종단기를 꽂을 곳", count: 1, spots: [{ id: "end", name: "기구 3의 DMX OUT (선로 끝)", x: 580, y: 208, r: 28 }] },
        { kind: "choice", label: "기구를 하나 더 연결하는 방법", options: ["중간 케이블에 수동 Y 케이블을 달아 갈라 보낸다", "DMX 분배기(능동 스플리터)의 다른 출력으로 새 선로를 만든다", "모양이 같은 마이크 케이블로 기구 3 뒤에 잇고 종단기는 뺀다", "종단기 자리에 Y 어댑터를 꽂아 두 기구로 나눈다"], answer: [1] },
      ],
      explanation: "DMX는 Data+와 Data− 차동 신호를 한 줄로 이어 가고, 선로 맨 끝 기구의 OUT에 약 120 Ω 종단을 꽂아 반사를 줄여요(내부 종단 기능이 있는 기구는 그 설정을 확인). 수동 Y로 가르면 반사·부하 조건이 달라지니 분기는 능동 분배기의 별도 출력으로 해요. 120 Ω은 케이블 도체 저항이 아니라 선로 정합 조건이고, 겉모양이 같은 마이크 케이블과 DMX 케이블은 특성이 달라요.",
      basis: "official-stage-lighting-3 CORE 1-45 차동 전송·케이블 조건·Daisy Chain·종단 약120Ω·내부 종단·능동 분배, 수동 Y 분기 예",
    },
    {
      id: "sl3-05", area: "기구·색", points: 3,
      prompt: "렌즈로 게이트의 모양을 한 번 결상해 투사하는 대표적인 프로파일에 글자 모양 고보를 넣습니다. 왼쪽처럼 투사되게 하려면, 램프 쪽에서 빛이 나가는 방향으로 고보를 볼 때 어떤 방향으로 넣어야 할까요?",
      scene: { svg: SCENE_GOBO, alt: "왼쪽에는 어두운 벽에 밝게 투사된 F 모양이 바로 선 모습으로 있다. 오른쪽에는 F 모양 구멍이 뚫린 고보 A, B, C가 서로 다른 방향으로 놓여 있다", caption: "장면: 원하는 투사 모양과 고보 A~C" },
      blanks: [{ kind: "choice", label: "넣을 고보 방향", options: ["A (원하는 모양 그대로)", "B (위아래·좌우 모두 뒤집힘, 180° 돌림)", "C (좌우만 뒤집힘)"], answer: [1] }],
      explanation: "프로파일의 렌즈는 게이트의 고보를 무대 면에 실상으로 맺어요. 얇은 렌즈 모형에서 실상의 배율은 음수(도립)라 위아래와 좌우가 함께 뒤집혀, 같은 방향에서 보면 180° 돌아간 모양이 돼요. 그래서 원하는 모양을 180° 돌린 B로 넣어요. 넣은 뒤에는 포커스로 경계를 또렷하게 맞춰요. 기구를 거꾸로 매달았거나 광학계 구성·홀더 표시가 다른 기종도 있으니 먼저 투사해 확인해요.",
      basis: "official-stage-lighting-3 CORE 1-7 배율 m=−di/do, 음수 도립(실상) / official-stage-lighting-2 CORE 1-29 표 '도립한 실상' / CORE 1-29 게이트·고보·광학 포커스, 고보 방향 호환 확인",
    },
    {
      id: "sl3-06", area: "기구·색", points: 3,
      prompt: "이 LED 프로파일은 셔터 바로 앞의 액세서리 슬롯 하나에 고보 홀더나 드롭인 아이리스를 넣는 구조입니다. 장면에서 ① 아이리스를 넣을 슬롯과 ② 컬러 필터 프레임을 끼우는 곳, 두 곳을 표시하세요. 또 고보 상의 경계가 흐릴 때 조정하는 것을 고르세요.",
      scene: { svg: SCENE_PROFILE, alt: "배튼에 클램프로 매단 프로파일의 옆모습. 왼쪽 뒤에 방열 핀이 있는 본체, 요크와 요크 손잡이, 가운데 위아래로 셔터 손잡이 네 개, 그 앞 위쪽에 작은 슬롯, 앞쪽 렌즈 통 아래에 손잡이, 맨 앞에 세로 홈이 있는 판과 렌즈, 점선의 안전 와이어가 보인다", caption: "장면: LED 프로파일 옆모습" },
      blanks: [
        { kind: "spot", label: "아이리스 슬롯과 필터 프레임 자리", count: 2, spots: [
          { id: "slot", name: "셔터 앞 액세서리 슬롯", x: 290, y: 170, r: 22 },
          { id: "frame", name: "렌즈 앞 컬러 프레임 홀더", x: 486, y: 216, r: 28 },
        ] },
        { kind: "choice", label: "고보 경계가 흐릴 때", options: ["셔터 손잡이", "렌즈 통의 포커스 손잡이", "요크 고정 손잡이", "클램프 볼트"], answer: [1] },
      ],
      explanation: "아이리스와 고보는 셔터와 같은 게이트 부근에 들어가야 렌즈가 그 모양을 결상해요. 컬러 필터 프레임은 빛이 나가는 렌즈 앞쪽 홈에 끼워요. 고보·셔터 경계의 선명도는 렌즈 통의 포커스로 맞추고, 셔터는 변을 자르는 기능, 요크·클램프는 방향과 고정이에요. 슬롯 위치·크기와 홀더 규격은 기종마다 다르니 그 기구에 맞는 부속품을 써요.",
      basis: "official-stage-lighting-3 CORE 1-29 게이트=셔터·고보 형태를 투사광학계가 읽는 영역, 광학 포커스=상과 경계 선명도 / 1-33 아이리스·셔터·포커스 구분 / 1-22 경계선명도와 조준 구분 (슬롯 배치는 문제 조건)",
    },
    {
      id: "sl3-07", area: "기구·색", points: 3,
      prompt: "설명에 맞는 부수기재·용어를 고르세요.",
      blanks: [
        { kind: "choice", label: "게이트에서 원형 개구를 줄여 둥근 빛을 작게 만든다", options: TERMS, answer: [0] },
        { kind: "choice", label: "렌즈 앞에 다는 원통으로, 주변으로 새는 빛과 눈부심을 줄인다", options: TERMS, answer: [4] },
        { kind: "choice", label: "프로파일 렌즈 앞 프레임 자리에 끼우는 가운데가 뚫린 판으로, 고보 상의 번짐을 줄여 또렷하게 한다", options: TERMS, answer: [5] },
        { kind: "choice", label: "최소 부하 조건이 있는 디머 회로에 작은 부하만 걸 때 함께 연결해 부하를 채운다", options: TERMS, answer: [6] },
      ],
      explanation: "아이리스는 게이트의 원형 개구 제한, 탑햇(스누트)은 렌즈 앞 원통으로 누광·눈부심을 줄이는 부속이에요. 도넛은 가운데가 뚫린 판으로 렌즈 가장자리를 지나는 빛을 가려 고보 상을 더 또렷하게 해요. 고스트 로드(더미 부하)는 최소 부하가 필요한 디머에 저전력 부하만 걸릴 때 부하를 채우는 용도예요. 디머·기구의 허용 조건은 제품 문서로 확인해요.",
      basis: "CORE 1-33 아이리스(원형 개구 제한)·셔터·고보·프로스트 / 1-28 반도어의 누광 제한(탑햇·도넛은 원고 밖 업계 일반 부수기재 용어로 정의만 사용) / 1-42·1-43 디머 부하 호환 조건의 '최소 부하'",
    },
    {
      id: "sl3-08", area: "기구·색", points: 3,
      prompt: "LED 프로파일의 백색이 약 5600 K이고, 같은 장면의 텅스텐 할로겐 기구는 약 3200 K입니다. 필터로 색을 맞추려 할 때 알맞은 필터를 고르세요.",
      blanks: [
        { kind: "choice", label: "LED 쪽을 텅스텐처럼 따뜻하게", options: ["CTO", "CTB", "ND", "프로스트"], answer: [0] },
        { kind: "choice", label: "텅스텐 쪽을 LED처럼 차갑게", options: ["CTO", "CTB", "ND", "프로스트"], answer: [1] },
      ],
      explanation: "CTO(주황)는 백색의 색온도를 낮춰 따뜻하게, CTB(파랑)는 색온도를 높여 차갑게 보이게 해요. 같은 백색 비교에서 낮은 K가 따뜻한 색이에요. ND는 색은 두고 밝기만 줄이고, 프로스트는 경계를 퍼뜨려요. 바뀌는 양은 필터 등급(풀·하프 등)마다 다르고 필터를 넣으면 빛이 줄어요. 기구에 색온도 설정이 있으면 그 기능도 확인하고, 색온도가 같아도 연색성은 다를 수 있어요.",
      basis: "CORE 1-12 색온도(낮은K 따뜻·높은K 차가움, 연색성 별도) / 1-13 수동 필터 S후=S전·T / CTO·CTB·ND 명칭은 업계 일반 필터 용어",
    },
    {
      id: "sl3-09", area: "기구·색", points: 3, showWork: true,
      prompt: "그래프는 필터 A·B·C의 분광 투과율입니다. 파란 빛을 만드는 필터를 고르세요. 또 650 nm 성분이 50(상대값)으로 들어올 때 A만 통과한 양과, A와 C를 겹쳐 끼웠을 때 통과한 양을 구하세요. (650 nm에서 A 0.80, C 0.10)",
      scene: { svg: SCENE_SPECTRUM, alt: "가로축 400~700 nm, 세로축 투과율 0~1.0 그래프. A는 600 nm 위에서 높고, B는 400~480 nm에서 높고 520 nm 위로 거의 0, C는 500~560 nm 부근이 가장 높다. 650 nm 점선에 A 0.80, C 0.10 점이 표시되어 있다", caption: "장면: 분광 투과율 그래프" },
      blanks: [
        { kind: "choice", label: "파란 빛을 만드는 필터", options: ["A", "B", "C"], answer: [1] },
        { kind: "number", label: "A만 통과", answer: 40, abs: 0.1 },
        { kind: "number", label: "A + C 겹침 통과", answer: 4, abs: 0.05 },
      ],
      explanation: "B는 약 400~480 nm의 짧은 파장(파랑)을 통과시키고 긴 파장을 거의 막아 파란 빛이 돼요. A는 600 nm 위(빨강), C는 500~560 nm 부근(초록)을 통과시켜요. 같은 파장끼리 곱해서 A만: 50 × 0.80 = 40, 겹치면 50 × 0.80 × 0.10 = 4예요. 필터는 성분을 걸러낼 뿐 없는 색을 만들지 않아, 겹칠수록 빛이 크게 줄어요. 의상·장치색은 실제 조명 아래에서 확인해요.",
      basis: "CORE 1-13 S후(λ)=S전(λ)T(λ), 직렬 T전체=T₁T₂, 입사0이면 통과0 / official-stage-lighting-1 CORE 1-10·1-13(필터가 없는 성분을 만들지 않음) / 파장-색 대응(약 450 nm 파랑·530 nm 초록·620 nm 이상 빨강)은 일반 색채 물리, 곡선은 문제용 가상 필터",
    },
    {
      id: "sl3-10", area: "기구·색", points: 3, showWork: true,
      prompt: "축척 1:50 단면도에서 배튼 위 프로파일 렌즈부터 배우 위치(광축에 수직인 면)까지 광축 길이가 16 cm로 재어졌습니다. 이 기구의 빔각(전각)이 26°일 때, 실제 거리와 배우 위치의 빔 지름을 구하세요. (원뿔 모형)",
      blanks: [
        { kind: "number", label: "실제 광축 거리", answer: 8, abs: 0.01, unit: "m" },
        { kind: "number", label: "빔 지름", answer: 3.694, tolerance: 0.01, unit: "m" },
      ],
      explanation: "도면 16 cm × 50 = 800 cm = 8 m예요. 빔 지름 D = 2 × L × tan(빔각/2) = 2 × 8 × tan13° ≈ 16 × 0.2309 ≈ 3.69 m예요. 전각 26°를 tan26°에 바로 넣으면 틀려요(절반각 13° 사용). 같은 각이면 지름은 거리에 비례하고, 필드각으로 계산하면 더 넓게 나와요. 기하학적 범위일 뿐 필요한 밝기·균일도는 따로 확인해요. 축척은 출력 배율이 바뀌면 달라져요.",
      basis: "CORE 1-20 축척 1:n 도면길이=실제/n / 1-8 D=2L tan(α/2), 전각·반각 주의, 지름∝거리, 빔각·필드각 정의",
    },
    {
      id: "sl3-11", area: "전기·계산", points: 4, showWork: true,
      prompt: "단상 220 V 회로에 1 kW 할로겐 기구 2대를 병렬로 연결해 3시간 켰습니다. 저항 부하(역률 1)로 볼 때, 회로 전체 전류, 켜진 상태의 기구 한 대 저항, 3시간 동안의 전력량을 구하세요.",
      blanks: [
        { kind: "number", label: "전체 전류", answer: 9.09, tolerance: 0.01, unit: "A" },
        { kind: "number", label: "한 대의 저항", answer: 48.4, tolerance: 0.01, unit: "Ω" },
        { kind: "number", label: "전력량", answer: 6, abs: 0.01, unit: "kWh" },
      ],
      explanation: "병렬이라 두 기구 모두 220 V를 받고 전력은 더해져 2,000 W예요. I = P ÷ V = 2000 ÷ 220 ≈ 9.09 A. 한 대 저항 R = V² ÷ P = 220² ÷ 1000 = 48.4 Ω(또는 220 ÷ 4.545 A). 전력량 = 2 kW × 3 h = 6 kWh예요. 텅스텐은 차가울 때 저항이 작아 켜는 순간 전류가 더 크고, 실제 회로는 분기별 부하와 차단기 정격을 함께 확인해요.",
      basis: "CORE 1-35 V=IR, P=VI=V²/R, E=Pt / 1-36 병렬 같은 양단전압 / 1-41 분기별 부하 / 1-42 텅스텐 저항 변화(고정R 모형 분리)",
    },
    {
      id: "sl3-12", area: "전기·계산", points: 4, showWork: true,
      prompt: "같은 램프 두 개를 220 V 전원에 연결한 그림입니다. 두 램프가 직렬인 그림을 모두 고르세요. 또 램프 저항을 48.4 Ω로 고정한 모형에서 직렬 연결할 때 램프 한 개에 걸리는 전압과 한 개의 전력을 구하세요.",
      scene: { svg: SCENE_CIRCUIT, alt: "세 개의 회로 그림 A, B, C. 각 그림 왼쪽 위아래에 220V 전원 단자가 있다. A는 위아래 선 사이에 램프가 두 갈래로 하나씩, B는 오른쪽 한 세로선에 램프 두 개가 위아래로, C는 위 선과 아래 선에 램프가 하나씩 놓이고 오른쪽 세로선으로 이어져 있다", caption: "장면: 램프 연결 A~C" },
      blanks: [
        { kind: "choice", label: "직렬 연결 (모두 고르세요)", options: ["A", "B", "C"], answer: [1, 2], multi: true },
        { kind: "number", label: "램프 한 개의 전압", answer: 110, abs: 0.5, unit: "V" },
        { kind: "number", label: "램프 한 개의 전력", answer: 250, tolerance: 0.01, unit: "W" },
      ],
      explanation: "직렬은 전류가 한 길로 두 램프를 차례로 지나는 연결이에요. B와 C는 그린 위치만 다를 뿐 전류 경로가 하나라 둘 다 직렬이고, A는 두 갈래가 같은 두 점에 이어진 병렬이에요. 직렬에서는 같은 램프가 220 V를 반씩 나눠 110 V, 전력은 110² ÷ 48.4 = 250 W예요. 실제 텅스텐은 덜 뜨거우면 저항이 작아져 모형값과 달라요. 직렬은 하나가 끊기면 둘 다 꺼져요.",
      basis: "CORE 1-36 직렬 같은 전류·전압 분배 Vk=V·Rk/ΣR, '나란해 보여도 노드로 판단' / 1-35 P=V²/R, 고정저항 가정 주의 / 1-42 텅스텐 저항 변화",
    },
    {
      id: "sl3-13", area: "전기·계산", points: 3,
      prompt: "공연장 배전반의 3상 4선식(Y결선) 전선과 보호도체를 식별합니다. 한국전기설비규정(KEC)의 색을 고르고, 상전압이 220 V일 때 선간전압을 구하세요.",
      blanks: [
        { kind: "choice", label: "L1", options: COLORS, answer: [0] },
        { kind: "choice", label: "L2", options: COLORS, answer: [1] },
        { kind: "choice", label: "L3", options: COLORS, answer: [2] },
        { kind: "choice", label: "N (중성선)", options: COLORS, answer: [3] },
        { kind: "choice", label: "PE (보호도체)", options: COLORS, answer: [4] },
        { kind: "number", label: "선간전압", answer: 381.05, tolerance: 0.01, unit: "V" },
      ],
      explanation: "KEC 121.2 전선 식별은 L1 갈색, L2 흑색, L3 회색, N 청색, PE 녹색-노란색이에요. 균형 Y결선에서 선간전압 = √3 × 상전압 = 1.732 × 220 ≈ 381 V로, 흔히 380/220 V라고 불러요. N은 부하 전류가 돌아오는 중성선, PE는 고장 때를 위한 보호도체라 서로 바꾸거나 합치지 않아요. 예전 색 표기가 남은 설비도 있으니 현장 표시와 검전으로 확인해요.",
      basis: "한국전기설비규정 121.2 전선 식별 색 / CORE 1-39 Y결선 VL=√3Vph(균형), 중성선 / 1-41 N과 PE 구분",
    },
    {
      id: "sl3-14", area: "전기·계산", points: 3,
      prompt: "단상 연장 케이블(L·N·PE 3심) 두 개를 만든 뒤, 플러그를 뽑은 상태에서 통전 시험기(도통 시험기)로 표처럼 시험했습니다. 각 케이블의 상태를 고르세요.",
      table: { caption: "통전 시험 결과 (삐— = 전기가 통함)", head: ["시험한 두 점", "케이블 1", "케이블 2"], rows: [
        ["L ↔ L (양 끝)", "삐—", "삐—"],
        ["N ↔ N (양 끝)", "무음", "삐—"],
        ["PE ↔ PE (양 끝)", "삐—", "삐—"],
        ["L ↔ N (한쪽 끝)", "무음", "삐—"],
        ["L ↔ PE (한쪽 끝)", "무음", "무음"],
        ["N ↔ PE (한쪽 끝)", "무음", "무음"],
      ] },
      blanks: [
        { kind: "choice", label: "케이블 1", options: FAULTS, answer: [2] },
        { kind: "choice", label: "케이블 2", options: FAULTS, answer: [4] },
      ],
      explanation: "같은 도체의 양 끝은 통해야 하고(통하지 않으면 단선), 서로 다른 도체끼리는 통하면 안 돼요(통하면 단락). 케이블 1은 N 양 끝이 무음이라 N 단선, 케이블 2는 L과 N이 서로 통해 L–N 단락이에요. 단락 케이블에 전원을 넣으면 큰 고장 전류가 흘러요. 시험은 반드시 전원에서 분리한 케이블로 하고, 불량은 표시해 다시 결선하거나 폐기해요.",
      basis: "CORE 1-36 단선(경로 끊김)·단락(낮은 임피던스 우회) / 1-41 단락 고장전류, N·PE 구분 / 1-54 전원 격리 후 작업 (통전 시험기 사용법은 일반 측정 원리)",
    },
    {
      id: "sl3-15", area: "전기·계산", points: 4, showWork: true,
      prompt: "단상 230 V로 부하 전류 10 A를 보내는 케이블의 편도 길이가 25 m, 도체 단면적이 2.5 mm²입니다. 도체 저항률 ρ = 1.8 × 10⁻⁸ Ω·m(문제 조건)로 왕복 저항과 직류 모형의 전압강하를 구하고, 같은 길이로 전류가 더 큰 부하를 보내야 할 때 알맞은 판단을 고르세요.",
      blanks: [
        { kind: "number", label: "왕복 저항", answer: 0.36, tolerance: 0.01, unit: "Ω" },
        { kind: "number", label: "전압강하", answer: 3.6, tolerance: 0.01, unit: "V" },
        { kind: "choice", label: "더 큰 전류를 보낼 때", options: ["단면적이 더 큰 도체를 제품·규격의 허용전류 표로 확인해 고른다", "단면적이 작을수록 저항이 작으니 더 가는 선을 쓴다", "전압강하만 작으면 허용전류는 확인하지 않아도 된다", "케이블 두 개를 이어 길이를 늘리면 된다"], answer: [0] },
      ],
      explanation: "편도 R = ρL/A = 1.8×10⁻⁸ × 25 ÷ (2.5×10⁻⁶) = 0.18 Ω, 왕복은 2배라 0.36 Ω이에요. 전압강하 ΔV = I × R = 10 × 0.36 = 3.6 V(230 V의 약 1.6%)예요. 저항은 단면적에 반비례하니 전류가 크면 굵은 도체가 필요하지만, 쓸 수 있는 전류는 절연·온도·포설 조건이 담긴 제품·규격 표로 정해요. mm²를 m²로 바꾸고 왕복 2배를 두 번 넣지 않게 주의해요.",
      basis: "CORE 1-40 R=ρL/A, mm²=10⁻⁶m², 왕복 저항, ΔV=IR, 허용전류는 재료·절연·온도·포설 조건 대조(단면적 하나로 확정 안 함) / 예제 ρ=1.8×10⁻⁸ 문제 조건",
    },
    {
      id: "sl3-16", area: "안전", points: 3,
      prompt: "작업 높이로 내린 배튼에 LED 프로파일을 매달고 결선·포커스를 준비합니다. 옳은 것을 모두 고르세요.",
      blanks: [{ kind: "choice", label: "옳은 것 (모두 고르세요)", options: [
        "클램프를 배튼에 단단히 조이고 기구가 미끄러지거나 돌지 않는지 확인한다",
        "세컨더리(안전 와이어)를 배튼과 기구에 둘러 건다",
        "세컨더리를 걸었으면 클램프는 조금 느슨해도 된다",
        "컬러 프레임·고보 홀더 같은 부속물이 빠져 떨어지지 않게 고정한다",
        "콘솔에서 0%로 내렸으면 전원 커넥터를 분리·결선해도 전기가 없는 상태다",
        "배튼을 올리기 전에 아래 사람·통로와 주변 장치의 간섭을 확인한다",
      ], answer: [0, 1, 3, 5], multi: true }],
      explanation: "기구는 클램프가 주지지이고 세컨더리는 추가 확보예요. 세컨더리가 있다고 느슨하거나 손상된 주지지가 괜찮아지지 않아요. 부속물과 공구는 낙하물이 되니 고정하고, 배튼을 움직이기 전 아래 구역과 간섭을 확인해요. 콘솔 0%·블랙아웃은 빛의 명령일 뿐 무전압이 아니어서, 결선 작업은 전원을 분리하고 확인한 뒤 해요.",
      basis: "CORE 1-55 기구의 주지지·세컨더리, 낙하·비래, 공동 작업 구역 조정 / 1-54 제어 정지와 전기적 격리 구분 / 1-41 콘솔 0은 무전압 확인 아님",
    },
    {
      id: "sl3-17", area: "기구·색", points: 3,
      prompt: "측광량과 단위를 짝지으세요. 이어서 (1) 3 m² 면에 실제로 1200 lm이 입사할 때의 평균 조도와 (2) 광도 400 cd가 0.5 sr 범위에서 일정할 때 그 범위의 광속을 구하세요.",
      blanks: [
        { kind: "choice", label: "광속", options: ["lm", "cd", "lx", "cd/m²", "W"], answer: [0] },
        { kind: "choice", label: "광도", options: ["lm", "cd", "lx", "cd/m²", "W"], answer: [1] },
        { kind: "choice", label: "조도", options: ["lm", "cd", "lx", "cd/m²", "W"], answer: [2] },
        { kind: "choice", label: "휘도", options: ["lm", "cd", "lx", "cd/m²", "W"], answer: [3] },
        { kind: "number", label: "평균 조도", answer: 400, abs: 0.5, unit: "lx" },
        { kind: "number", label: "광속", answer: 200, abs: 0.5, unit: "lm" },
      ],
      explanation: "광속 lm, 광도 cd(= lm/sr), 조도 lx(= lm/m²), 휘도 cd/m²예요. 평균 조도 = 1200 ÷ 3 = 400 lx, 광속 = 400 cd × 0.5 sr = 200 lm이에요. W는 소비전력이라 그것만으로 lm·cd·lx를 정할 수 없어요. 두 기구의 소비전력이 같아도 같은 조도를 보장하지 않아요.",
      basis: "official-stage-lighting-3 CORE 1-2 표·예제(광속 lm·광도 cd=lm/sr·조도 lx=lm/m²·휘도 cd/m², E평균=Φ입사/A 800lm/2m²→400lx, 200cd×0.25sr→50lm, 소비전력 W로 측광량 확정 불가)",
    },
    {
      id: "sl3-18", area: "기구·색", points: 4, showWork: true,
      prompt: "광도 2700 cd(평가 방향)인 원거리 점광원 모형의 기구가 있습니다. (1) 3 m 거리 정면 입사 조도, (2) 같은 거리에서 빛과 면의 법선 사이 각이 60°일 때 조도, (3) 같은 광도·각으로 9 m 정면 입사일 때 조도를 구하세요.",
      blanks: [
        { kind: "number", label: "3 m 정면", answer: 300, abs: 0.5, unit: "lx" },
        { kind: "number", label: "3 m, 60°", answer: 150, abs: 0.5, unit: "lx" },
        { kind: "number", label: "9 m 정면", answer: 33.33, tolerance: 0.01, unit: "lx" },
      ],
      explanation: "E = I cosθ/r²예요. 2700 ÷ 3² = 300 lx, 60°이면 cos60° = 0.5라 150 lx, 9 m는 거리 3배라 1/9인 2700 ÷ 81 ≈ 33.33 lx예요. θ는 면의 법선 기준이고, r은 천장 높이나 수평거리가 아닌 실제 거리예요. 근거리·큰 발광면에서는 점광원 근사에 오차가 있어요.",
      basis: "official-stage-lighting-3 CORE 1-3 표·예제(E=I cosθ/r², θ 법선 기준, 1800cd·3m→200lx, 60°→100lx, 거리3배 1/9)",
    },
    {
      id: "sl3-19", area: "기구·색", points: 3,
      prompt: "이상적인 RGB 가산혼합과 CMY 감산 필터 모형입니다. 결과 색을 고르세요.",
      blanks: [
        { kind: "choice", label: "빨강 + 초록 빛", options: ["노랑", "시안", "마젠타", "흰색", "초록"], answer: [0] },
        { kind: "choice", label: "초록 + 파랑 빛", options: ["노랑", "시안", "마젠타", "흰색", "초록"], answer: [1] },
        { kind: "choice", label: "백색광에 C와 Y 필터를 겹침", options: ["노랑", "시안", "마젠타", "흰색", "초록"], answer: [4] },
      ],
      explanation: "가산혼합에서 R + G = 노랑(Y), G + B = 시안(C), B + R = 마젠타(M)예요. 감산에서 C 필터는 R 성분을, Y 필터는 B 성분을 없애므로 둘을 겹치면 G만 남아 초록이에요. 수동 필터는 없는 파장을 새로 만들지 못하고, 실제 필터의 스펙트럼은 이상 모형과 다를 수 있어요.",
      basis: "official-stage-lighting-3 CORE 1-10 표·예제(이상 RGB R+G=Y·G+B=C·B+R=M, CMY: C는 R·M은 G·Y는 B 제거, C+Y 필터→(0,1,0), 필터는 없는 성분 생성 안 함)",
    },
    {
      id: "sl3-20", area: "기구·색", points: 4, showWork: true,
      prompt: "진공에서 파장 600 nm인 빛이 굴절률 1.50인 렌즈 유리로 들어갑니다(c ≈ 3.00 × 10⁸ m/s). (1) 주파수, (2) 유리 안의 속도, (3) 유리 안의 파장, (4) 공기(n = 1)에서 입사각 30°로 들어갈 때의 굴절각을 구하세요.",
      blanks: [
        { kind: "number", label: "주파수", answer: 5e14, tolerance: 0.01, unit: "Hz" },
        { kind: "number", label: "유리 안 속도", answer: 2e8, tolerance: 0.01, unit: "m/s" },
        { kind: "number", label: "유리 안 파장", answer: 400, abs: 1, unit: "nm" },
        { kind: "number", label: "굴절각", answer: 19.47, abs: 0.1, unit: "°" },
      ],
      explanation: "f = c/λ = 3.00 × 10⁸ ÷ 6.00 × 10⁻⁷ = 5.00 × 10¹⁴ Hz예요. v = c/n = 2.00 × 10⁸ m/s이고, 경계에서 주파수는 그대로라 λ = v/f = 4.00 × 10⁻⁷ m = 400 nm예요. 스넬 법칙 sinθ₂ = sin30° ÷ 1.50 ≈ 0.333 → θ₂ ≈ 19.47°로 법선 쪽으로 꺾여요. 각은 모두 법선 기준이에요.",
      basis: "official-stage-lighting-3 CORE 1-1 표·예제(c=fλ, 600nm→5.00×10¹⁴Hz, 경계에서 f 유지, v=2.00×10⁸·f=5.00×10¹⁴→400nm) / 1-6 표·예제(n=c/v, n1.50→2.00×10⁸, 스넬 30°→19.47°, 법선 기준)",
    },
    {
      id: "sl3-21", area: "기구·색", points: 3, showWork: true,
      prompt: "같은 관찰 조건에서 잰 두 빛의 3자극값이 (10, 20, 30)과 (30, 20, 10)입니다. 두 빛을 합친 XYZ와 색도좌표 x, y를 구하세요.",
      blanks: [
        { kind: "text", label: "합친 XYZ", accept: ["(40, 40, 40)", "40, 40, 40", "40 40 40"] },
        { kind: "number", label: "x", answer: 0.3333, tolerance: 0.01 },
        { kind: "number", label: "y", answer: 0.3333, tolerance: 0.01 },
      ],
      explanation: "같은 조건의 XYZ는 먼저 더해요: (10 + 30, 20 + 20, 30 + 10) = (40, 40, 40). 그다음 x = X/(X+Y+Z) = 40 ÷ 120 ≈ 0.333, y도 약 0.333이에요. 두 빛의 x·y를 단순 평균하지 않고, 세 값을 모두 2배 해도 색도는 그대로예요(빛의 양과 색도는 구분).",
      basis: "official-stage-lighting-3 CORE 1-11 표·예제(x=X/(X+Y+Z), XYZ를 합한 뒤 정규화·x·y 단순평균 금지, (8,12,20)+(40,20,20)→(48,32,40), 모두2배→색도 그대로)",
    },
    {
      id: "sl3-22", area: "기구·색", points: 3, showWork: true,
      prompt: "연기구역의 같은 평가면 세 지점에서 조도를 재니 150, 200, 250 lx였습니다. 표본 평균 조도, 이 단원의 균일도 U = E최소/E평균, 그리고 E최소/E최대 값을 구하세요.",
      blanks: [
        { kind: "number", label: "표본 평균", answer: 200, abs: 0.5, unit: "lx" },
        { kind: "number", label: "U = E최소/E평균", answer: 0.75, abs: 0.005 },
        { kind: "number", label: "E최소/E최대", answer: 0.6, abs: 0.005 },
      ],
      explanation: "평균 = (150 + 200 + 250) ÷ 3 = 200 lx, U = 150 ÷ 200 = 0.75, 최소/최대 = 150 ÷ 250 = 0.6이에요. 두 균일도 정의는 서로 다른 값이라 섞어 쓰지 않아요. 선택한 지점의 표본 평균이 면 전체 평균과 같다는 보장은 없어요.",
      basis: "official-stage-lighting-3 CORE 1-17 표·예제(U=E최소/E평균, 120·180·240→평균180·U≈0.667, 최소/최대 0.5 다른 정의, 표본 평균≠전체 평균)",
    },
    {
      id: "sl3-23", area: "전기·계산", points: 4, showWork: true,
      prompt: "LED 드라이버가 주기 4 ms, 켜짐 1 ms의 PWM으로 구동합니다. (1) PWM 주파수, (2) 듀티, (3) 켜짐 전류 1.2 A·꺼짐 0 A일 때 평균 전류를 구하세요. (4) 소자 입력 30 W, 외부 광출력 8 W이고 접합-주변 열저항 1.5 °C/W, 주변 30 °C일 때 정상 열모형의 접합온도를 구하세요.",
      blanks: [
        { kind: "number", label: "주파수", answer: 250, abs: 0.5, unit: "Hz" },
        { kind: "number", label: "듀티", answer: 0.25, abs: 0.005 },
        { kind: "number", label: "평균 전류", answer: 0.3, abs: 0.005, unit: "A" },
        { kind: "number", label: "접합온도", answer: 63, abs: 0.5, unit: "°C" },
      ],
      explanation: "f = 1/T = 1 ÷ 0.004 s = 250 Hz, D = Ton/T = 1 ÷ 4 = 0.25, 평균 전류 = 0.25 × 1.2 = 0.3 A(이상 모형)예요. 열발생 = 30 − 8 = 22 W이므로 Tj = 30 + 22 × 1.5 = 63 °C예요. 주파수와 듀티는 다른 값이고, LED 소자 전류·전원 입력전류·DMX 값은 같은 양이 아니에요.",
      basis: "official-stage-lighting-3 CORE 1-27 표·예제(D=Ton/T, f=1/T, 2ms·0.6ms→500Hz·0.30, I평균=D×Ion, 열발생=입력−광출력, ΔT=P열×Rθ 35+18×2→71°C)",
    },
    {
      id: "sl3-24", area: "DMX 컨트롤", points: 3, showWork: true,
      prompt: "무빙라이트의 팬을 16bit(coarse·fine 두 슬롯, 대표 모형 n = 256 × coarse + fine)로 제어합니다. (1) coarse = 2, fine = 64일 때 n, (2) coarse = 128, fine = 0일 때 n, (3) 8bit 한 슬롯이 표현하는 코드 수를 구하세요.",
      blanks: [
        { kind: "number", label: "(2, 64)", answer: 576, abs: 0 },
        { kind: "number", label: "(128, 0)", answer: 32768, abs: 0 },
        { kind: "number", label: "8bit 코드 수", answer: 256, abs: 0, unit: "개" },
      ],
      explanation: "256 × 2 + 64 = 576, 256 × 128 + 0 = 32768이에요. 8bit는 0~255의 256개 코드(최댓값 255와 코드 수 256을 구분), 16bit는 65536개 코드예요. 코드 수가 실제 각도 정확도를 뜻하지는 않고, coarse/fine 순서·이동범위는 모드와 기종으로 확인해요.",
      basis: "official-stage-lighting-3 CORE 1-32 표·예제(n=256×coarse+fine, coarse1·fine128→384, 8bit 256코드·최댓값255, 16bit 65536, 물리 정확도 구분, 모드 확인)",
    },
    {
      id: "sl3-25", area: "DMX 컨트롤", points: 3,
      prompt: "네트워크로 조명 데이터를 보냅니다. (1) sACN 유니버스 600의 IPv4 멀티캐스트 그룹 주소(239.255.몫.나머지)를 쓰고, (2) sACN과 (3) Art-Net이 쓰는 UDP 포트 번호(십진수)를 쓰세요.",
      blanks: [
        { kind: "text", label: "유니버스 600 그룹", accept: ["239.255.2.88"] },
        { kind: "number", label: "sACN 포트", answer: 5568, abs: 0 },
        { kind: "number", label: "Art-Net 포트", answer: 6454, abs: 0 },
      ],
      explanation: "600 = 2 × 256 + 88이라 그룹은 239.255.2.88이에요. sACN은 UDP 5568, Art-Net은 0x1936 = 6454를 써요. 그룹 주소는 송신 장치 자신의 IP와 다르고, 포트 번호는 DMX 주소나 장비 출력 포트 번호와 다른 값이에요. 주소 계산이 맞아도 IGMP·VLAN 등 실제 경로는 따로 확인해요.",
      basis: "official-stage-lighting-3 CORE 1-47 표·예제(sACN UDP 5568, Art-Net 0x1936=6454, 그룹 239.255.(U÷256 몫).(나머지), 300→239.255.1.44·513→239.255.2.1, 그룹≠호스트 IP)",
    },
    {
      id: "sl3-26", area: "DMX 컨트롤", points: 4,
      prompt: "콘솔 출력 판단입니다(우선순위·마스터 등 다른 조건은 같다고 가정). (1) 같은 조건의 HTP 소스가 45와 60일 때 출력, (2) 앞선 값 60 다음에 유효한 새 LTP 명령 20이 들어왔을 때 출력을 쓰세요. (3) 큐1에서 50, 큐2는 그 값을 이어받고(Tracking), 큐3에서 90으로 바꿨습니다. Tracking 모드로 큐1을 30으로 수정하면 큐2와 큐3의 값은 얼마일까요?",
      blanks: [
        { kind: "number", label: "HTP 출력", answer: 60, abs: 0 },
        { kind: "number", label: "LTP 출력", answer: 20, abs: 0 },
        { kind: "number", label: "큐2", answer: 30, abs: 0 },
        { kind: "number", label: "큐3", answer: 90, abs: 0 },
      ],
      explanation: "HTP는 활성 소스 중 높은 값인 60, LTP는 유효한 최신 명령인 20을 따라요(LTP를 최댓값으로 계산하지 않음). Tracking 수정은 다음 명시적 변화까지 전파되므로 큐2는 30을 이어받고, 직접 90으로 바꾼 큐3은 90 그대로예요. Cue Only로 고쳤다면 큐2의 기존 50이 유지되도록 전파가 제한돼요.",
      basis: "official-stage-lighting-3 CORE 1-48 표·예제(HTP 35·70→70, LTP 새 명령 25 따름, Tracking 수정은 명시적 변화까지 전파·큐3 80 유지, Cue Only 전파 제한)",
    },
    {
      id: "sl3-27", area: "DMX 컨트롤", points: 4, showWork: true,
      prompt: "큐 타이밍을 계산하세요. (1) GO 뒤 딜레이 3초·페이드 5초인 변화가 목표에 도달하는 시점, (2) 색 변화 4초와 밝기 변화 6초를 동시에 시작할 때 둘 다 끝나는 시점, (3) Eos 단순 예제에서 모든 전환이 5초에 끝나는 큐에 Hang 3초를 줄 때 다음 큐가 실행되는 시점(큐 실행 기준), (4) 25 fps Non-Drop 타임코드 00:00:20:05의 시간 위치(초)를 구하세요.",
      blanks: [
        { kind: "number", label: "딜레이+페이드", answer: 8, abs: 0.01, unit: "s" },
        { kind: "number", label: "동시 변화 완료", answer: 6, abs: 0.01, unit: "s" },
        { kind: "number", label: "Hang 다음 큐", answer: 8, abs: 0.01, unit: "s" },
        { kind: "number", label: "타임코드 위치", answer: 20.2, abs: 0.01, unit: "s" },
      ],
      explanation: "딜레이 뒤 페이드가 시작되므로 3 + 5 = 8초. 동시에 시작한 변화는 더하지 않고 늦게 끝나는 6초예요. Hang은 큐 완료 시점부터 세므로 5 + 3 = 8초(Follow라면 큐 실행 시점부터 셈). 타임코드 마지막 05는 프레임이라 5 ÷ 25 = 0.2초, 20.2초예요. 큐 번호 12.5 같은 표기는 시간이 아니라 식별 번호예요.",
      basis: "official-stage-lighting-3 CORE 1-23 표·예제(딜레이2·페이드4→6초, 동시 3·5→5초, 큐번호는 식별) / 1-49 표·예제(Eos Follow=실행 기준·Hang=완료 기준, 6+2→8초, 25fps 00:00:12:10→12.4초)",
    },
    {
      id: "sl3-28", area: "DMX 컨트롤", points: 3,
      prompt: "RDM 관리 기능에 대해 고르세요.",
      blanks: [
        { kind: "choice", label: "UID는", options: ["RDM 장치를 식별하는 고유 식별자", "DMX 시작주소", "콘솔의 기구 번호", "유니버스 번호"], answer: [0] },
        { kind: "choice", label: "DMX로는 점등되는데 RDM 검색에 안 보이면", options: ["DMX 데이터도 끊긴 것으로 본다", "조명 제어와 관리 응답 경로를 나눠 진단한다", "기구를 바로 교체한다"], answer: [1] },
        { kind: "choice", label: "RDM으로 장치 모드를 바꾸면", options: ["콘솔 프로젝트가 자동으로 맞춰진다", "주소 점유는 변하지 않는다", "Footprint가 달라질 수 있어 프로젝트 패치도 확인한다"], answer: [2] },
      ],
      explanation: "UID는 RDM 장치 식별자로 시작주소·유니버스·기구 번호와 다른 값이에요. RDM 응답이 없어도 DMX 제어 데이터는 갈 수 있으니 두 경로를 나눠 보고, 제어기·분배기·장치의 RDM 지원을 확인해요. 모드를 바꾸면 Footprint가 달라질 수 있고 콘솔 파일이 자동으로 일치하지 않으므로 대조하고 기록해요.",
      basis: "official-stage-lighting-3 CORE 1-46 표·예제(UID≠시작주소·유니버스·기구번호, DMX 점등·RDM 미검색→경로 나누어 진단, RDM 모드 변경→Footprint 변화·프로젝트 자동 일치 가정 안 함)",
    },
    {
      id: "sl3-29", area: "전기·계산", points: 4, showWork: true,
      prompt: "단상 220 V(정현파 실효값)에서 진역률 0.8, 지상 전류의 부하가 10 A를 씁니다. (1) 전압의 최대값, (2) 피상전력, (3) 유효전력, (4) 무효전력을 구하세요. (5) 이 부하의 유효 출력이 1320 W라면 효율은 얼마일까요?",
      blanks: [
        { kind: "number", label: "최대값", answer: 311.13, tolerance: 0.005, unit: "V" },
        { kind: "number", label: "피상전력", answer: 2200, abs: 1, unit: "VA" },
        { kind: "number", label: "유효전력", answer: 1760, abs: 1, unit: "W" },
        { kind: "number", label: "무효전력", answer: 1320, abs: 1, unit: "var" },
        { kind: "number", label: "효율", answer: 0.75, abs: 0.005 },
      ],
      explanation: "정현파 최대값 = √2 × 220 ≈ 311.13 V. S = 220 × 10 = 2200 VA, P = S × 0.8 = 1760 W, sinφ = 0.6이라 Q = 1320 var(S² = P² + Q²)예요. 효율 = 출력/입력 = 1320 ÷ 1760 = 0.75로 역률 0.8과 다른 비율이에요. VA와 W를 조건 없이 같은 값으로 보지 않아요.",
      basis: "official-stage-lighting-3 CORE 1-37 표·예제(V최대=√2Vrms, 100V→141.42V) / 1-38 표·예제(S=VI, P=VIcosφ, Q=VIsinφ, 120V·5A·0.8→600VA·480W·360var, 효율=출력/입력 0.75≠역률)",
    },
    {
      id: "sl3-30", area: "안전", points: 3,
      prompt: "공연 중 효과·소방 판단입니다. 바른 것을 고르세요.",
      blanks: [
        { kind: "choice", label: "콘솔에서 장면을 완전히 어둡게 했을 때", options: ["공연 출력이 바뀐 것일 뿐 비상조명·유도·경보는 따로 확인", "비상조명까지 모두 꺼진 것으로 본다"], answer: [0] },
        { kind: "choice", label: "방염 표시가 있는 일반 무대막", options: ["방화막 설치 의무를 충족한다", "방염 성능 확인 자료이며 공연법상 방화막을 대신하지 않는다"], answer: [1] },
        { kind: "choice", label: "연무가 출구 표지·계단을 가림", options: ["장면 효과와 피난 조건이 충돌하므로 조정한다", "효과가 잘 보이면 그대로 둔다"], answer: [0] },
        { kind: "choice", label: "비상정지 후 Reset 완료 표시", options: ["위험이 제거되어 바로 재개해도 된다", "복귀 상태 정보일 뿐 원인·사람 위치·재시작 권한을 따로 확인"], answer: [1] },
      ],
      explanation: "암전은 공연 출력 제어일 뿐 비상 기능과 별개예요. 방염 막은 방화막(내화성 막)의 구조·설치 의무를 자동 충족하지 않아요. 연무가 출구 표지·계단 식별을 가리면 피난 조건과 충돌하고, Reset은 재시작을 허용하는 복귀 상태일 뿐 원인 제거·사람 위치·권한 확인을 대신하지 않아요.",
      basis: "official-stage-lighting-3 CORE 1-56 표·예제(암전≠비상 기능 정지, 방염 무대막≠공연법상 방화막) / 1-57 표·예제(연무가 출구·계단 가림=피난 충돌, Reset≠위험 제거·재개)",
    },
  ],
};
