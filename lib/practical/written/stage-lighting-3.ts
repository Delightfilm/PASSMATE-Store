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
      id: "sl3-01", area: "DMX 컨트롤", points: 6,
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
      id: "sl3-02", area: "DMX 컨트롤", points: 8,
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
      id: "sl3-03", area: "DMX 컨트롤", points: 6,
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
      id: "sl3-04", area: "DMX 컨트롤", points: 6,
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
      id: "sl3-05", area: "기구·색", points: 8,
      prompt: "렌즈로 게이트의 모양을 한 번 결상해 투사하는 대표적인 프로파일에 글자 모양 고보를 넣습니다. 왼쪽처럼 투사되게 하려면, 램프 쪽에서 빛이 나가는 방향으로 고보를 볼 때 어떤 방향으로 넣어야 할까요?",
      scene: { svg: SCENE_GOBO, alt: "왼쪽에는 어두운 벽에 밝게 투사된 F 모양이 바로 선 모습으로 있다. 오른쪽에는 F 모양 구멍이 뚫린 고보 A, B, C가 서로 다른 방향으로 놓여 있다", caption: "장면: 원하는 투사 모양과 고보 A~C" },
      blanks: [{ kind: "choice", label: "넣을 고보 방향", options: ["A (원하는 모양 그대로)", "B (위아래·좌우 모두 뒤집힘, 180° 돌림)", "C (좌우만 뒤집힘)"], answer: [1] }],
      explanation: "프로파일의 렌즈는 게이트의 고보를 무대 면에 실상으로 맺어요. 얇은 렌즈 모형에서 실상의 배율은 음수(도립)라 위아래와 좌우가 함께 뒤집혀, 같은 방향에서 보면 180° 돌아간 모양이 돼요. 그래서 원하는 모양을 180° 돌린 B로 넣어요. 넣은 뒤에는 포커스로 경계를 또렷하게 맞춰요. 기구를 거꾸로 매달았거나 광학계 구성·홀더 표시가 다른 기종도 있으니 먼저 투사해 확인해요.",
      basis: "official-stage-lighting-3 CORE 1-7 배율 m=−di/do, 음수 도립(실상) / official-stage-lighting-2 CORE 1-29 표 '도립한 실상' / CORE 1-29 게이트·고보·광학 포커스, 고보 방향 호환 확인",
    },
    {
      id: "sl3-06", area: "기구·색", points: 6,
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
      id: "sl3-07", area: "기구·색", points: 7,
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
      id: "sl3-08", area: "기구·색", points: 5,
      prompt: "LED 프로파일의 백색이 약 5600 K이고, 같은 장면의 텅스텐 할로겐 기구는 약 3200 K입니다. 필터로 색을 맞추려 할 때 알맞은 필터를 고르세요.",
      blanks: [
        { kind: "choice", label: "LED 쪽을 텅스텐처럼 따뜻하게", options: ["CTO", "CTB", "ND", "프로스트"], answer: [0] },
        { kind: "choice", label: "텅스텐 쪽을 LED처럼 차갑게", options: ["CTO", "CTB", "ND", "프로스트"], answer: [1] },
      ],
      explanation: "CTO(주황)는 백색의 색온도를 낮춰 따뜻하게, CTB(파랑)는 색온도를 높여 차갑게 보이게 해요. 같은 백색 비교에서 낮은 K가 따뜻한 색이에요. ND는 색은 두고 밝기만 줄이고, 프로스트는 경계를 퍼뜨려요. 바뀌는 양은 필터 등급(풀·하프 등)마다 다르고 필터를 넣으면 빛이 줄어요. 기구에 색온도 설정이 있으면 그 기능도 확인하고, 색온도가 같아도 연색성은 다를 수 있어요.",
      basis: "CORE 1-12 색온도(낮은K 따뜻·높은K 차가움, 연색성 별도) / 1-13 수동 필터 S후=S전·T / CTO·CTB·ND 명칭은 업계 일반 필터 용어",
    },
    {
      id: "sl3-09", area: "기구·색", points: 6, showWork: true,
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
      id: "sl3-10", area: "기구·색", points: 6, showWork: true,
      prompt: "축척 1:50 단면도에서 배튼 위 프로파일 렌즈부터 배우 위치(광축에 수직인 면)까지 광축 길이가 16 cm로 재어졌습니다. 이 기구의 빔각(전각)이 26°일 때, 실제 거리와 배우 위치의 빔 지름을 구하세요. (원뿔 모형)",
      blanks: [
        { kind: "number", label: "실제 광축 거리", answer: 8, abs: 0.01, unit: "m" },
        { kind: "number", label: "빔 지름", answer: 3.694, tolerance: 0.01, unit: "m" },
      ],
      explanation: "도면 16 cm × 50 = 800 cm = 8 m예요. 빔 지름 D = 2 × L × tan(빔각/2) = 2 × 8 × tan13° ≈ 16 × 0.2309 ≈ 3.69 m예요. 전각 26°를 tan26°에 바로 넣으면 틀려요(절반각 13° 사용). 같은 각이면 지름은 거리에 비례하고, 필드각으로 계산하면 더 넓게 나와요. 기하학적 범위일 뿐 필요한 밝기·균일도는 따로 확인해요. 축척은 출력 배율이 바뀌면 달라져요.",
      basis: "CORE 1-20 축척 1:n 도면길이=실제/n / 1-8 D=2L tan(α/2), 전각·반각 주의, 지름∝거리, 빔각·필드각 정의",
    },
    {
      id: "sl3-11", area: "전기·계산", points: 6, showWork: true,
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
      id: "sl3-12", area: "전기·계산", points: 6, showWork: true,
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
      id: "sl3-13", area: "전기·계산", points: 6,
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
      id: "sl3-14", area: "전기·계산", points: 6,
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
      id: "sl3-15", area: "전기·계산", points: 6, showWork: true,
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
      id: "sl3-16", area: "안전", points: 6,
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
  ],
};
