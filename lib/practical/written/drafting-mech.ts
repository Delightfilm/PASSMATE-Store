import type { WrittenSet } from "../written-types";

/**
 * 전산응용기계제도기능사 실기 도면 읽기 복습 (과목: 기계설계제도실무, 작업형)
 * 실제 시험은 컴퓨터로 도면을 그려 출력하는 작업형이다. 이 세트는 CAD 조작 연습이 아니라
 * 도면에 쓰인 선·투상·단면·치수·공차·기호를 읽는 복습 문제다.
 * 근거: passmate-store-pdf/_production/jobs/jk/draft (CORE·SHEET·CHECK, 사실 검수 완료본).
 * 원고에 없는 KS 표준 사실(g6·p6 치수 허용차, 베어링 안지름 번호, 회주철품 기호, 용접 기호의 z/a 등)은 basis에 따로 적었다.
 * 장면은 PASSMATE가 직접 그린 SVG다. 시험 도면을 옮기지 않았다.
 */

const FONT = `font-family="inherit"`;
const INK = "#1f2937";
const FRAME = `<rect width="640" height="400" fill="#ffffff"/>`;
const CHAIN = "18 4 3 4";
const TWO_DOT = "18 4 3 4 3 4";

/** 45° 해칭 무늬. 같은 화면에 장면이 여러 개 있어도 겹치지 않게 id를 장면마다 다르게 준다 */
function hatch(id: string, gap = 8): string {
  return `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${gap}" stroke="${INK}" stroke-width="1"/></pattern>`;
}

/** dm-01 선의 종류: 외형선 A, 숨은선 B, 중심선 C, 가상선 D */
const SCENE_LINES = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="140" y="120" width="280" height="160" fill="none" stroke="${INK}" stroke-width="3.5"/>
<line x1="250" y1="120" x2="250" y2="280" stroke="${INK}" stroke-width="1.6" stroke-dasharray="9 5"/>
<line x1="310" y1="120" x2="310" y2="280" stroke="${INK}" stroke-width="1.6" stroke-dasharray="9 5"/>
<line x1="280" y1="96" x2="280" y2="304" stroke="${INK}" stroke-width="1.2" stroke-dasharray="${CHAIN}"/>
<rect x="420" y="150" width="140" height="100" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="${TWO_DOT}"/>
<line x1="168" y1="88" x2="190" y2="120" stroke="${INK}" stroke-width="1"/>
<text x="150" y="84" font-size="22" font-weight="700" fill="${INK}">A</text>
<line x1="226" y1="330" x2="250" y2="262" stroke="${INK}" stroke-width="1"/>
<text x="210" y="352" font-size="22" font-weight="700" fill="${INK}">B</text>
<line x1="318" y1="72" x2="282" y2="100" stroke="${INK}" stroke-width="1"/>
<text x="322" y="74" font-size="22" font-weight="700" fill="${INK}">C</text>
<line x1="590" y1="128" x2="556" y2="152" stroke="${INK}" stroke-width="1"/>
<text x="592" y="126" font-size="22" font-weight="700" fill="${INK}">D</text>
<text x="20" y="388" font-size="13" fill="${INK}">부품 정면도와 옆 부품의 위치 (선 모양만 보고 읽는다)</text>
</svg>`;

/** dm-02 정면도 둘레의 빈 칸 ①~④ */
const SCENE_LAYOUT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="260" y="160" width="120" height="80" fill="#f3f4f6" stroke="${INK}" stroke-width="2.5"/>
<text x="320" y="206" font-size="18" font-weight="700" fill="${INK}" text-anchor="middle">정면도</text>
<rect x="260" y="40" width="120" height="80" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="320" y="88" font-size="26" fill="${INK}" text-anchor="middle">①</text>
<rect x="420" y="160" width="120" height="80" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="480" y="208" font-size="26" fill="${INK}" text-anchor="middle">②</text>
<rect x="260" y="280" width="120" height="80" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="320" y="328" font-size="26" fill="${INK}" text-anchor="middle">③</text>
<rect x="100" y="160" width="120" height="80" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="6 4"/>
<text x="160" y="208" font-size="26" fill="${INK}" text-anchor="middle">④</text>
<line x1="320" y1="120" x2="320" y2="160" stroke="${INK}" stroke-width="0.8" stroke-dasharray="3 3"/>
<line x1="380" y1="200" x2="420" y2="200" stroke="${INK}" stroke-width="0.8" stroke-dasharray="3 3"/>
<line x1="320" y1="240" x2="320" y2="280" stroke="${INK}" stroke-width="0.8" stroke-dasharray="3 3"/>
<line x1="220" y1="200" x2="260" y2="200" stroke="${INK}" stroke-width="0.8" stroke-dasharray="3 3"/>
</svg>`;

/** dm-03 단면 표현 세 가지: A 반단면, B 부분단면, C 회전도시 단면 */
const SCENE_SECTIONS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<defs>${hatch("dm03a")}${hatch("dm03b")}${hatch("dm03c", 6)}</defs>
<text x="115" y="70" font-size="22" font-weight="700" fill="${INK}" text-anchor="middle">A</text>
<text x="325" y="70" font-size="22" font-weight="700" fill="${INK}" text-anchor="middle">B</text>
<text x="532" y="70" font-size="22" font-weight="700" fill="${INK}" text-anchor="middle">C</text>
<!-- A: 속이 빈 원통. 위 절반은 외형, 아래 절반은 단면 -->
<rect x="40" y="235" width="150" height="45" fill="url(#dm03a)"/>
<rect x="40" y="120" width="150" height="160" fill="none" stroke="${INK}" stroke-width="3"/>
<line x1="40" y1="235" x2="190" y2="235" stroke="${INK}" stroke-width="3"/>
<line x1="26" y1="200" x2="204" y2="200" stroke="${INK}" stroke-width="1.2" stroke-dasharray="${CHAIN}"/>
<!-- B: 덩어리 일부만 파단선 안쪽으로 잘라 구멍을 보임 -->
<path d="M300 150 C 318 140, 336 158, 356 146 C 372 138, 384 156, 388 170 C 396 196, 380 214, 390 236 C 380 254, 356 244, 340 256 C 322 266, 306 248, 296 236 C 288 214, 304 196, 294 176 C 290 164, 294 156, 300 150 Z" fill="url(#dm03b)" stroke="${INK}" stroke-width="1.2"/>
<rect x="250" y="120" width="150" height="160" fill="none" stroke="${INK}" stroke-width="3"/>
<path d="M326 150 L326 214 L340 230 L354 214 L354 150 Z" fill="#ffffff" stroke="none"/>
<path d="M326 120 L326 214 L340 230 L354 214 L354 120" fill="none" stroke="${INK}" stroke-width="2.4"/>
<!-- C: 긴 암 위에 단면을 90° 돌려 겹쳐 그림 -->
<rect x="455" y="170" width="155" height="60" rx="6" fill="none" stroke="${INK}" stroke-width="3"/>
<ellipse cx="532" cy="200" rx="13" ry="25" fill="url(#dm03c)" stroke="${INK}" stroke-width="1.2"/>
<line x1="532" y1="160" x2="532" y2="240" stroke="${INK}" stroke-width="1" stroke-dasharray="${CHAIN}"/>
</svg>`;

/** dm-05 치수 보조기호: □12, R8, Ø20, SR12 */
const SCENE_DIMS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="70" y="170" width="60" height="60" fill="none" stroke="${INK}" stroke-width="3"/>
<path d="M130 160 L130 140 Q130 120 150 120 L380 120 L380 280 L150 280 Q130 280 130 260 L130 240" fill="none" stroke="${INK}" stroke-width="3"/>
<path d="M380 120 Q450 200 380 280" fill="none" stroke="${INK}" stroke-width="3"/>
<line x1="50" y1="200" x2="440" y2="200" stroke="${INK}" stroke-width="1" stroke-dasharray="${CHAIN}"/>
<line x1="70" y1="160" x2="70" y2="96" stroke="${INK}" stroke-width="1"/>
<line x1="130" y1="160" x2="130" y2="96" stroke="${INK}" stroke-width="1"/>
<line x1="70" y1="104" x2="130" y2="104" stroke="${INK}" stroke-width="1"/>
<path d="M70 104 l9 -3 l0 6 Z M130 104 l-9 -3 l0 6 Z" fill="${INK}"/>
<text x="100" y="96" font-size="17" fill="${INK}" text-anchor="middle">□12</text>
<line x1="290" y1="120" x2="290" y2="280" stroke="${INK}" stroke-width="1"/>
<path d="M290 120 l-3 10 l6 0 Z M290 280 l-3 -10 l6 0 Z" fill="${INK}"/>
<text x="300" y="206" font-size="17" fill="${INK}">Ø20</text>
<line x1="136" y1="126" x2="190" y2="70" stroke="${INK}" stroke-width="1"/>
<line x1="190" y1="70" x2="230" y2="70" stroke="${INK}" stroke-width="1"/>
<text x="196" y="64" font-size="17" fill="${INK}">R8</text>
<line x1="428" y1="160" x2="500" y2="96" stroke="${INK}" stroke-width="1"/>
<line x1="500" y1="96" x2="560" y2="96" stroke="${INK}" stroke-width="1"/>
<text x="508" y="88" font-size="17" fill="${INK}">SR12</text>
<text x="20" y="388" font-size="13" fill="${INK}">그림 크기는 치수 값과 비례하지 않는다</text>
</svg>`;

/** dm-11 기하공차 기입틀과 데이텀 A */
const SCENE_GDT_FRAME = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="160" y="170" width="280" height="120" fill="#f3f4f6" stroke="${INK}" stroke-width="3"/>
<rect x="330" y="80" width="150" height="36" fill="#ffffff" stroke="${INK}" stroke-width="1.6"/>
<line x1="370" y1="80" x2="370" y2="116" stroke="${INK}" stroke-width="1.6"/>
<line x1="440" y1="80" x2="440" y2="116" stroke="${INK}" stroke-width="1.6"/>
<line x1="340" y1="110" x2="352" y2="86" stroke="${INK}" stroke-width="2"/>
<line x1="350" y1="110" x2="362" y2="86" stroke="${INK}" stroke-width="2"/>
<text x="405" y="105" font-size="18" fill="${INK}" text-anchor="middle">0.02</text>
<text x="460" y="105" font-size="18" fill="${INK}" text-anchor="middle">A</text>
<polyline points="330,98 250,98 250,166" fill="none" stroke="${INK}" stroke-width="1.2"/>
<path d="M250 170 l-5 -12 l10 0 Z" fill="${INK}"/>
<polygon points="286,291 314,291 300,306" fill="${INK}"/>
<line x1="300" y1="306" x2="300" y2="330" stroke="${INK}" stroke-width="1.2"/>
<rect x="284" y="330" width="32" height="32" fill="#ffffff" stroke="${INK}" stroke-width="1.6"/>
<text x="300" y="353" font-size="18" fill="${INK}" text-anchor="middle">A</text>
<text x="20" y="388" font-size="13" fill="${INK}">윗면에 기입틀, 아랫면에 데이텀 A</text>
</svg>`;

/** dm-12 기하공차 기호 ①~⑤ */
function symbolBox(x: number, n: string, body: string): string {
  return `<rect x="${x}" y="150" width="100" height="100" rx="10" fill="#ffffff" stroke="${INK}" stroke-width="1.2"/>
<text x="${x + 50}" y="130" font-size="22" fill="${INK}" text-anchor="middle">${n}</text>
<g transform="translate(${x} 150)" fill="none" stroke="${INK}" stroke-width="2.4">${body}</g>`;
}
const SCENE_GDT_SYMBOLS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
${symbolBox(20, "①", `<polygon points="18,70 42,30 84,30 60,70"/>`)}
${symbolBox(145, "②", `<circle cx="50" cy="50" r="25"/>`)}
${symbolBox(270, "③", `<circle cx="50" cy="50" r="20"/><line x1="50" y1="90" x2="85" y2="30"/><line x1="15" y1="70" x2="50" y2="10"/>`)}
${symbolBox(395, "④", `<line x1="50" y1="20" x2="50" y2="76"/><line x1="18" y1="76" x2="82" y2="76"/>`)}
${symbolBox(520, "⑤", `<circle cx="50" cy="50" r="18"/><line x1="20" y1="50" x2="80" y2="50"/><line x1="50" y1="20" x2="50" y2="80"/>`)}
</svg>`;

/** dm-14 표면 지시 기호 A(기본), B(가로획), C(원) */
function texture(cx: number, extra: string): string {
  const y = 250;
  return `<line x1="${cx - 55}" y1="${y}" x2="${cx + 55}" y2="${y}" stroke="${INK}" stroke-width="3"/>
<polyline points="${cx - 17.5},${y - 30.3} ${cx},${y} ${cx + 40},${y - 69.3}" fill="none" stroke="${INK}" stroke-width="2"/>${extra}`;
}
const SCENE_SURFACE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
${texture(110, "")}
${texture(310, `<line x1="292.5" y1="219.7" x2="327.5" y2="219.7" stroke="${INK}" stroke-width="2"/><line x1="350" y1="180.7" x2="430" y2="180.7" stroke="${INK}" stroke-width="2"/><text x="356" y="172" font-size="16" fill="${INK}">Ra 1.6</text>`)}
${texture(530, `<circle cx="530" cy="230" r="10" fill="none" stroke="${INK}" stroke-width="2"/>`)}
<text x="110" y="300" font-size="22" font-weight="700" fill="${INK}" text-anchor="middle">A</text>
<text x="310" y="300" font-size="22" font-weight="700" fill="${INK}" text-anchor="middle">B</text>
<text x="530" y="300" font-size="22" font-weight="700" fill="${INK}" text-anchor="middle">C</text>
<text x="20" y="388" font-size="13" fill="${INK}">굵은 가로선은 지시하는 표면</text>
</svg>`;

/** dm-19 T이음과 용접 기호 */
const SCENE_WELD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
${FRAME}
<rect x="80" y="280" width="240" height="30" fill="#f3f4f6" stroke="${INK}" stroke-width="2.5"/>
<rect x="175" y="150" width="30" height="130" fill="#f3f4f6" stroke="${INK}" stroke-width="2.5"/>
<polygon points="205,280 227,280 205,258" fill="#9ca3af" stroke="${INK}" stroke-width="1.5"/>
<line x1="221" y1="268" x2="340" y2="140" stroke="${INK}" stroke-width="1.5"/>
<path d="M216 274 l13 -6 l-6 -7 Z" fill="${INK}"/>
<line x1="340" y1="140" x2="560" y2="140" stroke="${INK}" stroke-width="2"/>
<line x1="340" y1="152" x2="560" y2="152" stroke="${INK}" stroke-width="1.4" stroke-dasharray="8 5"/>
<polygon points="430,140 430,110 460,140" fill="none" stroke="${INK}" stroke-width="2"/>
<text x="390" y="134" font-size="20" fill="${INK}">z8</text>
<text x="20" y="388" font-size="13" fill="${INK}">두 판을 T자로 맞댄 이음과 화살표·기준선</text>
</svg>`;

export const draftingMechSet: WrittenSet = {
  slug: "전산응용기계제도기능사",
  subject: "기계설계제도실무",
  timeLimitSeconds: 1800,
  drill: true,
  items: [
    {
      id: "dm-01",
      area: "선과 투상",
      points: 3,
      prompt:
        "그림은 부품의 정면도와 옆에 놓일 부품의 위치를 선 모양으로 나타낸 것이다. (1) 선 B가 나타내는 것과 (2) 선 D가 나타내는 것을 고르시오. (3) 가는 선을 0.35 mm로 정한 도면에서 아주 굵은 선의 굵기를 쓰시오.",
      scene: {
        svg: SCENE_LINES,
        alt: "굵은 실선 사각형 A가 부품 외형이고, 그 안에 세로 파선 두 줄 B, 가운데 세로 일점쇄선 C가 있다. 오른쪽에는 이점쇄선 사각형 D가 붙어 있다.",
        caption: "장면: 선 A~D",
      },
      blanks: [
        {
          kind: "choice",
          label: "(1) 선 B",
          options: ["외형선: 보이는 모양", "숨은선: 보이지 않는 모양", "중심선: 중심·대칭축", "가상선: 인접 부품·이동 위치"],
          answer: [1],
        },
        {
          kind: "choice",
          label: "(2) 선 D",
          options: ["외형선: 보이는 모양", "숨은선: 보이지 않는 모양", "중심선: 중심·대칭축", "가상선: 인접 부품·이동 위치"],
          answer: [3],
        },
        { kind: "number", label: "(3) 아주 굵은 선", answer: 1.4, abs: 0.001, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "A는 굵은 실선의 외형선, B는 파선의 숨은선(안쪽 구멍), C는 가는 일점쇄선의 중심선, D는 가는 이점쇄선의 가상선이다. 가상선은 인접 부품·공구 위치·이동 한계 등을 보조로 나타낸다. 선 굵기는 가는 선:굵은 선:아주 굵은 선 = 1:2:4이므로 0.35 mm를 가는 선으로 정하면 굵은 선 0.7 mm, 아주 굵은 선 1.4 mm다. 선이 완전히 겹치면 외형선→숨은선→절단선→중심선→무게중심선→치수보조선 순으로 우선한다.",
      basis: "CORE 1-27 선종류(굵은 실선·파선·가는 일점쇄선·가는 이점쇄선 가상선), 굵기 1:2:4(0.35/0.7/1.4), 겹침 우선순위; CORE 1-8",
    },
    {
      id: "dm-02",
      area: "선과 투상",
      points: 3,
      prompt:
        "정면도 둘레에 빈 칸 ①~④가 있다. (1) 제3각법에서 평면도가 놓이는 칸, (2) 제3각법에서 우측면도가 놓이는 칸, (3) 제1각법에서 평면도가 놓이는 칸을 각각 고르시오.",
      scene: {
        svg: SCENE_LAYOUT,
        alt: "가운데에 정면도 칸이 있고, 위쪽 칸 ①, 오른쪽 칸 ②, 아래쪽 칸 ③, 왼쪽 칸 ④가 점선 상자로 그려져 있다.",
        caption: "장면: 정면도와 빈 칸 ①~④",
      },
      blanks: [
        { kind: "choice", label: "(1) 제3각법 평면도", options: ["①", "②", "③", "④"], answer: [0] },
        { kind: "choice", label: "(2) 제3각법 우측면도", options: ["①", "②", "③", "④"], answer: [1] },
        { kind: "choice", label: "(3) 제1각법 평면도", options: ["①", "②", "③", "④"], answer: [2] },
      ],
      explanation:
        "제3각법은 관찰자–투상면–물체 순서여서 본 쪽에 그 뷰를 놓는다. 평면도는 정면도 위(①), 우측면도는 정면도 오른쪽(②)이다. 제1각법은 관찰자–물체–투상면 순서여서 평면도가 정면도 아래(③), 우측면도가 정면도 왼쪽(④)에 놓인다. 기계 제도는 제3각법이 원칙이며, 실제 도면에서는 표제란 부근의 투상 기호와 뷰의 대응을 함께 확인한다.",
      basis: "CORE 1-28 제1각법·제3각법 기본 배치 표, 기계 제도는 제3각법 원칙; CORE 1-7",
    },
    {
      id: "dm-03",
      area: "단면도",
      points: 3,
      prompt: "그림 A~C는 서로 다른 단면 표현이다. 각각의 이름을 고르시오.",
      scene: {
        svg: SCENE_SECTIONS,
        alt: "A는 속이 빈 원통을 중심선 위쪽은 외형으로, 아래쪽은 해칭한 단면으로 그렸다. B는 덩어리의 일부만 물결 모양 파단선으로 둘러 해칭하고 그 안의 구멍을 보였다. C는 긴 막대 가운데에 타원 모양 단면을 가는 실선으로 겹쳐 그리고 해칭했다.",
        caption: "장면: 단면 표현 A~C",
      },
      blanks: [
        { kind: "choice", label: "A", options: ["온단면도", "반단면도", "부분단면도", "회전도시 단면도"], answer: [1] },
        { kind: "choice", label: "B", options: ["온단면도", "반단면도", "부분단면도", "회전도시 단면도"], answer: [2] },
        { kind: "choice", label: "C", options: ["온단면도", "반단면도", "부분단면도", "회전도시 단면도"], answer: [3] },
      ],
      explanation:
        "A는 대칭 부품을 중심선 기준으로 절반은 외형, 절반은 단면으로 보인 반단면도다. 빈 구멍은 해칭하지 않는다. B는 필요한 부분만 잘라 파단선으로 경계를 알린 부분단면도다. C는 절단면을 90° 돌려 원래 뷰 위에 가는 실선으로 겹쳐 그린 회전도시 단면도다. 온단면도는 하나의 절단면으로 부품 전체 내부를 드러낸다.",
      basis: "CORE 1-29 온단면·반단면·부분단면(파단선 경계)·회전도시 단면(90° 회전, 겹친 단면은 가는 실선), 빈 공간은 해칭하지 않음",
    },
    {
      id: "dm-04",
      area: "단면도",
      points: 3,
      prompt:
        "조립도를 길이 방향으로 절단해 단면도로 그린다. 절단면이 지나가더라도 길이 방향 단면(해칭)으로 나타내지 않는 것을 모두 고르시오.",
      blanks: [
        {
          kind: "choice",
          label: "길이 방향으로 단면하지 않는 것",
          options: ["리브", "축", "볼트", "베어링 하우징의 몸체", "관 이음의 플랜지 몸체"],
          answer: [0, 1, 2],
          multi: true,
        },
      ],
      explanation:
        "리브·암·기어의 이처럼 길이 방향으로 자르면 오해를 부르는 부분과, 축·핀·볼트처럼 길이 방향으로 잘라도 얻는 정보가 적은 요소는 그 방향에서 단면으로 나타내지 않는다. 하우징·플랜지 몸체는 내부를 보이기 위해 단면으로 그린다. 이 예외는 길이 방향에 대한 것이며, 리브를 가로질러 자른 경우의 재료 부분까지 생략하는 규칙은 아니다.",
      basis: "CORE 1-8·1-29 리브·암·기어 이와 축·핀·볼트 등의 길이방향 단면 예외, 가로 절단과 구별",
    },
    {
      id: "dm-05",
      area: "치수 기입",
      points: 3,
      prompt:
        "그림의 치수 보조기호를 읽으시오. (1) □12의 뜻을 고르시오. (2) R8로 지시한 원호를 원으로 완성하면 그 지름은 몇 mm인가? (3) SR12로 지시한 구면의 지름은 몇 mm인가?",
      scene: {
        svg: SCENE_DIMS,
        alt: "왼쪽에 작은 사각 단면 돌기(□12), 가운데에 지름 Ø20인 몸통, 몸통 왼쪽 위 모서리에 R8 둥근 모서리, 오른쪽 끝에 둥근 구면(SR12)이 있는 축 부품의 정면도다.",
        caption: "장면: 치수 보조기호",
      },
      blanks: [
        {
          kind: "choice",
          label: "(1) □12",
          options: ["한 변 12 mm인 정사각형 단면", "지름 12 mm인 원", "반지름 12 mm인 원호", "다리 길이 12 mm인 45° 모따기"],
          answer: [0],
        },
        { kind: "number", label: "(2) R8 원호의 지름", answer: 16, abs: 0, unit: "mm" },
        { kind: "number", label: "(3) SR12 구면의 지름", answer: 24, abs: 0, unit: "mm" },
      ],
      explanation:
        "□는 정사각형 한 변의 길이이므로 □12는 한 변 12 mm 정사각형이다. Ø는 지름, R은 반지름이어서 R8 원호의 지름은 8×2 = 16 mm다. 구면은 S를 붙여 SØ(지름)·SR(반지름)로 구별하므로 SR12 구면의 지름은 24 mm다. 45° 모따기는 C(예: C2)로 표시하며 C 뒤의 값은 경사면 길이가 아니라 다리 길이다.",
      basis: "CORE 1-38 Ø·R·SØ/SR·□·C·t= 보조기호와 R→지름, SR24→지름48 예",
    },
    {
      id: "dm-06",
      area: "치수 기입",
      points: 3,
      prompt:
        "부품도에 '4×Ø10, 깊이 14'로 지시한 막힌 드릴 구멍이 있다. (1) 구멍의 개수와 (2) 구멍 하나의 지름을 쓰시오. (3) 지시한 깊이 14 mm는 구멍의 어느 부분을 기준으로 한 값인지 고르시오. (4) 구멍 입구를 원추형으로 넓혀 접시머리 나사가 묻히게 하는 자리파기의 이름을 고르시오.",
      blanks: [
        { kind: "number", label: "(1) 구멍 개수", answer: 4, abs: 0, unit: "개" },
        { kind: "number", label: "(2) 지름", answer: 10, abs: 0, unit: "mm" },
        {
          kind: "choice",
          label: "(3) 깊이의 기준",
          options: ["끝 원추부를 뺀 완전한 지름 부분", "끝 원추부의 꼭짓점까지 전체", "구멍 입구 모따기 아래부터", "부품 전체 두께"],
          answer: [0],
        },
        { kind: "choice", label: "(4) 원추형 자리파기", options: ["카운터보어", "카운터싱크", "스폿 페이싱", "리밍"], answer: [1] },
      ],
      explanation:
        "4×Ø10은 같은 지름 10 mm 구멍이 4개라는 뜻이다. 막힌 드릴 구멍의 깊이는 끝의 원추부를 뺀 완전한 지름 부분까지로 읽는다. 평평한 바닥의 원통형 자리파기는 카운터보어, 원추형 자리파기는 카운터싱크다. 기호만 보고 입구 지름·깊이·각도가 정해졌다고 보지 말고 각각의 값을 함께 읽는다.",
      basis: "CORE 1-38 수량×지름(4×⌀10), 구멍 깊이 기호는 원추 끝 제외, ⌴ 카운터보어·⌵ 카운터싱크",
    },
    {
      id: "dm-07",
      area: "치수공차·끼워맞춤",
      points: 4,
      prompt:
        "축 지름이 Ø45에 위 치수 허용차 −0.025 mm, 아래 치수 허용차 −0.064 mm로 지시되어 있다. 최대 허용 치수, 최소 허용 치수, 치수 공차를 구하시오.",
      blanks: [
        { kind: "number", label: "최대 허용 치수", answer: 44.975, abs: 0.0005, unit: "mm" },
        { kind: "number", label: "최소 허용 치수", answer: 44.936, abs: 0.0005, unit: "mm" },
        { kind: "number", label: "치수 공차", answer: 0.039, abs: 0.0005, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "최대 허용 치수 = 기준 치수 + 위 치수 허용차 = 45 − 0.025 = 44.975 mm. 최소 허용 치수 = 45 − 0.064 = 44.936 mm. 치수 공차 = 44.975 − 44.936 = 0.039 mm다. 두 허용차가 모두 음수여도 공차 폭은 음수로 쓰지 않으며, 기준 치수 45가 허용 범위 안에 없어도 잘못된 지시가 아니다.",
      basis: "CORE 1-35 최대=기준+위 편차, 최소=기준+아래 편차, 공차=최대−최소(30 −0.020/−0.050 예와 같은 방법)",
    },
    {
      id: "dm-08",
      area: "치수공차·끼워맞춤",
      points: 4,
      prompt:
        "Ø30 H7/g6 끼워맞춤이다. 구멍 Ø30 H7의 허용차는 +0.021/0 mm, 축 Ø30 g6의 허용차는 −0.007/−0.020 mm다. (1) 최소 틈새와 (2) 최대 틈새를 구하고, (3) 끼워맞춤의 종류를 고르시오.",
      blanks: [
        { kind: "number", label: "(1) 최소 틈새", answer: 0.007, abs: 0.0005, unit: "mm" },
        { kind: "number", label: "(2) 최대 틈새", answer: 0.041, abs: 0.0005, unit: "mm" },
        { kind: "choice", label: "(3) 종류", options: ["헐거운 끼워맞춤", "중간 끼워맞춤", "억지 끼워맞춤"], answer: [0] },
      ],
      showWork: true,
      explanation:
        "구멍은 30.000~30.021 mm, 축은 29.980~29.993 mm다. 최소 틈새 = 구멍 최소 − 축 최대 = 30.000 − 29.993 = 0.007 mm, 최대 틈새 = 구멍 최대 − 축 최소 = 30.021 − 29.980 = 0.041 mm다. 모든 조합에서 구멍이 더 크므로 헐거운 끼워맞춤이다. H 구멍은 아래 치수 허용차가 0인 구멍 기준식이고, 등급 번호 7을 7 μm로 읽지 않는다.",
      basis: "CORE 1-11·1-36 최소틈새=Dmin−dmax, 최대틈새=Dmax−dmin, H 구멍 EI=0, 30 H7=30.000~30.021(IT7=21 μm). g6 허용차(18 초과 30 이하에서 −7/−20 μm)는 원고에 없는 KS B 0401 표준값이라 문제에 주었다",
    },
    {
      id: "dm-09",
      area: "치수공차·끼워맞춤",
      points: 4,
      prompt:
        "Ø40 H7/p6 끼워맞춤이다. 구멍 Ø40 H7의 허용차는 +0.025/0 mm, 축 Ø40 p6의 허용차는 +0.042/+0.026 mm다. (1) 최소 죔새와 (2) 최대 죔새를 구하고, (3) 끼워맞춤의 종류를 고르시오.",
      blanks: [
        { kind: "number", label: "(1) 최소 죔새", answer: 0.001, abs: 0.0005, unit: "mm" },
        { kind: "number", label: "(2) 최대 죔새", answer: 0.042, abs: 0.0005, unit: "mm" },
        { kind: "choice", label: "(3) 종류", options: ["헐거운 끼워맞춤", "중간 끼워맞춤", "억지 끼워맞춤"], answer: [2] },
      ],
      showWork: true,
      explanation:
        "구멍은 40.000~40.025 mm, 축은 40.026~40.042 mm로 축이 언제나 크다. 최소 죔새 = 축 최소 − 구멍 최대 = 40.026 − 40.025 = 0.001 mm, 최대 죔새 = 축 최대 − 구멍 최소 = 40.042 − 40.000 = 0.042 mm다. 죔새가 항상 생기므로 억지 끼워맞춤이다. 부호가 바뀔 수 있는 조합이면 중간 끼워맞춤이다.",
      basis: "CORE 1-11·1-36 최소죔새=dmin−Dmax, 최대죔새=dmax−Dmin, 30 초과 50 이하 IT7=25 μm(H7 +0.025/0). p6 허용차(30 초과 50 이하 +42/+26 μm)는 원고에 없는 KS B 0401 표준값이라 문제에 주었다",
    },
    {
      id: "dm-10",
      area: "치수공차·끼워맞춤",
      points: 3,
      prompt:
        "기본 공차 IT7의 값을 기준 치수 구간에서 찾는다. 18 mm 초과 30 mm 이하 구간의 IT7은 21 μm, 30 mm 초과 50 mm 이하 구간의 IT7은 25 μm다. (1) 기준 치수가 정확히 30 mm일 때와 (2) 35 mm일 때 IT7의 값을 μm로 쓰시오. (3) 기준 치수 30 mm의 H7 구멍의 최대 허용 치수를 mm로 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 30 mm의 IT7", answer: 21, abs: 0, unit: "μm" },
        { kind: "number", label: "(2) 35 mm의 IT7", answer: 25, abs: 0, unit: "μm" },
        { kind: "number", label: "(3) 30 H7 최대 허용 치수", answer: 30.021, abs: 0.0005, unit: "mm" },
      ],
      explanation:
        "정확히 30 mm는 '18 초과 30 이하'에 속하므로 IT7 = 21 μm다. 경계값을 다음 구간에 넣지 않는다. 35 mm는 '30 초과 50 이하'라 25 μm다. H 구멍은 아래 치수 허용차가 0이므로 30 H7은 30.000~30.021 mm이고 최대 허용 치수는 30.021 mm다. IT 값만으로는 공차역의 위치가 정해지지 않으며 H·g 같은 문자로 위치를 정한다.",
      basis: "CORE 1-35 KS B 0401 일반 구간: 정확히 30 mm는 18 초과 30 이하, IT7=21 μm, 30 초과 50 이하 IT7=25 μm; CORE 1-36 30 H7=30.000~30.021",
    },
    {
      id: "dm-11",
      area: "기하공차",
      points: 3,
      prompt:
        "그림은 블록의 윗면에 기하공차 기입틀을 붙이고 아랫면에 데이텀 A를 표시한 것이다. (1) 기입틀 첫 칸 기호의 이름과 (2) 이 지시가 요구하는 공차역을 고르시오.",
      scene: {
        svg: SCENE_GDT_FRAME,
        alt: "직사각형 블록 윗면을 화살표가 가리키고, 화살표는 세 칸 기입틀(비스듬한 평행선 두 개 기호, 0.02, A)에 이어진다. 블록 아랫면에는 검은 삼각형과 A가 쓰인 네모 칸이 붙어 있다.",
        caption: "장면: 기하공차 기입틀과 데이텀",
      },
      blanks: [
        { kind: "choice", label: "(1) 기호", options: ["평행도", "직각도", "경사도", "진직도"], answer: [0] },
        {
          kind: "choice",
          label: "(2) 공차역",
          options: [
            "데이텀 A에 평행하고 간격이 0.02 mm인 두 평면 사이",
            "윗면 높이의 기준값에서 ±0.02 mm",
            "지름 0.02 mm인 원통 안",
            "데이텀 A에 직각이고 간격이 0.02 mm인 두 평면 사이",
          ],
          answer: [0],
        },
      ],
      explanation:
        "기입틀은 기하 특성 → 공차값 → 데이텀 참조 순으로 읽는다. 나란한 두 획은 평행도이고, 데이텀 A(아랫면이 정하는 이론적 기준 평면)에 대한 자세를 규제한다. 윗면이 데이텀 A에 평행하고 간격 0.02 mm인 두 평면 사이에 들어가야 한다. 높이 ±0.02 mm 같은 크기 공차로 바꾸어 읽지 않으며, 검은 삼각형과 문자 칸은 데이텀 형체를 표시한다.",
      basis: "CORE 1-37 기입틀 순서(특성·값·조건·데이텀), 평행도는 나란한 두 획·기준에 대한 자세, 데이텀 형체 표시(문자 상자와 삼각형), 평면도 0.04를 ±로 읽지 않음; CORE 1-12. 평행도 공차역을 '데이텀에 평행한 두 평면 사이'로 정의한 부분은 KS A ISO 1101 표준 정의",
    },
    {
      id: "dm-12",
      area: "기하공차",
      points: 3,
      prompt:
        "그림은 기하공차 기호 ①~⑤다. (1) 데이텀 없이 형체 자체의 모양을 규제하는 형상 공차 기호를 모두 고르시오. (2) ⑤의 이름을 고르시오.",
      scene: {
        svg: SCENE_GDT_SYMBOLS,
        alt: "다섯 칸에 기호가 있다. ① 기울어진 평행사변형, ② 원 하나, ③ 원과 그 양쪽에 비스듬히 붙은 평행선 두 개, ④ 세로선 아래에 가로선이 붙은 모양, ⑤ 원에 십자가 겹친 모양.",
        caption: "장면: 기하공차 기호 ①~⑤",
      },
      blanks: [
        { kind: "choice", label: "(1) 형상 공차", options: ["①", "②", "③", "④", "⑤"], answer: [0, 1, 2], multi: true },
        { kind: "choice", label: "(2) ⑤", options: ["위치도", "동심도", "진원도", "원주 흔들림"], answer: [0] },
      ],
      explanation:
        "①은 평면도, ②는 진원도, ③은 원통도로 모두 형상 공차이며 데이텀 없이 정의한다. ④는 직각도로 데이텀에 대한 자세 공차다. ⑤ 원에 십자가 겹친 기호는 위치도로, 이론적으로 정확한 치수가 정한 위치에 대한 허용 영역을 규제한다. 위치도에 항상 세 데이텀이 붙는 것은 아니며 지시 조건을 확인한다.",
      basis: "CORE 1-12·1-37 형상공차(진직·평면·진원·원통)는 데이텀 없이 정의, 직각도는 직각 모양·자세, 위치도는 십자·원 모양. 평면도(평행사변형)·진원도(원)·원통도(원+평행선) 기호 모양은 원고에 그림이 없어 KS A ISO 1101 표준 기호를 따름",
    },
    {
      id: "dm-13",
      area: "기하공차",
      points: 4,
      prompt:
        "구멍 축선에 위치도 Ø0.1 mm, 데이텀 참조가 왼쪽부터 B, A, C 순으로 지시되어 있다. (1) 제1 데이텀을 고르시오. (2) 어떤 단면에서 실제 중심이 이론 위치에서 x방향 0.024 mm, y방향 0.032 mm 벗어났다. 이론 위치에서 실제 중심까지의 거리를 구하시오. (3) 이 단면의 중심점이 원형 공차역 안에 있는지 고르시오.",
      blanks: [
        { kind: "choice", label: "(1) 제1 데이텀", options: ["A", "B", "C"], answer: [1] },
        { kind: "number", label: "(2) 중심 거리", answer: 0.04, abs: 0.0005, unit: "mm" },
        { kind: "choice", label: "(3) 판정", options: ["공차역 안에 있다", "공차역 밖에 있다"], answer: [0] },
      ],
      showWork: true,
      explanation:
        "데이텀 우선순위는 기입틀에 적힌 순서를 따르므로 제1 데이텀은 B다. 중심 거리 = √(0.024² + 0.032²) = √0.0016 = 0.040 mm다. Ø0.1 mm 원형 공차역의 반지름은 0.05 mm이므로 0.040 mm는 그 안에 있다. Ø0.1을 반지름 0.1로 읽으면 판정이 달라진다. 이 계산은 한 단면의 점 위치이며 축선 전체의 기울기나 부가 조건까지 합격했다는 뜻은 아니다.",
      basis: "CORE 1-37 데이텀 참조 B–A–C는 왼쪽부터 우선순위, ⌀0.10은 반지름 0.10이 아님, x0.030·y0.040→0.050 단면 예와 같은 계산",
    },
    {
      id: "dm-14",
      area: "표면 거칠기",
      points: 3,
      prompt:
        "그림 A~C는 표면 지시 기호다. (1) 재료 제거를 허용하지 않는 기호를 고르시오. (2) 기호 B가 뜻하는 것을 고르시오.",
      scene: {
        svg: SCENE_SURFACE,
        alt: "세 표면 위에 V자 기호가 있다. A는 짧은 다리와 긴 다리만 있는 기본 기호, B는 V의 위를 가로획으로 막아 삼각형을 만들고 긴 다리 끝 가로선 위에 Ra 1.6이 쓰여 있다. C는 V 안에 작은 원이 들어 있다.",
        caption: "장면: 표면 지시 기호 A~C",
      },
      blanks: [
        { kind: "choice", label: "(1) 재료 제거 금지", options: ["A", "B", "C"], answer: [2] },
        {
          kind: "choice",
          label: "(2) 기호 B",
          options: ["재료 제거 가공을 요구한다", "재료 제거 가공을 금지한다", "도면에 그린 윤곽의 온 둘레에 적용한다", "반드시 연삭으로 가공한다"],
          answer: [0],
        },
      ],
      explanation:
        "기본 기호(A)에 가로획을 더하면(B) 재료 제거를 요구하고, 원을 더하면(C) 재료 제거를 허용하지 않는다. B의 Ra 1.6은 거칠기 파라미터와 상한값(μm)이다. 가로획은 특정 가공법을 지정하지 않으므로 연삭을 강제한다고 읽지 않는다. 온 둘레 표시는 지시선 꺾임 부근에 붙는 별도의 원이며 C의 원과 위치·뜻이 다르다.",
      basis: "CORE 1-13·1-34 기본 기호+가로획=제거 요구, +원=제거 금지, 온 둘레 원과 구별, 가로획이 연삭을 자동 지정하지 않음",
    },
    {
      id: "dm-15",
      area: "표면 거칠기",
      points: 4,
      prompt:
        "거칠기 곡선을 같은 간격으로 다섯 점에서 읽은 교육용 높이값이 +3, −1, −2, +2, −2 μm다(평균선 기준). (1) 높이값의 평균, (2) 절댓값 평균으로 구한 Ra, (3) 최대 산 높이와 최대 골 깊이의 합으로 구한 Rz를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 평균", answer: 0, abs: 0.01, unit: "μm" },
        { kind: "number", label: "(2) Ra", answer: 2, abs: 0.01, unit: "μm" },
        { kind: "number", label: "(3) Rz", answer: 5, abs: 0.01, unit: "μm" },
      ],
      showWork: true,
      explanation:
        "평균 = (3 − 1 − 2 + 2 − 2)/5 = 0으로 산과 골이 상쇄된다. Ra = (3 + 1 + 2 + 2 + 2)/5 = 2 μm다. Rz = 최대 산 높이 3 + 최대 골 깊이 2 = 5 μm다. Ra와 Rz는 정의가 달라 일정한 비율로 바꿀 수 없다. 이 값은 원리를 익히는 이산 예이며 실제 판정은 지정된 기준 길이·필터 등 측정 조건을 따른다.",
      basis: "CORE 1-13 Ra=평균선에 대한 높이 절대값 평균, Rz=최대산높이+최대골깊이, −2·+1·0·+1 이산 예와 같은 방법; CORE 1-34",
    },
    {
      id: "dm-16",
      area: "재료 기호",
      points: 3,
      prompt:
        "부품표의 재료 기호를 읽으시오. (1) SM45C, (2) SS275, (3) GC200이 나타내는 재료를 각각 고르고, (4) SM45C의 45가 뜻하는 것을 고르시오.",
      blanks: [
        { kind: "choice", label: "(1) SM45C", options: ["기계 구조용 탄소 강재", "일반 구조용 압연 강재", "회주철품", "용접 구조용 압연 강재"], answer: [0] },
        { kind: "choice", label: "(2) SS275", options: ["기계 구조용 탄소 강재", "일반 구조용 압연 강재", "회주철품", "용접 구조용 압연 강재"], answer: [1] },
        { kind: "choice", label: "(3) GC200", options: ["기계 구조용 탄소 강재", "일반 구조용 압연 강재", "회주철품", "용접 구조용 압연 강재"], answer: [2] },
        {
          kind: "choice",
          label: "(4) SM45C의 45",
          options: ["탄소 함유량 약 0.45 % 계열(0.42~0.48 %)", "최저 인장강도 45", "경도 45", "지름 45 mm"],
          answer: [0],
        },
      ],
      explanation:
        "SM45C는 KS D 3752 기계 구조용 탄소 강재로, 탄소 레이들 분석값이 0.42~0.48 %인 강종이다. 45를 인장강도나 경도로 읽지 않는다. SS275는 KS D 3503 일반 구조용 압연 강재, SM275·SM355 계열은 KS D 3515 용접 구조용 압연 강재다. GC200은 회주철품이다. 재료 기호만 보고 열처리 완료로 보지 않으며, 숫자의 뜻은 각 표준의 명명 규칙으로 확인한다.",
      basis: "CORE 1-31 KS D 3752 SM45C(탄소 0.42~0.48 %), KS D 3503 SS275, KS D 3515 SM 계열, 숫자를 모두 탄소량·인장강도로 읽지 않음. GC200=회주철품(KS D 4301)은 원고에 없는 표준 사실",
    },
    {
      id: "dm-17",
      area: "기계요소 호칭",
      points: 3,
      prompt:
        "부품표의 호칭을 읽으시오. (1) 깊은 홈 볼 베어링 6205의 안지름과 (2) 6203의 안지름을 쓰시오. (3) 미터 가는 나사 M12×1.5에서 나사산 10피치 간격의 축방향 길이를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 6205 안지름", answer: 25, abs: 0, unit: "mm" },
        { kind: "number", label: "(2) 6203 안지름", answer: 17, abs: 0, unit: "mm" },
        { kind: "number", label: "(3) 10피치 간격", answer: 15, abs: 0.01, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "베어링 호칭 번호의 마지막 두 자리는 안지름 번호다. 04 이상은 ×5를 하므로 6205의 안지름은 05×5 = 25 mm다. 00·01·02·03은 각각 10·12·15·17 mm로 정해져 있어 6203은 17 mm다. 앞의 6은 깊은 홈 볼 베어링, 2는 치수 계열이다. M12×1.5는 호칭 지름 12 mm, 피치 1.5 mm이므로 10피치 간격은 15 mm다. 이 길이를 다줄 나사의 리드나 체결 길이로 바꾸어 읽지 않는다.",
      basis: "CORE 1-14·1-54 미터나사 M과 호칭지름·피치, 피치 간격 계산(1.25×8=10 예). 베어링 호칭 번호(안지름 번호 ×5, 00~03=10·12·15·17 mm, 6=깊은 홈 볼)는 원고에 없는 KS B 2012 표준 사실",
    },
    {
      id: "dm-18",
      area: "기계요소 호칭",
      points: 3,
      prompt:
        "표준 비전위 외접 평기어 한 쌍이 모듈 2.5 mm, 잇수 24와 36이다. (1) 잇수 24 기어의 기준(피치)원 지름, (2) 두 기어의 중심 거리를 구하시오. (3) 기어 부품도에서 피치원을 그리는 선을 고르시오.",
      blanks: [
        { kind: "number", label: "(1) 기준원 지름", answer: 60, abs: 0.01, unit: "mm" },
        { kind: "number", label: "(2) 중심 거리", answer: 75, abs: 0.01, unit: "mm" },
        { kind: "choice", label: "(3) 피치원의 선", options: ["굵은 실선", "가는 실선", "가는 일점쇄선", "가는 파선"], answer: [2] },
      ],
      showWork: true,
      explanation:
        "d = mz이므로 d1 = 2.5×24 = 60 mm, d2 = 2.5×36 = 90 mm다. 중심 거리 a = (60 + 90)/2 = 75 mm다. 피치원은 가는 일점쇄선(피치선)으로 그리며, 기준원과 이끝원을 같은 지름으로 읽지 않는다. 이 계산은 전위·헬리컬 기어에는 그대로 적용하지 않는다.",
      basis: "CORE 1-15·1-59 표준 비전위 평기어 d=mz, a=(d1+d2)/2; CORE 1-27 가는 일점쇄선=중심선·피치선. 기어 제도에서 피치원을 가는 일점쇄선으로 그리는 규칙은 KS B 0002(기어 제도) 표준 사실",
    },
    {
      id: "dm-19",
      area: "용접 기호",
      points: 3,
      prompt:
        "그림은 두 판을 T자로 맞댄 이음에 붙인 용접 지시다. (1) 기준선 위 삼각형 기호의 이름, (2) 기호 앞 'z8'의 z가 뜻하는 치수를 고르시오. (3) 서로 직각인 두 판에 다리 길이가 같은 이상적인 필릿이라고 할 때 목 두께를 구하시오.",
      scene: {
        svg: SCENE_WELD,
        alt: "가로 판 위에 세로 판이 T자로 서 있고 오른쪽 모서리에 작은 삼각형 용착부가 있다. 화살표가 그 모서리를 가리키고, 화살표 끝의 수평 실선 기준선 위에 직각삼각형 기호와 z8이 쓰여 있으며 실선 아래에 점선이 나란히 있다.",
        caption: "장면: T이음 용접 지시",
      },
      blanks: [
        { kind: "choice", label: "(1) 기호", options: ["필릿 용접", "V형 맞대기 용접", "점 용접", "플러그 용접"], answer: [0] },
        { kind: "choice", label: "(2) z", options: ["다리 길이", "목 두께", "용접 길이", "용접 개수"], answer: [0] },
        { kind: "number", label: "(3) 목 두께", answer: 5.657, tolerance: 0.01, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "직각삼각형 기호는 필릿 용접이다. 크기 앞의 z는 다리 길이, a는 목 두께를 뜻한다. 서로 직각인 판에 다리 길이가 같고 추가 용입을 고려하지 않는 직각이등변삼각형 필릿이면 a = z/√2 = 8/1.414 ≈ 5.657 mm다. 실제 용접부의 유효 목 두께와 기준선 위·아래의 작업 면 관례는 적용 표준 체계를 확인해 읽는다.",
      basis: "CORE 1-56 필릿 다리길이와 목두께 a=z/√2(z=6→4.243 예), 용접기호는 적용 표준 체계 확인. 직각삼각형=필릿 기호, z=다리 길이·a=목 두께 표기는 원고에 없는 KS B ISO 2553 표준 사실",
    },
    {
      id: "dm-20",
      area: "치수 기입",
      points: 4,
      prompt:
        "부품도에 직렬치수 A = 25±0.10, B = 40±0.15, C = 15±0.05 (mm)가 이어서 기입되어 있다. (1) 세 치수를 더한 전체 길이의 최악조건 최대값, (2) 최소값을 구하시오. 같은 도면에서 (3) 괄호 안에 넣은 치수 (80)과 (4) 사각 틀 안에 넣은 치수가 각각 무엇인지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 최대", answer: 80.3, abs: 0.0005, unit: "mm" },
        { kind: "number", label: "(2) 최소", answer: 79.7, abs: 0.0005, unit: "mm" },
        { kind: "text", label: "(3) 괄호 치수", accept: ["참고치수", "참조치수", "참고 치수", "참조 치수"] },
        { kind: "text", label: "(4) 사각 틀 치수", accept: ["이론적으로정확한치수", "이론적으로 정확한 치수", "TED", "이론치수"] },
      ],
      showWork: true,
      explanation:
        "직렬치수의 최악조건 상한은 각 상한의 합 25.10+40.15+15.05=80.30 mm, 하한은 각 하한의 합 24.90+39.85+14.95=79.70 mm다. 즉 80±0.30이며, 각 부분이 허용범위 안에 들어도 별도로 더 좁게 지정한 전체 길이를 자동으로 만족하지는 않는다. 괄호 속 치수는 참고 정보이고, 사각 틀 속 치수는 관련 기하공차의 위치·형상을 정하는 이론적으로 정확한 치수라 일반 치수공차로 검사하는 값과 역할이 다르다.",
      basis: "CORE 1-9 직렬치수 최악조건 상한=상한 합·하한=하한 합(20±0.10+30±0.20=50±0.30 예), 참조치수( )·사각 틀 이론적으로 정확한 치수",
    },
    {
      id: "dm-21",
      area: "선과 투상",
      points: 3,
      prompt:
        "조립도의 부품표에 '한 조립품당' 브래킷 2개, 볼트 6개로 적혀 있고 이 조립품을 4세트 만든다. (1) 전체 브래킷 수, (2) 전체 볼트 수를 구하시오. (3) 조립도에서 각 부품을 가리키며 부품표의 행 번호와 연결하는 표시를 무엇이라 하는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 브래킷", answer: 8, abs: 0, unit: "개" },
        { kind: "number", label: "(2) 볼트", answer: 24, abs: 0, unit: "개" },
        { kind: "text", label: "(3)", accept: ["번호풍선", "풍선", "벌룬", "balloon", "품번 풍선", "부품번호"] },
      ],
      showWork: true,
      explanation:
        "한 조립품당 수량에 세트 수를 곱해 브래킷 2×4=8개, 볼트 6×4=24개다. 한 조립품당 수량과 전체 수량을 섞어 중복 계산하지 않는다. 번호풍선은 대상 부품과 부품표 행을 연결하므로 누락·중복·잘못된 참조가 없는지 대조한다. 자동으로 만든 부품표가 설계 적합성까지 보증하지는 않으므로 품번·재료·수량·개정을 승인 도면과 대조한다.",
      basis: "CORE 1-16 수량 기준(조립품 3개×2·4개→6·12개 예), 번호풍선–부품표 행 연결, 자동표와 원본 대조",
    },
    {
      id: "dm-22",
      area: "선과 투상",
      points: 3,
      prompt:
        "(1) 실제 12 mm인 작은 홈을 4:1 부분확대도로 나타낼 때 종이 위 길이(mm)를 구하시오. (2) 그 확대도에 기입하는 치수값을 쓰시오. (3) 실제 길이 50 mm인 모서리가 투상면과 60° 기울어 있을 때 그 투상면에 나타나는 길이(mm)를 구하시오. (4) 기울어진 면을 그 면에 수직인 방향에서 보아 실제 형상을 나타내는 투상도의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 종이 길이", answer: 48, abs: 0, unit: "mm" },
        { kind: "number", label: "(2) 기입 치수", answer: 12, abs: 0, unit: "mm" },
        { kind: "number", label: "(3) 투상 길이", answer: 25, unit: "mm" },
        { kind: "text", label: "(4)", accept: ["보조투상도", "보조 투상도", "보조투상"] },
      ],
      showWork: true,
      explanation:
        "4:1 확대도에서 종이 길이는 12×4=48 mm지만 치수값은 실제 요구인 12 mm를 그대로 쓴다. 확대했다고 치수값까지 네 배로 바꾸지 않는다. 기울어진 선의 투상 길이는 50×cos 60°=25 mm로 짧게 보이므로 일반 뷰의 길이를 실제 길이로 읽지 않는다. 보조투상도는 기울어진 면을 그 면에 수직인 방향에서 보아 실제 모양을 드러내며, 작은 부분을 크게 보여 주는 부분확대도(상세도)와 목적이 다르다.",
      basis: "CORE 1-17 실제 12mm 4:1→종이 48mm·치수 12mm, 50cos60°=25mm, 보조투상과 확대 구별; CORE 1-29 보조투상=면에 수직인 방향",
    },
    {
      id: "dm-23",
      area: "선과 투상",
      points: 3,
      prompt:
        "(1) A3 용지의 크기(긴 변×짧은 변, mm)를 쓰시오. (2) 모델의 실제 길이 600 mm를 1:5로 출력할 때 종이 위 길이(mm)를 구하시오. (3) A3를 가로로 놓고 왼쪽 20 mm, 나머지 세 변 10 mm를 비울 때 제도 공간의 가로(mm)를 구하시오. (4) 같은 경우 세로(mm)를 구하시오. (5) 표제란을 두는 위치를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) A3", accept: ["420×297", "420x297", "420*297", "297×420", "297x420"] },
        { kind: "number", label: "(2) 종이 길이", answer: 120, abs: 0, unit: "mm" },
        { kind: "number", label: "(3) 가로", answer: 390, abs: 0, unit: "mm" },
        { kind: "number", label: "(4) 세로", answer: 277, abs: 0, unit: "mm" },
        { kind: "text", label: "(5) 위치", accept: ["오른쪽아래", "오른쪽 아래", "우측하단", "우하단", "오른쪽하단"] },
      ],
      showWork: true,
      explanation:
        "A3는 297×420 mm이고 A계열은 번호가 하나 커질 때 면적이 절반이 된다. 600 mm를 1:5로 나타내면 600÷5=120 mm다. 제도 공간은 가로 420−20−10=390 mm, 세로 297−10−10=277 mm이고, 제도 영역 윤곽은 0.7 mm 실선, 표제란은 오른쪽 아래에 둔다. 용지 크기·제도 공간·프린터의 인쇄 가능 범위는 서로 다르므로 최종 시트에서 잘림을 확인한다.",
      basis: "CORE 1-26 A3 297×420mm, 1:5 600→120mm, A3 왼쪽 20·나머지 10mm → 390×277mm, 윤곽 0.7mm 실선, 표제란 오른쪽 아래",
    },
    {
      id: "dm-24",
      area: "치수공차·끼워맞춤",
      points: 4,
      prompt:
        "측정기 눈금을 읽으시오. (1) 버니어캘리퍼스: 본척 24 mm, 버니어 최소 읽음값 0.05 mm, 일치하는 눈금이 7번째일 때 읽음값(mm) (2) 마이크로미터: 피치 0.5 mm·심블 50등분인 기기에서 슬리브 12.5 mm, 심블 37눈금일 때 읽음값(mm) (3) 참값보다 지시가 0.01 mm 작게 나타나는 일정한 지시오차만 있는 기기에서 지시가 15.42 mm일 때 보정한 결과(mm)",
      blanks: [
        { kind: "number", label: "(1) 버니어", answer: 24.35, abs: 0.0005, unit: "mm" },
        { kind: "number", label: "(2) 마이크로미터", answer: 12.87, abs: 0.0005, unit: "mm" },
        { kind: "number", label: "(3) 보정 결과", answer: 15.43, abs: 0.0005, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "버니어는 본척 값에 일치 눈금 수×최소 읽음값을 더해 24+7×0.05=24.35 mm다. 마이크로미터 한 눈금은 0.5÷50=0.01 mm라 12.5+37×0.01=12.87 mm다. 지시오차가 −0.01 mm이면 보정값은 부호가 반대인 +0.01 mm라 15.42+0.01=15.43 mm다. 시차·과도한 측정력·손의 열·측정면 오염과 기울기도 결과에 영향을 준다.",
      basis: "CORE 1-51 버니어 본척+일치 눈금×최소 읽음(16+3×0.05=16.15 예), 마이크로미터 0.5/50=0.01·7.5+23눈금=7.73 예, 오차와 보정값은 반대 부호(+0.02 오차·20.10→20.08 예)",
    },
    {
      id: "dm-25",
      area: "기계요소 호칭",
      points: 3,
      prompt:
        "키의 종류를 쓰시오. (1) 머리 부분을 이용해 빼내기 쉽게 한 묻힘키 (2) 한 부품이 다른 부품에 대해 축방향으로 미끄러지는 구성에 쓰는 키 (3) 원판의 일부를 잘라 낸 모양의 묻힘키. 또한 (4) 토크 150 N·m, 축지름 40 mm, 키 폭 12 mm, 유효 길이 50 mm일 때 한 키가 토크 전부를 전달하고 전단응력이 균일하다고 보는 이상화에서 평균 전단응력(MPa)을 구하시오.",
      blanks: [
        { kind: "text", label: "(1)", accept: ["기브헤드키", "기브헤드 키", "머리붙이키", "gibheadkey"] },
        { kind: "text", label: "(2)", accept: ["페더키", "페더 키", "미끄럼키", "featherkey"] },
        { kind: "text", label: "(3)", accept: ["우드러프키", "우드러프 키", "반달키", "woodruffkey"] },
        { kind: "number", label: "(4) 전단응력", answer: 12.5, unit: "MPa" },
      ],
      showWork: true,
      explanation:
        "기브헤드키는 머리를 이용해 빼내기 쉽게 한 묻힘키, 페더키는 미끄럼이 필요한 구성, 우드러프키는 원판 일부 모양이다. 전단응력은 T=150,000 N·mm, 접선력 F=2T/d=300,000÷40=7,500 N, 전단면적 12×50=600 mm²라 7,500÷600=12.5 MPa다. 키의 눌림·축과 보스의 응력·피로는 별도로 검토하며, 평행키가 있다고 축방향 빠짐 방지까지 해결되지는 않는다.",
      basis: "CORE 1-55 기브헤드·페더·우드러프키 구별, F=2T/d·τ=F/(b·l)(100N·m·50mm·10×40→10MPa 예)",
    },
    {
      id: "dm-26",
      area: "기계요소 호칭",
      points: 4,
      prompt:
        "(1) 균일한 중실 원형축(지름 30 mm)에 순수 비틀림 토크 200 N·m가 작용할 때 선형탄성·작은 변형 가정에서 바깥면의 최대 전단응력(MPa)을 구하시오. (2) 정렬이 잘 된 두 축을 강하게 연결하는 축이음과, 정해진 범위의 편심·각도 오차·축방향 변위를 허용하도록 만든 축이음의 이름을 차례로 쓰시오((2) 앞의 것, (3) 뒤의 것). (4) 축에 수직으로 작용하는 베어링 하중의 이름을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 최대 전단응력", answer: 37.73, unit: "MPa" },
        { kind: "text", label: "(2) 앞의 축이음", accept: ["강체축이음", "강체 축이음", "강성축이음", "강체"] },
        { kind: "text", label: "(3) 뒤의 축이음", accept: ["플렉시블축이음", "플렉시블 축이음", "유연축이음", "플렉시블"] },
        { kind: "text", label: "(4) 하중", accept: ["반지름방향하중", "반지름 방향 하중", "레이디얼하중", "레이디얼 하중", "radial하중"] },
      ],
      showWork: true,
      explanation:
        "τ최대=16T/(πd³)=16×200,000÷(π×30³)=3,200,000÷84,823≈37.73 MPa다. T는 N·mm, d는 mm로 넣는다. 키홈·단차의 응력집중과 굽힘·피로는 이 단순식 밖의 검토다. 강체 축이음은 정렬된 축을 강하게 연결하고, 플렉시블 축이음은 정해진 범위의 오차를 허용하지만 정렬 작업을 생략해도 된다는 뜻은 아니다. 반지름방향(레이디얼) 하중은 축에 수직, 축방향(스러스트) 하중은 축과 평행이다.",
      basis: "CORE 1-58 τmax=16T/(πd³)(100N·m·20mm≈63.66MPa 예), 강체·플렉시블 축이음 구별, 반지름방향 하중=축에 수직·축방향=평행",
    },
    {
      id: "dm-27",
      area: "기계요소 호칭",
      points: 4,
      prompt:
        "초기 하중 없이 선형으로 작동하는 스프링 k₁ = 15 N/mm, k₂ = 30 N/mm가 있다. (1) 이상적 병렬 연결의 합성 강성, (2) 이상적 직렬 연결의 합성 강성(N/mm)을 구하시오. (3) 전체 변위 4 mm일 때 병렬 연결의 힘, (4) 직렬 연결의 힘(N)을 구하시오. (5) 일정한 120 min⁻¹로 도는 캠에서 정지구간이 120°일 때 그 시간(s)을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 병렬", answer: 45, unit: "N/mm" },
        { kind: "number", label: "(2) 직렬", answer: 10, unit: "N/mm" },
        { kind: "number", label: "(3) 병렬 힘", answer: 180, unit: "N" },
        { kind: "number", label: "(4) 직렬 힘", answer: 40, unit: "N" },
        { kind: "number", label: "(5) 정지 시간", answer: 0.1667, unit: "s" },
      ],
      showWork: true,
      explanation:
        "같은 변위를 갖는 병렬은 강성을 더해 15+30=45 N/mm, 같은 힘이 순서대로 걸리는 직렬은 1/k=1/15+1/30=3/30이라 10 N/mm다. 변위 4 mm에서 F=kδ로 병렬 180 N, 직렬 40 N이다. 캠이 120 min⁻¹이면 한 바퀴 0.5 s이고 120°는 1/3 바퀴라 약 0.167 s다. 정지구간은 종동절 위치가 유지되는 구간이며 캠 회전이 멈춘다는 뜻이 아니다.",
      basis: "CORE 1-60 병렬 k1+k2·직렬 1/k=1/k1+1/k2(10·20→30·20/3, 6mm→180·40N 예), F=kδ, 캠 60min⁻¹·90°→0.25s 예",
    },
    {
      id: "dm-28",
      area: "기계요소 호칭",
      points: 4,
      prompt:
        "미끄럼을 무시한다. (1) 마찰식 벨트: 입력 풀리 유효 지름 120 mm, 출력 300 mm, 입력 1,500 min⁻¹일 때 출력 회전수(min⁻¹) (2) 체인: 구동 스프로킷 18잇수, 종동 45잇수, 구동 1,000 min⁻¹일 때 종동 평균 회전수(min⁻¹) (3) 동기식 벨트: 피치 5 mm, 풀리 잇수 30, 800 min⁻¹일 때 벨트 속도(m/s)를 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 벨트 출력", answer: 600, unit: "min⁻¹" },
        { kind: "number", label: "(2) 체인 종동", answer: 400, unit: "min⁻¹" },
        { kind: "number", label: "(3) 벨트 속도", answer: 2, unit: "m/s" },
      ],
      showWork: true,
      explanation:
        "마찰식 벨트는 D₁n₁=D₂n₂라 1,500×120÷300=600 min⁻¹다. 체인은 n₂=n₁z₁/z₂=1,000×18÷45=400 min⁻¹이며 이는 평균 회전수로 순간 속도 변동까지 없다는 뜻은 아니다. 동기식 벨트는 한 바퀴에 30×5=150 mm 이동하고 초당 800÷60≈13.33회전이라 150×13.33≈2,000 mm/s=2.0 m/s다. 이 길이를 풀리 바깥둘레로 설명하지 않는다.",
      basis: "CORE 1-61 D1n1=D2n2(100·200·1200→600 예), n2=n1z1/z2(20·50·1500→600 예), 동기 벨트 이수×피치(25×8·600→2m/s 예)",
    },
    {
      id: "dm-29",
      area: "재료 기호",
      points: 3,
      prompt:
        "열처리 지시를 읽으시오. (1) 강을 가열·유지한 뒤 공기 중에서 냉각하는 처리 (2) 가열한 강을 급랭하여 경화시키는 처리 (3) (2) 뒤에 적절한 온도로 다시 가열해 경도와 인성의 균형을 조절하는 처리의 이름을 쓰시오. (4) 축의 일부만 열처리할 때 처리 범위를 나타내는 선의 종류를 쓰시오. (5) 기준 끝면에서 15 mm 떨어진 곳부터 길이 35 mm 구간만 경화할 때 끝 위치(mm)를 구하시오.",
      blanks: [
        { kind: "text", label: "(1)", accept: ["불림", "노멀라이징", "normalizing"] },
        { kind: "text", label: "(2)", accept: ["담금질", "퀜칭", "quenching"] },
        { kind: "text", label: "(3)", accept: ["뜨임", "템퍼링", "tempering"] },
        { kind: "text", label: "(4) 선", accept: ["굵은일점쇄선", "굵은 일점쇄선", "굵은1점쇄선", "굵은 1점 쇄선"] },
        { kind: "number", label: "(5) 끝 위치", answer: 50, abs: 0, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "불림은 가열·유지 후 공랭, 담금질은 급랭 경화, 뜨임은 담금질 후 재가열로 성질을 조절하는 처리다. 일반적인 완전풀림은 느린 냉각(서냉)을 쓴다는 점에서 불림과 구별한다. 부분 처리 범위는 굵은 일점쇄선과 위치·범위 치수로 읽으며, 시작 15+길이 35=끝 50 mm다. 이 값은 도면 구간 읽기이며 경화 온도·시간·깊이를 정한 값이 아니다.",
      basis: "CORE 1-33 불림=가열·유지 후 공랭, 담금질=급랭 경화, 뜨임=담금질 후 재가열, 부분 처리 굵은 일점쇄선, 시작 12+길이 28=끝 40mm 예",
    },
    {
      id: "dm-30",
      area: "단면도",
      points: 3,
      prompt:
        "단면과 특수 도시를 읽으시오. (1) 서로 떨어진 구멍을 한 단면에서 보이려고 평행한 절단면들을 연결한 단면에서 절단선이 꺾인 곳은 무엇을 뜻하는지 고르시오. (2) 얇은 판의 단면을 나타내는 방법 2가지를 쓰시오.",
      blanks: [
        {
          kind: "choice",
          label: "(1) 절단선의 꺾임",
          options: ["부품에 실제 단차가 있다", "절단면이 지나간 경로를 알린다", "그 위치에서 재료가 바뀐다"],
          answer: [1],
        },
        {
          kind: "list",
          label: "(2) 얇은 단면 표시 2가지",
          count: 2,
          options: [
            ["검게 채움", "검게 칠함", "흑색 채움", "까맣게 칠함"],
            ["아주 굵은 한 선", "아주 굵은 실선", "굵은 한 선", "극히 굵은 선"],
          ],
        },
      ],
      explanation:
        "조합 단면의 절단선 꺾임은 절단면이 어디를 지나갔는지 알려 주는 경로이며 부품의 실제 단차가 아니다. 얇은 단면은 검게 채우거나 아주 굵은 한 선으로 나타낼 수 있고, 인접한 표현 사이의 최소 간격 0.7 mm는 실제 조립 틈새가 아니다. 대칭 도형은 중심선 한쪽만 그리고 대칭 표시를 붙일 수 있는데, 이것은 반단면과 다른 표현이다.",
      basis: "CORE 1-29 조합 단면 절단선 꺾임=경로(실물 단차 아님), 얇은 단면 검게 채움/아주 굵은 한 선·인접 간격 0.7mm, 대칭부 생략",
    },
  ],
};
