import type { WrittenSet } from "../written-types";

/**
 * 전산응용토목제도기능사 실기 도면 읽기 복습 (과목: 전산응용 토목제도 작업, 작업형)
 * 실제 시험은 컴퓨터로 토목 도면을 그려 출력하는 작업형이다. 이 세트는 CAD 조작 연습이 아니라
 * 축척·선·단면 표시·철근 상세·구조물 도면을 읽는 복습 문제다.
 * 근거: passmate-store-pdf/_production/jobs/n2/draft (CORE·SHEET·CHECK, 사실 검수 완료본).
 * 원고에 없는 표준 사실(철근 표기 D·@, 비탈면 기울기 1:n의 뜻)은 basis에 따로 적었다.
 * 장면은 PASSMATE가 직접 그린 SVG다. 수치는 계산용 가상 값이며 시험 도면을 옮기지 않았다.
 */

const FONT = `font-family="inherit"`;
const INK = "#1f2937";
const FRAME = `<rect width="640" height="400" fill="#ffffff"/>`;
const CHAIN = "18 4 3 4";

/** 고정 씨앗의 의사 난수: 무늬가 매번 같은 자리에 그려지게 한다 */
function rand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

/** 사각 영역 안에 점을 흩뿌린다 */
function dots(x: number, y: number, w: number, h: number, n: number, seed: number, r = 1.3): string {
  const next = rand(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const cx = (x + 4 + next() * (w - 8)).toFixed(1);
    const cy = (y + 4 + next() * (h - 8)).toFixed(1);
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${INK}"/>`;
  }
  return out;
}

/** 사각 영역 안에 작은 삼각형(골재)을 흩뿌린다 */
function stones(x: number, y: number, w: number, h: number, n: number, seed: number): string {
  const next = rand(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const cx = x + 10 + next() * (w - 20);
    const cy = y + 10 + next() * (h - 20);
    const a = next() * Math.PI * 2;
    const pts = [0, 1, 2]
      .map((k) => {
        const t = a + (k * 2 * Math.PI) / 3;
        return `${(cx + 6 * Math.cos(t)).toFixed(1)},${(cy + 6 * Math.sin(t)).toFixed(1)}`;
      })
      .join(" ");
    out += `<polygon points="${pts}" fill="none" stroke="${INK}" stroke-width="1"/>`;
  }
  return out;
}

function hatch(id: string, gap = 8): string {
  return `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${gap}" stroke="${INK}" stroke-width="1"/></pattern>`;
}

function badge(x: number, y: number, n: string): string {
  return `<circle cx="${x}" cy="${y}" r="13" fill="#ffffff" stroke="${INK}" stroke-width="1.4"/><text x="${x}" y="${y + 6}" font-size="16" fill="${INK}" text-anchor="middle">${n}</text>`;
}

/** dc-03 땅에 묻힌 기초 위 벽의 정면: 물체선①, 숨은선②, 중심선③, 절단선④ */
const SCENE_LINES = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<line x1="60" y1="230" x2="580" y2="230" stroke="${INK}" stroke-width="2"/>
${[80, 120, 160, 200, 420, 460, 500, 540].map((x) => `<line x1="${x}" y1="230" x2="${x - 10}" y2="242" stroke="${INK}" stroke-width="1"/>`).join("")}
<text x="70" y="222" font-size="13" fill="${INK}">지반선</text>
<polyline points="260,230 260,90 340,90 340,230" fill="none" stroke="${INK}" stroke-width="3.5"/>
<polyline points="260,230 260,290 200,290 200,330 400,330 400,290 340,290 340,230" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="9 5"/>
<line x1="300" y1="72" x2="300" y2="350" stroke="${INK}" stroke-width="1.2" stroke-dasharray="${CHAIN}"/>
<line x1="260" y1="84" x2="260" y2="44" stroke="${INK}" stroke-width="1"/>
<line x1="340" y1="84" x2="340" y2="44" stroke="${INK}" stroke-width="1"/>
<line x1="260" y1="52" x2="340" y2="52" stroke="${INK}" stroke-width="1"/>
<path d="M260 52 l10 -3 l0 6 Z M340 52 l-10 -3 l0 6 Z" fill="${INK}"/>
<text x="300" y="44" font-size="14" fill="${INK}" text-anchor="middle">400</text>
<line x1="190" y1="160" x2="410" y2="160" stroke="${INK}" stroke-width="1.2" stroke-dasharray="${CHAIN}"/>
<line x1="190" y1="160" x2="212" y2="160" stroke="${INK}" stroke-width="4"/>
<line x1="388" y1="160" x2="410" y2="160" stroke="${INK}" stroke-width="4"/>
<line x1="192" y1="160" x2="192" y2="186" stroke="${INK}" stroke-width="1.4"/>
<path d="M192 192 l-5 -10 l10 0 Z" fill="${INK}"/>
<line x1="408" y1="160" x2="408" y2="186" stroke="${INK}" stroke-width="1.4"/>
<path d="M408 192 l-5 -10 l10 0 Z" fill="${INK}"/>
<text x="180" y="152" font-size="15" fill="${INK}">A</text>
<text x="412" y="152" font-size="15" fill="${INK}">A</text>
<line x1="356" y1="110" x2="340" y2="120" stroke="${INK}" stroke-width="1"/>${badge(370, 104, "①")}
<line x1="430" y1="318" x2="400" y2="312" stroke="${INK}" stroke-width="1"/>${badge(444, 320, "②")}
<line x1="322" y1="372" x2="301" y2="345" stroke="${INK}" stroke-width="1"/>${badge(334, 378, "③")}
<line x1="150" y1="176" x2="190" y2="162" stroke="${INK}" stroke-width="1"/>${badge(136, 182, "④")}
</svg>`;

/** dc-04 재료 단면 무늬 A~D */
const HATCH_BOXES = [30, 185, 340, 495];
const SCENE_MATERIALS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<defs>${hatch("dc04steel", 7)}</defs>
<rect x="${HATCH_BOXES[0]}" y="140" width="120" height="120" fill="url(#dc04steel)"/>
${stones(HATCH_BOXES[1], 140, 120, 120, 13, 7)}${dots(HATCH_BOXES[1], 140, 120, 120, 40, 11, 1.4)}
${[160, 182, 204, 226, 248].map((y, i) => `<path d="M${HATCH_BOXES[2] + 4} ${y} C ${HATCH_BOXES[2] + 34} ${y - 10 + i * 2}, ${HATCH_BOXES[2] + 64} ${y + 10}, ${HATCH_BOXES[2] + 116} ${y - 2}" fill="none" stroke="${INK}" stroke-width="1.3"/>`).join("")}
${dots(HATCH_BOXES[3], 140, 120, 120, 150, 23, 1)}
${HATCH_BOXES.map((x) => `<rect x="${x}" y="140" width="120" height="120" fill="none" stroke="${INK}" stroke-width="2"/>`).join("")}
${["A", "B", "C", "D"].map((t, i) => `<text x="${HATCH_BOXES[i] + 60}" y="122" font-size="22" font-weight="700" fill="${INK}" text-anchor="middle">${t}</text>`).join("")}
<text x="20" y="320" font-size="14" fill="${INK}">A 촘촘한 사선 · B 작은 삼각형과 점 · C 물결 모양 결 · D 고운 점</text>
</svg>`;

/** dc-12 상자형 콘크리트 구조물 단면 */
function rebarRow(x1: number, x2: number, y: number, step: number): string {
  let out = "";
  for (let x = x1; x <= x2 + 0.1; x += step) out += `<circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`;
  return out;
}
function rebarCol(x: number, y1: number, y2: number, step: number): string {
  let out = "";
  for (let y = y1; y <= y2 + 0.1; y += step) out += `<circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`;
  return out;
}
const SCENE_BOX = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<defs>${hatch("dc12wall", 10)}</defs>
<path d="M180 70 H460 V340 H180 Z M220 110 V300 H420 V110 Z" fill="url(#dc12wall)" fill-rule="evenodd" stroke="none"/>
<rect x="180" y="70" width="280" height="270" fill="none" stroke="${INK}" stroke-width="3"/>
<rect x="220" y="110" width="200" height="190" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
${rebarRow(196, 444, 82, 31)}${rebarRow(232, 408, 98, 44)}
${rebarRow(196, 444, 328, 31)}${rebarRow(232, 408, 312, 44)}
${rebarCol(192, 113, 297, 46)}${rebarCol(208, 132, 278, 49)}
${rebarCol(448, 113, 297, 46)}${rebarCol(432, 132, 278, 49)}
<text x="320" y="212" font-size="26" font-weight="700" fill="${INK}" text-anchor="middle">B</text>
<line x1="140" y1="200" x2="196" y2="210" stroke="${INK}" stroke-width="1"/>
<text x="118" y="206" font-size="22" font-weight="700" fill="${INK}">A</text>
<line x1="540" y1="60" x2="413" y2="80" stroke="${INK}" stroke-width="1"/>
<text x="546" y="64" font-size="22" font-weight="700" fill="${INK}">C</text>
<text x="20" y="388" font-size="13" fill="${INK}">상자형 콘크리트 구조물의 횡단면 (C는 벽 속의 검은 점)</text>
</svg>`;

/** dc-07 철근 갈고리 상세 */
const SCENE_HOOKS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<text x="150" y="70" font-size="18" font-weight="700" fill="${INK}" text-anchor="middle">90° 갈고리</text>
<path d="M50 120 H220 Q250 120 250 150 V270" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
<line x1="262" y1="150" x2="300" y2="150" stroke="${INK}" stroke-width="1"/>
<line x1="262" y1="270" x2="300" y2="270" stroke="${INK}" stroke-width="1"/>
<line x1="290" y1="150" x2="290" y2="270" stroke="${INK}" stroke-width="1"/>
<path d="M290 150 l-3 10 l6 0 Z M290 270 l-3 -10 l6 0 Z" fill="${INK}"/>
<text x="300" y="216" font-size="20" font-weight="700" fill="${INK}">가</text>
<text x="470" y="70" font-size="18" font-weight="700" fill="${INK}" text-anchor="middle">180° 갈고리</text>
<path d="M350 130 H520 A40 40 0 0 1 520 210 H450" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
<line x1="450" y1="222" x2="450" y2="262" stroke="${INK}" stroke-width="1"/>
<line x1="520" y1="222" x2="520" y2="262" stroke="${INK}" stroke-width="1"/>
<line x1="450" y1="252" x2="520" y2="252" stroke="${INK}" stroke-width="1"/>
<path d="M450 252 l10 -3 l0 6 Z M520 252 l-10 -3 l0 6 Z" fill="${INK}"/>
<text x="485" y="284" font-size="20" font-weight="700" fill="${INK}" text-anchor="middle">나</text>
<text x="320" y="360" font-size="15" fill="${INK}" text-anchor="middle">주철근, 계산용 가상 공칭지름 db = 13 mm (그림은 비례가 아님)</text>
</svg>`;

/** dc-09 보 단면 (계산용 가상 치수) */
const SCENE_BEAM = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="240" y="40" width="160" height="320" fill="#f3f4f6" stroke="${INK}" stroke-width="3"/>
<rect x="261" y="61" width="118" height="278" rx="8" fill="none" stroke="${INK}" stroke-width="3"/>
<circle cx="276" cy="76" r="6" fill="${INK}"/><circle cx="364" cy="76" r="6" fill="${INK}"/>
<circle cx="277" cy="326" r="8" fill="${INK}"/><circle cx="320" cy="326" r="8" fill="${INK}"/><circle cx="363" cy="326" r="8" fill="${INK}"/>
<line x1="440" y1="40" x2="480" y2="40" stroke="${INK}" stroke-width="1"/>
<line x1="440" y1="360" x2="480" y2="360" stroke="${INK}" stroke-width="1"/>
<line x1="470" y1="40" x2="470" y2="360" stroke="${INK}" stroke-width="1"/>
<path d="M470 40 l-3 10 l6 0 Z M470 360 l-3 -10 l6 0 Z" fill="${INK}"/>
<text x="480" y="205" font-size="16" fill="${INK}">h = 600</text>
<line x1="160" y1="40" x2="236" y2="40" stroke="${INK}" stroke-width="1"/>
<line x1="160" y1="326" x2="268" y2="326" stroke="${INK}" stroke-width="1" stroke-dasharray="4 3"/>
<line x1="170" y1="40" x2="170" y2="326" stroke="${INK}" stroke-width="1"/>
<path d="M170 40 l-3 10 l6 0 Z M170 326 l-3 -10 l6 0 Z" fill="${INK}"/>
<text x="120" y="190" font-size="18" font-weight="700" fill="${INK}">d = ?</text>
<line x1="400" y1="352" x2="430" y2="385" stroke="${INK}" stroke-width="1"/>
<text x="434" y="392" font-size="13" fill="${INK}">순피복 40 (표면~스터럽 바깥면)</text>
<line x1="379" y1="250" x2="430" y2="270" stroke="${INK}" stroke-width="1"/>
<text x="434" y="275" font-size="13" fill="${INK}">스터럽 지름 10</text>
<line x1="371" y1="320" x2="430" y2="300" stroke="${INK}" stroke-width="1"/>
<text x="434" y="304" font-size="13" fill="${INK}">인장 주철근 지름 22 (1단)</text>
</svg>`;

/** dc-13 캔틸레버 옹벽 단면 */
const SCENE_WALL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
${dots(296, 66, 300, 228, 160, 5, 1.1)}
<polyline points="290,60 600,60" fill="none" stroke="${INK}" stroke-width="1.6"/>
<line x1="40" y1="280" x2="150" y2="280" stroke="${INK}" stroke-width="1.6"/>
<path d="M250 60 H290 V300 H470 V340 H150 V300 H250 Z" fill="#e5e7eb" stroke="${INK}" stroke-width="3"/>
<text x="470" y="40" font-size="15" fill="${INK}">뒤채움 흙</text>
<text x="44" y="270" font-size="13" fill="${INK}">앞쪽 지반</text>
<line x1="200" y1="150" x2="250" y2="150" stroke="${INK}" stroke-width="1"/>
<text x="176" y="157" font-size="22" font-weight="700" fill="${INK}">A</text>
<line x1="186" y1="364" x2="196" y2="330" stroke="${INK}" stroke-width="1"/>
<text x="176" y="388" font-size="22" font-weight="700" fill="${INK}">B</text>
<line x1="414" y1="364" x2="404" y2="330" stroke="${INK}" stroke-width="1"/>
<text x="406" y="388" font-size="22" font-weight="700" fill="${INK}">C</text>
</svg>`;

export const draftingCivilSet: WrittenSet = {
  slug: "전산응용토목제도기능사",
  subject: "전산응용 토목제도 작업",
  timeLimitSeconds: 1800,
  drill: true,
  items: [
    {
      id: "dc-01",
      area: "도면 축척",
      points: 5,
      prompt:
        "(1) 축척 1:50 도면에서 잰 길이가 84 mm일 때 실제 길이는 몇 m인가? (2) 실제 길이 12 m인 부재를 축척 1:200 도면에 그리면 도면 위 길이는 몇 mm인가?",
      blanks: [
        { kind: "number", label: "(1) 실제 길이", answer: 4.2, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(2) 도면 위 길이", answer: 60, tolerance: 0.01, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "1:n 축척에서 실제 길이 = 도상 길이 × n이다. 84 mm × 50 = 4200 mm = 4.2 m. 반대로 도상 길이 = 실제 길이 ÷ n이므로 12 m = 12000 mm, 12000 ÷ 200 = 60 mm다. 단위를 먼저 맞추고 계산한다. 화면을 확대해 보았다고 실제 치수가 바뀌지는 않으며, 치수가 적힌 부분은 그림을 재기보다 치수를 따른다.",
      basis: "CORE 1-2 축척 도상/실제, 실제길이=도상길이×b/a(1:n은 ×n), 1:50에서 100 mm→5 m 예",
    },
    {
      id: "dc-02",
      area: "도면 축척",
      points: 5,
      prompt:
        "(1) 축척 2:1로 확대한 상세도에서 잰 길이가 30 mm일 때 실제 길이는 몇 mm인가? (2) 모델을 실제 치수(mm)로 그리고 1:100으로 출력한다. 출력한 종이에서 높이 3 mm로 보일 일반 문자(주석 축척 기능을 쓰지 않음)의 모델 문자 높이는 얼마인가?",
      blanks: [
        { kind: "number", label: "(1) 실제 길이", answer: 15, tolerance: 0.01, unit: "mm" },
        { kind: "number", label: "(2) 모델 문자 높이", answer: 300, tolerance: 0.01, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "a:b 축척에서 실제 길이 = 도상 길이 × b/a이므로 2:1에서는 30 × 1/2 = 15 mm다. n:1은 확대, 1:n은 축소다. 모델을 실제 크기로 그리고 1:100으로 출력하면 모델의 100 mm가 종이에서 1 mm가 되므로 종이 3 mm 문자는 모델에서 3 × 100 = 300 mm로 써야 한다. 주석 축척 기능이나 다른 단위(m)를 쓰면 같은 숫자를 그대로 쓰지 않는다.",
      basis: "CORE 1-2 a:b 일반식·n:1 확대, 1:100 출력에서 종이 2.5 mm 문자→모델 250 mm 예와 같은 방법",
    },
    {
      id: "dc-03",
      area: "선의 종류",
      points: 5,
      prompt:
        "그림은 땅에 묻힌 기초 위에 선 벽의 정면이다. (1) ②의 파선이 나타내는 것과 (2) ④처럼 양 끝을 굵게 하고 화살표와 A를 붙인 선이 나타내는 것을 고르시오.",
      scene: {
        svg: SCENE_LINES,
        alt: "지반선 위로 굵은 실선의 벽 ①이 서 있고, 지반선 아래 벽과 넓은 기초는 파선 ②로 그려져 있다. 벽 가운데를 세로 일점쇄선 ③이 지나고, 벽을 가로지르는 일점쇄선 ④는 양 끝이 굵고 아래로 향한 화살표와 A가 붙어 있다. 벽 위에는 폭 400 치수가 있다.",
        caption: "장면: 벽과 기초의 선 ①~④",
      },
      blanks: [
        {
          kind: "choice",
          label: "(1) ② 파선",
          options: ["보이는 외곽(물체선)", "가려진 부분(숨은선)", "축·대칭의 기준(중심선)", "자르는 위치와 보는 방향(절단선)"],
          answer: [1],
        },
        {
          kind: "choice",
          label: "(2) ④ 선",
          options: ["보이는 외곽(물체선)", "가려진 부분(숨은선)", "축·대칭의 기준(중심선)", "자르는 위치와 보는 방향(절단선)"],
          answer: [3],
        },
      ],
      explanation:
        "지반선 위 벽처럼 보이는 외곽은 굵은 물체선(①), 땅속에 가려진 벽과 기초는 숨은선(②, 파선), 대칭의 기준은 중심선(③, 일점쇄선)이다. ④는 절단 위치를 알리는 선으로, 화살표는 단면을 보는 방향이고 A는 단면 A-A의 이름이다. 치수선(400)은 형상의 모서리가 아니며, 굵기만 바꾸어 치수선을 물체선처럼 보이게 하지 않는다.",
      basis: "CORE 1-1 물체선·숨은선·중심선·치수선·절단 위치선과 화살표의 역할; CORE 1-4 절단 위치·방향·단면명 A-A",
    },
    {
      id: "dc-04",
      area: "단면 표시",
      points: 5,
      prompt:
        "그림 A~D는 재료의 단면 무늬다. 범례가 일반적인 표현을 따른다고 할 때 (1) 콘크리트와 (2) 강재를 나타내는 무늬를 고르시오.",
      scene: {
        svg: SCENE_MATERIALS,
        alt: "네 칸의 무늬가 있다. A는 45도 촘촘한 사선, B는 작은 삼각형과 점이 섞여 흩어져 있고, C는 물결 모양의 가로 결 무늬, D는 고운 점만 고르게 찍혀 있다.",
        caption: "장면: 재료 단면 무늬 A~D",
      },
      blanks: [
        { kind: "choice", label: "(1) 콘크리트", options: ["A", "B", "C", "D"], answer: [1] },
        { kind: "choice", label: "(2) 강재", options: ["A", "B", "C", "D"], answer: [0] },
      ],
      explanation:
        "강재는 규칙적인 반복 사선(A), 콘크리트는 골재를 암시하는 작은 입자·점(B), 목재는 결(C), 모래는 고운 점(D)으로 나타내는 것이 일반적인 약속이다. 무늬가 비슷해 보일 수 있으므로 실제 도면에서는 반드시 범례·주기·재료 기호로 재료를 확인한다. 해칭은 잘린 재료 면을 설명할 뿐 철근 배치 같은 정보는 아니다.",
      basis: "CORE 1-4 재료 무늬(강재 반복 사선, 콘크리트 골재 입자·점, 목재 결, 모래 점)와 범례 대조",
    },
    {
      id: "dc-05",
      area: "강재 단면·표기",
      points: 5,
      prompt:
        "(1) 원형 강관을 축에 수직으로 자른 단면 모양을 고르시오. (2) 가상 원형 강관의 외경이 200 mm, 벽 두께가 8 mm일 때 내경을 구하시오. (3) 재료표의 PL300×12×2400을 폭 300·두께 12·길이 2400(mm)으로 정의할 때 한 장의 체적을 m³로 구하시오.",
      blanks: [
        {
          kind: "choice",
          label: "(1) 단면 모양",
          options: ["가운데가 빈 고리(환형)", "꽉 찬 원", "속이 빈 직사각형", "꽉 찬 직사각형"],
          answer: [0],
        },
        { kind: "number", label: "(2) 내경", answer: 184, tolerance: 0.01, unit: "mm" },
        { kind: "number", label: "(3) 체적", answer: 0.00864, tolerance: 0.01, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "원형 강관을 축에 수직으로 자르면 고리 모양이고, 가운데 빈 공간은 재료 면이 아니므로 해칭하지 않는다. 내경 = 외경 − 2×두께 = 200 − 16 = 184 mm로, 두께를 한 번만 빼지 않는다. 판 체적 = 300 × 12 × 2400 = 8,640,000 mm³ = 0.00864 m³(1 m³ = 10⁹ mm³)다. 실제 재료표는 표기 순서·단위·수량을 먼저 확인한다.",
      basis: "CORE 1-4 원형 강관 횡단면은 환형·중앙은 재료 면 아님; CORE 1-5 외경−2두께=내경(100·5→90 예), PL250×10×3000 체적 예와 같은 방법",
    },
    {
      id: "dc-06",
      area: "철근 표시·상세",
      points: 5,
      prompt:
        "슬래브 배근도에 'D13@200'으로 지시된 철근이 있다. (1) D13의 뜻과 (2) @200의 뜻을 고르시오. (3) 길이 3.0 m 구간의 양 끝에 철근이 하나씩 놓이도록 이 간격으로 배근하면 철근은 몇 개인가?",
      blanks: [
        {
          kind: "choice",
          label: "(1) D13",
          options: ["호칭(공칭) 지름 13 mm인 이형철근", "호칭 지름 13 mm인 원형철근", "리브까지 잰 최대 지름이 13 mm인 철근", "13번째 철근"],
          answer: [0],
        },
        {
          kind: "choice",
          label: "(2) @200",
          options: ["철근 중심 간격 200 mm", "철근 사이 순간격 200 mm", "철근 한 개의 길이 200 mm", "철근 200개"],
          answer: [0],
        },
        { kind: "number", label: "(3) 철근 개수", answer: 16, abs: 0, unit: "개" },
      ],
      showWork: true,
      explanation:
        "D는 마디·리브가 있는 이형철근이고 13은 호칭(공칭) 지름 13 mm다. 호칭 지름은 리브까지 잰 최대 지름과 같지 않다. @는 철근 중심 간격이다. 3000 ÷ 200 = 15구간이고 양 끝에 철근이 있으므로 점의 개수는 구간 수 + 1 = 16개다. 구간 수를 철근 개수로 바꾸어 쓰지 않으며, 끝 여유 조건이 있으면 도면의 철근표를 따른다.",
      basis: "CORE 1-13 이형철근·호칭지름≠실측 최대지름, db=공칭지름; CORE 1-2 등간격 8구간이면 점 9개(구간 수와 개수 구별). D=이형철근 표기와 @=중심 간격 표기는 원고에 직접 정의가 없는 토목 제도 표준 관례",
    },
    {
      id: "dc-07",
      area: "철근 표시·상세",
      points: 5,
      prompt:
        "그림은 계산용 가상 공칭지름 db = 13 mm인 주철근의 표준갈고리다. 기준을 만족하는 최소 끝 직선길이 (가) 90° 갈고리와 (나) 180° 갈고리를 구하시오.",
      scene: {
        svg: SCENE_HOOKS,
        alt: "왼쪽 철근은 오른쪽 끝에서 직각으로 아래로 꺾이고, 꺾인 뒤의 곧은 부분에 치수 '가'가 붙어 있다. 오른쪽 철근은 끝에서 반원으로 돌아 되돌아오고, 되돌아온 곧은 부분에 치수 '나'가 붙어 있다.",
        caption: "장면: 주철근 90°·180° 갈고리",
      },
      blanks: [
        { kind: "number", label: "(가) 90° 끝 직선길이", answer: 156, tolerance: 0.01, unit: "mm" },
        { kind: "number", label: "(나) 180° 끝 직선길이", answer: 60, tolerance: 0.01, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "주철근 90° 갈고리의 끝 직선길이는 12db 이상이므로 12 × 13 = 156 mm다. 180° 갈고리는 4db 이상이면서 60 mm 이상이어야 하므로 max(4 × 13 = 52, 60) = 60 mm다. 작은 지름에서는 60 mm 조건이 지배한다. 끝 직선길이는 정착길이·이음길이와 다른 값이며, 스터럽·띠철근은 다른 조건을 쓴다.",
      basis: "CORE 1-13 주철근 180° 끝 직선길이 4db 이상이며 60 mm 이상, 90°는 12db 이상, db=20 예(240·80)와 같은 방법",
    },
    {
      id: "dc-08",
      area: "철근 표시·상세",
      points: 5,
      prompt:
        "계산용 가상 공칭지름 db = 29 mm인 주철근(D29~D35 구간)을 구부린다. (1) 최소 안쪽 반지름과 (2) 그때 철근 중심선의 반지름을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 최소 안쪽 반지름", answer: 116, tolerance: 0.01, unit: "mm" },
        { kind: "number", label: "(2) 중심선 반지름", answer: 130.5, tolerance: 0.01, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "주철근의 최소 안쪽 반지름은 D10~D25가 3db, D29~D35가 4db, D38 이상이 5db다. 4 × 29 = 116 mm다. 중심선 반지름 = 안쪽 반지름 + db/2 = 116 + 14.5 = 130.5 mm다. 안쪽 반지름과 안쪽 지름을 혼동하지 않으며, 스터럽·띠철근(D16 이하 2db)은 다른 기준이다.",
      basis: "CORE 1-13 주철근 구부림 최소 안쪽 반지름 3db·4db·5db 구간, 중심선 반지름=안쪽+db/2(db20→60·70 예)",
    },
    {
      id: "dc-09",
      area: "철근 표시·상세",
      points: 5,
      prompt:
        "그림은 계산용 가상 보 단면이다. 전체 높이 600 mm, 순피복 40 mm, 스터럽 지름 10 mm, 인장 주철근 지름 22 mm(1단 배근)이다. (1) 유효깊이 d를 구하시오. (2) 순피복을 재는 구간을 고르시오.",
      scene: {
        svg: SCENE_BEAM,
        alt: "세로로 긴 직사각형 보 단면 안에 둥근 모서리의 스터럽이 있고, 위쪽에 작은 점 2개, 아래쪽에 큰 점 3개가 있다. 오른쪽에 높이 600 치수, 왼쪽에 윗면부터 아래 철근 중심까지의 치수 d = ?가 있고 순피복 40, 스터럽 지름 10, 주철근 지름 22 설명이 붙어 있다.",
        caption: "장면: 보 단면과 유효깊이",
      },
      blanks: [
        { kind: "number", label: "(1) 유효깊이 d", answer: 539, tolerance: 0.01, unit: "mm" },
        {
          kind: "choice",
          label: "(2) 순피복",
          options: [
            "콘크리트 표면 ~ 가장 바깥 철근(스터럽) 표면",
            "콘크리트 표면 ~ 주철근 중심",
            "콘크리트 표면 ~ 주철근 표면",
            "압축 연단 ~ 인장철근 도심",
          ],
          answer: [0],
        },
      ],
      showWork: true,
      explanation:
        "유효깊이 d는 압축 연단에서 인장철근 도심까지의 거리다. d = 600 − 40 − 10 − 22/2 = 539 mm. 순피복은 콘크리트 표면에서 가장 바깥 철근 표면까지이므로 스터럽이 바깥에 있으면 스터럽 표면이 기준이다. 피복은 철근 중심까지의 거리가 아니며, 철근을 여러 층으로 배근하면 철근군의 도심을 다시 구한다.",
      basis: "CORE 1-16 순피복=표면~가장 바깥 철근 표면, d=h−피복−스터럽−주철근/2(500·40·10·20→440 예), 다층이면 도심",
    },
    {
      id: "dc-10",
      area: "철근 표시·상세",
      points: 5,
      prompt:
        "현장치기 비프리스트레스 부재의 최소 피복을 읽는다. (1) 흙에 접하여 콘크리트를 치고 영구히 흙에 묻히는 경우와 (2) 수중에서 치는 경우의 최소 피복을 고르시오.",
      blanks: [
        { kind: "choice", label: "(1) 흙에 영구히 묻힘", options: ["20 mm", "40 mm", "50 mm", "75 mm", "100 mm"], answer: [3] },
        { kind: "choice", label: "(2) 수중 타설", options: ["20 mm", "40 mm", "50 mm", "75 mm", "100 mm"], answer: [4] },
      ],
      explanation:
        "흙에 접하여 치고 영구히 묻히는 경우는 75 mm, 수중에서 치는 경우는 100 mm다. 흙 또는 외기에 노출되는 경우는 D19 이상 50 mm, D16 이하 40 mm이며, 노출되지 않는 일반 보·기둥은 40 mm, 해당 슬래브·벽의 작은 철근은 20 mm다. 노출등급·내화 요구가 있으면 그 조건을 함께 적용한다.",
      basis: "CORE 1-16 현장치기 비PSC 피복: 흙에 접하여 영구히 묻힘 75, 수중 100, 노출 D19 이상 50·D16 이하 40, 비노출 보·기둥 40, 슬래브·벽 20",
    },
    {
      id: "dc-11",
      area: "철근 표시·상세",
      points: 5,
      prompt:
        "계산용 가상 기둥의 단면 최소 치수가 400 mm, 축방향 주철근 지름이 22 mm, 띠철근 지름이 10 mm다. 일반 조건에서 띠철근 수직 간격의 상한을 구하시오.",
      blanks: [{ kind: "number", label: "띠철근 간격 상한", answer: 352, tolerance: 0.01, unit: "mm" }],
      showWork: true,
      explanation:
        "띠철근 간격은 주철근 지름의 16배, 띠철근 지름의 48배, 기둥 단면 최소 치수 중 가장 작은 값 이하다. min(16 × 22 = 352, 48 × 10 = 480, 400) = 352 mm다. 단부·접합부·내진 상세에는 추가 제한이 있다.",
      basis: "CORE 1-16 띠철근 간격 min(16db 주철근, 48db 띠철근, 기둥 최소치수)(300·20·10→300 예)",
    },
    {
      id: "dc-12",
      area: "구조물 도면 읽기",
      points: 5,
      prompt:
        "그림은 상자형 콘크리트 구조물(암거 형태)의 횡단면이다. (1) 재료 무늬(해칭)를 넣지 않아야 하는 부분과 (2) 벽 속의 검은 점 C가 나타내는 것을 고르시오.",
      scene: {
        svg: SCENE_BOX,
        alt: "바깥 사각형과 안쪽 사각형 사이의 벽 A에 사선 해칭이 있고, 안쪽 빈 공간 B는 비어 있다. 벽 안쪽과 바깥쪽 면 가까이에 검은 점 C가 일정 간격으로 줄지어 있다.",
        caption: "장면: 상자형 구조물 횡단면",
      },
      blanks: [
        { kind: "choice", label: "(1) 해칭하지 않는 부분", options: ["A", "B", "C"], answer: [1] },
        {
          kind: "choice",
          label: "(2) 검은 점 C",
          options: ["단면을 가로지르는 철근(횡단 모습)", "콘크리트 속 굵은골재", "배수 구멍", "앵커 볼트 머리"],
          answer: [0],
        },
      ],
      explanation:
        "상자형 단면은 네 벽의 재료와 내부 빈 공간을 나누어 읽는다. 잘린 재료 면(A)만 해칭하고 빈 공간(B)은 재료 면이 아니므로 해칭하지 않는다. 철근은 길이 방향 모습은 선, 단면을 가로지르는 모습은 점이나 원으로 단순화해 그리므로 C는 벽 양쪽 면 가까이에 배근된 철근이다. 점의 크기로 철근 지름을 재지 말고 철근표와 상세도로 확인한다.",
      basis: "CORE 1-4 상자형 중공부는 재료 면 아님, 철근 종단은 선·횡단은 점 또는 원, 인쇄 두께로 지름을 정하지 않음; CORE 1-5 상자형 닫힌 중공 단면",
    },
    {
      id: "dc-13",
      area: "구조물 도면 읽기",
      points: 5,
      prompt: "그림은 캔틸레버 옹벽의 단면이다. 뒤채움 흙은 오른쪽에 있다. 저판의 B 부분과 C 부분의 이름을 고르시오.",
      scene: {
        svg: SCENE_WALL,
        alt: "세로 벽체 A가 넓은 저판 위에 서 있는 역T자 옹벽이다. 벽체 오른쪽에는 점 무늬의 뒤채움 흙이 있고, 저판은 벽체 왼쪽으로 짧게 B, 오른쪽 흙 아래로 길게 C가 뻗어 있다.",
        caption: "장면: 캔틸레버 옹벽 단면",
      },
      blanks: [
        { kind: "choice", label: "B", options: ["벽체", "앞굽", "뒷굽", "부벽"], answer: [1] },
        { kind: "choice", label: "C", options: ["벽체", "앞굽", "뒷굽", "부벽"], answer: [2] },
      ],
      explanation:
        "캔틸레버 옹벽은 벽체(A)와 저판으로 이루어지고, 저판 중 흙이 없는 앞쪽으로 나온 부분이 앞굽(B), 뒤채움 흙 아래로 뻗은 부분이 뒷굽(C)이다. 벽체는 저판과의 접합부를 고정단으로 휨을 전달하고, 앞굽과 뒷굽은 지반반력과 위쪽 흙·자중의 차이인 순하중을 받아 휜다. 부벽은 부벽식 옹벽에만 있다.",
      basis: "CORE 1-21 캔틸레버 옹벽의 벽체·앞굽·뒷굽, 저판 순하중, 부벽식 구별",
    },
    {
      id: "dc-14",
      area: "구조물 도면 읽기",
      points: 5,
      prompt:
        "옹벽 높이 3 m에 걸쳐 윗면 0, 밑면 24 kPa인 선형 수평압력이 주어졌다(단위 길이당). (1) 수평 합력, (2) 밑면에 대한 전도모멘트를 구하시오. (3) 활동에 저항하는 힘이 50 kN/m일 때 활동 저항력 ÷ 수평력의 비를 구하고 (4) 기준 1.5와 비교해 판정하시오.",
      blanks: [
        { kind: "number", label: "(1) 수평 합력", answer: 36, tolerance: 0.01, unit: "kN/m" },
        { kind: "number", label: "(2) 전도모멘트", answer: 36, tolerance: 0.01, unit: "kN·m/m" },
        { kind: "number", label: "(3) 활동 비", answer: 1.389, tolerance: 0.01 },
        { kind: "choice", label: "(4) 판정", options: ["1.5 이상으로 만족", "1.5 미만으로 부족"], answer: [1] },
      ],
      showWork: true,
      explanation:
        "삼각형 분포의 합력 = 24 × 3 / 2 = 36 kN/m, 작용점은 밑면에서 H/3 = 1 m이므로 전도모멘트 = 36 × 1 = 36 kN·m/m다. 활동 비 = 50 / 36 ≈ 1.389로 1.5 미만이라 활동 안정이 부족하다. 전도는 저항모멘트가 전도모멘트의 2배 이상이어야 한다. 두 검토를 만족해도 지지력과 벽체·저판의 구조 강도는 따로 검토한다.",
      basis: "CORE 1-21 삼각형 압력 합력=pH/2·작용점 H/3(4 m·30 kPa→60·80 예), 활동 저항≥수평력×1.5, 전도 저항모멘트≥2배",
    },
    {
      id: "dc-15",
      area: "구조물 도면 읽기",
      points: 5,
      prompt: "부벽식 옹벽 도면에서 부벽 단면을 설계할 때의 단면 형식을 읽으시오. (1) 뒤부벽식과 (2) 앞부벽식의 부벽은 각각 어떤 보로 설계하는가?",
      blanks: [
        { kind: "choice", label: "(1) 뒤부벽", options: ["T형보", "직사각형보"], answer: [0] },
        { kind: "choice", label: "(2) 앞부벽", options: ["T형보", "직사각형보"], answer: [1] },
      ],
      explanation:
        "뒤부벽은 흙이 있는 뒤쪽에 있어 벽판과 함께 T형 단면으로 작용하므로 T형보로 설계한다. 앞부벽은 앞쪽에 있어 직사각형보로 설계한다. 부벽이 있다고 벽체·저판의 모든 단면을 T형보로 바꾸는 것은 아니며, T형의 유효 폭과 인장·압축 영역은 실제 휨 방향에 맞춘다.",
      basis: "CORE 1-21 뒤부벽식 부벽=T형보, 앞부벽식 부벽=직사각형보",
    },
    {
      id: "dc-16",
      area: "치수·기울기",
      points: 5,
      prompt:
        "(1) 높이 4 m의 흙쌓기 비탈면이 1:1.5로 표기되어 있다. 비탈면의 수평 거리를 구하시오. (2) 노선의 경사 1:50(고저차 1 : 수평거리 50)을 백분율로 나타내시오.",
      blanks: [
        { kind: "number", label: "(1) 수평 거리", answer: 6, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(2) 경사", answer: 2, tolerance: 0.01, unit: "%" },
      ],
      showWork: true,
      explanation:
        "비탈면 기울기 1:1.5는 수직 1에 대해 수평 1.5이므로 높이 4 m면 수평 거리 = 4 × 1.5 = 6 m다. 경사 = 고저차/수평거리 = 2/100 = 2 %이고 1:50과 같다. 비·백분율·각도는 서로 다른 표현이므로 바꿀 때 어느 쪽이 수직인지 확인한다.",
      basis: "CORE 1-6 경사=고저차/수평거리, 비·백분율·각도 구별, 2 m/100 m=2 %=1:50 예. 비탈면 1:n을 '수직 1 : 수평 n'으로 읽는 관례는 원고에 직접 정의가 없는 토목 제도 표준 관례",
    },
    {
      id: "dc-17",
      area: "치수·기울기",
      points: 5,
      prompt:
        "도로 종단면도의 수평 축척이 1:1000, 수직 축척이 1:100이다. (1) 수직 과장비, (2) 실제 경사 1.5 %가 도면에서 보이는 겉보기 경사(%), (3) 노선 거리 200 m의 도면 위 가로 길이(mm)를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 수직 과장비", answer: 10, tolerance: 0.01, unit: "배" },
        { kind: "number", label: "(2) 겉보기 경사", answer: 15, tolerance: 0.01, unit: "%" },
        { kind: "number", label: "(3) 가로 길이", answer: 200, tolerance: 0.01, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "수직 과장비 = 1000/100 = 10배이므로 실제 1.5 % 경사는 도면에서 15 %처럼 보인다. 노선 거리 200 m = 200000 mm, 200000 ÷ 1000 = 200 mm다. 종단면도는 수평·수직 축척을 각각 적용해야 하며 도면에서 보이는 기울기를 실제 경사로 읽지 않는다.",
      basis: "CORE 1-2 축별 다른 축척; CORE 1-6 수평 1:1000·수직 1:200→과장 5배 예와 같은 방법",
    },
    {
      id: "dc-18",
      area: "도로 도면 읽기",
      points: 5,
      prompt:
        "도로 도면 묶음을 읽는다. (1) 노선 거리에 따라 지반고와 계획고가 어떻게 바뀌는지 보여 주는 도면과 (2) 한 측점에서 좌우 폭·횡경사·사면·배수를 보여 주는 도면을 고르시오.",
      blanks: [
        { kind: "choice", label: "(1) 노선 방향 높이", options: ["평면도", "종단면도", "횡단면도"], answer: [1] },
        { kind: "choice", label: "(2) 측점의 좌우 단면", options: ["평면도", "종단면도", "횡단면도"], answer: [2] },
      ],
      explanation:
        "평면도는 노선 중심·측점·곡선 등 수평 위치, 종단면도는 노선 거리에 따른 지반고·계획고·경사, 횡단면도는 측점의 폭·횡경사·사면·배수와 땅깎기·흙쌓기를 보여 준다. 세 도면은 같은 측점과 기준고로 연결해 읽는다. 종단곡선·평면곡선·편경사는 서로 다른 항목이다.",
      basis: "CORE 1-6 평면도·종단면도·횡단면도의 역할, 같은 측점·기준고로 연결",
    },
    {
      id: "dc-19",
      area: "도로 도면 읽기",
      points: 5,
      prompt:
        "(1) 어떤 측점의 지반고가 52.30 m, 계획고가 50.00 m다(단순 노상 기준). 땅깎기와 흙쌓기 중 무엇이며 그 높이는 얼마인가? (2) 단면적 18 m²와 26 m²인 두 측점 사이 거리가 20 m일 때 평균단면법으로 토량을 구하시오.",
      blanks: [
        { kind: "choice", label: "(1) 구분", options: ["땅깎기(절토)", "흙쌓기(성토)"], answer: [0] },
        { kind: "number", label: "(1) 높이", answer: 2.3, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "(2) 토량", answer: 440, tolerance: 0.01, unit: "m³" },
      ],
      showWork: true,
      explanation:
        "지반고가 계획고보다 높으면 깎아 내야 하므로 땅깎기이고, 높이는 52.30 − 50.00 = 2.30 m다. 평균단면법 토량 = (18 + 26)/2 × 20 = 440 m³다. 실제 토공 경계는 포장·기층·표토 제거 등 설계 단면을 따르고, 단면 변화가 크면 측점을 세분한다.",
      basis: "CORE 1-6 지반고>계획고이면 깎기, 평균단면법 (A1+A2)/2×L(10·14·20→240 예)",
    },
    {
      id: "dc-20",
      area: "CAD 좌표",
      points: 5,
      prompt:
        "CAD 명령행에서 현재 점이 (30,20)이다. (1) 상대좌표 @15,−5를 입력했을 때 끝점의 x, y 좌표를 쓰시오. (2) 같은 현재 점에서 절대좌표 (50,40)으로 가려면 상대좌표 입력 @Δx,Δy의 Δx와 Δy는 얼마인가?",
      blanks: [
        { kind: "number", label: "(1) 끝점 x", answer: 45, abs: 0 },
        { kind: "number", label: "(1) 끝점 y", answer: 15, abs: 0 },
        { kind: "number", label: "(2) Δx", answer: 20, abs: 0 },
        { kind: "number", label: "(2) Δy", answer: 20, abs: 0 },
      ],
      showWork: true,
      explanation:
        "상대좌표는 직전 점에서의 변위이므로 (30 + 15, 20 − 5) = (45, 15)다. 절대좌표 (50,40)은 원점 기준 위치이므로 상대 입력으로 바꾸면 @50−30, 40−20 = @20,20이다. 입력한 두 숫자가 위치인지 변위인지 먼저 구별하고, 동적 입력 툴팁의 해석은 명령행과 다를 수 있으니 입력 후 좌표를 검산한다.",
      basis: "CORE 1-7 절대좌표=위치, 상대좌표 @Δx,Δy=직전 점에서의 변위, (12,7)에서 @20,11→(32,18) 예와 같은 방법",
    },
  ],
};
