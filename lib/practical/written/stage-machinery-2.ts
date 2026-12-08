import type { WrittenSet } from "../written-types";

/**
 * 무대기계 2급 실기 연습 (과목: 무대기계 Ⅰ·Ⅱ, 약 50분, 100점 만점 60점 이상)
 * 근거: 국립극장 2026년도 실기 출제기준(무대기계: 무대장치와 소통·무대기술공학·평면장치·무대장치 연결·
 *       로프와 와이어로프·상부/하부무대 전환장치·무대전기)과 2026년 실기 공지 장비(합성섬유 무대슬링·단조 섀클·
 *       턴버클·버니어캘리퍼스·와이어로프·심블·토크렌치·합성섬유 로프·컨트롤 판넬 등),
 *       passmate-store-pdf/_production/jobs/official-stage-machinery-2/draft 원고(사실 검수 완료본).
 * 2급은 설치 점검·고장 판단·계산을 더 깊게 묻도록 구성했다. 실제 문항 형식은 공개되지 않아 출제기준과
 * 공지 장비만을 바탕으로 만들었고, 장면은 모두 PASSMATE가 직접 그린 SVG다.
 * 매듭 이름·클립 개수·조임 토크·폐기 기준 수치처럼 원고에 없는 제품 수치는 만들지 않았다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const OPEN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>`;
const BG = `<rect width="640" height="400" fill="#ffffff"/><rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>`;
const NAVY = "#1e3a5f";
const BLUE = "#2563eb";
const LB = "#dbeafe";
const G1 = "#94a3b8";
const G2 = "#e2e8f0";
const f = (n: number) => n.toFixed(1);

const title = (t: string) => `<text x="34" y="46" font-size="18" font-weight="700" fill="${NAVY}">${t}</text>`;
function tag(x: number, y: number, t: string) {
  return `<circle cx="${x}" cy="${y}" r="14" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">${t}</text>`;
}
function badge(x: number, y: number, t: string) {
  return `<circle cx="${x}" cy="${y}" r="15" fill="${NAVY}"/><text x="${x}" y="${y + 6}" font-size="16" font-weight="700" fill="#ffffff" text-anchor="middle">${t}</text>`;
}
function rope(d: string, w = 9) {
  return `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${G1}" stroke-width="${w - 4}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/* ───────────── 01 턴버클 ───────────── */
const SCENE_TURNBUCKLE = (() => {
  let s = `${OPEN}${BG}${title("턴버클 길이 조정")}`;
  const y = 200;
  // 왼쪽 끝: 갈래(조)와 핀
  s += `<path d="M76 ${y - 22} L58 ${y - 22} Q48 ${y - 22} 48 ${y - 12} L48 ${y + 12} Q48 ${y + 22} 58 ${y + 22} L76 ${y + 22}" fill="none" stroke="${NAVY}" stroke-width="6"/>`;
  s += `<line x1="58" y1="${y - 32}" x2="58" y2="${y + 32}" stroke="${NAVY}" stroke-width="5"/><circle cx="58" cy="${y - 34}" r="5" fill="${NAVY}"/>`;
  // 왼쪽 나사봉
  s += `<rect x="76" y="${y - 9}" width="150" height="18" fill="${G2}" stroke="${NAVY}" stroke-width="1.5"/>`;
  for (let x = 84; x <= 220; x += 8) s += `<line x1="${x}" y1="${y + 9}" x2="${x + 6}" y2="${y - 9}" stroke="${NAVY}" stroke-width="1.2"/>`;
  // 몸체(틀)
  s += `<rect x="214" y="${y - 34}" width="212" height="68" rx="14" fill="${LB}" stroke="${NAVY}" stroke-width="2.5"/><rect x="240" y="${y - 18}" width="160" height="36" rx="6" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>`;
  // 오른쪽 나사봉 (반대 방향 나사)
  s += `<rect x="414" y="${y - 9}" width="150" height="18" fill="${G2}" stroke="${NAVY}" stroke-width="1.5"/>`;
  for (let x = 420; x <= 556; x += 8) s += `<line x1="${x}" y1="${y - 9}" x2="${x + 6}" y2="${y + 9}" stroke="${NAVY}" stroke-width="1.2"/>`;
  // 오른쪽 끝: 고리
  s += `<circle cx="584" cy="${y}" r="20" fill="none" stroke="${NAVY}" stroke-width="6"/>`;
  // 몸체 회전 화살표
  s += `<path d="M262 ${y - 56} Q320 ${y - 86} 378 ${y - 56}" fill="none" stroke="${BLUE}" stroke-width="3"/><path d="M378 ${y - 56} L364 ${y - 52} L372 ${y - 66} Z" fill="${BLUE}"/>`;
  s += `<text x="320" y="${y + 70}" font-size="15" fill="${NAVY}" text-anchor="middle">몸체만 돌리고 양 끝 철물은 돌지 않게 잡는다</text>`;
  s += `<text x="150" y="${y - 22}" font-size="13" fill="${NAVY}" text-anchor="middle">왼쪽 나사봉</text><text x="490" y="${y - 22}" font-size="13" fill="${NAVY}" text-anchor="middle">오른쪽 나사봉</text>`;
  return `${s}</svg>`;
})();

/* ───────────── 02 리깅 조립체 점검 ───────────── */
/** 세로 클립: 하중 쪽 로프 x=xl(왼쪽), 꼬리 x=xd(오른쪽), 높이 y, 새들이 놓인 쪽 */
function vclip(y: number, xl: number, xd: number, saddle: "live" | "dead") {
  let s = "";
  if (saddle === "live") {
    s += `<path d="M${xl - 8} ${y - 8} L${xd + 4} ${y - 8} A 8 8 0 0 1 ${xd + 4} ${y + 8} L${xl - 8} ${y + 8}" fill="none" stroke="${NAVY}" stroke-width="3.5"/>`;
    s += `<rect x="${xl - 19}" y="${y - 15}" width="11" height="30" rx="3" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
    s += `<rect x="${xl - 26}" y="${y - 13}" width="7" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/><rect x="${xl - 26}" y="${y + 5}" width="7" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>`;
  } else {
    s += `<path d="M${xd + 8} ${y - 8} L${xl - 4} ${y - 8} A 8 8 0 0 0 ${xl - 4} ${y + 8} L${xd + 8} ${y + 8}" fill="none" stroke="${NAVY}" stroke-width="3.5"/>`;
    s += `<rect x="${xd + 8}" y="${y - 15}" width="11" height="30" rx="3" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
    s += `<rect x="${xd + 19}" y="${y - 13}" width="7" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/><rect x="${xd + 19}" y="${y + 5}" width="7" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>`;
  }
  return s;
}
const SCENE_ASSEMBLY = (() => {
  let s = `${OPEN}${BG}${title("매달기 조립체 점검")}`;
  // 상부 보(모서리가 각진 사각 단면)
  s += `<rect x="280" y="54" width="80" height="40" fill="${G1}" stroke="${NAVY}" stroke-width="2"/><line x1="200" y1="74" x2="280" y2="74" stroke="${G1}" stroke-width="2" stroke-dasharray="6 4"/><line x1="360" y1="74" x2="440" y2="74" stroke="${G1}" stroke-width="2" stroke-dasharray="6 4"/>`;
  // 라운드슬링(바스켓): 보를 직접 감쌈, 두 고리가 샤클 핀에 걸림
  const sl = "M300 156 L278 96 L278 52 L362 52 L362 96 L340 156";
  s += `<path d="${sl}" fill="none" stroke="${NAVY}" stroke-width="14" stroke-linejoin="miter"/><path d="${sl}" fill="none" stroke="${LB}" stroke-width="9" stroke-linejoin="miter"/>`;
  // 샤클: 핀이 덜 체결됨
  const body = "M298 164 C 276 192, 286 224, 320 228 C 354 224, 364 192, 342 164";
  s += `<path d="${body}" fill="none" stroke="${NAVY}" stroke-width="11" stroke-linecap="round"/><path d="${body}" fill="none" stroke="${G2}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<circle cx="298" cy="160" r="9" fill="${G2}" stroke="${NAVY}" stroke-width="2"/><circle cx="342" cy="160" r="9" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="268" y="154" width="68" height="12" rx="3" fill="${LB}" stroke="${NAVY}" stroke-width="2"/><circle cx="266" cy="160" r="8" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  for (let k = 0; k < 3; k++) s += `<line x1="${276 + k * 4}" y1="154" x2="${273 + k * 4}" y2="166" stroke="${NAVY}" stroke-width="1"/>`;
  // 심블을 넣은 와이어로프 고리(샤클 몸체가 고리 안을 지남)
  s += rope("M308 380 L308 270 C 308 246, 300 230, 320 218 C 340 230, 332 246, 332 270 L332 358", 8);
  s += `<path d="M320 222 C 305 234, 306 256, 312 268 L328 268 C 334 256, 335 234, 320 222 Z" fill="${G2}" stroke="${NAVY}" stroke-width="1.8"/>`;
  s += `<path d="M300 226 C 310 230, 330 230, 340 226" fill="none" stroke="${NAVY}" stroke-width="11" stroke-linecap="round"/><path d="M300 226 C 310 230, 330 230, 340 226" fill="none" stroke="${G2}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<rect x="326" y="354" width="12" height="10" rx="2" fill="${NAVY}"/>`;
  // 클립 3개: 가운데만 반대로
  s += vclip(294, 308, 332, "live") + vclip(320, 308, 332, "dead") + vclip(346, 308, 332, "live");
  s += `<text x="296" y="380" font-size="13" fill="${NAVY}" text-anchor="end">배튼(하중) ↓</text>`;
  // 안내
  s += `<rect x="430" y="150" width="176" height="104" rx="10" fill="#ffffff" stroke="${G1}" stroke-width="1.5"/>`;
  s += `<text x="444" y="176" font-size="13" fill="${NAVY}">위에서부터</text><text x="444" y="198" font-size="13" fill="${NAVY}">상부 보 → 라운드슬링</text><text x="444" y="220" font-size="13" fill="${NAVY}">→ 샤클 → 와이어로프</text><text x="444" y="242" font-size="13" fill="${NAVY}">단말(심블·클립 3개)</text>`;
  return `${s}</svg>`;
})();

/* ───────────── 05 포함각 표시 슬링 ───────────── */
const SCENE_SLING = (() => {
  const hx = 320;
  const hy = 118;
  const d = 150;
  let s = `${OPEN}${BG}${title("두 다리 슬링 — 포함각 표시")}`;
  s += `<path d="M${hx} ${hy - 4} L${hx} ${hy - 40}" stroke="${NAVY}" stroke-width="6"/><path d="M${hx - 14} ${hy - 8} Q${hx - 14} ${hy + 12} ${hx} ${hy + 12} Q${hx + 16} ${hy + 12} ${hx + 16} ${hy - 4}" fill="none" stroke="${NAVY}" stroke-width="6"/>`;
  s += rope(`M${hx - d} ${hy + d} L${hx} ${hy + 8} L${hx + d} ${hy + d}`, 8);
  s += `<rect x="130" y="${hy + d}" width="380" height="62" rx="6" fill="${LB}" stroke="${NAVY}" stroke-width="2"/><text x="320" y="${hy + d + 38}" font-size="18" font-weight="700" fill="${NAVY}" text-anchor="middle">W = 2400 N</text>`;
  s += `<circle cx="${hx - d}" cy="${hy + d}" r="6" fill="${NAVY}"/><circle cx="${hx + d}" cy="${hy + d}" r="6" fill="${NAVY}"/>`;
  const r = 44;
  const p = r * Math.SQRT1_2;
  s += `<path d="M${f(hx - p)} ${f(hy + 8 + p)} A ${r} ${r} 0 0 0 ${f(hx + p)} ${f(hy + 8 + p)}" fill="none" stroke="${BLUE}" stroke-width="2.5"/><text x="${hx}" y="${hy + 74}" font-size="16" font-weight="700" fill="${BLUE}" text-anchor="middle">90°</text>`;
  s += `<text x="470" y="130" font-size="14" fill="${NAVY}">대칭 배치</text><text x="470" y="150" font-size="14" fill="${NAVY}">무게중심은 가운데</text>`;
  return `${s}</svg>`;
})();

/* ───────────── 06 단식·복식 ───────────── */
function cwPanel(x: number, letter: string, double: boolean) {
  let s = `<rect width="276" height="300" rx="12" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="14" y="26" width="248" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>`;
  // 로프트블록·헤드블록
  s += `<circle cx="70" cy="50" r="12" fill="${G2}" stroke="${NAVY}" stroke-width="2"/><circle cx="196" cy="56" r="20" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
  // 배튼과 줄
  s += `<rect x="24" y="236" width="110" height="9" rx="4" fill="${G1}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<line x1="58" y1="236" x2="58" y2="52" stroke="${NAVY}" stroke-width="2"/><line x1="70" y1="38" x2="196" y2="36" stroke="${NAVY}" stroke-width="2"/>`;
  if (!double) {
    s += `<line x1="216" y1="56" x2="216" y2="130" stroke="${NAVY}" stroke-width="2"/>`;
    s += `<rect x="198" y="130" width="36" height="90" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/>`;
    for (let k = 0; k < 4; k++) s += `<rect x="202" y="${170 + k * 10}" width="28" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1"/>`;
  } else {
    // 헤드블록에서 내려와 아버 위 이동 도르래를 돌아 그리드 고정점으로
    s += `<line x1="216" y1="56" x2="216" y2="150" stroke="${NAVY}" stroke-width="2"/>`;
    s += `<circle cx="230" cy="152" r="14" fill="${G2}" stroke="${NAVY}" stroke-width="2"/><circle cx="230" cy="152" r="3" fill="${NAVY}"/>`;
    s += `<line x1="244" y1="152" x2="244" y2="34" stroke="${NAVY}" stroke-width="2"/><rect x="238" y="30" width="12" height="8" fill="${NAVY}"/>`;
    s += `<line x1="230" y1="166" x2="230" y2="178" stroke="${NAVY}" stroke-width="2"/>`;
    s += `<rect x="212" y="178" width="36" height="90" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/>`;
    for (let k = 0; k < 4; k++) s += `<rect x="216" y="${218 + k * 10}" width="28" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1"/>`;
  }
  s += `<text x="80" y="266" font-size="13" fill="${NAVY}" text-anchor="middle">배튼</text>`;
  s += badge(30, 282, letter);
  return `<g transform="translate(${x} 62)">${s}</g>`;
}
const SCENE_CW = `${OPEN}${BG}${title("평형추 계통 두 가지 (줄 배치만 그림)")}${cwPanel(40, "A", false)}${cwPanel(326, "B", true)}</svg>`;

/* ───────────── 10 자기유지 시퀀스 ───────────── */
function contactA(x: number, y: number) {
  return `<line x1="${x}" y1="${y}" x2="${x + 16}" y2="${y}" stroke="${NAVY}" stroke-width="2"/><line x1="${x + 16}" y1="${y - 11}" x2="${x + 16}" y2="${y + 11}" stroke="${NAVY}" stroke-width="2.5"/><line x1="${x + 28}" y1="${y - 11}" x2="${x + 28}" y2="${y + 11}" stroke="${NAVY}" stroke-width="2.5"/><line x1="${x + 28}" y1="${y}" x2="${x + 44}" y2="${y}" stroke="${NAVY}" stroke-width="2"/>`;
}
function contactB(x: number, y: number) {
  return contactA(x, y) + `<line x1="${x + 10}" y1="${y + 13}" x2="${x + 34}" y2="${y - 13}" stroke="${NAVY}" stroke-width="2"/>`;
}
function push(x: number, y: number) {
  return `<line x1="${x + 22}" y1="${y - 13}" x2="${x + 22}" y2="${y - 28}" stroke="${NAVY}" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="${x + 14}" y1="${y - 28}" x2="${x + 30}" y2="${y - 28}" stroke="${NAVY}" stroke-width="2.5"/>`;
}
const SCENE_LADDER = (() => {
  let s = `${OPEN}${BG}${title("모터 기동·정지 제어 회로 (사다리도)")}`;
  const L = 70;
  const R = 570;
  s += `<line x1="${L}" y1="80" x2="${L}" y2="330" stroke="${NAVY}" stroke-width="3"/><line x1="${R}" y1="80" x2="${R}" y2="330" stroke="${NAVY}" stroke-width="3"/>`;
  const y1 = 140;
  const y2 = 214;
  // 1단: PB0(b) - [PB1(a) ∥ MC-a] - EOCR(b) - MC 코일
  s += `<line x1="${L}" y1="${y1}" x2="110" y2="${y1}" stroke="${NAVY}" stroke-width="2"/>${contactB(110, y1)}${push(110, y1)}`;
  s += `<line x1="154" y1="${y1}" x2="210" y2="${y1}" stroke="${NAVY}" stroke-width="2"/>${contactA(210, y1)}${push(210, y1)}`;
  s += `<line x1="254" y1="${y1}" x2="340" y2="${y1}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<line x1="190" y1="${y1}" x2="190" y2="${y2}" stroke="${NAVY}" stroke-width="2"/><line x1="190" y1="${y2}" x2="210" y2="${y2}" stroke="${NAVY}" stroke-width="2"/>${contactA(210, y2)}<line x1="254" y1="${y2}" x2="290" y2="${y2}" stroke="${NAVY}" stroke-width="2"/><line x1="290" y1="${y2}" x2="290" y2="${y1}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<circle cx="190" cy="${y1}" r="3.5" fill="${NAVY}"/><circle cx="290" cy="${y1}" r="3.5" fill="${NAVY}"/>`;
  s += `${contactB(340, y1)}<line x1="384" y1="${y1}" x2="452" y2="${y1}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<circle cx="472" cy="${y1}" r="20" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/><text x="472" y="${y1 + 5}" font-size="13" font-weight="700" fill="${NAVY}" text-anchor="middle">MC</text><line x1="492" y1="${y1}" x2="${R}" y2="${y1}" stroke="${NAVY}" stroke-width="2"/>`;
  // 2단: MC-a - 운전 표시등
  const y3 = 290;
  s += `<line x1="${L}" y1="${y3}" x2="210" y2="${y3}" stroke="${NAVY}" stroke-width="2"/>${contactA(210, y3)}<line x1="254" y1="${y3}" x2="452" y2="${y3}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<circle cx="472" cy="${y3}" r="20" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/><line x1="458" y1="${y3 - 14}" x2="486" y2="${y3 + 14}" stroke="${NAVY}" stroke-width="2"/><line x1="486" y1="${y3 - 14}" x2="458" y2="${y3 + 14}" stroke="${NAVY}" stroke-width="2"/><line x1="492" y1="${y3}" x2="${R}" y2="${y3}" stroke="${NAVY}" stroke-width="2"/>`;
  // 이름과 기호
  const name = (x: number, y: number, t: string) => `<text x="${x}" y="${y}" font-size="13" fill="${NAVY}" text-anchor="middle">${t}</text>`;
  s += name(132, y1 + 32, "PB0 정지") + name(232, y1 + 32, "PB1 기동") + name(232, y2 + 30, "MC") + name(362, y1 + 32, "EOCR") + name(232, y3 + 30, "MC") + name(472, y3 + 38, "운전등");
  s += tag(132, 92, "①") + tag(232, 92, "②") + tag(160, y2, "③") + tag(362, 100, "④") + tag(520, 108, "⑤");
  return `${s}</svg>`;
})();

const TURN_ROT = ["양쪽 끝이 함께 당겨지거나 함께 벌어진다", "한쪽 끝만 움직인다", "로프가 꼬이며 길이는 그대로다"];
const TURN_WHY = ["한쪽은 오른나사, 다른 쪽은 왼나사라서", "양쪽 모두 오른나사라서", "몸체 안의 스프링이 늘어나서"];
const TURN_AFTER = ["잠금 너트·안전 와이어 등으로 풀림을 막는다", "몸체를 반 바퀴 더 돌려 여유를 준다", "나사 물림을 최대한 짧게 남긴다"];
const PROTECT = ["EOCR(전자식 과전류계전기)", "배선용 차단기", "누전차단기"];

export const stageMachinery2Set: WrittenSet = {
  slug: "무대기계-2급",
  subject: "무대기계 Ⅰ·Ⅱ",
  timeLimitSeconds: 3000,
  items: [
    {
      id: "sm2-01", area: "리깅·로프", points: 3,
      prompt: "턴버클로 장치봉 수평을 맞추려 합니다. 몸체를 돌릴 때 일어나는 일, 그 이유, 조정을 마친 뒤 할 일을 고르세요.",
      scene: {
        svg: SCENE_TURNBUCKLE,
        alt: "가운데가 뚫린 틀 모양 몸체 양쪽으로 나사봉이 나와 있고 왼쪽 끝은 갈래와 핀, 오른쪽 끝은 고리다. 왼쪽 나사봉과 오른쪽 나사봉의 나사산 기울기가 서로 반대로 그려져 있고, 몸체 위에 회전 화살표가 있다",
        caption: "장면: 턴버클",
      },
      blanks: [
        { kind: "choice", label: "몸체를 돌리면", options: TURN_ROT, answer: [0] },
        { kind: "choice", label: "이유", options: TURN_WHY, answer: [0] },
        { kind: "choice", label: "조정 뒤", options: TURN_AFTER, answer: [0] },
      ],
      explanation: "턴버클은 한쪽 나사봉이 오른나사, 다른 쪽이 왼나사라서 몸체를 한 방향으로 돌리면 양 끝이 함께 당겨지거나 벌어져요. 조정 뒤에는 잠금 너트나 안전 와이어 등으로 회전 풀림을 막고, 나사 물림 길이는 제조사 조건을 지켜요. 회전 풀림 말고도 침하·이완으로 체결력이 줄 수 있으니 점검 때 함께 확인해요.",
      basis: "2026 공지 장비(주조·단조 턴버클) / official-stage-machinery-2 CORE 1-17 나사·체결·풀림(회전 풀림과 침하·이완 구별) / 일반 기계 지식(턴버클 좌우 나사)",
    },
    {
      id: "sm2-02", area: "리깅·로프", points: 4,
      prompt: "공연 전 점검에서 상부 보부터 와이어로프 단말까지 매달기 조립체를 살핍니다. 고쳐야 할 곳 3곳을 그림에 표시하세요.",
      scene: {
        svg: SCENE_ASSEMBLY,
        alt: "위쪽 사각 단면의 보에 라운드슬링이 바스켓으로 걸려 아래 샤클 핀에 모인다. 샤클 핀 머리는 왼쪽 귀에서 조금 떨어져 나사산이 보인다. 샤클 아래에 심블을 넣은 와이어로프 고리가 있고 그 아래 두 가닥을 클립 3개가 묶고 있다. 위·아래 클립의 받침은 왼쪽 긴 줄 쪽, 가운데 클립의 받침은 오른쪽 짧은 줄 쪽에 있다. 왼쪽 긴 줄이 아래 배튼으로 이어진다",
        caption: "장면: 매달기 조립체",
      },
      blanks: [{
        kind: "spot", label: "고칠 곳", count: 3,
        spots: [
          { id: "edge", name: "보의 각진 모서리에 보호재 없이 걸린 슬링", x: 320, y: 72, r: 46 },
          { id: "pin", name: "끝까지 체결되지 않은 샤클 핀", x: 268, y: 160, r: 28 },
          { id: "clip", name: "새들이 꼬리 쪽에 놓인 가운데 클립", x: 326, y: 320, r: 24 },
        ],
      }],
      explanation: "① 합성섬유 슬링이 보의 날카로운 모서리에 그대로 닿아 있어 절단·손상 위험이 있어요. 모서리 보호재를 쓰거나 걸 위치를 바꿔요. ② 샤클 핀이 귀까지 완전히 조여지지 않았어요. ③ 가운데 클립의 새들이 꼬리 쪽에 있어요. 새들은 하중을 받는 긴 줄 쪽에 놓아요. 클립 수·간격·토크는 로프 지름별 제조사 자료를 따르고, 각 부품의 표시 사용하중과 걸기 방식 조건도 함께 확인해요.",
      basis: "official-stage-machinery-1 CORE 1-27 '슬링의 날카로운 모서리·초커·바스켓 조건은 정격에 영향' · 샤클 핀 접촉·측면 하중 / official-stage-machinery-2 CORE 1-27 슬링·연결구 사용 조건 / 3급 CORE 1-19 단말 형식 / 클립 제조사 설치 지침(새들은 live end)",
    },
    {
      id: "sm2-03", area: "리깅·로프", points: 3, showWork: true,
      prompt: "사용 초기에 12.0 mm로 기록한 와이어로프를 같은 위치·방법으로 다시 재니 11.5 mm였습니다. ① 지름 감소량과 ② 초기 대비 감소율(%)을 구하세요. ③ 이 로프의 단말 연결부가 기준 파단하중 60 kN에 단말 효율 0.8로 주어질 때 단말 달성 강도는? ④ 그 값을 사용하중으로 바로 써도 되나요?",
      blanks: [
        { kind: "number", label: "① 감소량", answer: 0.5, abs: 0.01, unit: "mm" },
        { kind: "number", label: "② 감소율", answer: 4.17, abs: 0.02, unit: "%" },
        { kind: "number", label: "③ 단말 달성 강도", answer: 48, abs: 0.1, unit: "kN" },
        { kind: "choice", label: "④ 사용하중으로 써도 되나", options: ["예, 그대로 사용하중이다", "아니요, 사용하중은 제조사 정격과 사용 조건으로 따로 정한다"], answer: [1] },
      ],
      explanation: "감소량 12.0 − 11.5 = 0.5 mm, 감소율 0.5 ÷ 12.0 ≈ 4.17%예요. 비교 기준은 공칭값이 아니라 초기 실측 기록이고, 이 %를 공통 폐기 기준으로 쓰지 않아요. 폐기 여부는 적용 규격·제품 자료로 판단해요. 단말 달성 강도 60 × 0.8 = 48 kN은 파단 쪽 값이라서 사용하중(WLL)이 아니에요. 정격과 사용 조건, 단말·조립체 상태를 따로 확인해요.",
      basis: "official-stage-machinery-3 CORE 1-19 예제(초기 10→9.7 mm, 3%를 공통 폐기기준으로 쓰지 않음; 50 kN×0.9=45 kN, 실제 WLL 아님) / official-stage-machinery-2 CORE 1-25 공칭·실측 지름",
    },
    {
      id: "sm2-04", area: "리깅·로프", points: 3, showWork: true,
      prompt: "합성섬유 로프의 기준길이 12.00 m를 시험합니다. 하중을 거는 동안 12.30 m, 하중을 뗀 직후 12.12 m, 충분히 쉰 뒤 12.06 m로 안정되었습니다. ① 하중 중 연신율, ② 시간이 지나며 회복된 길이, ③ 안정 뒤 잔류 연신율을 구하세요.",
      blanks: [
        { kind: "number", label: "① 하중 중 연신율", answer: 2.5, abs: 0.02, unit: "%" },
        { kind: "number", label: "② 지연 회복 길이", answer: 0.06, abs: 0.005, unit: "m" },
        { kind: "number", label: "③ 잔류 연신율", answer: 0.5, abs: 0.02, unit: "%" },
      ],
      explanation: "연신율 = 늘어난 길이 ÷ 기준길이. 하중 중 0.30 ÷ 12 = 2.5%예요. 하중을 떼자 바로 0.18 m가 돌아오고(탄성 회복), 쉬는 동안 12.12 → 12.06 m로 0.06 m가 더 돌아왔어요(지연 회복). 남은 0.06 m가 잔류 연신으로 0.06 ÷ 12 = 0.5%예요. 하중을 뗀 직후 남은 0.12 m를 모두 영구 변형으로 보면 안 돼요. 같은 하중·기준길이·측정 시점으로 비교해요.",
      basis: "official-stage-machinery-2 CORE 1-26 ε=ΔL/L0, 탄성·지연 회복·잔류 연신 / 예제(10 m→10.18→10.08→10.05, 잔류 0.5%)",
    },
    {
      id: "sm2-05", area: "하중·구동 계산", points: 4, showWork: true,
      prompt: "무게중심이 가운데인 W = 2400 N 장치를 두 다리 슬링으로 듭니다. 훅에서 두 다리 사이 포함각이 90°입니다. 다리 하나의 장력과, 각 다리가 장치 고리를 안쪽으로 끄는 수평 성분을 구하세요. (대칭·정적 모델)",
      scene: {
        svg: SCENE_SLING,
        alt: "상자 위 양쪽 고리에서 두 슬링 다리가 위쪽 훅으로 모이고, 훅 아래 두 다리 사이에 90° 표시가 있다. 상자에 W = 2400 N이 적혀 있다",
        caption: "장면: 포함각 90°",
      },
      blanks: [
        { kind: "number", label: "다리 장력", answer: 1697.06, tolerance: 0.005, unit: "N" },
        { kind: "number", label: "수평 성분", answer: 1200, tolerance: 0.005, unit: "N" },
      ],
      explanation: "포함각 β = 90°이면 각 다리는 수직에서 45°, 수평에서 θ = 45°예요. T = W ÷ (2 sinθ) = 2400 ÷ (2 × 0.7071) ≈ 1697.1 N, 수평 성분 H = T cosθ = 1200 N이에요. 포함각 90°를 수평각 자리에 그대로 넣으면 틀려요. 대칭이라 수평 성분끼리 상쇄되어도 장치 고리와 장치에는 안쪽으로 미는 힘이 걸리니 함께 확인해요.",
      basis: "official-stage-machinery-2 CORE 1-27 2T sinθ=W, α=90°−θ, β=2α, H=T cosθ / 예제(1600 N 45°→1131.37 N, 수평 800 N)",
    },
    {
      id: "sm2-06", area: "하중·구동 계산", points: 4, showWork: true,
      prompt: "두 평형추 계통의 줄 배치입니다. 복식(2:1)을 고르세요. 그 복식 계통에서 배튼 쪽 총질량이 200 kg이고 아버 틀이 55 kg이면 실을 추의 질량은? 배튼이 5 m 움직이면 아버는 몇 m 움직이나요? 별도로, 배튼 쪽·아버 쪽 각 200 kg인 균형 단식 계통을 0.3 m/s²로 가속하며 올릴 때 마찰 50 N을 포함해 필요한 환산 힘은?",
      scene: {
        svg: SCENE_CW,
        alt: "두 그림 모두 배튼에서 올라간 줄이 로프트블록과 헤드블록을 지난다. A는 헤드블록에서 내려온 줄이 아버 위에 바로 연결된다. B는 헤드블록에서 내려온 줄이 아버 위에 달린 도르래를 돌아 다시 그리드의 고정점으로 올라간다",
        caption: "장면: 평형추 계통 A·B",
      },
      blanks: [
        { kind: "choice", label: "복식(2:1)", options: ["A", "B"], answer: [1] },
        { kind: "number", label: "추 질량", answer: 345, abs: 0, unit: "kg" },
        { kind: "number", label: "아버 이동", answer: 2.5, abs: 0.01, unit: "m" },
        { kind: "number", label: "가속 상승 환산 힘", answer: 170, abs: 0.5, unit: "N" },
      ],
      explanation: "아버에 이동 도르래가 달린 B는 배튼이 아버의 2배를 움직이는 복식이에요. 정적 균형에는 아버 쪽 총질량이 배튼 쪽의 2배인 400 kg이 필요하므로 추는 400 − 55 = 345 kg, 배튼 5 m에 아버는 반대로 2.5 m예요. 균형 단식에서는 중력 차가 0이지만 가속에는 두 질량의 합이 필요해요: (200 + 200) × 0.3 + 50 = 170 N. 균형이 맞아도 출발·정지에는 힘이 들고, 로프록은 제동 장치가 아니에요.",
      basis: "official-stage-machinery-2 CORE 1-30 복식 아버총무게 2배·이동비, 틀 질량 차감 예제 / 1-32 F=(mB−mA)g+(mB+mA)a+f, 예제(150/150 kg, a 0.25, f 40→115 N)",
    },
    {
      id: "sm2-07", area: "하중·구동 계산", points: 4, showWork: true,
      prompt: "모터가 1740 rpm으로 돌고 감속비 30, 전달 효율 0.9인 감속기를 거쳐 드럼을 돌립니다. 현재 층의 유효 감김지름(로프 중심 기준)은 0.32 m이고 로프 장력은 2000 N입니다. 드럼 회전수, 로프 속력, 드럼 토크, 모터 축에 필요한 토크를 구하세요.",
      blanks: [
        { kind: "number", label: "드럼 회전수", answer: 58, abs: 0.1, unit: "rpm" },
        { kind: "number", label: "로프 속력", answer: 0.9718, tolerance: 0.01, unit: "m/s" },
        { kind: "number", label: "드럼 토크", answer: 320, abs: 0.5, unit: "N·m" },
        { kind: "number", label: "모터 축 토크", answer: 11.85, tolerance: 0.01, unit: "N·m" },
      ],
      explanation: "드럼 회전수 = 1740 ÷ 30 = 58 rpm. 로프 속력 v = πDn ÷ 60 = π × 0.32 × 58 ÷ 60 ≈ 0.972 m/s. 드럼 토크 = F × D ÷ 2 = 2000 × 0.16 = 320 N·m. 출력 토크 = η × i × 입력 토크이므로 모터 축 토크 = 320 ÷ (0.9 × 30) ≈ 11.85 N·m예요. 모터 rpm을 드럼 식에 그대로 넣거나 플랜지 지름을 쓰면 틀려요. 층이 바뀌면 유효지름이 달라져 속력·견인력도 바뀌어요.",
      basis: "official-stage-machinery-2 CORE 1-29 v=πDeff n/60, T=F Deff/2, 모터rpm→드럼rpm / 1-22 n출력=n입력/i, T출력=η i T입력",
    },
    {
      id: "sm2-08", area: "하중·구동 계산", points: 3, showWork: true,
      prompt: "길이 6 m 장치봉을 양 끝 두 점으로 지지하는 모델로 하중을 검토합니다. 봉 전체에 80 N/m가 고르게 걸리고, 왼쪽 끝에서 1.5 m에 900 N, 4.5 m에 600 N 장치가 달립니다. 총하중과 왼쪽·오른쪽 반력을 구하세요.",
      blanks: [
        { kind: "number", label: "총하중", answer: 1980, abs: 1, unit: "N" },
        { kind: "number", label: "왼쪽 반력", answer: 1065, abs: 1, unit: "N" },
        { kind: "number", label: "오른쪽 반력", answer: 915, abs: 1, unit: "N" },
      ],
      explanation: "분포하중 합력 80 × 6 = 480 N이 3 m에 작용해요. 총하중 480 + 900 + 600 = 1980 N. 왼쪽 기준 모멘트: R오른쪽 × 6 = 480 × 3 + 900 × 1.5 + 600 × 4.5 = 5490 → R오른쪽 = 915 N, R왼쪽 = 1980 − 915 = 1065 N이에요. 실제 여러 리프트라인으로 매단 연속 배튼은 강성·줄 길이에 따라 분담이 달라서, 두 지점 모델이나 줄 수로 나눈 값을 그대로 줄별 하중으로 쓰지 않아요.",
      basis: "official-stage-machinery-2 CORE 1-31 두 정적 지지 반력 ΣF=0·ΣM=0 예제(4 m, 150 N/m, 800 N@1.5 m→800/600 N), 다중 지지 등분 금지",
    },
    {
      id: "sm2-09", area: "하중·구동 계산", points: 4, showWork: true,
      prompt: "체결 토크와 축력의 단순 모델 T ≈ K·d·F를 씁니다. 공칭지름 16 mm 볼트에 축력 20 kN을 주려면, 주어진 K = 0.20일 때 필요한 체결 토크는? 윤활 상태가 달라 K = 0.15가 되면? 또 토크렌치 사용으로 옳은 것을 모두 고르세요.",
      blanks: [
        { kind: "number", label: "K = 0.20 토크", answer: 64, abs: 0.1, unit: "N·m" },
        { kind: "number", label: "K = 0.15 토크", answer: 48, abs: 0.1, unit: "N·m" },
        {
          kind: "choice", label: "토크렌치 사용", multi: true,
          options: [
            "설정 토크를 맞추고 손잡이의 정해진 위치를 잡아 렌치와 직각 방향으로 천천히 당긴다",
            "딸깍 신호가 난 뒤에도 더 당겨 확실히 조인다",
            "토크렌치를 볼트를 푸는 공구로 쓰지 않는다",
            "같은 토크로 조이면 윤활·표면 상태와 관계없이 축력이 같다",
            "토크렌치 자체도 정기적으로 교정 상태를 확인한다",
          ],
          answer: [0, 2, 4],
        },
      ],
      explanation: "T = 0.20 × 0.016 × 20 000 = 64 N·m, K = 0.15이면 48 N·m예요. 체결 토크의 상당 부분이 나사면·좌면 마찰에 쓰여서 같은 토크라도 마찰 조건이 바뀌면 축력이 달라져요. 그래서 K는 주어진 조건의 값이고 현장 토크 기준은 제품·체결 조건을 따라요. 클릭형은 신호에서 멈추고, 풀기용으로 쓰지 않으며, 측정 공구라서 교정 상태를 확인해요.",
      basis: "official-stage-machinery-2 CORE 1-17 T≈KdF, 예제(K .20·d .012·F 15000→36 N·m, K .15→27 N·m), 같은 토크 ≠ 같은 축력 / 2026 공지 장비(토크렌치) / 토크렌치 일반 사용 지침(ISO 6789 교정)",
    },
    {
      id: "sm2-10", area: "전기·제어", points: 4,
      prompt: "무대기계 모터의 기동·정지 제어 회로입니다. ① 기동 버튼을 눌렀다 떼어도 MC 코일이 계속 여자되게 하는 접점의 번호, ② 이런 회로의 이름, ③ 과부하로 EOCR이 동작했을 때 일어나는 일을 답하세요.",
      scene: {
        svg: SCENE_LADDER,
        alt: "좌우 세로 모선 사이 첫째 줄에 PB0 정지(①, b접점), PB1 기동(②, a접점), EOCR(④, b접점), MC 코일(⑤)이 직렬로 있고, PB1 아래에 MC a접점(③)이 PB1과 병렬로 연결되어 있다. 둘째 줄에는 MC a접점과 운전등이 있다",
        caption: "장면: 기동·정지 회로",
      },
      blanks: [
        { kind: "choice", label: "① 접점 번호", options: ["①", "②", "③", "④", "⑤"], answer: [2] },
        { kind: "text", label: "② 회로 이름", accept: ["자기유지회로", "자기유지", "자기 유지 회로", "자기유지 회로", "셀프홀딩", "self-holding", "selfholding"] },
        { kind: "choice", label: "③ EOCR 동작 시", options: ["④ 접점이 열려 MC 코일이 소자되고 모터가 멈춘다", "④ 접점이 닫혀 모터가 계속 돈다", "③ 접점이 닫혀 다시 기동한다"], answer: [0] },
      ],
      explanation: "PB1과 병렬인 MC 보조 a접점(③)이 코일이 여자되면 닫혀 PB1을 떼도 전류 길을 유지해요. 이것이 자기유지 회로예요. 정지 버튼 PB0과 EOCR 접점은 b접점(평상시 닫힘)이라 누르거나 과부하로 동작하면 회로가 열려 MC가 떨어지고 자기유지도 풀려요. 다시 기동하려면 원인을 확인하고 EOCR을 복귀한 뒤 기동 버튼을 눌러야 해요. 복귀만으로 자동 재기동되지 않는 구성이 원칙이에요.",
      basis: "이전 공지 장비(전자접촉기·EOCR·배선용 전기부품) / official-stage-machinery-2 CORE 1-42 시퀀스·인터록, 복귀≠재시작 / 1-46 복귀와 재시작 / 일반 시퀀스 제어 지식(자기유지)",
    },
    {
      id: "sm2-11", area: "전기·제어", points: 3, showWork: true,
      prompt: "4극 유도전동기를 인버터 45 Hz로 운전합니다. ① 동기속도와 ② 실제 회전수가 1323 rpm일 때의 슬립(%)을 구하세요. ③ 모터 축의 증분 엔코더가 한 바퀴에 A채널 250주기이고 A/B 4체배로 셀 때 1카운트당 각도는?",
      blanks: [
        { kind: "number", label: "① 동기속도", answer: 1350, abs: 0, unit: "rpm" },
        { kind: "number", label: "② 슬립", answer: 2, abs: 0.05, unit: "%" },
        { kind: "number", label: "③ 각도 분해능", answer: 0.36, abs: 0.005, unit: "°/count" },
      ],
      explanation: "ns = 120 × 45 ÷ 4 = 1350 rpm, s = (1350 − 1323) ÷ 1350 = 0.02 = 2%예요. 인버터 출력 주파수는 동기속도를 정할 뿐 실제 속도는 부하·슬립에 따라 달라요. 엔코더는 250 × 4 = 1000카운트/회전이라 360 ÷ 1000 = 0.36°예요. 분해능이 곱다고 기계 위치 정확도가 같은 것은 아니에요(백래시·변형·원점 설정).",
      basis: "official-stage-machinery-2 CORE 1-39 ns=120f/Np, s=(ns−n)/ns / 1-40 4극 50→40 Hz 1500→1200 rpm / 1-41 500주기×4=2000 count, 0.18°/count, 분해능≠정확도",
    },
    {
      id: "sm2-12", area: "전기·제어", points: 3,
      prompt: "리허설 중 무대기계 이상을 점검합니다. 옳은 판단을 모두 고르세요.",
      blanks: [{
        kind: "choice", label: "옳은 판단", multi: true,
        options: [
          "모터는 도는데 장치가 움직이지 않으면 커플링·키·벨트 같은 전달계 결합 상태를 나누어 확인한다",
          "제어 화면의 위치 표시와 현장 위치가 다르면 표시값을 믿고 정상으로 기록한다",
          "비상정지를 복귀하면 장치가 마지막 큐를 자동으로 이어 가도록 둔다",
          "원인을 찾지 못했어도 다시 움직이면 '정상 완료'로 기록한다",
          "STO가 걸린 상태라도 중력 하중이 걸린 축은 브레이크 등 기계적 유지 상태를 따로 확인한다",
        ],
        answer: [0, 4],
      }],
      explanation: "모터 회전과 장치 이동 사이에는 커플링·키·감속기·벨트 같은 전달계가 있어 증상과 원인을 나누어 확인해요. 표시값과 실제 위치의 불일치는 이상 정보로 기록해요. 복귀는 재시작 명령이 아니고, 원인 확인 없이 '정상 완료'로 적지 않아요. STO는 토크 발생만 막으므로 중력 하중의 유지는 브레이크 등으로 따로 확인해요.",
      basis: "official-stage-machinery-3 CORE 1-36 위치 표시 불일치·이상 기록·복귀≠재시작 / official-stage-machinery-2 CORE 1-46 STO와 하중 유지 구별 · 1-18 키·커플링 / official-stage-machinery-1 CORE 1-55 '모터가 회전하지만 장치 위치가 바뀌지 않으면 전달계·결합 상태'",
    },
    {
      id: "sm2-13", area: "전기·제어", points: 3, showWork: true,
      prompt: "0.25 m/s로 내려오던 장치봉에 정지 신호를 주었습니다. 반응 지연 0.2초 동안은 같은 속력으로 움직이고, 이후 0.5초 동안 일정하게 감속해 멈춘다고 가정합니다. 반응 중 이동거리와 전체 정지거리를 구하세요.",
      blanks: [
        { kind: "number", label: "반응 중 이동", answer: 0.05, abs: 0.002, unit: "m" },
        { kind: "number", label: "전체 정지거리", answer: 0.1125, abs: 0.002, unit: "m" },
      ],
      explanation: "반응 중 0.25 × 0.2 = 0.05 m, 감속 중에는 평균 속력 0.125 m/s × 0.5 s = 0.0625 m라서 합계 0.1125 m(약 113 mm)예요. 이 값은 이상 모델이라 실제 정지거리나 법정 이격거리로 쓰지 않아요. 실제 장치는 제동 상태·하중·탄성에 따라 달라지므로 시운전에서 확인한 값을 기준으로 해요.",
      basis: "official-stage-machinery-2 CORE 1-46 반응·제동 모델 예제(0.2 m/s, 0.15 s→0.030 m, 0.4 s 감속→0.040 m, 계 0.070 m), 학습값을 법정 이격거리로 쓰지 않음",
    },
    {
      id: "sm2-14", area: "전기·제어", points: 3, showWork: true,
      prompt: "모터 회로의 보호 기기를 점검합니다. 각 상황에 주로 대응하는 기기를 고르세요. 또 같은 순간에 들어가는 전류가 10.000 A, 돌아오는 전류가 9.970 A라면 두 전류의 차이는 몇 mA인가요?",
      blanks: [
        { kind: "choice", label: "장치가 걸려 모터 정격보다 큰 전류가 계속 흐름", options: PROTECT, answer: [0] },
        { kind: "choice", label: "케이블 피복이 손상되어 선간 단락", options: PROTECT, answer: [1] },
        { kind: "choice", label: "외함 쪽으로 전류가 새어 왕복 전류에 차이가 생김", options: PROTECT, answer: [2] },
        { kind: "number", label: "전류 차이", answer: 30, abs: 0.5, unit: "mA" },
      ],
      explanation: "모터 과부하는 모터 정격에 맞춰 설정한 EOCR이 검출해 접촉기를 떨어뜨려요. 선간 단락처럼 큰 고장 전류는 배선용 차단기가 차단해요(정격전류 A와 차단능력 kA는 다른 값이에요). 왕복 전류의 불균형(잔류전류)은 누전차단기가 검출해요. 10.000 − 9.970 = 0.030 A = 30 mA예요. 실제 동작 여부는 기기의 감도·시간 조건으로 판단하고, 이 예제로 감도 기준을 정하지 않아요.",
      basis: "official-stage-machinery-2 CORE 1-45 과부하·단락 구별, 정격전류·차단능력, 잔류전류 검출(5.000/4.985 A→15 mA 예제) / 이전 공지 장비 EOCR / 일반 전기 지식",
    },
    {
      id: "sm2-15", area: "하중·구동 계산", points: 3, showWork: true,
      prompt: "반지름 6 m 회전무대가 2 rpm으로 돕니다. ① 가장자리의 원주 속력과 ② 90° 회전에 걸리는 시간(가감속 제외)을 구하세요. ③ 리프트가 2.4 m를 8초에 올라갔다면 평균 속력은?",
      blanks: [
        { kind: "number", label: "① 원주 속력", answer: 1.2566, tolerance: 0.01, unit: "m/s" },
        { kind: "number", label: "② 90° 시간", answer: 7.5, abs: 0.05, unit: "s" },
        { kind: "number", label: "③ 리프트 평균 속력", answer: 0.3, abs: 0.005, unit: "m/s" },
      ],
      explanation: "v = 2πrn ÷ 60 = 2π × 6 × 2 ÷ 60 ≈ 1.257 m/s예요. 90°는 1/4바퀴라서 0.25 ÷ 2 rpm = 0.125분 = 7.5초예요. 리프트 평균 속력 2.4 ÷ 8 = 0.3 m/s(가감속 포함 평균)예요. 같은 회전수라도 반지름이 클수록 선속도가 커지니, 가장자리의 출연자·장치 동선을 기준으로 속도를 검토해요.",
      basis: "official-stage-machinery-3 CORE 1-27 예제(반지름 2 m, 3 rpm→0.6283 m/s, 90° 5초; 리프트 3 m/6 s→0.5 m/s) / official-stage-machinery-2 CORE 1-14·1-47 회전·승강",
    },
    {
      id: "sm2-16", area: "리깅·로프", points: 3, showWork: true,
      prompt: "와이어로프 구조를 확인합니다. ① 외층 스트랜드 8개, 각 스트랜드 19소선인 구체 구성에서 외층 소선 수(심 제외), ② 시브 지름 D = 400 mm, 로프 지름 d = 10 mm일 때 D/d를 구하고, ③ 옳은 설명을 모두 고르세요.",
      blanks: [
        { kind: "number", label: "① 외층 소선 수", answer: 152, abs: 0, unit: "개" },
        { kind: "number", label: "② D/d", answer: 40, abs: 0.01, unit: "" },
        {
          kind: "choice", label: "③ 옳은 것", multi: true,
          options: [
            "보통꼬임은 소선과 스트랜드의 꼬임 방향이 반대다",
            "6×19계열이라는 계열명만으로 모든 구성의 소선 수가 정확히 19개라고 확정한다",
            "IWRC는 독립 와이어로프심이다",
            "로프 외경 원의 면적을 금속의 실제 하중 단면으로 본다",
            "예제의 D/d 값을 허용 최소비의 판정값으로 쓴다",
          ],
          answer: [0, 2],
        },
      ],
      explanation: "외층 소선 = 8 × 19 = 152개이고 심 안의 소선은 따로예요. D/d = 400 ÷ 10 = 40은 학습용 비 계산일 뿐 허용 최소비가 아니에요. 보통꼬임은 소선·스트랜드 꼬임이 반대, 랭꼬임은 같은 방향이며 로프 전체의 오른꼬임·왼꼬임과는 다른 기준이에요. 계열명과 구체 구성을 구별하고, 외경 원면적이나 소선 개수로 파단강도를 정하지 않아요.",
      basis: "official-stage-machinery-2 CORE 1-25 소선·스트랜드·심, IWRC, 보통/랭꼬임, 계열≠구체 구성, D/d 예제(320/8→40, 허용비 아님), 외층6×36→216",
    },
    {
      id: "sm2-17", area: "리깅·로프", points: 3, showWork: true,
      prompt: "이동 블록을 포함한 총하중 2400 N을 줄 6가닥이 수직으로 지지하는 도르래 장치입니다. ① 이상 장력, ② 하중을 0.3 m 올릴 때 견인줄 이동거리, ③ 효율 0.8을 둔 정속 견인력을 구하고, ④ n에 넣는 수를 고르세요.",
      blanks: [
        { kind: "number", label: "① 이상 장력", answer: 400, abs: 0.5, unit: "N" },
        { kind: "number", label: "② 견인줄 이동", answer: 1.8, abs: 0.01, unit: "m" },
        { kind: "number", label: "③ 효율 0.8 견인력", answer: 500, abs: 0.5, unit: "N" },
        { kind: "choice", label: "④ n은", options: ["도르래 개수", "움직이는 총하중을 수직으로 지지하는 줄 수", "고정 도르래 개수"], answer: [1] },
      ],
      explanation: "nT = W에서 T = 2400 ÷ 6 = 400 N이에요. 힘이 1/6로 줄어든 대신 견인 거리는 6배라 0.3 × 6 = 1.8 m예요. 효율을 넣은 정속 모델은 F = W ÷ (nη) = 2400 ÷ 4.8 = 500 N이에요. 경사진 줄은 수직 성분을 따로 합해야 하므로 nT = W를 그대로 쓰지 않고, 실제 마찰·가속은 장력 분포를 바꿀 수 있어요.",
      basis: "official-stage-machinery-2 CORE 1-28 nT=W, 견인거리=n×하중거리, F=W/(nη), 예제(1200 N 4줄→300 N, 0.5 m→2 m, η .8→375 N)",
    },
    {
      id: "sm2-18", area: "리깅·로프", points: 3, showWork: true,
      prompt: "① 배튼에 단 장치의 하중이 구조까지 전달되는 순서를 기호로 쓰세요. (A 블록·지지, B 배튼, C 구조, D 장치, E 리프트라인) ② 한 블록을 당기는 두 줄 힘이 각각 500 N이고 두 줄이 서로 직교할 때 블록이 받는 합력, ③ 두 줄이 평행하고 같은 방향일 때의 합력을 구하세요(블록 자중 제외).",
      blanks: [
        { kind: "text", label: "① 하중 경로", accept: ["DBEAC", "D→B→E→A→C", "D-B-E-A-C"] },
        { kind: "number", label: "② 직교 합력", answer: 707.1, tolerance: 0.005, unit: "N" },
        { kind: "number", label: "③ 평행 합력", answer: 1000, abs: 1, unit: "N" },
      ],
      explanation: "하중 경로는 장치 → 배튼 → 리프트라인 → 블록·지지 → 구조예요. 블록이 받는 힘은 줄 힘의 벡터합이라 직교하면 √(500² + 500²) ≈ 707.1 N, 평행·같은 방향이면 1000 N이에요. 장력이 같아도 줄 방향에 따라 지지 힘이 달라요. 하중 경로 그림은 연결 개념이며 블록·지지·구조의 정격과 다중 지지의 분담은 따로 확인해요.",
      basis: "official-stage-machinery-2 CORE 1-31 하중 경로(장치→배튼→리프트라인→블록·지지→구조), 블록은 줄힘 벡터합 / 1-28 예제(300 N 평행→600 N, 직교→424.26 N)",
    },
    {
      id: "sm2-19", area: "하중·구동 계산", points: 3, showWork: true,
      prompt: "수평면 위 15 kg 장치(추가 수직힘 없음, g = 9.81)입니다. μs = 0.3, μk = 0.2일 때 ① 최대 정지마찰, ② 수평으로 25 N을 당기는데 정지해 있을 때 마찰력, ③ 미끄러지는 중 운동마찰을 구하고, ④ 수평 50 N으로 당기면 어떻게 되는지 고르세요.",
      blanks: [
        { kind: "number", label: "① 최대 정지마찰", answer: 44.15, tolerance: 0.005, unit: "N" },
        { kind: "number", label: "② 25 N일 때 마찰", answer: 25, abs: 0.05, unit: "N" },
        { kind: "number", label: "③ 운동마찰", answer: 29.43, tolerance: 0.005, unit: "N" },
        { kind: "choice", label: "④ 50 N으로 당기면", options: ["정지를 유지한다", "필요한 마찰이 최대 정지마찰을 넘어 정지할 수 없다"], answer: [1] },
      ],
      explanation: "N = mg = 147.15 N, 최대 정지마찰 = 0.3 × 147.15 ≈ 44.15 N이에요. 25 N은 그보다 작아 정지하며 마찰은 필요한 만큼인 25 N이에요. 50 N은 44.15 N을 넘으므로 정지 평형이 불가능하고, 미끄러진 뒤에는 μkN = 29.43 N을 써요. 수직항력은 늘 mg가 아니라 접촉면 법선의 반력이라 추가 힘·경사를 반영해요.",
      basis: "official-stage-machinery-2 CORE 1-7 |fs|≤μsN, fk≈μkN, 정지 가능 여부 비교, 예제(10 kg→98.1 N, μs .3→29.43 N, 20 N 정지·40 N 불가, μk .2→19.62 N)",
    },
    {
      id: "sm2-20", area: "하중·구동 계산", points: 4, showWork: true,
      prompt: "폭 b = 30 mm, 높이 h = 60 mm 직사각형 단면 부재입니다(h는 굽힘축에 수직, 선형탄성). ① 단면2차모멘트 I, ② 단면계수 Z, ③ 굽힘모멘트 0.45 kN·m일 때 최대 굽힘응력, ④ 이 단면의 단순보(L = 1500 mm, E = 200 000 MPa) 중앙에 600 N이 걸릴 때 중앙 최대 처짐을 구하세요(자중 제외).",
      blanks: [
        { kind: "number", label: "① I", answer: 540000, tolerance: 0.005, unit: "mm⁴" },
        { kind: "number", label: "② Z", answer: 18000, tolerance: 0.005, unit: "mm³" },
        { kind: "number", label: "③ 최대 응력", answer: 25, abs: 0.05, unit: "MPa" },
        { kind: "number", label: "④ 중앙 처짐", answer: 0.391, abs: 0.002, unit: "mm" },
      ],
      explanation: "I = bh³ ÷ 12 = 30 × 216 000 ÷ 12 = 540 000 mm⁴, Z = bh² ÷ 6 = 18 000 mm³예요. M = 450 000 N·mm이라 σ = M ÷ Z = 25 MPa예요. 처짐 δ = PL³ ÷ (48EI) = 600 × 1500³ ÷ (48 × 200 000 × 540 000) ≈ 0.391 mm예요. 응력과 처짐은 다른 검토 항목이고, 처짐 공식은 지지·하중 배치마다 달라요(외팔보 자유단은 PL³/3EI). 계산값을 허용치로 쓰지 않아요.",
      basis: "official-stage-machinery-2 CORE 1-9 I=bh³/12, Z=bh²/6, σ=M/Z, δ=PL³/(48EI), 예제(40×80→I 1,706,666.67·Z 42,666.67, 1.2 kN·m→28.125 MPa, 0.2 mm)",
    },
    {
      id: "sm2-21", area: "하중·구동 계산", points: 3, showWork: true,
      prompt: "① 400 N의 힘이 같은 방향 속도 0.45 m/s로 움직이는 순간의 기계 출력, ② 그 유효출력에서 전달 효율이 0.75일 때 입력과 손실, ③ 같은 축의 토크 12 N·m, 회전수 150 rpm일 때 회전 출력을 구하세요.",
      blanks: [
        { kind: "number", label: "① 기계 출력", answer: 180, abs: 0.5, unit: "W" },
        { kind: "number", label: "② 입력", answer: 240, abs: 0.5, unit: "W" },
        { kind: "number", label: "② 손실", answer: 60, abs: 0.5, unit: "W" },
        { kind: "number", label: "③ 회전 출력", answer: 188.5, tolerance: 0.005, unit: "W" },
      ],
      explanation: "P = Fv = 400 × 0.45 = 180 W예요. 입력은 효율로 나눠 180 ÷ 0.75 = 240 W, 손실은 240 − 180 = 60 W예요. 회전 출력은 P = 2πnT ÷ 60 = 2π × 150 × 12 ÷ 60 ≈ 188.5 W예요. J는 에너지, W는 시간당 에너지이고, 이 정속 예제로 모터·제동장치 선정을 끝내지 않아요.",
      basis: "official-stage-machinery-2 CORE 1-15 P=F·v, Pin=Pout/η, P=2πnT/60, 예제(500 N·0.3 m/s→150 W, η .75→200 W·손실 50 W, 10 N·m 120 rpm→125.66 W)",
    },
    {
      id: "sm2-22", area: "하중·구동 계산", points: 3, showWork: true,
      prompt: "① 마찰벨트 유효지름 120 mm(입력)과 300 mm(출력), 입력 900 rpm일 때 출력 회전수(무미끄럼), ② 피치 12.7 mm 체인에서 입력 스프로킷 16잇수가 450 rpm일 때 평균 체인속력, ③ 출력 스프로킷이 48잇수일 때 출력 회전수를 구하세요.",
      blanks: [
        { kind: "number", label: "① 벨트 출력", answer: 360, abs: 0.5, unit: "rpm" },
        { kind: "number", label: "② 체인속력", answer: 1.524, tolerance: 0.005, unit: "m/s" },
        { kind: "number", label: "③ 체인 출력", answer: 150, abs: 0.5, unit: "rpm" },
      ],
      explanation: "무미끄럼 벨트는 n1D1 = n2D2라 900 × 120 ÷ 300 = 360 rpm이에요. 체인 평균 속력 v = pzn ÷ 60 = 0.0127 × 16 × 450 ÷ 60 = 1.524 m/s로, 피치를 m로 바꾸고 60초 환산을 함께 해요. 체인 속도비는 잇수비라 450 × 16 ÷ 48 = 150 rpm이에요. 평균 속력은 다각운동에 따른 순간 속력과 같지 않고, 잇수만으로 허용 하중을 정하지 않아요.",
      basis: "official-stage-machinery-2 CORE 1-21 n1D1=n2D2, n1z1=n2z2, v=pzn/60, 예제(100/250 mm 750→300 rpm, 12.7 mm·20치·300 rpm→1.27 m/s, 60치→100 rpm)",
    },
    {
      id: "sm2-23", area: "하중·구동 계산", points: 4, showWork: true,
      prompt: "회전부 질량관성 0.5 kg·m²가 12 rad/s로 돌다가 3초 동안 일정하게 감속해 멈춥니다(다른 토크·중력 에너지 없음). ① 회전 운동에너지, ② 제동토크 크기, ③ 정지까지 회전각(rad)을 구하세요. ④ 별도로 μ = 0.3, 각 면 법선력 800 N, 유효반지름 0.1 m, 마찰면 2개인 단순 마찰 토크를 구하세요.",
      blanks: [
        { kind: "number", label: "① 운동에너지", answer: 36, abs: 0.1, unit: "J" },
        { kind: "number", label: "② 제동토크", answer: 2, abs: 0.01, unit: "N·m" },
        { kind: "number", label: "③ 회전각", answer: 18, abs: 0.05, unit: "rad" },
        { kind: "number", label: "④ 마찰 토크", answer: 48, abs: 0.1, unit: "N·m" },
      ],
      explanation: "Ek = Jω² ÷ 2 = 0.5 × 144 ÷ 2 = 36 J예요. 각가속도 12 ÷ 3 = 4 rad/s², 토크 = Jα = 2 N·m예요. 회전각 = 평균 각속도 × 시간 = 6 × 3 = 18 rad이고, 평균 토크 = 일 ÷ 각 = 36 ÷ 18 = 2 N·m로 맞아요. 마찰 토크 T = μNr z = 0.3 × 800 × 0.1 × 2 = 48 N·m예요. 질량관성(kg·m²)과 단면 형상량(mm⁴)을 섞지 않고, 정지 유지와 동적 제동은 다른 조건이에요.",
      basis: "official-stage-machinery-2 CORE 1-23 Ek=Jω²/2, T평균=제동일/θ, T=μNr z, 예제(J .4·ω 10→20 J, 2초→2 N·m, 10 rad, μ .25·1000 N·.08 m·2면→40 N·m)",
    },
    {
      id: "sm2-24", area: "하중·구동 계산", points: 4, showWork: true,
      prompt: "① 밀도 1000 kg/m³ 정지 유체에서 깊이 차 3 m의 정수압 차(g = 9.81, kPa), ② 게이지압 400 kPa, 기준 대기압 100 kPa일 때 절대압, ③ 같은 높이의 이상 피스톤 A1 = 0.0004 m², A2 = 0.002 m², F1 = 150 N일 때 F2, ④ 작은 쪽이 0.15 m 움직일 때 큰 쪽 이동거리를 구하세요.",
      blanks: [
        { kind: "number", label: "① 정수압 차", answer: 29.43, tolerance: 0.005, unit: "kPa" },
        { kind: "number", label: "② 절대압", answer: 500, abs: 0.5, unit: "kPa" },
        { kind: "number", label: "③ F2", answer: 750, abs: 0.5, unit: "N" },
        { kind: "number", label: "④ 큰 쪽 이동", answer: 0.03, abs: 0.0005, unit: "m" },
      ],
      explanation: "Δp = ρgh = 1000 × 9.81 × 3 = 29 430 Pa = 29.43 kPa예요. 절대압 = 400 + 100 = 500 kPa(기준압은 문제의 가정값)예요. 같은 압력 p = 150 ÷ 0.0004 = 0.375 MPa라 F2 = pA2 = 750 N이고, 체적이 같아 0.0004 × 0.15 = 0.002 × s2 → 0.03 m예요. 힘이 커진 만큼 이동이 줄어 일은 같아요. 실제 유압에는 마찰·누설·배관 손실이 있어 이상 힘비를 사용하중으로 쓰지 않아요.",
      basis: "official-stage-machinery-2 CORE 1-33 Δp=ρgh, p절대=p게이지+p기준, F2/F1=A2/A1, A1s1=A2s2, 예제(2 m→19.62 kPa, 500+100 kPa, .0002/.001 m² 100→500 N, .10→.02 m)",
    },
    {
      id: "sm2-25", area: "하중·구동 계산", points: 3, showWork: true,
      prompt: "유압 펌프·밸브입니다. ① 배제용적 10 cm³/rev, 1200 rpm의 이론 유량, ② 체적효율 0.92일 때 실제 유량 모델, ③ 스로틀 전후 압력차 2 MPa, 유량 6 L/min일 때 손실 동력을 구하고, ④ 4/3 방향밸브의 뜻을 고르세요.",
      blanks: [
        { kind: "number", label: "① 이론 유량", answer: 12, abs: 0.05, unit: "L/min" },
        { kind: "number", label: "② 실제 유량", answer: 11.04, abs: 0.05, unit: "L/min" },
        { kind: "number", label: "③ 손실 동력", answer: 200, abs: 0.5, unit: "W" },
        { kind: "choice", label: "④ 4/3", options: ["포트 4개·위치 3개", "위치 4개·포트 3개", "압력 4 MPa·유량 3 L/min"], answer: [0] },
      ],
      explanation: "Q = Vg × n = 10 × 1200 = 12 000 cm³/min = 12 L/min, 체적효율을 곱하면 11.04 L/min이에요. 손실 P = Δp × Q = 2 × 10⁶ Pa × (6 ÷ 60 000) m³/s = 200 W예요. 4/3은 포트 4개·위치 3개라는 뜻일 뿐 중립에서 어느 통로가 열리는지는 실제 기호로 읽어요. 릴리프는 압력 제한 기능이지 하중 위치 유지 기능이 아니에요.",
      basis: "official-stage-machinery-2 CORE 1-35 Q=Vg n, Q실제≈ηv Vg n, P손실=ΔpQ, 4/3=포트/위치, 예제(8 cm³ 1000 rpm→8 L/min, .9→7.2, 1.5 MPa·4 L/min→100 W)",
    },
    {
      id: "sm2-26", area: "전기·제어", points: 3, showWork: true,
      prompt: "① 직류 24 V를 옴성 8 Ω 저항에 걸 때 전류와 ② 전력, ③ 4 Ω과 12 Ω을 병렬로 연결한 합성저항, ④ 정현파 230 Vrms의 최대전압을 구하세요.",
      blanks: [
        { kind: "number", label: "① 전류", answer: 3, abs: 0.01, unit: "A" },
        { kind: "number", label: "② 전력", answer: 72, abs: 0.1, unit: "W" },
        { kind: "number", label: "③ 병렬 합성저항", answer: 3, abs: 0.01, unit: "Ω" },
        { kind: "number", label: "④ 최대전압", answer: 325.27, tolerance: 0.005, unit: "V" },
      ],
      explanation: "I = 24 ÷ 8 = 3 A, P = VI = 72 W예요. 병렬은 역수합이라 1/R = 1/4 + 1/12 = 4/12 → R = 3 Ω이에요(직렬이면 16 Ω). 정현파 Vmax = √2 × 230 ≈ 325.3 V, 최대-최소 폭은 그 두 배예요. √2 관계는 정현파 조건이라 왜곡 파형 전체에 그대로 쓰지 않고, 이상 L은 전류가 늦고 C는 빨라요.",
      basis: "official-stage-machinery-2 CORE 1-37 V=IR, P=VI, 직렬 합·병렬 역수합, Vmax=√2Vrms, 예제(24 V·12 Ω→2 A·48 W, 6·12 Ω 병렬→4 Ω, 220 Vrms→311.13 V)",
    },
    {
      id: "sm2-27", area: "전기·제어", points: 4, showWork: true,
      prompt: "평형 정현파 삼상에서 선간전압 380 V, 선전류 12 A, cosφ = 0.8입니다. ① 피상전력, ② 유효전력, ③ 무효전력을 구하고, ④ Y 결선일 때 상전압, ⑤ 같은 선값의 별도 Δ 상태일 때 상전류를 구하세요.",
      blanks: [
        { kind: "number", label: "① 피상전력", answer: 7898.15, tolerance: 0.005, unit: "VA" },
        { kind: "number", label: "② 유효전력", answer: 6318.52, tolerance: 0.005, unit: "W" },
        { kind: "number", label: "③ 무효전력", answer: 4738.89, tolerance: 0.005, unit: "var" },
        { kind: "number", label: "④ Y 상전압", answer: 219.39, tolerance: 0.005, unit: "V" },
        { kind: "number", label: "⑤ Δ 상전류", answer: 6.928, tolerance: 0.005, unit: "A" },
      ],
      explanation: "S = √3 × 380 × 12 ≈ 7898 VA, P = S cosφ ≈ 6319 W, sinφ = 0.6이라 Q ≈ 4739 var예요. Y는 VL = √3 V상이라 V상 ≈ 219.4 V(전류는 같음), Δ는 IL = √3 I상이라 I상 ≈ 6.93 A(전압은 같음)예요. W·VA·var 단위를 구별하고, 역률을 효율 대신 곱하지 않아요. 표의 Y·Δ 비교는 실제 권선 결선 변경 작업이 아니에요.",
      basis: "official-stage-machinery-2 CORE 1-38 S=√3VLIL, P=S cosφ, Q=S sinφ, Y·Δ 선/상 관계, 예제(380 V·8 A·.75→5265.43 VA·3949.08 W·3482.76 var, Y 219.39 V, Δ 4.619 A)",
    },
    {
      id: "sm2-28", area: "전기·제어", points: 3, showWork: true,
      prompt: "위치 피드백 학습 모델(이상 병렬 PID, e = r − y)입니다. ① 목표 250 mm, 측정 246 mm일 때 오차, ② 같은 시점 e = 2 mm, 누적 6 mm·s, 변화율 −0.4 mm/s이고 Kp = 2 %/mm, Ki = 0.5 %/(mm·s), Kd = 1 %·s/mm일 때 P·I·D 합, ③ 0 → 120 mm 목표 변화에 응답 최고 126 mm일 때 오버슈트를 구하세요.",
      blanks: [
        { kind: "number", label: "① 오차", answer: 4, abs: 0.01, unit: "mm" },
        { kind: "number", label: "② PID 합", answer: 6.6, abs: 0.05, unit: "%" },
        { kind: "number", label: "③ 오버슈트", answer: 5, abs: 0.05, unit: "%" },
      ],
      explanation: "e = 250 − 246 = +4 mm예요. P = 2 × 2 = 4%, I = 0.5 × 6 = 3%, D = 1 × (−0.4) = −0.4%, 합 6.6%예요. 오버슈트 = (126 − 120) ÷ 120 = 5%예요. P는 현재, I는 누적, D는 변화율을 보고 계수 단위가 서로 달라요. 출력이 포화되면 명령만 커지고 실제 동작은 따라가지 않을 수 있으며, 학습 계수는 장치의 튜닝값이 아니에요.",
      basis: "official-stage-machinery-2 CORE 1-43 e=r−y, u=Kp e+Ki∫e+Kd de/dt, 예제(100/98 mm→+2, 1.5 mm·4·−.2→3/2/−.2%=4.8%, 80→84 mm 5%), 포화",
    },
    {
      id: "sm2-29", area: "전기·제어", points: 3, showWork: true,
      prompt: "통신과 운전 큐입니다. ① 갱신 50 Hz의 주기, ② 같은 시각 기준에서 송신 12 ms·도착 17 ms일 때 도착 지연, ③ 일정 속력 0.25 m/s인 축의 시각 차 6 ms에 해당하는 이상 이동 차(mm), ④ 축 A는 3 m를 0.3 m/s, 축 B는 2 m를 0.4 m/s로 동시에 출발할 때 둘 다 끝나는 시점(가감속 제외)을 구하세요.",
      blanks: [
        { kind: "number", label: "① 주기", answer: 20, abs: 0.05, unit: "ms" },
        { kind: "number", label: "② 도착 지연", answer: 5, abs: 0.05, unit: "ms" },
        { kind: "number", label: "③ 이동 차", answer: 1.5, abs: 0.01, unit: "mm" },
        { kind: "number", label: "④ 종료 시점", answer: 10, abs: 0.05, unit: "s" },
      ],
      explanation: "주기 = 1 ÷ 50 Hz = 20 ms, 지연 = 17 − 12 = 5 ms예요. 0.25 m/s × 0.006 s = 0.0015 m = 1.5 mm예요. A는 3 ÷ 0.3 = 10 s, B는 2 ÷ 0.4 = 5 s라 둘 다 끝나는 시점은 10 s예요. 갱신·지연·지터는 다른 시간량이고, 같은 시각에 명령을 보내도 같은 운동이 보장되지 않아요. 준비·명령·실제 완료는 따로 확인해요.",
      basis: "official-stage-machinery-2 CORE 1-44 갱신 100 Hz→10 ms, 송신 10·도착 14→4 ms, .3 m/s·4 ms→1.2 mm, 2 m/.25·1.5 m/.3→8/5 s 종료 8 s, 준비·명령·완료 구별",
    },
    {
      id: "sm2-30", area: "전기·제어", points: 3, showWork: true,
      prompt: "시운전 기록입니다(같은 좌표 기준, 예제 판정 허용치 없음). ① 목표 800 mm에 관측 804 mm일 때 오차와 ② 목표 대비 %, ③ 반복 관측 803·805·802 mm의 최대-최소 범위를 구하고, ④ 옳은 설명을 고르세요.",
      blanks: [
        { kind: "number", label: "① 오차", answer: 4, abs: 0.01, unit: "mm" },
        { kind: "number", label: "② 목표 대비", answer: 0.5, abs: 0.01, unit: "%" },
        { kind: "number", label: "③ 반복 범위", answer: 3, abs: 0.01, unit: "mm" },
        {
          kind: "choice", label: "④ 옳은 것",
          options: ["반복 범위가 작으면 기준 오차도 반드시 작다", "공통 목표 위치를 바꾸면 그 목표를 참조하는 큐와 계통에 영향이 갈 수 있어 다시 확인한다", "경보 이름 하나로 원인을 확정한다"],
          answer: [1],
        },
      ],
      explanation: "오차 = 804 − 800 = +4 mm, 4 ÷ 800 = 0.5%예요. 반복 범위 = 805 − 802 = 3 mm예요. 정확도(기준 오차)와 반복성은 다른 지표라 반복 범위가 작아도 일정한 기준 오차가 있을 수 있어요. 공통 목표·기준 좌표 변경은 관련 큐에 영향을 주므로 범위를 기록하고 재확인해요. 학습 오차값은 실제 합격 허용치가 아니에요.",
      basis: "official-stage-machinery-2 CORE 1-48 목표500·관측503→+3 mm·+.6%, 502/503/501→범위 2 mm, 공통 목표 변경 영향, 경보≠원인, 오차와 반복성 구별",
    },
  ],
};
