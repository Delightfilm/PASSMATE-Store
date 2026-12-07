/**
 * 컴퓨터활용능력 실기 '계산작업' 연습 문제와 채점.
 *
 * 함수 범위는 사실 검수를 마친 PASSMATE 요약노트 원고(passmate-store-pdf/_production/jobs) 기준이다.
 * - 2급(c2/draft/CORE.md): 1-22 셀 참조·수식, 1-25 날짜·문자열 함수, 1-26 논리·수학 함수와 조건 집계,
 *   1-27 찾기·참조 함수, 1-28 통계 함수, 1-29 데이터베이스 함수
 * - 1급(c1/draft/CORE.md): 위 공통 단원 1-22·1-25~1-29에 더해
 *   1-33 날짜·문자·참조·정보 함수의 확장(CONCAT·REPT·TEXT·VALUE), 1-34 행렬·수학 함수 확장(SUMPRODUCT)
 * 표의 사람·상품·숫자는 모두 연습용으로 지어낸 것이며 공개 기출문제를 옮기지 않았다.
 */
import {
  createSheetEvaluator, dateSerial, fillDown, formulaFunctions, FormulaSyntaxError, isSheetError, lettersToCol, parseAddress,
  type CellFormat, type CellInput, type CellResult, type Sheet, type SheetValue,
} from "./sheet-engine";

export type SheetGrade = "1급" | "2급";
export const SHEET_GRADES: SheetGrade[] = ["2급", "1급"];

/** 원고 함수 단원에 실린 함수 (문제의 요구 함수와 모범 수식은 이 안에서만 쓴다) */
const COMMON_FUNCTIONS = [
  // 1-25 날짜·시간·문자열
  "DATE", "YEAR", "MONTH", "DAY", "DAYS", "WEEKDAY", "LEFT", "RIGHT", "MID", "LEN", "LOWER", "UPPER", "PROPER", "TRIM",
  // 1-26 논리·수학
  "AND", "OR", "NOT", "TRUE", "FALSE", "IF", "IFS", "IFERROR", "ABS", "INT", "TRUNC", "MOD", "ROUND", "ROUNDDOWN", "ROUNDUP", "SUM", "SUMIF", "SUMIFS",
  // 1-27 찾기·참조
  "VLOOKUP", "HLOOKUP", "MATCH", "INDEX", "CHOOSE",
  // 1-28 통계
  "AVERAGE", "AVERAGEIF", "AVERAGEIFS", "COUNT", "COUNTA", "COUNTBLANK", "COUNTIF", "COUNTIFS", "MAX", "MIN", "RANK.EQ", "LARGE", "SMALL",
  // 1-29 데이터베이스
  "DAVERAGE", "DCOUNT", "DCOUNTA", "DMAX", "DMIN", "DSUM",
];
export const MANUSCRIPT_FUNCTIONS: Record<SheetGrade, readonly string[]> = {
  "2급": COMMON_FUNCTIONS,
  // 1-33 CONCAT·REPT·TEXT·VALUE, 1-34 SUMPRODUCT
  "1급": [...COMMON_FUNCTIONS, "CONCAT", "REPT", "TEXT", "VALUE", "SUMPRODUCT"],
};

export interface SheetTask {
  id: string;
  grades: SheetGrade[];
  /** 목록에 보일 짧은 이름 */
  title: string;
  /** 함수 분류 */
  topic: string;
  /** 머리글·자료·참조표를 모두 담은 시트 (정답 칸은 비워 둔다) */
  cells: Sheet;
  /** 열 글자 → 표시 형식 */
  formats?: Record<string, CellFormat>;
  /** 정답 칸: col 열의 from행에 수식을 쓰고 to행까지 채우기 */
  target: { col: string; from: number; to: number };
  /** 시험지 문체의 요구사항 */
  prompt: string;
  /** 반드시 쓸 함수 */
  required: string[];
  /** 모범 수식 (target의 첫 칸 기준) */
  model: string;
  /** 풀이 요령 한두 문장 */
  tip: string;
}

type Row = (CellInput | null)[];
/** origin 셀부터 행 단위로 값을 채운 시트 조각 */
function block(origin: string, rows: Row[]): Sheet {
  const start = parseAddress(origin)!;
  const out: Sheet = {};
  rows.forEach((row, r) => row.forEach((v, c) => {
    if (v === null || v === "") return;
    out[`${colLetter(start.col + c)}${start.row + r}`] = v;
  }));
  return out;
}
const colLetter = (col: number) => String.fromCharCode(64 + col);
const sheet = (...parts: Sheet[]): Sheet => Object.assign({}, ...parts);
const d = (y: number, m: number, day: number) => dateSerial(y, m, day);

export const SHEET_TASKS: SheetTask[] = [
  // ---------------------------------------------------------------- 1·2급 공통
  {
    id: "sumif-dept", grades: ["2급", "1급"], title: "부서별 판매액 합계", topic: "조건 합계",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["사원명", "부서", "직급", "판매액"],
      ["김민준", "영업", "대리", 4250], ["이서연", "기획", "사원", 1830], ["박도윤", "영업", "사원", 3620], ["최지우", "총무", "과장", 980],
      ["정하은", "영업", "과장", 5170], ["강시우", "기획", "대리", 2460], ["조예린", "영업", "사원", 2890], ["윤건우", "총무", "사원", 1210],
      [], [null, null, "영업 합계"],
    ])),
    formats: { D: "comma" },
    target: { col: "D", from: 12, to: 12 },
    prompt: "[표1]에서 부서가 '영업'인 사원의 판매액 합계를 [D12] 셀에 구하시오.\n▶ SUMIF 함수 사용",
    required: ["SUMIF"],
    model: '=SUMIF(B3:B10,"영업",D3:D10)',
    tip: "SUMIF(조건 범위, 조건, 합계 범위) 순서예요. 조건 범위와 합계 범위의 행이 서로 맞아야 해요.",
  },
  {
    id: "countif-score", grades: ["2급", "1급"], title: "실기 80점 이상 인원", topic: "조건 개수",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["수험번호", "성명", "필기", "실기"],
      [26001, "한지민", 85, 72], [26002, "오세훈", 64, 88], [26003, "서유나", 92, 95], [26004, "문태양", 78, 61],
      [26005, "배수아", 76, 80], [26006, "임하준", 55, 90], [26007, "홍채원", 88, 84], [26008, "남도현", 71, 58],
      [], [null, null, "실기 80점 이상"],
    ])),
    target: { col: "D", from: 12, to: 12 },
    prompt: "[표1]에서 실기 점수가 80점 이상인 수험자 수를 [D12] 셀에 구하시오.\n▶ 숫자 뒤에 '명'을 붙이시오 (표시 예: 3명)\n▶ COUNTIF 함수와 & 연산자 사용",
    required: ["COUNTIF"],
    model: '=COUNTIF(D3:D10,">=80")&"명"',
    tip: "'이상'은 >=, '초과'는 >예요. 비교 연산자가 들어간 조건은 \">=80\"처럼 큰따옴표로 감싸요.",
  },
  {
    id: "if-and-pass", grades: ["2급", "1급"], title: "필기·실기 합격 판정", topic: "논리 함수",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["성명", "부서", "필기", "실기", "결과"],
      ["김도윤", "인사", 72, 65], ["이하린", "재무", 58, 81], ["박서준", "영업", 90, 60], ["최유진", "인사", 66, 59],
      ["정우성", "재무", 81, 93], ["강나래", "영업", 60, 74], ["조민호", "생산", 45, 40], ["윤소희", "생산", 77, 88],
    ])),
    target: { col: "E", from: 3, to: 10 },
    prompt: "[표1]에서 필기와 실기가 모두 60점 이상이면 '합격', 그렇지 않으면 '불합격'을 결과[E3:E10]에 표시하시오.\n▶ IF, AND 함수 사용",
    required: ["IF", "AND"],
    model: '=IF(AND(C3>=60,D3>=60),"합격","불합격")',
    tip: "'모두'는 AND, '하나라도'는 OR예요. 60점이 경계값이므로 >=를 써야 60점이 합격이 돼요.",
  },
  {
    id: "rank-eq", grades: ["2급", "1급"], title: "지점별 합계 순위", topic: "순위",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["지점", "1분기", "2분기", "합계", "순위"],
      ["강남점", 700, 820, 1520], ["서초점", 950, 930, 1880], ["마포점", 610, 730, 1340], ["송파점", 1010, 870, 1880],
      ["노원점", 480, 510, 990], ["분당점", 1100, 1050, 2150], ["일산점", 600, 670, 1270], ["수원점", 805, 800, 1605],
    ])),
    formats: { B: "comma", C: "comma", D: "comma" },
    target: { col: "E", from: 3, to: 10 },
    prompt: "[표1]에서 합계가 큰 지점이 1위가 되도록 순위를 구하여 순위[E3:E10]에 표시하시오.\n▶ 순위 뒤에 '위'를 붙이시오 (표시 예: 1위)\n▶ RANK.EQ 함수와 & 연산자 사용",
    required: ["RANK.EQ"],
    model: '=RANK.EQ(D3,$D$3:$D$10)&"위"',
    tip: "순위를 매길 전체 범위는 채우기 할 때 움직이면 안 되므로 $D$3:$D$10처럼 절대 참조로 고정해요. 세 번째 인수를 생략하면 큰 값이 1위예요.",
  },
  {
    id: "round-average", grades: ["2급", "1급"], title: "네 과목 평균 반올림", topic: "수학·통계",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["성명", "국어", "영어", "수학", "과학", "평균"],
      ["김하늘", 87, 92, 78, 84], ["이준서", 75, 68, 90, 71], ["박지아", 93, 88, 95, 90], ["최현우", 64, 70, 59, 66],
      ["정다은", 82, 79, 85, 88], ["강태민", 58, 73, 61, 69], ["조은비", 90, 94, 87, 93], ["윤재혁", 71, 66, 80, 77],
    ])),
    target: { col: "F", from: 3, to: 10 },
    prompt: "[표1]에서 국어·영어·수학·과학의 평균을 소수 첫째 자리까지 반올림하여 평균[F3:F10]에 구하시오.\n▶ (표시 예: 85.25 → 85.3)\n▶ ROUND, AVERAGE 함수 사용",
    required: ["ROUND", "AVERAGE"],
    model: "=ROUND(AVERAGE(B3:E3),1)",
    tip: "ROUND의 두 번째 인수는 남길 소수 자릿수예요. 1이면 소수 첫째 자리까지, 0이면 정수, -1이면 십의 자리까지 남겨요.",
  },
  {
    id: "vlookup-grade", grades: ["2급", "1급"], title: "점수 구간별 등급", topic: "찾기·참조",
    cells: sheet(
      block("A1", [
        ["[표1]"],
        ["사원명", "부서", "평가점수", "등급"],
        ["김준호", "기획", 82], ["이수빈", "영업", 67], ["박하람", "개발", 91], ["최영재", "영업", 59],
        ["정소율", "기획", 74], ["강민혁", "개발", 80], ["조아라", "영업", 95], ["윤성민", "개발", 70],
      ]),
      block("F1", [["[표2]"], ["점수", "등급"], [0, "D"], [60, "C"], [70, "B"], [80, "A"], [90, "S"]]),
    ),
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표2]를 참조하여 평가점수에 해당하는 등급을 등급[D3:D10]에 표시하시오.\n▶ 점수가 0 이상 60 미만이면 'D', 60 이상 70 미만이면 'C', 70 이상 80 미만이면 'B', 80 이상 90 미만이면 'A', 90 이상이면 'S'\n▶ VLOOKUP 함수 사용",
    required: ["VLOOKUP"],
    model: "=VLOOKUP(C3,$F$3:$G$7,2,TRUE)",
    tip: "구간을 찾을 때는 마지막 인수를 TRUE(또는 생략)로 둬요. 찾는 값보다 크지 않은 가장 큰 기준을 고르므로 [표2]의 첫 열은 오름차순이어야 해요.",
  },
  {
    id: "hlookup-allowance", grades: ["2급", "1급"], title: "직급별 수당 찾기", topic: "찾기·참조",
    cells: sheet(
      block("A1", [
        ["[표1]"],
        ["사원명", "직급", "근무일수", "직급수당"],
        ["한도윤", "대리", 22], ["서지민", "사원", 20], ["오현서", "과장", 21], ["유건호", "주임", 19],
        ["신예나", "사원", 22], ["배준혁", "차장", 18], ["홍다현", "대리", 20], ["임재원", "과장", 21],
      ]),
      block("A12", [["[표2]"], ["직급", "사원", "주임", "대리", "과장", "차장"], ["수당", 100000, 150000, 200000, 300000, 400000]]),
    ),
    formats: { B: "comma", C: "comma", D: "comma", E: "comma", F: "comma" },
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표2]를 참조하여 직급에 해당하는 직급수당을 직급수당[D3:D10]에 구하시오.\n▶ HLOOKUP 함수 사용",
    required: ["HLOOKUP"],
    model: "=HLOOKUP(B3,$B$13:$F$14,2,FALSE)",
    tip: "참조표가 가로로 놓여 있으면 HLOOKUP을 써요. 직급처럼 글자를 정확히 찾을 때는 마지막 인수를 FALSE로 둬요.",
  },
  {
    id: "choose-mid-branch", grades: ["2급", "1급"], title: "사원번호로 근무지 표시", topic: "문자·선택",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["사원번호", "성명", "입사연도", "근무지"],
      ["P2-104", "문하율", 2021], ["P1-237", "백지성", 2019], ["P3-052", "손유리", 2023], ["P1-118", "황도겸", 2020],
      ["P2-260", "안소은", 2024], ["P3-301", "전태오", 2022], ["P1-045", "구나연", 2018], ["P2-199", "남궁별", 2021],
    ])),
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표1]에서 사원번호의 두 번째 글자가 1이면 '서울', 2이면 '부산', 3이면 '대전'을 근무지[D3:D10]에 표시하시오.\n▶ CHOOSE, MID 함수 사용",
    required: ["CHOOSE", "MID"],
    model: '=CHOOSE(MID(A3,2,1),"서울","부산","대전")',
    tip: "MID(문자열, 시작 위치, 글자 수)로 한 글자를 꺼내요. 꺼낸 \"2\"는 문자지만 CHOOSE가 숫자로 바꿔 두 번째 값을 골라요.",
  },
  {
    id: "countifs-team", grades: ["2급", "1급"], title: "팀·수량 두 조건 인원", topic: "조건 개수",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["사원명", "부서", "지역", "판매수량"],
      ["김서진", "영업1팀", "서울", 132], ["이도현", "영업2팀", "부산", 87], ["박지후", "영업1팀", "부산", 145], ["최윤아", "영업2팀", "서울", 98],
      ["정민재", "영업1팀", "서울", 76], ["강하윤", "영업2팀", "서울", 121], ["조성빈", "영업1팀", "대구", 110], ["윤채아", "영업2팀", "부산", 150],
      [], [null, null, "인원"],
    ])),
    target: { col: "D", from: 12, to: 12 },
    prompt: "[표1]에서 부서가 '영업1팀'이고 판매수량이 100 이상인 사원 수를 [D12] 셀에 구하시오.\n▶ COUNTIFS 함수 사용",
    required: ["COUNTIFS"],
    model: '=COUNTIFS(B3:B10,"영업1팀",D3:D10,">=100")',
    tip: "COUNTIFS는 (조건 범위, 조건)을 짝지어 계속 붙여요. 모든 조건을 동시에 만족하는 행만 세요.",
  },
  {
    id: "averageif-wildcard", grades: ["2급", "1급"], title: "'노트북'으로 시작하는 제품 평균", topic: "조건 평균",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["제품명", "분류", "단가", "판매량"],
      ["노트북 A15", "컴퓨터", 1290000, 37], ["노트북 Pro", "컴퓨터", 2150000, 22], ["태블릿 S9", "모바일", 890000, 41], ["노트 패드", "문구", 3500, 120],
      ["무선 마우스", "주변기기", 25000, 85], ["노트북 거치대", "주변기기", 39000, 59], ["키보드 K3", "주변기기", 68000, 64], ["태블릿 펜", "모바일", 99000, 33],
      [], [null, null, "평균 판매량"],
    ])),
    formats: { C: "comma" },
    target: { col: "D", from: 12, to: 12 },
    prompt: "[표1]에서 제품명이 '노트북'으로 시작하는 제품의 판매량 평균을 [D12] 셀에 구하시오.\n▶ 평균은 소수점 이하를 버리고 정수로 표시하시오\n▶ AVERAGEIF, ROUNDDOWN 함수 사용",
    required: ["AVERAGEIF", "ROUNDDOWN"],
    model: '=ROUNDDOWN(AVERAGEIF(A3:A10,"노트북*",D3:D10),0)',
    tip: "*는 글자 여러 개, ?는 글자 하나를 대신해요. '노트*'로 쓰면 '노트 패드'까지 들어가니 '노트북*'으로 좁혀요.",
  },
  {
    id: "weekday-choose", grades: ["2급", "1급"], title: "예약일의 요일", topic: "날짜",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["예약번호", "고객명", "예약일", "요일"],
      ["R-301", "김유찬", d(2026, 3, 2)], ["R-302", "이세아", d(2026, 3, 4)], ["R-303", "박로운", d(2026, 3, 7)], ["R-304", "최은호", d(2026, 3, 8)],
      ["R-305", "정나윤", d(2026, 3, 12)], ["R-306", "강이안", d(2026, 3, 13)], ["R-307", "조하엘", d(2026, 3, 17)], ["R-308", "윤서하", d(2026, 3, 21)],
    ])),
    formats: { C: "date" },
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표1]에서 예약일의 요일을 '월', '화'처럼 요일[D3:D10]에 표시하시오.\n▶ 요일 번호는 월요일이 1이 되도록 구하시오\n▶ CHOOSE, WEEKDAY 함수 사용",
    required: ["CHOOSE", "WEEKDAY"],
    model: '=CHOOSE(WEEKDAY(C3,2),"월","화","수","목","금","토","일")',
    tip: "WEEKDAY의 두 번째 인수가 1(생략)이면 일요일이 1, 2이면 월요일이 1이에요. CHOOSE의 목록 순서를 같은 기준으로 맞춰요.",
  },
  {
    id: "expiry-date", grades: ["2급", "1급"], title: "가입일로 만료일 구하기", topic: "날짜",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["회원명", "등급", "가입일", "만료일"],
      ["서우진", "일반", d(2025, 1, 15)], ["노하연", "골드", d(2025, 3, 1)], ["표지호", "일반", d(2025, 4, 30)], ["류민서", "일반", d(2025, 6, 1)],
      ["염태윤", "골드", d(2025, 7, 19)], ["변수빈", "일반", d(2025, 9, 1)], ["천예준", "골드", d(2025, 11, 11)], ["하지유", "일반", d(2025, 12, 31)],
    ])),
    formats: { C: "date", D: "date" },
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표1]에서 만료일을 가입일로부터 1년 뒤의 전날로 구하여 만료일[D3:D10]에 표시하시오.\n▶ (표시 예: 2025-03-10 가입 → 2026-03-09 만료)\n▶ DATE, YEAR, MONTH, DAY 함수 사용",
    required: ["DATE", "YEAR", "MONTH", "DAY"],
    model: "=DATE(YEAR(C3)+1,MONTH(C3),DAY(C3)-1)",
    tip: "DATE는 일이 0이 되면 앞 달의 마지막 날로 넘겨 줘요. 그래서 3월 1일 가입이면 다음 해 2월 28일이 돼요.",
  },
  {
    id: "dsum-criteria", grades: ["2급", "1급"], title: "조건표로 급여 합계", topic: "데이터베이스 함수",
    cells: sheet(
      block("A1", [
        ["[표1]"],
        ["사원명", "부서", "직급", "근속연수", "급여"],
        ["김서윤", "기획", "과장", 8, 4200], ["이민규", "영업", "대리", 5, 3600], ["박소연", "기획", "사원", 2, 2900], ["최준영", "기획", "대리", 5, 3500],
        ["정유나", "총무", "과장", 11, 4500], ["강동하", "영업", "사원", 1, 2700], ["조하린", "기획", "차장", 14, 5300], ["윤시후", "총무", "대리", 6, 3400],
        [], [null, null, null, "합계"],
      ]),
      block("G1", [["[조건]"], ["부서", "근속연수"], ["기획", ">=5"]]),
    ),
    formats: { E: "comma" },
    target: { col: "E", from: 12, to: 12 },
    prompt: "[조건]을 이용하여 부서가 '기획'이고 근속연수가 5년 이상인 사원의 급여 합계를 [E12] 셀에 구하시오.\n▶ DSUM 함수 사용",
    required: ["DSUM"],
    model: "=DSUM(A2:E10,5,G2:H3)",
    tip: "D 함수는 (머리글을 포함한 표, 집계할 열 번호나 머리글, 머리글을 포함한 조건 범위) 순서예요. 조건이 같은 행에 있으면 AND, 다른 행에 있으면 OR예요.",
  },
  {
    id: "large-small", grades: ["2급", "1급"], title: "두 번째로 높은·낮은 값의 차이", topic: "통계",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["측정소", "지역", "미세먼지"],
      ["중앙로", "가동", 34], ["역전", "나동", 58], ["공원", "다동", 41], ["항만", "라동", 27],
      ["산단", "마동", 63], ["시청", "바동", 49], ["수목원", "사동", 22], ["터미널", "아동", 55],
      [], [null, "차이"],
    ])),
    target: { col: "C", from: 12, to: 12 },
    prompt: "[표1]에서 미세먼지 값 중 두 번째로 높은 값과 두 번째로 낮은 값의 차이를 [C12] 셀에 구하시오.\n▶ LARGE, SMALL 함수 사용",
    required: ["LARGE", "SMALL"],
    model: "=LARGE(C3:C10,2)-SMALL(C3:C10,2)",
    tip: "LARGE(범위, k)는 k번째로 큰 값, SMALL(범위, k)은 k번째로 작은 값이에요. 순위 번호가 아니라 값 자체를 돌려줘요.",
  },
  {
    id: "code-upper", grades: ["2급", "1급"], title: "관리코드 만들기", topic: "문자열",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["분류", "제품명", "입고번호", "관리코드"],
      ["kitchen", "냄비 세트", 20260315], ["bath", "수건 걸이", 20260402], ["living", "협탁", 20260127], ["office", "모니터 받침", 20260530],
      ["garden", "물뿌리개", 20260611], ["kitchen", "도마", 20260708], ["office", "서류함", 20260819], ["bath", "욕실 매트", 20260923],
    ])),
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표1]에서 분류의 앞 두 글자를 대문자로 바꾸고 '-'와 입고번호의 뒤 4자리를 붙여 관리코드[D3:D10]에 표시하시오.\n▶ (표시 예: kitchen, 20260315 → KI-0315)\n▶ UPPER, LEFT, RIGHT 함수와 & 연산자 사용",
    required: ["UPPER", "LEFT", "RIGHT"],
    model: '=UPPER(LEFT(A3,2))&"-"&RIGHT(C3,4)',
    tip: "RIGHT는 숫자도 문자로 바꿔 자르므로 20260315의 뒤 4자리는 \"0315\"처럼 앞의 0이 남아요.",
  },

  // ---------------------------------------------------------------- 1급
  {
    id: "iferror-vlookup", grades: ["1급"], title: "없는 코드는 '코드 확인'", topic: "찾기·오류 처리",
    cells: sheet(
      block("A1", [
        ["[표1]"],
        ["주문번호", "상품코드", "수량", "상품명"],
        ["O-01", "A205", 3], ["O-02", "C120", 1], ["O-03", "A101", 2], ["O-04", "B999", 5],
        ["O-05", "C407", 4], ["O-06", "A205", 1], ["O-07", "D001", 2], ["O-08", "B310", 1],
      ]),
      block("F1", [
        ["[표2]"],
        ["상품코드", "상품명", "단가"],
        ["A101", "무선 이어폰", 59000], ["A205", "보조 배터리", 32000], ["B310", "블루투스 스피커", 74000], ["C120", "스마트 워치", 189000], ["C407", "충전 케이블", 9900],
      ]),
    ),
    formats: { H: "comma" },
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표2]를 참조하여 상품코드에 해당하는 상품명을 상품명[D3:D10]에 표시하시오.\n▶ [표2]에 없는 상품코드는 '코드 확인'으로 표시하시오\n▶ IFERROR, VLOOKUP 함수 사용",
    required: ["IFERROR", "VLOOKUP"],
    model: '=IFERROR(VLOOKUP(B3,$F$3:$H$7,2,FALSE),"코드 확인")',
    tip: "코드처럼 정확히 같은 값을 찾을 때는 FALSE예요. 근사 일치(TRUE)로 두면 없는 코드도 비슷한 다른 상품으로 잘못 찾아요.",
  },
  {
    id: "index-match-2d", grades: ["1급"], title: "지역·무게별 배송비", topic: "찾기·참조",
    cells: sheet(
      block("A1", [
        ["[표1]"],
        ["송장번호", "지역", "무게", "배송비"],
        ["S-101", "수도권", 2.5], ["S-102", "영남", 7], ["S-103", "제주", 12], ["S-104", "충청", 5],
        ["S-105", "수도권", 10], ["S-106", "영남", 0.8], ["S-107", "충청", 9.9], ["S-108", "제주", 4],
      ]),
      block("F1", [
        ["[표2]"],
        ["지역/무게", 0, 5, 10],
        ["수도권", 3000, 4500, 6000], ["충청", 3500, 5000, 6500], ["영남", 4000, 5500, 7500], ["제주", 6000, 8000, 11000],
      ]),
    ),
    formats: { D: "comma", G: "comma", H: "comma", I: "comma" },
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표2]를 참조하여 지역과 무게에 맞는 배송비를 배송비[D3:D10]에 구하시오.\n▶ 무게는 0 이상 5 미만, 5 이상 10 미만, 10 이상의 세 구간으로 적용하시오\n▶ INDEX, MATCH 함수 사용",
    required: ["INDEX", "MATCH"],
    model: "=INDEX($G$3:$I$6,MATCH(B3,$F$3:$F$6,0),MATCH(C3,$G$2:$I$2,1))",
    tip: "행 번호는 지역을 정확히(0), 열 번호는 무게 구간을 근사(1)로 찾아 INDEX에 넘겨요. 구간 머리글 0·5·10은 오름차순이어야 해요.",
  },
  {
    id: "index-match-max", grades: ["1급"], title: "판매액 1위 사원 이름", topic: "찾기·통계",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["사원명", "부서", "판매건수", "판매액"],
      ["송지아", "영업1팀", 41, 4820], ["문현우", "영업2팀", 55, 6150], ["오다인", "영업1팀", 37, 3970], ["신재윤", "영업2팀", 62, 7340],
      ["유하은", "영업1팀", 48, 5560], ["노승현", "영업2팀", 59, 6980], ["백서영", "영업1팀", 25, 2870], ["장민석", "영업2팀", 44, 5010],
      [], [null, null, "최고 판매 사원"],
    ])),
    formats: { D: "comma" },
    target: { col: "D", from: 12, to: 12 },
    prompt: "[표1]에서 판매액이 가장 많은 사원의 사원명을 [D12] 셀에 표시하시오.\n▶ INDEX, MATCH, MAX 함수 사용",
    required: ["INDEX", "MATCH", "MAX"],
    model: "=INDEX(A3:A10,MATCH(MAX(D3:D10),D3:D10,0))",
    tip: "MAX로 가장 큰 값을 구하고, MATCH로 그 값이 몇 번째인지 찾은 뒤, INDEX로 같은 위치의 이름을 꺼내요.",
  },
  {
    id: "sumproduct-cond", grades: ["1급"], title: "음료 매출액 합계", topic: "배열 곱의 합",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["품목", "분류", "수량", "단가"],
      ["아메리카노", "음료", 42, 4100], ["카페라테", "음료", 35, 4600], ["치즈케이크", "디저트", 12, 6500], ["녹차라테", "음료", 18, 4800],
      ["마들렌", "디저트", 27, 2800], ["샌드위치", "식사", 15, 7200], ["레몬에이드", "음료", 20, 5200], ["크루아상", "디저트", 22, 3600],
      [], [null, null, "음료 매출액"],
    ])),
    formats: { D: "comma" },
    target: { col: "D", from: 12, to: 12 },
    prompt: "[표1]에서 분류가 '음료'인 품목의 매출액(수량×단가) 합계를 [D12] 셀에 구하시오.\n▶ SUMPRODUCT 함수 사용",
    required: ["SUMPRODUCT"],
    model: '=SUMPRODUCT((B3:B10="음료")*C3:C10*D3:D10)',
    tip: "(B3:B10=\"음료\")는 TRUE·FALSE 목록이에요. 곱하면 1·0으로 바뀌어 음료인 행만 수량×단가가 남아요.",
  },
  {
    id: "sumifs-date", grades: ["1급"], title: "분류별 4월 거래 합계", topic: "조건 합계·날짜",
    cells: sheet(
      block("A1", [
        ["[표1]"],
        ["거래일", "분류", "거래처", "금액"],
        [d(2026, 3, 28), "사무용품", "한빛문구", 120000], [d(2026, 4, 2), "비품", "대성가구", 850000], [d(2026, 4, 9), "사무용품", "한빛문구", 64000],
        [d(2026, 4, 15), "소모품", "청솔상사", 47000], [d(2026, 4, 21), "비품", "대성가구", 320000], [d(2026, 4, 30), "사무용품", "미래오피스", 98000],
        [d(2026, 5, 1), "소모품", "청솔상사", 51000], [d(2026, 5, 6), "사무용품", "한빛문구", 77000],
      ]),
      block("F1", [["[표2]"], ["분류", "4월 합계"], ["사무용품"], ["비품"], ["소모품"]]),
    ),
    formats: { A: "date", D: "comma", G: "comma" },
    target: { col: "G", from: 3, to: 5 },
    prompt: "[표1]에서 분류별로 2026년 4월(4월 1일~4월 30일) 거래 금액의 합계를 [표2]의 4월 합계[G3:G5]에 구하시오.\n▶ SUMIFS, DATE 함수와 & 연산자 사용",
    required: ["SUMIFS", "DATE"],
    model: '=SUMIFS($D$3:$D$10,$B$3:$B$10,F3,$A$3:$A$10,">="&DATE(2026,4,1),$A$3:$A$10,"<"&DATE(2026,5,1))',
    tip: "날짜 구간은 \">=\"&DATE(…)처럼 연산자 문자와 날짜를 &로 이어 조건을 만들어요. 끝 날짜는 '다음 달 1일 미만'으로 두면 말일을 빠뜨리지 않아요.",
  },
  {
    id: "countifs-average", grades: ["1급"], title: "평균 이상인 마케팅 사원 수", topic: "조건 개수",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["사원명", "부서", "직급", "실적"],
      ["장도하", "마케팅", "대리", 88], ["권시온", "개발", "사원", 79], ["모예진", "마케팅", "사원", 72], ["탁지환", "개발", "과장", 91],
      ["길나은", "마케팅", "과장", 95], ["방우주", "개발", "대리", 58], ["봉서아", "마케팅", "사원", 64], ["채이든", "개발", "사원", 83],
      [], [null, null, "인원"],
    ])),
    target: { col: "D", from: 12, to: 12 },
    prompt: "[표1]에서 부서가 '마케팅'이고 실적이 전체 실적의 평균 이상인 사원 수를 [D12] 셀에 구하시오.\n▶ COUNTIFS, AVERAGE 함수와 & 연산자 사용",
    required: ["COUNTIFS", "AVERAGE"],
    model: '=COUNTIFS(B3:B10,"마케팅",D3:D10,">="&AVERAGE(D3:D10))',
    tip: "\">=AVERAGE(D3:D10)\"처럼 함수를 따옴표 안에 넣으면 글자로만 비교해요. \">=\"&AVERAGE(D3:D10)으로 계산한 값을 이어 붙여요.",
  },
  {
    id: "nested-if-or", grades: ["1급"], title: "과락·합격·불합격 판정", topic: "중첩 IF",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["수험번호", "성명", "1과목", "2과목", "3과목", "판정"],
      [1001, "김가온", 72, 65, 58], [1002, "이나래", 38, 90, 85], [1003, "박다솜", 55, 61, 59], [1004, "최라온", 80, 40, 70],
      [1005, "정마루", 66, 39, 92], [1006, "강보람", 60, 60, 60], [1007, "조새롬", 45, 52, 70], [1008, "윤아름", 90, 88, 35],
    ])),
    target: { col: "F", from: 3, to: 10 },
    prompt: "[표1]에서 세 과목 중 하나라도 40점 미만이면 '과락', 그렇지 않고 세 과목 평균이 60점 이상이면 '합격', 나머지는 '불합격'을 판정[F3:F10]에 표시하시오.\n▶ IF, OR, AVERAGE 함수 사용",
    required: ["IF", "OR", "AVERAGE"],
    model: '=IF(OR(C3<40,D3<40,E3<40),"과락",IF(AVERAGE(C3:E3)>=60,"합격","불합격"))',
    tip: "먼저 걸러야 할 조건(과락)을 바깥 IF에 두고, 나머지를 안쪽 IF로 나눠요. 40점은 '미만'이 아니므로 과락이 아니에요.",
  },
  {
    id: "daverage-or", grades: ["1급"], title: "두 지역 매장 평균 매출", topic: "데이터베이스 함수",
    cells: sheet(
      block("A1", [
        ["[표1]"],
        ["매장명", "지역", "면적", "월매출"],
        ["종로점", "서울", 120, 3450], ["부평점", "인천", 95, 2780], ["수원점", "경기", 110, 2960], ["마포점", "서울", 88, 3120],
        ["송도점", "인천", 130, 3390], ["일산점", "경기", 102, 2540], ["강동점", "서울", 76, 2875], ["구월점", "인천", 84, 2610],
        [], [null, null, "평균"],
      ]),
      block("F1", [["[조건]"], ["지역"], ["서울"], ["인천"]]),
    ),
    formats: { D: "comma" },
    target: { col: "D", from: 12, to: 12 },
    prompt: "[조건]을 이용하여 지역이 '서울' 또는 '인천'인 매장의 월매출 평균을 [D12] 셀에 구하시오.\n▶ 평균은 반올림하여 정수로 표시하시오\n▶ DAVERAGE, ROUND 함수 사용",
    required: ["DAVERAGE", "ROUND"],
    model: "=ROUND(DAVERAGE(A2:D10,4,F2:F4),0)",
    tip: "조건을 서로 다른 행에 두면 OR예요. 조건 범위는 머리글 '지역'부터 마지막 조건 행까지 F2:F4로 잡아요.",
  },
  {
    id: "dmax-dmin", grades: ["1급"], title: "조건에 맞는 주행거리 차이", topic: "데이터베이스 함수",
    cells: sheet(
      block("A1", [
        ["[표1]"],
        ["차량코드", "차종", "연료", "연식", "주행거리"],
        ["V101", "승용", "휘발유", 2021, 48200], ["V102", "화물", "경유", 2023, 61500], ["V103", "승용", "전기", 2023, 18900], ["V104", "승용", "하이브리드", 2022, 33400],
        ["V105", "화물", "경유", 2020, 97300], ["V106", "승용", "휘발유", 2024, 7600], ["V107", "승합", "경유", 2022, 54100], ["V108", "승용", "전기", 2020, 71800],
        [], [null, null, null, "차이"],
      ]),
      block("G1", [["[조건]"], ["차종", "연식"], ["승용", ">=2022"]]),
    ),
    formats: { E: "comma" },
    target: { col: "E", from: 12, to: 12 },
    prompt: "[조건]을 이용하여 차종이 '승용'이고 연식이 2022 이상인 차량의 주행거리 최댓값과 최솟값의 차이를 [E12] 셀에 구하시오.\n▶ DMAX, DMIN 함수 사용",
    required: ["DMAX", "DMIN"],
    model: "=DMAX(A2:E10,5,G2:H3)-DMIN(A2:E10,5,G2:H3)",
    tip: "같은 조건 범위를 두 함수에 그대로 쓰고 집계할 열만 맞춰요. 5 대신 \"주행거리\"나 E2처럼 머리글로 써도 돼요.",
  },
  {
    id: "rept-stars", grades: ["1급"], title: "평점을 별점으로", topic: "문자열 반복",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["메뉴", "주문수", "평점", "별점"],
      ["비빔밥", 320, 87], ["김치찌개", 275, 64], ["불고기", 410, 92], ["잡채", 98, 45],
      ["된장찌개", 356, 100], ["떡볶이", 288, 78], ["냉면", 143, 59], ["순두부", 67, 33],
    ])),
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표1]에서 평점을 20으로 나눈 값의 정수 부분만큼 '★'을 반복하여 별점[D3:D10]에 표시하시오.\n▶ (표시 예: 87 → ★★★★)\n▶ REPT, INT 함수 사용",
    required: ["REPT", "INT"],
    model: '=REPT("★",INT(C3/20))',
    tip: "REPT(반복할 문자, 횟수)예요. 횟수는 INT로 소수점 아래를 버린 정수를 넘겨요.",
  },
  {
    id: "text-concat", grades: ["1급"], title: "지점명과 달성률 표시", topic: "문자열·표시 형식",
    cells: sheet(block("A1", [
      ["[표1]"],
      ["지점", "목표액", "실적액", "달성 현황"],
      ["서울", 5000, 5175], ["부산", 4000, 3720], ["대구", 3500, 3640], ["인천", 3000, 2815],
      ["광주", 2500, 2610], ["대전", 2500, 2290], ["울산", 2000, 2156], ["세종", 1500, 1462],
    ])),
    formats: { B: "comma", C: "comma" },
    target: { col: "D", from: 3, to: 10 },
    prompt: "[표1]에서 지점명 뒤에 괄호와 함께 달성률(실적액÷목표액)을 백분율 소수 첫째 자리까지 붙여 달성 현황[D3:D10]에 표시하시오.\n▶ (표시 예: 서울(103.5%))\n▶ CONCAT, TEXT 함수 사용",
    required: ["CONCAT", "TEXT"],
    model: '=CONCAT(A3,"(",TEXT(C3/B3,"0.0%"),")")',
    tip: "TEXT(값, \"0.0%\")는 100을 곱해 % 기호와 함께 소수 첫째 자리까지 반올림한 문자로 바꿔요. CONCAT은 인수를 차례로 이어 붙여요.",
  },
];

/** 함수 한 줄 설명 (채점 뒤에 보여 준다) */
export const FUNCTION_HELP: Record<string, string> = {
  SUM: "SUM(범위…) — 숫자의 합계",
  SUMIF: "SUMIF(조건 범위, 조건, 합계 범위) — 조건에 맞는 행의 합계",
  SUMIFS: "SUMIFS(합계 범위, 조건 범위1, 조건1, …) — 모든 조건을 만족하는 행의 합계 (합계 범위가 맨 앞)",
  COUNTIF: "COUNTIF(범위, 조건) — 조건에 맞는 셀 개수",
  COUNTIFS: "COUNTIFS(조건 범위1, 조건1, …) — 모든 조건을 만족하는 행 개수",
  AVERAGE: "AVERAGE(범위…) — 숫자의 산술평균 (문자·빈 셀은 빼고 계산)",
  AVERAGEIF: "AVERAGEIF(조건 범위, 조건, 평균 범위) — 조건에 맞는 행의 평균",
  AVERAGEIFS: "AVERAGEIFS(평균 범위, 조건 범위1, 조건1, …) — 모든 조건을 만족하는 행의 평균",
  COUNT: "COUNT(범위…) — 숫자가 든 셀 개수",
  COUNTA: "COUNTA(범위…) — 비어 있지 않은 셀 개수",
  COUNTBLANK: "COUNTBLANK(범위) — 빈 셀 개수",
  MAX: "MAX(범위…) — 가장 큰 값",
  MIN: "MIN(범위…) — 가장 작은 값",
  LARGE: "LARGE(범위, k) — k번째로 큰 값",
  SMALL: "SMALL(범위, k) — k번째로 작은 값",
  "RANK.EQ": "RANK.EQ(값, 범위, [방식]) — 순위. 방식 0·생략은 큰 값이 1위, 1은 작은 값이 1위. 같은 값은 같은 순위",
  ROUND: "ROUND(수, 자릿수) — 반올림. 자릿수 1은 소수 첫째 자리, 0은 정수, -1은 십의 자리까지",
  ROUNDUP: "ROUNDUP(수, 자릿수) — 0에서 먼 쪽으로 올림",
  ROUNDDOWN: "ROUNDDOWN(수, 자릿수) — 0 쪽으로 내림(버림)",
  TRUNC: "TRUNC(수, [자릿수]) — 지정 자릿수 아래를 잘라냄",
  INT: "INT(수) — 수보다 크지 않은 정수 (음수는 더 작은 쪽으로)",
  ABS: "ABS(수) — 절댓값",
  MOD: "MOD(수, 나눌 수) — 나머지 (결과 부호는 나눌 수를 따름)",
  IF: "IF(조건, 참일 때, 거짓일 때) — 조건에 따라 두 값 중 하나",
  IFS: "IFS(조건1, 값1, 조건2, 값2, …) — 처음 참이 되는 조건의 값",
  AND: "AND(조건…) — 모두 참이면 TRUE",
  OR: "OR(조건…) — 하나라도 참이면 TRUE",
  NOT: "NOT(조건) — 참·거짓을 뒤집음",
  IFERROR: "IFERROR(수식, 오류일 때 값) — 수식이 오류이면 대신 보여 줄 값",
  VLOOKUP: "VLOOKUP(찾을 값, 표, 열 번호, 방식) — 표의 첫 열에서 찾아 같은 행의 값. FALSE는 정확히, TRUE·생략은 근사(오름차순 필요)",
  HLOOKUP: "HLOOKUP(찾을 값, 표, 행 번호, 방식) — 표의 첫 행에서 찾아 같은 열의 값",
  MATCH: "MATCH(찾을 값, 범위, 방식) — 몇 번째인지 위치. 0은 정확히, 1은 이하 중 최댓값(오름차순), -1은 이상 중 최솟값(내림차순)",
  INDEX: "INDEX(범위, 행 번호, [열 번호]) — 범위 안 지정 위치의 값",
  CHOOSE: "CHOOSE(번호, 값1, 값2, …) — 번호에 해당하는 값",
  LEFT: "LEFT(문자열, 글자 수) — 왼쪽에서 글자 추출",
  RIGHT: "RIGHT(문자열, 글자 수) — 오른쪽에서 글자 추출",
  MID: "MID(문자열, 시작 위치, 글자 수) — 중간에서 글자 추출",
  LEN: "LEN(문자열) — 글자 수",
  UPPER: "UPPER(문자열) — 영문 대문자로",
  LOWER: "LOWER(문자열) — 영문 소문자로",
  PROPER: "PROPER(문자열) — 영문 단어의 첫 글자만 대문자로",
  TRIM: "TRIM(문자열) — 앞뒤 공백을 지우고 단어 사이 공백을 하나로",
  CONCAT: "CONCAT(값…) — 문자열을 차례로 이어 붙임",
  REPT: "REPT(문자열, 횟수) — 문자열을 횟수만큼 반복",
  TEXT: "TEXT(값, 형식) — 표시 형식을 적용한 문자열 (\"#,##0\", \"0.0%\", \"yyyy-mm-dd\" 등)",
  VALUE: "VALUE(문자열) — 숫자 모양의 문자를 숫자로",
  DATE: "DATE(연, 월, 일) — 날짜 값. 월·일이 넘치거나 0이면 앞뒤 달로 넘김",
  YEAR: "YEAR(날짜) — 연도",
  MONTH: "MONTH(날짜) — 월",
  DAY: "DAY(날짜) — 일",
  DAYS: "DAYS(끝 날짜, 시작 날짜) — 두 날짜 사이의 일수",
  WEEKDAY: "WEEKDAY(날짜, [방식]) — 요일 번호. 1·생략은 일요일=1, 2는 월요일=1, 3은 월요일=0",
  SUMPRODUCT: "SUMPRODUCT(배열1, 배열2, …) — 같은 위치끼리 곱한 값의 합",
  DSUM: "DSUM(표, 열, 조건 범위) — 조건에 맞는 레코드의 합계",
  DAVERAGE: "DAVERAGE(표, 열, 조건 범위) — 조건에 맞는 레코드의 평균",
  DCOUNT: "DCOUNT(표, 열, 조건 범위) — 조건에 맞는 레코드 중 숫자 개수",
  DCOUNTA: "DCOUNTA(표, 열, 조건 범위) — 조건에 맞는 레코드 중 비어 있지 않은 값 개수",
  DMAX: "DMAX(표, 열, 조건 범위) — 조건에 맞는 레코드의 최댓값",
  DMIN: "DMIN(표, 열, 조건 범위) — 조건에 맞는 레코드의 최솟값",
};

export const tasksForGrade = (grade: SheetGrade) => SHEET_TASKS.filter((t) => t.grades.includes(grade));
export const findSheetTask = (id: string) => SHEET_TASKS.find((t) => t.id === id);

/** 정답 칸 주소 목록 */
export function targetCells(task: SheetTask): string[] {
  const out: string[] = [];
  for (let r = task.target.from; r <= task.target.to; r++) out.push(`${task.target.col}${r}`);
  return out;
}
/** 격자에 그릴 범위 (A1부터 자료·정답 칸이 끝나는 곳까지) */
export function taskBounds(task: SheetTask): { cols: number; rows: number } {
  let cols = lettersToCol(task.target.col), rows = task.target.to;
  for (const key of Object.keys(task.cells)) {
    const a = parseAddress(key);
    if (a) { cols = Math.max(cols, a.col); rows = Math.max(rows, a.row); }
  }
  return { cols, rows };
}

/** 입력한 수식을 엔진이 읽는 모양으로: 앞에 = 붙이기, 둥근 따옴표 고치기 */
export function normalizeFormula(input: string): string {
  const s = input.trim().replace(/[“”„‟″]/g, '"').replace(/[‘’]/g, "'");
  if (!s) return "";
  return s.startsWith("=") ? s : `=${s}`;
}

export interface CellGrade { address: string; user: SheetValue; expected: SheetValue; ok: boolean }
export interface SheetGradeResult {
  ok: boolean;
  /** 수식을 읽지 못했을 때의 이유 */
  syntaxError: string | null;
  /** 요구했지만 쓰지 않은 함수 */
  missing: string[];
  cells: CellGrade[];
  /** 정답 칸마다 채우기 한 실제 수식 */
  formulas: string[];
}

const settle = (v: CellResult): SheetValue => (v === null ? 0 : v);
/** 숫자는 1e-9 안쪽이면 같다고 보고, 문자·논리값은 그대로, 오류는 같은 종류끼리 */
export function sameValue(a: SheetValue, b: SheetValue): boolean {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
  if (isSheetError(a) || isSheetError(b)) return isSheetError(a) && isSheetError(b) && a.error === b.error;
  return a === b;
}

function evaluateTargets(task: SheetTask, formula: string): { values: SheetValue[]; formulas: string[] } {
  const formulas = fillDown(formula, task.target.from, task.target.to);
  const cells: Sheet = { ...task.cells };
  targetCells(task).forEach((a, i) => { cells[a] = formulas[i]; });
  const get = createSheetEvaluator(cells);
  return { values: targetCells(task).map((a) => settle(get(a))), formulas };
}
/** 모범 수식의 결과 */
export const expectedValues = (task: SheetTask) => evaluateTargets(task, task.model).values;

/** 채점: 빈 입력이면 null */
export function gradeSheetTask(task: SheetTask, input: string): SheetGradeResult | null {
  const formula = normalizeFormula(input);
  if (!formula || formula === "=") return null;
  const expected = expectedValues(task);
  const addresses = targetCells(task);
  let used: string[];
  try { used = formulaFunctions(formula); } catch (e) {
    if (e instanceof FormulaSyntaxError) return { ok: false, syntaxError: e.message, missing: [], cells: [], formulas: [] };
    throw e;
  }
  const missing = task.required.filter((name) => !used.includes(name));
  const { values, formulas } = evaluateTargets(task, formula);
  const cells = addresses.map((address, i) => ({ address, user: values[i], expected: expected[i], ok: sameValue(values[i], expected[i]) }));
  return { ok: missing.length === 0 && cells.every((c) => c.ok), syntaxError: null, missing, cells, formulas };
}

export const SHEET_STATS_KEY = "passmate:practical:sheet:stats";
export type SheetStats = Partial<Record<SheetGrade, { tried: number; correct: number; best: number; solved: string[] }>>;
