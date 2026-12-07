/**
 * 전산회계 1급·2급 실무 「일반전표입력」 분개 연습: 거래 템플릿·계정과목 목록·채점
 *
 * - 계정과목 이름은 내부 검수를 마친 원고(전산회계2급 h2 CORE, 전산회계1급 h1 CORE)에 적힌 이름을 그대로 쓴다.
 *   원고에 나오지 않는 계정(가지급금·가수금·부가세예수금·단기매매증권처분손익 등)은 KcLep 기본 계정과목 이름을 쓰고
 *   `source: "kclep"`으로 표시한다.
 * - 각 템플릿의 주석·`ref`에 근거 원고 단원(h2 = 2급 CORE, h1 = 1급 CORE)을 적는다.
 * - 공식 평가범위(한국세무사회 license.kacta.or.kr/web/info/info_outline.aspx): 2급 실무는 일반전표 입력·상기업 결산,
 *   1급은 2급 내용을 포함하고 매입매출전표(부가가치세)·유가증권·자본 등이 더해진다. 그래서 2급 템플릿은 1급에도 나온다.
 * - 부가가치세는 1급의 매입매출전표 하단 분개만 다룬다. 그 밖의 거래는 원고처럼 부가가치세를 고려하지 않는 단순 거래다.
 */

export type JournalSide = "차변" | "대변";
export type JournalGrade = "2급" | "1급";
export type JournalLine = { side: JournalSide; account: string; amount: number };
export type JournalModelLine = JournalLine & { why: string };

export type JournalCategory = "goods" | "receivable" | "expense" | "bank" | "asset" | "closing" | "equity" | "vat";
export const JOURNAL_CATEGORIES: { id: JournalCategory; label: string; grades: readonly JournalGrade[] }[] = [
  { id: "goods", label: "상품 매매", grades: ["2급", "1급"] },
  { id: "receivable", label: "채권·채무", grades: ["2급", "1급"] },
  { id: "expense", label: "급여·경비", grades: ["2급", "1급"] },
  { id: "bank", label: "예금·차입", grades: ["2급", "1급"] },
  { id: "asset", label: "유형자산", grades: ["2급", "1급"] },
  { id: "closing", label: "결산정리", grades: ["2급", "1급"] },
  { id: "equity", label: "자본·유가증권", grades: ["2급", "1급"] },
  { id: "vat", label: "부가가치세", grades: ["1급"] },
];

type AccountGroup = "자산" | "부채" | "자본" | "수익" | "비용" | "임시";
export type JournalAccount = { name: string; group: AccountGroup; synonyms?: readonly string[]; source: "manuscript" | "kclep" };

/** 계정 선택 목록. 원고가 같은 뜻으로 함께 쓰는 이름만 synonyms로 받는다 (상품매출=매출, 상품매출원가=매출원가) */
export const JOURNAL_ACCOUNTS: readonly JournalAccount[] = [
  { name: "현금", group: "자산", source: "manuscript" },
  { name: "보통예금", group: "자산", source: "manuscript" },
  { name: "당좌예금", group: "자산", source: "manuscript" },
  { name: "정기예금", group: "자산", source: "manuscript" },
  { name: "단기매매증권", group: "자산", source: "manuscript" },
  { name: "외상매출금", group: "자산", source: "manuscript" },
  { name: "받을어음", group: "자산", source: "manuscript" },
  { name: "대손충당금", group: "자산", source: "manuscript" },
  { name: "단기대여금", group: "자산", source: "manuscript" },
  { name: "미수금", group: "자산", source: "manuscript" },
  { name: "미수수익", group: "자산", source: "manuscript" },
  { name: "선급금", group: "자산", source: "manuscript" },
  { name: "선급비용", group: "자산", source: "manuscript" },
  { name: "가지급금", group: "자산", source: "kclep" },
  { name: "부가세대급금", group: "자산", source: "manuscript" },
  { name: "상품", group: "자산", source: "manuscript" },
  { name: "소모품", group: "자산", source: "manuscript" },
  { name: "토지", group: "자산", source: "manuscript" },
  { name: "건물", group: "자산", source: "manuscript" },
  { name: "기계장치", group: "자산", source: "manuscript" },
  { name: "비품", group: "자산", source: "manuscript" },
  { name: "감가상각누계액", group: "자산", source: "manuscript" },
  { name: "외상매입금", group: "부채", source: "manuscript" },
  { name: "지급어음", group: "부채", source: "manuscript" },
  { name: "미지급금", group: "부채", source: "manuscript" },
  { name: "미지급비용", group: "부채", source: "manuscript" },
  { name: "선수금", group: "부채", source: "manuscript" },
  { name: "선수수익", group: "부채", source: "manuscript" },
  { name: "예수금", group: "부채", source: "manuscript" },
  { name: "가수금", group: "부채", source: "kclep" },
  { name: "부가세예수금", group: "부채", source: "kclep" },
  { name: "단기차입금", group: "부채", source: "manuscript" },
  { name: "장기차입금", group: "부채", source: "manuscript" },
  { name: "자본금", group: "자본", source: "manuscript" },
  { name: "인출금", group: "자본", source: "manuscript" },
  { name: "주식발행초과금", group: "자본", source: "manuscript" },
  { name: "자기주식", group: "자본", source: "manuscript" },
  { name: "상품매출", group: "수익", synonyms: ["매출"], source: "manuscript" },
  { name: "이자수익", group: "수익", source: "manuscript" },
  { name: "유형자산처분이익", group: "수익", source: "manuscript" },
  { name: "단기매매증권평가이익", group: "수익", source: "manuscript" },
  { name: "단기매매증권처분이익", group: "수익", source: "kclep" },
  { name: "상품매출원가", group: "비용", synonyms: ["매출원가"], source: "manuscript" },
  { name: "급여", group: "비용", source: "manuscript" },
  { name: "복리후생비", group: "비용", source: "manuscript" },
  { name: "여비교통비", group: "비용", source: "kclep" },
  { name: "기업업무추진비", group: "비용", source: "manuscript" },
  { name: "임차료", group: "비용", source: "manuscript" },
  { name: "보험료", group: "비용", source: "manuscript" },
  { name: "수선비", group: "비용", source: "manuscript" },
  { name: "차량유지비", group: "비용", source: "manuscript" },
  { name: "소모품비", group: "비용", source: "manuscript" },
  { name: "대손상각비", group: "비용", source: "manuscript" },
  { name: "감가상각비", group: "비용", source: "manuscript" },
  { name: "수수료비용", group: "비용", source: "manuscript" },
  { name: "이자비용", group: "비용", source: "manuscript" },
  { name: "유형자산처분손실", group: "비용", source: "kclep" },
  { name: "단기매매증권평가손실", group: "비용", source: "kclep" },
  { name: "단기매매증권처분손실", group: "비용", source: "kclep" },
  { name: "현금과부족", group: "임시", source: "manuscript" },
];

const ACCOUNT_INDEX: Map<string, string> = (() => {
  const index = new Map<string, string>();
  for (const a of JOURNAL_ACCOUNTS) {
    index.set(a.name, a.name);
    for (const s of a.synonyms ?? []) index.set(s, a.name);
  }
  return index;
})();

/** 입력한 계정 이름을 목록의 표준 이름으로 바꾼다. 목록에 없으면 null */
export function canonicalAccount(name: string): string | null {
  const key = String(name ?? "").replace(/\s+/g, "");
  return key ? ACCOUNT_INDEX.get(key) ?? null : null;
}

/* ------------------------------------------------------------------ 숫자·난수 도우미 */

export type Rand = () => number;
export function formatWon(n: number): string {
  const sign = n < 0 ? "-" : "";
  return sign + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
const won = (n: number) => `${formatWon(n)}원`;
/** 받침 있으면 a, 없으면 b (을/를·이/가) */
const josa = (word: string, a: string, b: string) => { const code = word.charCodeAt(word.length - 1) - 0xac00; return word + (code >= 0 && code <= 11171 && code % 28 ? a : b); };
/** "1,200,000원" · "1200000" → 1200000. 숫자가 없으면 null */
export function parseAmount(text: string): number | null {
  const digits = String(text ?? "").replace(/[^\d]/g, "");
  if (!digits) return null;
  const n = Number(digits);
  return Number.isSafeInteger(n) ? n : null;
}

type Ctx = {
  /** min 이상 max 이하에서 step 배수 */
  amt: (min: number, max: number, step: number) => number;
  pick: <T>(list: readonly T[]) => T;
  chance: (p: number) => boolean;
  /** 거래처 이름 */
  shop: () => string;
  /** "3월 14일" 같은 기중 날짜 */
  date: () => string;
};
function makeCtx(rand: Rand): Ctx {
  const r = () => { const v = rand(); return v >= 0 && v < 1 ? v : 0; };
  const amt = (min: number, max: number, step: number) => min + step * Math.floor(r() * (Math.floor((max - min) / step) + 1));
  const pick = <T,>(list: readonly T[]) => list[Math.floor(r() * list.length)];
  return {
    amt, pick, chance: (p) => r() < p,
    shop: () => pick(SHOPS),
    date: () => `${amt(1, 11, 1)}월 ${amt(1, 28, 1)}일`,
  };
}
const SHOPS = ["한빛상사", "소망유통", "대성상회", "미래상사", "푸른물산", "동해상회", "새봄유통", "가온상사"] as const;

const D = (account: string, amount: number, why: string): JournalModelLine => ({ side: "차변", account, amount, why });
const C = (account: string, amount: number, why: string): JournalModelLine => ({ side: "대변", account, amount, why });

type Built = { text: string; lines: JournalModelLine[]; tip?: string };
export type JournalTask = {
  id: string;
  title: string;
  category: JournalCategory;
  grades: readonly JournalGrade[];
  /** 근거 원고 단원: h2 = 전산회계2급 CORE, h1 = 전산회계1급 CORE */
  ref: string;
  build: (c: Ctx) => Built;
};

const BOTH = ["2급", "1급"] as const;
const ONLY1 = ["1급"] as const;

/* ------------------------------------------------------------------ 거래 템플릿 */

export const JOURNAL_TASKS: readonly JournalTask[] = [
  // ---------- 상품 매매 ----------
  // h2 1-13 / h1 1-15: 상품 외상 매입 → 상품 / 외상매입금
  { id: "buy-credit", title: "상품 외상 매입", category: "goods", grades: BOTH, ref: "h2 1-13 · h1 1-15", build: (c) => {
    const a = c.amt(500_000, 6_000_000, 100_000);
    return { text: `${c.date()} ${c.shop()}에서 상품 ${won(a)}을 매입하고 대금은 외상으로 했습니다.`, lines: [
      D("상품", a, "팔려고 사 온 상품이 늘었어요. 자산이 늘면 차변이에요."),
      C("외상매입금", a, "상품 대금을 나중에 주기로 한 매입채무예요. 부채가 늘면 대변이에요."),
    ] };
  } },
  // h2 1-13 / h1 1-15: 약속어음 발행 → 지급어음
  { id: "buy-note", title: "상품 매입·어음 발행", category: "goods", grades: BOTH, ref: "h2 1-13 · h1 1-15", build: (c) => {
    const a = c.amt(1_000_000, 8_000_000, 100_000);
    return { text: `${c.date()} ${c.shop()}에서 상품 ${won(a)}을 매입하고 대금은 약속어음을 발행해 지급했습니다.`, lines: [
      D("상품", a, "매입한 상품(재고자산)이 늘어 차변이에요."),
      C("지급어음", a, "상품 매입 대금으로 어음을 발행했으니 매입채무인 지급어음이 늘어요. 부채 증가는 대변이에요."),
    ] };
  } },
  // h2 1-9 / h1 1-10: 정상적인 매입운임은 매입원가에 가산
  { id: "buy-freight", title: "상품 매입·운임", category: "goods", grades: BOTH, ref: "h2 1-9 · h1 1-10", build: (c) => {
    const a = c.amt(1_000_000, 5_000_000, 100_000), f = c.amt(20_000, 150_000, 10_000);
    return { text: `${c.date()} ${c.shop()}에서 상품 ${won(a)}을 외상으로 매입하고, 매입할 때 든 운임 ${won(f)}은 현금으로 지급했습니다.`, lines: [
      D("상품", a + f, `매입운임은 상품을 들여오는 데 직접 든 원가라 상품 취득원가에 더해요 (${formatWon(a)}＋${formatWon(f)}).`),
      C("외상매입금", a, "상품 대금은 외상이라 매입채무가 늘어요."),
      C("현금", f, "운임을 현금으로 냈으니 현금(자산)이 줄어 대변이에요."),
    ], tip: "판매할 때 내는 운임은 비용이지만, 매입할 때 든 운임은 상품 원가예요." };
  } },
  // h1 1-9(선급금) · h2 1-13: 계약금을 뺀 잔액 외상
  { id: "buy-deposit", title: "계약금 차감 상품 매입", category: "goods", grades: BOTH, ref: "h1 1-9 · h2 1-13", build: (c) => {
    const t = c.amt(2_000_000, 8_000_000, 100_000), d = c.amt(100_000, Math.min(1_000_000, t / 2), 100_000);
    return { text: `${c.date()} ${c.shop()}에서 상품 ${won(t)}을 인수했습니다. 지난달 지급한 계약금 ${won(d)}을 빼고 나머지는 외상으로 했습니다.`, lines: [
      D("상품", t, "상품 전체 금액만큼 재고자산이 늘어요."),
      C("선급금", d, "미리 준 계약금(선급금)은 상품을 받으면서 없어지니 자산 감소, 대변이에요."),
      C("외상매입금", t - d, "남은 대금은 외상이라 매입채무가 늘어요."),
    ] };
  } },
  // h2 1-22 / h1 1-26: 복합 대체분개 예제 (보통예금 일부·외상 나머지)
  { id: "buy-split", title: "상품 매입·예금 일부 지급", category: "goods", grades: BOTH, ref: "h2 1-22 · h1 1-26", build: (c) => {
    const t = c.amt(1_000_000, 6_000_000, 100_000), p = c.amt(100_000, t - 100_000, 100_000);
    return { text: `${c.date()} ${c.shop()}에서 상품 ${won(t)}을 매입하면서 ${won(p)}은 보통예금에서 이체하고 나머지는 외상으로 했습니다.`, lines: [
      D("상품", t, "매입한 상품 전체가 재고자산으로 늘어요."),
      C("보통예금", p, "예금에서 빠져나갔으니 자산 감소, 대변이에요."),
      C("외상매입금", t - p, "남은 금액은 나중에 줄 매입채무예요."),
    ] };
  } },
  // h2 1-8 / h1 1-9: 외상 판매 → 외상매출금 / 매출
  { id: "sell-credit", title: "상품 외상 매출", category: "goods", grades: BOTH, ref: "h2 1-8 · h1 1-9", build: (c) => {
    const a = c.amt(500_000, 7_000_000, 100_000);
    return { text: `${c.date()} ${c.shop()}에 상품 ${won(a)}을 판매하고 대금은 외상으로 했습니다.`, lines: [
      D("외상매출금", a, "판매 대금을 나중에 받을 매출채권이 생겼어요. 자산 증가는 차변이에요."),
      C("상품매출", a, "상품을 팔아 수익이 생겼어요. 수익 발생은 대변이에요."),
    ] };
  } },
  // h2 1-8 / h1 1-9: 어음 수취 → 받을어음
  { id: "sell-note", title: "상품 매출·어음 수취", category: "goods", grades: BOTH, ref: "h2 1-8 · h1 1-9", build: (c) => {
    const a = c.amt(1_000_000, 8_000_000, 100_000);
    return { text: `${c.date()} ${c.shop()}에 상품 ${won(a)}을 판매하고 대금은 그 회사가 발행한 약속어음으로 받았습니다.`, lines: [
      D("받을어음", a, "상품 판매 대금으로 받은 어음은 매출채권인 받을어음이에요."),
      C("상품매출", a, "상품 판매 수익이라 대변이에요."),
    ] };
  } },
  // h2 1-8 / h1 1-9: 매출채권(외상매출금) — 카드 결제분은 카드사를 거래처로 하는 외상매출금 (KcLep 관행)
  { id: "sell-card", title: "상품 카드 매출", category: "goods", grades: BOTH, ref: "h2 1-8 · h1 1-9", build: (c) => {
    const a = c.amt(100_000, 2_000_000, 10_000);
    return { text: `${c.date()} 상품 ${won(a)}을 판매하고 대금은 고객이 신용카드로 결제했습니다.`, lines: [
      D("외상매출금", a, "카드 결제 대금은 나중에 카드사에서 받을 매출채권이라 외상매출금이에요 (거래처는 카드사)."),
      C("상품매출", a, "상품 판매 수익이에요."),
    ], tip: "상품 판매의 카드 대금은 외상매출금, 상품이 아닌 자산을 팔고 못 받은 돈은 미수금이에요." };
  } },
  // h2 1-13 / h1 1-15: 선수금 → 상품 인도 시 매출로 대체
  { id: "sell-deposit", title: "계약금 차감 상품 매출", category: "goods", grades: BOTH, ref: "h2 1-13 · h1 1-15", build: (c) => {
    const t = c.amt(2_000_000, 8_000_000, 100_000), d = c.amt(100_000, Math.min(1_000_000, t / 2), 100_000);
    return { text: `${c.date()} ${c.shop()}에 상품 ${won(t)}을 인도했습니다. 지난달 받은 계약금 ${won(d)}을 빼고 나머지는 외상으로 했습니다.`, lines: [
      D("선수금", d, "미리 받은 계약금은 상품을 넘기면 갚을 의무가 없어져요. 부채 감소는 차변이에요."),
      D("외상매출금", t - d, "남은 대금은 나중에 받을 매출채권이에요."),
      C("상품매출", t, "상품을 넘겼으니 판매 금액 전체가 수익이에요."),
    ] };
  } },
  // h2 1-8 / h1 1-9: 현금·받을어음 혼합 수취
  { id: "sell-mixed", title: "상품 매출·현금과 어음", category: "goods", grades: BOTH, ref: "h2 1-8 · h1 1-9", build: (c) => {
    const t = c.amt(1_000_000, 6_000_000, 100_000), k = c.amt(100_000, t - 100_000, 100_000);
    return { text: `${c.date()} ${c.shop()}에 상품 ${won(t)}을 판매하고 ${won(k)}은 현금으로, 나머지는 약속어음으로 받았습니다.`, lines: [
      D("현금", k, "현금이 들어와 자산이 늘어요."),
      D("받을어음", t - k, "나머지는 매출채권인 받을어음으로 받았어요."),
      C("상품매출", t, "판매 금액 전체가 수익이에요."),
    ] };
  } },

  // ---------- 채권·채무 ----------
  // h2 1-21 / h1 1-25: 외상대금 예금 회수
  { id: "ar-collect", title: "외상대금 회수", category: "receivable", grades: BOTH, ref: "h2 1-21 · h1 1-25", build: (c) => {
    const a = c.amt(300_000, 5_000_000, 10_000), bank = c.chance(0.6);
    return { text: `${c.date()} ${c.shop()}의 외상매출금 ${won(a)}을 ${bank ? "보통예금 계좌로 받았습니다" : "현금으로 받았습니다"}.`, lines: [
      D(bank ? "보통예금" : "현금", a, bank ? "예금으로 받았으니 보통예금이 늘어요. 현금이 움직이지 않았으니 대체 거래예요." : "현금이 들어와 자산이 늘어요."),
      C("외상매출금", a, "받을 돈(매출채권)이 회수돼 자산이 줄어요. 자산 감소는 대변이에요."),
    ] };
  } },
  // h2 1-8 / h1 1-9: 채권을 어음으로 대체
  { id: "ar-to-note", title: "외상매출금 어음 대체", category: "receivable", grades: BOTH, ref: "h2 1-8 · h1 1-9", build: (c) => {
    const a = c.amt(500_000, 5_000_000, 100_000);
    return { text: `${c.date()} ${c.shop()}의 외상매출금 ${won(a)}을 그 회사가 발행한 약속어음으로 받았습니다.`, lines: [
      D("받을어음", a, "받을 돈의 형태가 어음으로 바뀌었어요. 받을어음이 늘어 차변이에요."),
      C("외상매출금", a, "외상매출금은 어음으로 바뀌어 줄어요."),
    ] };
  } },
  // h2 1-13 / h1 1-15: 외상매입금 지급
  { id: "ap-pay", title: "외상대금 지급", category: "receivable", grades: BOTH, ref: "h2 1-13 · h1 1-15", build: (c) => {
    const a = c.amt(300_000, 5_000_000, 10_000);
    return { text: `${c.date()} ${c.shop()}의 외상매입금 ${won(a)}을 보통예금에서 이체해 지급했습니다.`, lines: [
      D("외상매입금", a, "갚을 매입채무가 줄었어요. 부채 감소는 차변이에요."),
      C("보통예금", a, "예금이 빠져나가 자산이 줄어요."),
    ] };
  } },
  // h2 1-13 / h1 1-15: 외상매입금을 어음으로 지급
  { id: "ap-note", title: "외상매입금 어음 지급", category: "receivable", grades: BOTH, ref: "h2 1-13 · h1 1-15", build: (c) => {
    const a = c.amt(500_000, 5_000_000, 100_000);
    return { text: `${c.date()} ${c.shop()}의 외상매입금 ${won(a)}을 약속어음을 발행해 지급했습니다.`, lines: [
      D("외상매입금", a, "외상매입금 의무는 없어져 부채가 줄어요."),
      C("지급어음", a, "대신 어음 지급 의무(지급어음)가 생겨 부채가 늘어요."),
    ] };
  } },
  // h2 1-8 / h1 1-9: 받을어음 만기 회수
  { id: "note-due", title: "받을어음 만기 입금", category: "receivable", grades: BOTH, ref: "h2 1-8 · h1 1-9", build: (c) => {
    const a = c.amt(500_000, 5_000_000, 100_000);
    return { text: `${c.date()} ${c.shop()}에서 받아 둔 약속어음 ${won(a)}이 만기가 되어 보통예금 계좌로 입금됐습니다.`, lines: [
      D("보통예금", a, "예금이 늘어 자산 증가, 차변이에요."),
      C("받을어음", a, "어음 대금을 받았으니 매출채권인 받을어음이 줄어요."),
    ] };
  } },
  // h1 1-9: 선급금 = 상품을 받기 전 미리 지급한 계약금
  { id: "prepay", title: "계약금 지급(선급금)", category: "receivable", grades: BOTH, ref: "h1 1-9 · h2 1-13", build: (c) => {
    const a = c.amt(100_000, 1_000_000, 50_000);
    return { text: `${c.date()} ${c.shop()}에 상품을 주문하고 계약금 ${won(a)}을 현금으로 지급했습니다.`, lines: [
      D("선급금", a, "상품을 받기 전에 미리 준 계약금은 나중에 상품으로 받을 권리, 선급금(자산)이에요."),
      C("현금", a, "현금이 나가 자산이 줄어요."),
    ], tip: "주문만으로는 상품·매입을 기록하지 않아요. 오간 돈만 선급금·선수금으로 적어요." };
  } },
  // h2 1-13 / h1 1-15: 공급 전에 받은 계약대금 → 선수금
  { id: "receive-deposit", title: "계약금 수령(선수금)", category: "receivable", grades: BOTH, ref: "h2 1-13 · h1 1-15", build: (c) => {
    const a = c.amt(100_000, 1_000_000, 50_000);
    return { text: `${c.date()} ${c.shop()}에서 상품 주문을 받고 계약금 ${won(a)}을 보통예금 계좌로 받았습니다.`, lines: [
      D("보통예금", a, "예금이 늘어 자산 증가예요."),
      C("선수금", a, "상품을 넘기기 전에 받은 돈이라 아직 매출이 아니에요. 상품을 넘길 의무, 선수금(부채)이에요."),
    ] };
  } },
  // h2 1-8 / h1 1-9: 충당금 설정 후 확정 대손 — 충당금 잔액 안에서
  { id: "bad-debt", title: "대손 확정(충당금 충분)", category: "receivable", grades: BOTH, ref: "h2 1-8 · h1 1-9", build: (c) => {
    const allowance = c.amt(200_000, 1_000_000, 10_000), a = c.amt(50_000, allowance, 10_000);
    return { text: `${c.date()} ${josa(c.shop(), "이", "가")} 파산해 그 회사의 외상매출금 ${won(a)}을 회수할 수 없게 됐습니다. 대손 처리 전 외상매출금에 대한 대손충당금 잔액은 ${won(allowance)}입니다.`, lines: [
      D("대손충당금", a, "미리 쌓아 둔 대손충당금부터 써요. 자산 차감 계정이 줄어 차변이에요."),
      C("외상매출금", a, "받지 못하게 된 채권을 장부에서 지워요."),
    ], tip: "충당금이 충분하면 그 시점에 대손상각비를 다시 기록하지 않아요." };
  } },
  // h2 1-8 / h1 1-9: 충당금보다 큰 확정 대손 → 부족액은 대손상각비
  { id: "bad-debt-over", title: "대손 확정(충당금 부족)", category: "receivable", grades: BOTH, ref: "h2 1-8 · h1 1-9", build: (c) => {
    const allowance = c.amt(10_000, 300_000, 10_000), a = allowance + c.amt(50_000, 1_000_000, 10_000);
    return { text: `${c.date()} ${c.shop()}의 외상매출금 ${won(a)}이 회수불능으로 확정됐습니다. 대손 처리 전 외상매출금에 대한 대손충당금 잔액은 ${won(allowance)}입니다.`, lines: [
      D("대손충당금", allowance, "남은 충당금을 먼저 모두 써요."),
      D("대손상각비", a - allowance, `충당금으로 모자란 ${formatWon(a - allowance)}원은 이번 기간 비용(대손상각비)이에요.`),
      C("외상매출금", a, "회수할 수 없는 채권 전체를 지워요."),
    ] };
  } },
  // 원고 미수록(KcLep 기본 계정 가지급금·여비교통비) — h2 1-13의 임시 성격 구분과 같은 논리
  { id: "advance-pay", title: "출장비 가지급", category: "receivable", grades: BOTH, ref: "KcLep 기본 계정 (원고 미수록)", build: (c) => {
    const a = c.amt(200_000, 1_000_000, 50_000);
    return { text: `${c.date()} 영업부 직원의 지방 출장에 앞서 여비 개산액 ${won(a)}을 현금으로 미리 지급했습니다.`, lines: [
      D("가지급금", a, "쓰임새와 금액이 아직 확정되지 않은 지급이라 임시 자산인 가지급금에 적어요."),
      C("현금", a, "현금이 나가 자산이 줄어요."),
    ], tip: "출장에서 돌아와 정산할 때 가지급금을 여비교통비 등으로 바꿔요." };
  } },
  { id: "advance-settle", title: "가지급금 정산", category: "receivable", grades: BOTH, ref: "KcLep 기본 계정 (원고 미수록)", build: (c) => {
    const a = c.amt(300_000, 1_000_000, 50_000), used = c.amt(100_000, a - 10_000, 10_000);
    return { text: `${c.date()} 출장에서 돌아온 직원이 미리 받은 여비 ${won(a)} 중 ${won(used)}을 썼다고 정산하고 남은 돈은 현금으로 반납했습니다.`, lines: [
      D("여비교통비", used, "실제 쓴 출장비는 비용(여비교통비)이에요."),
      D("현금", a - used, "쓰고 남은 돈이 현금으로 돌아왔어요."),
      C("가지급금", a, "임시로 적어 둔 가지급금을 모두 정리해요."),
    ] };
  } },
  { id: "suspense-receive", title: "원인 불명 입금(가수금)", category: "receivable", grades: BOTH, ref: "KcLep 기본 계정 (원고 미수록)", build: (c) => {
    const a = c.amt(200_000, 3_000_000, 10_000);
    return { text: `${c.date()} 보통예금 계좌에 ${won(a)}이 입금됐는데 무슨 돈인지 아직 알 수 없습니다.`, lines: [
      D("보통예금", a, "예금은 실제로 늘었어요."),
      C("가수금", a, "원인을 모르는 입금은 확인될 때까지 임시 부채인 가수금에 적어요."),
    ] };
  } },
  { id: "suspense-settle", title: "가수금 정리", category: "receivable", grades: BOTH, ref: "KcLep 기본 계정 · h2 1-13 (원고 미수록 계정 포함)", build: (c) => {
    const ar = c.amt(200_000, 2_000_000, 10_000), dep = c.amt(100_000, 500_000, 10_000), shop = c.shop();
    return { text: `${c.date()} 지난번 원인을 몰라 가수금으로 처리한 ${won(ar + dep)}은 ${shop}의 외상매출금 회수 ${won(ar)}과 상품 주문 계약금 ${won(dep)}으로 확인됐습니다.`, lines: [
      D("가수금", ar + dep, "원인이 밝혀졌으니 임시 부채인 가수금을 없애요. 부채 감소는 차변이에요."),
      C("외상매출금", ar, "외상대금 회수분만큼 매출채권이 줄어요."),
      C("선수금", dep, "계약금은 상품을 넘길 의무, 선수금(부채)이에요."),
    ] };
  } },

  // ---------- 급여·경비 ----------
  // h2 1-13 / h1 1-15: 예수금 = 제3자에게 납부할 금액을 일시 보관하는 부채
  { id: "salary", title: "급여 지급·원천징수", category: "expense", grades: BOTH, ref: "h2 1-13 · h1 1-15", build: (c) => {
    const g = c.amt(2_000_000, 4_500_000, 10_000), w = c.amt(80_000, 400_000, 1_000);
    return { text: `${c.date()} 영업부 직원의 이달 급여 ${won(g)} 중 소득세·사회보험료 근로자 부담분 ${won(w)}을 원천징수하고 나머지를 보통예금에서 이체했습니다.`, lines: [
      D("급여", g, "직원에게 줄 급여 총액이 이번 달 비용이에요. 공제 전 금액으로 적어요."),
      C("예수금", w, "떼어 둔 세금·보험료는 나중에 국가·공단에 낼 돈이라 예수금(부채)이에요."),
      C("보통예금", g - w, "실제로 통장에서 나간 금액은 공제 후 금액이에요."),
    ] };
  } },
  // h2 1-13(예수금) · h2 1-19(복리후생비): 예수금 납부와 회사 부담분
  { id: "withholding-pay", title: "예수금 납부", category: "expense", grades: BOTH, ref: "h2 1-13 · h2 1-19", build: (c) => {
    const w = c.amt(50_000, 300_000, 1_000), co = c.amt(30_000, 200_000, 1_000);
    return { text: `${c.date()} 지난달 급여에서 떼어 둔 건강보험료 ${won(w)}과 회사 부담분 건강보험료 ${won(co)}을 함께 보통예금에서 납부했습니다.`, lines: [
      D("예수금", w, "직원 몫으로 떼어 둔 돈을 대신 냈으니 맡아 둔 부채가 줄어요."),
      D("복리후생비", co, "회사가 부담하는 직원 건강보험료는 복리후생비(비용)예요."),
      C("보통예금", w + co, "두 금액을 합친 만큼 예금이 줄어요."),
    ] };
  } },
  // h2 1-21(소모품비 지급) · h2 1-11(수선비) · h2 1-6(보험료) · h2 1-16(임차료) · h2 1-19(복리후생비)
  { id: "expense-pay", title: "경비 지급", category: "expense", grades: BOTH, ref: "h2 1-21 · h2 1-11 · h2 1-16", build: (c) => {
    const kind = c.pick([
      { acc: "소모품비", what: "사무용 소모품을 구입하고 대금", why: "사무용 소모품을 사서 바로 비용으로 처리했어요 (소모품비)." },
      { acc: "수선비", what: "사무실 복사기 고장 수리비", why: "현재 기능을 유지하는 일상 수선은 수익적 지출, 수선비(비용)예요." },
      { acc: "보험료", what: "매장 화재보험료(이번 달분)", why: "이번 기간 보험료는 비용(보험료)이에요." },
      { acc: "임차료", what: "이번 달 매장 임차료", why: "빌려 쓰는 매장의 사용료는 비용(임차료)이에요." },
      { acc: "복리후생비", what: "영업부 직원 회식비", why: "직원 복지를 위한 지출은 복리후생비(비용)예요." },
    ] as const);
    const a = c.amt(30_000, 900_000, 10_000), bank = c.chance(0.5);
    return { text: `${c.date()} ${kind.what} ${won(a)}을 ${bank ? "보통예금에서 이체해" : "현금으로"} 지급했습니다.`, lines: [
      D(kind.acc, a, `${kind.why} 비용 발생은 차변이에요.`),
      C(bank ? "보통예금" : "현금", a, bank ? "예금이 빠져나가 자산이 줄어요." : "현금이 나가 자산이 줄어요."),
    ] };
  } },
  // h2 1-13(미지급금: 통상 매입채무 외의 확정 채무) · h1 1-34(기업업무추진비) — 카드 결제 경비는 미지급금 (KcLep 관행)
  { id: "expense-card", title: "경비 카드 결제", category: "expense", grades: BOTH, ref: "h2 1-13 · h1 1-34", build: (c) => {
    const kind = c.pick([
      { acc: "복리후생비", what: "직원 야근 식대", why: "직원 복지 지출이라 복리후생비예요." },
      { acc: "소모품비", what: "사무용 소모품 구입비", why: "바로 비용 처리하는 소모품 구입이라 소모품비예요." },
      { acc: "기업업무추진비", what: "거래처 접대 식사비", why: "거래처를 위한 접대 지출은 기업업무추진비예요." },
    ] as const);
    const a = c.amt(30_000, 600_000, 1_000);
    return { text: `${c.date()} ${kind.what} ${won(a)}을 법인 신용카드로 결제했습니다.`, lines: [
      D(kind.acc, a, `${kind.why} 비용 발생은 차변이에요.`),
      C("미지급금", a, "카드 대금은 나중에 카드사에 갚을 돈이에요. 상품 매입이 아니라서 외상매입금이 아닌 미지급금이에요."),
    ], tip: "상품을 카드로 사면 외상매입금, 상품이 아닌 비용·자산을 카드로 사면 미지급금이에요." };
  } },

  // ---------- 예금·차입 ----------
  // h2 1-7: 보통예금은 현금과 별도 계정
  { id: "cash-deposit", title: "현금 예입", category: "bank", grades: BOTH, ref: "h2 1-7 · h1 1-7", build: (c) => {
    const a = c.amt(500_000, 5_000_000, 100_000);
    return { text: `${c.date()} 금고에 있던 현금 ${won(a)}을 보통예금 계좌에 입금했습니다.`, lines: [
      D("보통예금", a, "예금이 늘어 자산 증가, 차변이에요."),
      C("현금", a, "현금은 그만큼 줄어요. 둘 다 자산이라 총자산은 그대로예요."),
    ] };
  } },
  // h2 1-13 / h1 1-15: 차입금 수령은 부채 증가 (1년 안 상환 → 단기차입금)
  { id: "borrow-short", title: "단기 차입", category: "bank", grades: BOTH, ref: "h2 1-13 · h1 1-15", build: (c) => {
    const a = c.amt(1_000_000, 20_000_000, 1_000_000), months = c.pick([3, 6, 10] as const);
    return { text: `${c.date()} 은행에서 ${won(a)}을 ${months}개월 뒤 갚기로 하고 빌려 보통예금 계좌로 받았습니다.`, lines: [
      D("보통예금", a, "빌린 돈이 예금으로 들어와 자산이 늘어요."),
      C("단기차입금", a, "1년 안에 갚을 빌린 돈이라 단기차입금(부채)이에요. 수익이 아니에요."),
    ] };
  } },
  { id: "borrow-long", title: "장기 차입", category: "bank", grades: BOTH, ref: "h2 1-13 · h1 1-15", build: (c) => {
    const a = c.amt(10_000_000, 50_000_000, 1_000_000), years = c.pick([2, 3, 5] as const);
    return { text: `${c.date()} 은행에서 ${won(a)}을 ${years}년 뒤 갚기로 하고 빌려 보통예금 계좌로 받았습니다.`, lines: [
      D("보통예금", a, "빌린 돈이 예금으로 들어와 자산이 늘어요."),
      C("장기차입금", a, "갚을 날이 1년보다 뒤라 장기차입금(부채)이에요."),
    ] };
  } },
  // h2 1-13(차입금) · h2 1-16(이자비용은 영업외비용)
  { id: "repay-interest", title: "차입금 상환·이자", category: "bank", grades: BOTH, ref: "h2 1-13 · h2 1-16", build: (c) => {
    const p = c.amt(1_000_000, 10_000_000, 1_000_000), i = c.amt(10_000, 300_000, 1_000);
    return { text: `${c.date()} 단기차입금 ${won(p)}과 그 이자 ${won(i)}을 보통예금에서 이체해 갚았습니다.`, lines: [
      D("단기차입금", p, "원금을 갚아 부채가 줄어요. 부채 감소는 차변이에요."),
      D("이자비용", i, "이자는 돈을 빌려 쓴 대가, 비용(영업외비용)이에요."),
      C("보통예금", p + i, "원금과 이자를 합친 만큼 예금이 줄어요."),
    ] };
  } },
  // h2 1-16: 이자수익은 영업외수익
  { id: "interest-income", title: "예금 이자 입금", category: "bank", grades: BOTH, ref: "h2 1-16 · h1 1-18", build: (c) => {
    const a = c.amt(5_000, 200_000, 1_000);
    return { text: `${c.date()} 보통예금 이자 ${won(a)}이 보통예금 계좌에 입금됐습니다.`, lines: [
      D("보통예금", a, "예금이 늘어 자산 증가예요."),
      C("이자수익", a, "예금 이자는 영업 밖에서 생긴 수익(이자수익)이에요."),
    ] };
  } },
  // h2 1-7 · h1 1-9: 단기대여금 = 1년 이내 회수할 금전대여 채권
  { id: "lend", title: "단기 대여", category: "bank", grades: BOTH, ref: "h2 1-7 · h1 1-9", build: (c) => {
    const a = c.amt(1_000_000, 10_000_000, 500_000);
    return { text: `${c.date()} ${c.shop()}에 ${won(a)}을 6개월 뒤 돌려받기로 하고 보통예금에서 이체해 빌려주었습니다.`, lines: [
      D("단기대여금", a, "1년 안에 돌려받을 빌려준 돈, 단기대여금(자산)이에요."),
      C("보통예금", a, "예금이 빠져나가 자산이 줄어요."),
    ] };
  } },

  // ---------- 유형자산 ----------
  // h2 1-5(비품 외상 취득 → 미지급금) · h2 1-13
  { id: "equip-credit", title: "비품 외상 구입", category: "asset", grades: BOTH, ref: "h2 1-5 · h2 1-13", build: (c) => {
    const a = c.amt(300_000, 5_000_000, 10_000), item = c.pick(["업무용 컴퓨터", "사무용 책상", "복합기", "진열장"] as const);
    return { text: `${c.date()} ${c.shop()}에서 ${josa(item, "을", "를")} ${won(a)}에 구입하고 대금은 다음 달에 주기로 했습니다.`, lines: [
      D("비품", a, "오래 쓰는 사무용 집기는 유형자산인 비품이에요."),
      C("미지급금", a, "상품이 아닌 자산의 외상 대금이라 외상매입금이 아닌 미지급금이에요."),
    ], tip: "상품 외상은 외상매입금, 비품·기계 외상은 미지급금이에요." };
  } },
  // h2 1-11 / h1 1-12: 취득원가 = 매입가＋운송·설치 등 사용 준비 직접원가
  { id: "machine-install", title: "기계 구입·설치비", category: "asset", grades: BOTH, ref: "h2 1-11 · h1 1-12", build: (c) => {
    const p = c.amt(5_000_000, 30_000_000, 500_000), s = c.amt(100_000, 800_000, 10_000);
    return { text: `${c.date()} 기계 1대를 ${won(p)}에 구입해 대금은 보통예금에서 이체하고, 설치비 ${won(s)}은 현금으로 지급했습니다.`, lines: [
      D("기계장치", p + s, `사용할 수 있게 설치하는 데 든 비용은 취득원가에 더해요 (${formatWon(p)}＋${formatWon(s)}).`),
      C("보통예금", p, "기계 대금만큼 예금이 줄어요."),
      C("현금", s, "설치비만큼 현금이 줄어요."),
    ] };
  } },
  // h2 1-11 / h1 1-12: 자본적 지출 vs 수익적 지출
  { id: "repair-capital", title: "자본적·수익적 지출", category: "asset", grades: BOTH, ref: "h2 1-11 · h1 1-12", build: (c) => {
    const capital = c.chance(0.5), a = c.amt(100_000, 5_000_000, 10_000);
    const text = capital
      ? `${c.date()} 건물에 엘리베이터를 새로 설치해 내용연수가 늘어났고, 공사비 ${won(a)}을 보통예금에서 이체했습니다.`
      : `${c.date()} 건물 외벽의 도색과 깨진 유리 교체 비용 ${won(a)}을 보통예금에서 이체했습니다.`;
    return { text, lines: [
      capital
        ? D("건물", a, "내용연수를 늘리거나 가치를 높이는 자본적 지출은 자산(건물) 금액에 더해요.")
        : D("수선비", a, "현재 상태를 유지하는 일상 수선은 수익적 지출, 비용(수선비)이에요."),
      C("보통예금", a, "예금이 빠져나가 자산이 줄어요."),
    ] };
  } },
  // h2 1-12 / h1 1-13: 처분 = 누계액과 원가를 함께 제거, 순매각액−장부금액 = 처분손익 · h1 1-9(미수금)
  { id: "dispose-gain", title: "비품 처분(이익)", category: "asset", grades: BOTH, ref: "h2 1-12 · h1 1-13 · h1 1-9", build: (c) => {
    const cost = c.amt(1_000_000, 6_000_000, 100_000), dep = c.amt(100_000, cost - 200_000, 10_000), book = cost - dep;
    const price = book + c.amt(10_000, Math.max(10_000, Math.min(1_000_000, cost - book)), 10_000);
    return { text: `${c.date()} 사용하던 비품(취득원가 ${won(cost)}, 감가상각누계액 ${won(dep)})을 ${c.shop()}에 ${won(price)}에 팔고 대금은 다음 달에 받기로 했습니다.`, lines: [
      D("감가상각누계액", dep, "처분하는 자산의 누계액도 함께 없애요. 자산 차감 계정이 줄어 차변이에요."),
      D("미수금", price, "상품이 아닌 자산을 팔고 못 받은 돈은 외상매출금이 아닌 미수금이에요."),
      C("비품", cost, "비품을 취득원가 그대로 장부에서 지워요."),
      C("유형자산처분이익", price - book, `받을 돈 ${formatWon(price)}원이 장부금액 ${formatWon(book)}원(원가−누계액)보다 커서 그 차이가 처분이익이에요.`),
    ] };
  } },
  { id: "dispose-loss", title: "기계 처분(손실)", category: "asset", grades: BOTH, ref: "h2 1-12 · h1 1-13", build: (c) => {
    const cost = c.amt(3_000_000, 20_000_000, 100_000), dep = c.amt(500_000, cost - 1_000_000, 10_000), book = cost - dep;
    const price = c.amt(10_000, book - 10_000, 10_000);
    return { text: `${c.date()} 사용하던 기계장치(취득원가 ${won(cost)}, 감가상각누계액 ${won(dep)})를 ${won(price)}에 팔고 대금은 보통예금으로 받았습니다.`, lines: [
      D("감가상각누계액", dep, "처분하는 기계의 누계액을 함께 없애요."),
      D("보통예금", price, "받은 처분대금만큼 예금이 늘어요."),
      D("유형자산처분손실", book - price, `장부금액 ${formatWon(book)}원보다 ${formatWon(book - price)}원 싸게 팔아 처분손실(비용)이 생겨요.`),
      C("기계장치", cost, "기계를 취득원가 그대로 장부에서 지워요."),
    ] };
  } },

  // ---------- 결산정리 (12월 31일) ----------
  // h2 1-12 · h2 1-23: 정액법 (취득원가−잔존가치)÷내용연수, 차변 감가상각비 / 대변 감가상각누계액
  { id: "depreciation", title: "감가상각(정액법)", category: "closing", grades: BOTH, ref: "h2 1-12 · h2 1-23 · h1 1-27", build: (c) => {
    const years = c.pick([4, 5, 8, 10] as const), per = c.amt(100_000, 2_000_000, 10_000), cost = per * years, item = c.pick(["비품", "기계장치"] as const);
    return { text: `12월 31일 결산: 올해 1월 1일 취득한 ${item}(취득원가 ${won(cost)}, 잔존가치 0원, 내용연수 ${years}년)${item === "비품" ? "을" : "를"} 정액법으로 감가상각합니다.`, lines: [
      D("감가상각비", per, `(${formatWon(cost)}−0)÷${years}＝${formatWon(per)}원. 기간 사용분은 비용(감가상각비)이에요.`),
      C("감가상각누계액", per, "자산을 직접 줄이지 않고 차감 계정인 감가상각누계액에 쌓아요."),
    ] };
  } },
  // h2 1-23: 미지급 당기 비용 → 해당 비용 / 미지급비용
  { id: "accrued-interest", title: "미지급 이자", category: "closing", grades: BOTH, ref: "h2 1-23 · h1 1-27", build: (c) => {
    const a = c.amt(30_000, 500_000, 1_000);
    return { text: `12월 31일 결산: 단기차입금에 대한 올해 이자 ${won(a)}이 발생했지만 아직 지급하지 않았습니다.`, lines: [
      D("이자비용", a, "올해 쓴 돈의 대가라 아직 안 냈어도 올해 비용이에요."),
      C("미지급비용", a, "이미 발생한 비용을 아직 안 냈으니 미지급비용(부채)이에요."),
    ] };
  } },
  // h2 1-6 · h2 1-23: 전액 비용 처리한 보험료의 차기분 → 선급비용 / 보험료 (월할)
  { id: "prepaid-insurance", title: "선급 보험료", category: "closing", grades: BOTH, ref: "h2 1-6 · h2 1-23 · h1 1-27", build: (c) => {
    const month = c.amt(2, 12, 1), monthly = c.amt(10_000, 100_000, 10_000), year = monthly * 12, left = monthly * (month - 1);
    return { text: `12월 31일 결산: ${month}월 1일에 1년분 화재보험료 ${won(year)}을 지급하면서 전액 보험료(비용)로 처리했습니다. 미경과분을 월할 계산해 정리합니다.`, lines: [
      D("선급비용", left, `내년 몫 ${month - 1}개월분(${formatWon(year)}×${month - 1}/12)은 미리 낸 비용, 선급비용(자산)이에요.`),
      C("보험료", left, "올해 비용에서 내년 몫을 빼요. 비용 감소는 대변이에요."),
    ] };
  } },
  // h2 1-23: 처음 전액 비용 처리한 소모품의 미사용액 → 소모품 / 소모품비
  { id: "supplies-unused", title: "미사용 소모품", category: "closing", grades: BOTH, ref: "h2 1-23 · h1 1-27", build: (c) => {
    const bought = c.amt(200_000, 1_000_000, 10_000), left = c.amt(10_000, bought - 10_000, 10_000);
    return { text: `12월 31일 결산: 올해 소모품을 사면서 ${won(bought)}을 모두 소모품비로 처리했는데, 기말에 남은 소모품이 ${won(left)}입니다.`, lines: [
      D("소모품", left, "아직 쓰지 않은 소모품은 내년에 쓸 자산(소모품)이에요."),
      C("소모품비", left, "그만큼 올해 비용을 줄여요."),
    ] };
  } },
  // h2 1-6: 당기에 벌었으나 미수인 수익 → 미수수익 / 수익
  { id: "accrued-revenue", title: "미수 이자", category: "closing", grades: BOTH, ref: "h2 1-6 · h1 1-9", build: (c) => {
    const a = c.amt(10_000, 300_000, 1_000);
    return { text: `12월 31일 결산: 정기예금에 대한 올해 이자 ${won(a)}이 발생했지만 아직 받지 않았습니다.`, lines: [
      D("미수수익", a, "올해 벌었지만 아직 못 받은 수익은 미수수익(자산)이에요."),
      C("이자수익", a, "받지 않았어도 올해 생긴 수익이에요."),
    ] };
  } },
  // h2 1-8: 필요 충당금 − 정리 전 대변잔액 = 추가 대손상각비
  { id: "allowance", title: "대손충당금 설정", category: "closing", grades: BOTH, ref: "h2 1-8 · h1 1-9", build: (c) => {
    const ar = c.amt(5_000_000, 50_000_000, 100_000), need = ar / 100, before = c.amt(0, need - 1_000, 1_000);
    return { text: `12월 31일 결산: 외상매출금 기말잔액 ${won(ar)}에 대해 1%의 대손충당금을 보충법으로 설정합니다. 정리 전 대손충당금 잔액은 ${won(before)}입니다.`, lines: [
      D("대손상각비", need - before, `필요 충당금 ${formatWon(need)}원 − 정리 전 잔액 ${formatWon(before)}원만큼 이번 기간 비용이에요.`),
      C("대손충당금", need - before, "충당금을 그만큼 더 쌓아요. 매출채권을 차감하는 계정이라 늘면 대변이에요."),
    ] };
  } },
  // h2 1-7: 현금 실사 부족, 원인 미확인 → 현금과부족 임시 기록
  { id: "cash-short", title: "현금 실사 부족", category: "closing", grades: BOTH, ref: "h2 1-7 · h1 1-7", build: (c) => {
    const book = c.amt(300_000, 2_000_000, 10_000), short = c.amt(1_000, 50_000, 1_000);
    return { text: `${c.date()} 현금을 세어 보니 장부 잔액은 ${won(book)}인데 실제 현금은 ${won(book - short)}입니다. 원인은 아직 모릅니다.`, lines: [
      D("현금과부족", short, "원인을 찾을 때까지 차이를 임시 계정 현금과부족에 적어요."),
      C("현금", short, "장부의 현금을 실제 금액에 맞춰 줄여요."),
    ], tip: "나중에 원인이 밝혀지면 현금과부족을 원래 계정으로 바꿔요." };
  } },

  // ---------- 자본·유가증권 ----------
  // h2 1-15 / h1 1-20: 개인기업 사업주의 개인 인출 → 인출금
  { id: "owner-withdraw", title: "사업주 인출(개인기업)", category: "equity", grades: BOTH, ref: "h2 1-15 · h1 1-20", build: (c) => {
    const a = c.amt(100_000, 2_000_000, 10_000);
    return { text: `${c.date()} 개인기업 사업주가 가계 생활비로 쓰려고 사업용 현금 ${won(a)}을 가져갔습니다.`, lines: [
      D("인출금", a, "사업주의 개인 인출은 사업 비용이 아니에요. 자본을 줄이는 인출금으로 적어요."),
      C("현금", a, "사업용 현금이 줄어요."),
    ], tip: "출자는 수익이 아니고, 인출은 비용이 아니에요." };
  } },
  { id: "owner-invest", title: "사업주 추가 출자(개인기업)", category: "equity", grades: BOTH, ref: "h2 1-15 · h1 1-20", build: (c) => {
    const a = c.amt(1_000_000, 20_000_000, 1_000_000);
    return { text: `${c.date()} 개인기업 사업주가 사업 자금으로 ${won(a)}을 추가로 출자해 보통예금 계좌에 넣었습니다.`, lines: [
      D("보통예금", a, "사업 예금이 늘어요."),
      C("자본금", a, "사업주가 넣은 돈은 수익이 아니라 자본금 증가예요."),
    ] };
  } },
  // h1 1-8: 단기매매증권 취득 수수료는 취득가에 더하지 않고 수수료비용(영업외비용)
  { id: "trading-buy", title: "단기매매증권 취득", category: "equity", grades: ONLY1, ref: "h1 1-8", build: (c) => {
    const n = c.amt(100, 1_000, 10), price = c.amt(5_000, 30_000, 1_000), fee = c.amt(5_000, 50_000, 1_000);
    return { text: `${c.date()} 단기 시세차익을 얻을 목적으로 상장회사 주식 ${n}주를 1주당 ${won(price)}에 사고, 매입수수료 ${won(fee)}과 함께 보통예금에서 이체했습니다.`, lines: [
      D("단기매매증권", n * price, `주식 매입가(${n}주×${formatWon(price)}원)만 단기매매증권 원가예요.`),
      D("수수료비용", fee, "단기매매증권의 취득 수수료는 원가에 넣지 않고 비용(수수료비용)으로 처리해요."),
      C("보통예금", n * price + fee, "매입가와 수수료를 합친 만큼 예금이 줄어요."),
    ] };
  } },
  // h1 1-8: 처분손익 = 순수취액(매각가−처분수수료) − 처분 직전 장부금액
  { id: "trading-sell", title: "단기매매증권 처분", category: "equity", grades: ONLY1, ref: "h1 1-8", build: (c) => {
    const n = c.amt(100, 1_000, 10), bookPer = c.amt(5_000, 30_000, 1_000), gain = c.chance(0.5);
    const salePer = gain ? bookPer + c.amt(1_000, 5_000, 1_000) : bookPer - c.amt(1_000, Math.min(4_000, bookPer - 1_000), 1_000);
    const fee = c.amt(1_000, 20_000, 1_000), book = n * bookPer, net = n * salePer - fee;
    const diff = net - book;
    const resultLine = diff > 0
      ? C("단기매매증권처분이익", diff, `순수취액 ${formatWon(net)}원이 장부금액 ${formatWon(book)}원보다 커서 그 차이가 처분이익이에요.`)
      : D("단기매매증권처분손실", -diff, `순수취액 ${formatWon(net)}원이 장부금액 ${formatWon(book)}원보다 작아 그 차이가 처분손실이에요.`);
    return { text: `${c.date()} 보유 중인 단기매매증권 ${n}주(장부금액 1주당 ${won(bookPer)})를 1주당 ${won(salePer)}에 모두 팔고, 처분수수료 ${won(fee)}을 뺀 금액을 보통예금으로 받았습니다.`, lines: [
      D("보통예금", net, `매각대금에서 수수료를 뺀 순수취액(${n}×${formatWon(salePer)}−${formatWon(fee)})만큼 예금이 늘어요.`),
      C("단기매매증권", book, "판 주식을 처분 직전 장부금액으로 지워요."),
      resultLine,
    ], tip: "처분수수료는 처분손익에서 정리해요. 처분손익은 순수취액과 장부금액의 차이예요." };
  } },
  // h1 1-8: 기말 공정가치 평가, 평가손익은 당기손익
  { id: "trading-value", title: "단기매매증권 기말 평가", category: "equity", grades: ONLY1, ref: "h1 1-8", build: (c) => {
    const n = c.amt(100, 1_000, 10), bookPer = c.amt(5_000, 30_000, 1_000), up = c.chance(0.5);
    const fairPer = up ? bookPer + c.amt(1_000, 5_000, 1_000) : bookPer - c.amt(1_000, Math.min(4_000, bookPer - 1_000), 1_000);
    const diff = n * (fairPer - bookPer);
    const lines = up
      ? [D("단기매매증권", diff, "공정가치가 올라 자산 금액을 늘려요."), C("단기매매증권평가이익", diff, `${n}주×(${formatWon(fairPer)}−${formatWon(bookPer)})원은 당기손익인 평가이익이에요.`)]
      : [D("단기매매증권평가손실", -diff, `${n}주×(${formatWon(bookPer)}−${formatWon(fairPer)})원은 당기손익인 평가손실이에요.`), C("단기매매증권", -diff, "공정가치가 내려 자산 금액을 줄여요.")];
    return { text: `12월 31일 결산: 단기매매증권 ${n}주의 장부금액은 1주당 ${won(bookPer)}이고, 기말 공정가치는 1주당 ${won(fairPer)}입니다.`, lines };
  } },
  // h1 1-16: 할증발행 — 액면은 자본금, 초과분은 주식발행초과금, 직접 발행비는 초과금에서 차감
  { id: "stock-issue", title: "주식 할증발행", category: "equity", grades: ONLY1, ref: "h1 1-16", build: (c) => {
    const n = c.amt(1_000, 10_000, 500), face = 5_000, price = c.amt(6_000, 12_000, 1_000);
    const cost = c.amt(10_000, Math.min(500_000, n * (price - face) - 10_000), 10_000);
    return { text: `${c.date()} 주식 ${formatWon(n)}주(1주당 액면 ${won(face)})를 1주당 ${won(price)}에 발행하고, 주식 발행비 ${won(cost)}을 뺀 금액을 보통예금으로 받았습니다.`, lines: [
      D("보통예금", n * price - cost, "발행대금에서 발행비를 뺀 만큼 예금이 늘어요."),
      C("자본금", n * face, `자본금은 발행 주식수×액면금액(${formatWon(n)}×${formatWon(face)})이에요.`),
      C("주식발행초과금", n * (price - face) - cost, "액면을 넘는 금액에서 직접 발행비를 뺀 나머지가 주식발행초과금(자본잉여금)이에요."),
    ], tip: "주식 발행은 자본거래라 수익이 아니에요." };
  } },
  // h1 1-17: 자기주식은 취득원가로 자본조정(차감)
  { id: "treasury-buy", title: "자기주식 취득", category: "equity", grades: ONLY1, ref: "h1 1-17", build: (c) => {
    const n = c.amt(100, 2_000, 100), price = c.amt(6_000, 15_000, 1_000);
    return { text: `${c.date()} 회사가 발행한 자기 회사 주식 ${formatWon(n)}주를 1주당 ${won(price)}에 사들이고 대금은 보통예금에서 이체했습니다.`, lines: [
      D("자기주식", n * price, "회사가 되산 자기 주식은 자산이 아니라 자본을 줄이는 자본조정(자기주식)이에요. 취득원가로 적어요."),
      C("보통예금", n * price, "대금만큼 예금이 줄어요."),
    ] };
  } },

  // ---------- 부가가치세 (1급: 매입매출전표 하단 분개) ----------
  // h1 1-35: 과세 세금계산서 외상 매입 → 원재료(여기서는 상품)·부가세대급금 / 외상매입금
  { id: "vat-buy", title: "과세 매입(세금계산서)", category: "vat", grades: ONLY1, ref: "h1 1-34 · h1 1-35", build: (c) => {
    const s = c.amt(500_000, 8_000_000, 10_000), v = s / 10;
    return { text: `${c.date()} ${c.shop()}에서 상품을 매입하고 전자세금계산서(공급가액 ${won(s)}, 부가가치세 ${won(v)})를 받았습니다. 대금은 외상입니다. (매입매출전표 51.과세 하단 분개)`, lines: [
      D("상품", s, "공급가액이 상품 원가예요. 공제받을 부가세는 원가에 넣지 않아요."),
      D("부가세대급금", v, "공제받을 매입세액은 나중에 매출세액에서 빼는 자산, 부가세대급금이에요."),
      C("외상매입금", s + v, "부가세를 포함한 공급대가 전체를 갚아야 해요."),
    ] };
  } },
  // h1 1-34: 공급가액×10% 거래징수 — 받은 매출세액은 부가세예수금(KcLep 기본 계정, 원고 미수록)
  { id: "vat-sell", title: "과세 매출(세금계산서)", category: "vat", grades: ONLY1, ref: "h1 1-34 · h1 1-35 (부가세예수금은 KcLep 기본 계정)", build: (c) => {
    const s = c.amt(500_000, 9_000_000, 10_000), v = s / 10;
    return { text: `${c.date()} ${c.shop()}에 상품을 판매하고 전자세금계산서(공급가액 ${won(s)}, 부가가치세 ${won(v)})를 발급했습니다. 대금은 외상입니다. (매입매출전표 11.과세 하단 분개)`, lines: [
      D("외상매출금", s + v, "부가세를 포함한 공급대가 전체가 받을 매출채권이에요."),
      C("상품매출", s, "매출(과세표준)은 부가세를 뺀 공급가액이에요."),
      C("부가세예수금", v, "고객에게 받은 부가세는 국가에 낼 돈이라 부가세예수금(부채)이에요."),
    ] };
  } },
  // h1 1-35: 카드·현금영수증은 별도 유형 — 비품 카드 매입(57.카과)
  { id: "vat-card-equip", title: "비품 카드 매입(공제)", category: "vat", grades: ONLY1, ref: "h1 1-35", build: (c) => {
    const s = c.amt(300_000, 3_000_000, 10_000), v = s / 10;
    return { text: `${c.date()} ${c.shop()}에서 업무용 복합기를 사고 법인 신용카드로 결제했습니다 (공급가액 ${won(s)}, 부가가치세 ${won(v)}, 매입세액 공제 대상). (매입매출전표 57.카과 하단 분개)`, lines: [
      D("비품", s, "공급가액이 비품 취득원가예요."),
      D("부가세대급금", v, "공제받을 매입세액이에요."),
      C("미지급금", s + v, "상품이 아닌 자산의 카드 대금이라 미지급금이에요."),
    ] };
  } },
  // h1 1-34: 기업업무추진비 관련 매입세액은 불공제 → 세액까지 비용에 포함 (54.불공)
  { id: "vat-nondeduct", title: "불공제 매입(기업업무추진비)", category: "vat", grades: ONLY1, ref: "h1 1-34 · h1 1-35", build: (c) => {
    const s = c.amt(100_000, 2_000_000, 10_000), v = s / 10;
    return { text: `${c.date()} 거래처에 줄 선물을 ${c.shop()}에서 사고 전자세금계산서(공급가액 ${won(s)}, 부가가치세 ${won(v)})를 받았습니다. 대금은 보통예금에서 이체했습니다. (매입매출전표 54.불공 하단 분개)`, lines: [
      D("기업업무추진비", s + v, `기업업무추진비 관련 매입세액은 공제받지 못해 세액까지 비용에 넣어요 (${formatWon(s)}＋${formatWon(v)}).`),
      C("보통예금", s + v, "공급대가 전체가 예금에서 나가요."),
    ], tip: "불공제 매입세액은 부가세대급금으로 남기지 않아요." };
  } },
];

/* ------------------------------------------------------------------ 문제 만들기 */

export type JournalQuestion = {
  taskId: string;
  title: string;
  category: JournalCategory;
  text: string;
  /** 같은 쪽·같은 계정을 합친 모범 분개 */
  lines: JournalModelLine[];
  tip?: string;
};

/** 같은 쪽·같은 계정 줄을 합친다 (계정은 표준 이름으로, 목록에 없는 이름은 그대로) */
export function mergeLines<T extends JournalLine>(lines: readonly T[]): JournalLine[] {
  const out: JournalLine[] = [];
  for (const line of lines) {
    const account = canonicalAccount(line.account) ?? String(line.account ?? "").replace(/\s+/g, "");
    if (!account) continue;
    const amount = Number.isFinite(line.amount) ? line.amount : 0;
    const same = out.find((o) => o.side === line.side && o.account === account);
    if (same) same.amount += amount; else out.push({ side: line.side, account, amount });
  }
  return out;
}

function mergeModel(lines: readonly JournalModelLine[]): JournalModelLine[] {
  const out: JournalModelLine[] = [];
  for (const line of lines) {
    const account = canonicalAccount(line.account) ?? line.account;
    const same = out.find((o) => o.side === line.side && o.account === account);
    if (same) { same.amount += line.amount; same.why = `${same.why} ${line.why}`; } else out.push({ ...line, account });
  }
  // 차변 먼저, 그다음 대변 (원래 순서 유지)
  return [...out.filter((l) => l.side === "차변"), ...out.filter((l) => l.side === "대변")];
}

export function tasksFor(grade: JournalGrade, category?: JournalCategory | "all"): JournalTask[] {
  return JOURNAL_TASKS.filter((t) => t.grades.includes(grade) && (!category || category === "all" || t.category === category));
}

export function buildJournalQuestion(task: JournalTask, rand: Rand = Math.random): JournalQuestion {
  const built = task.build(makeCtx(rand));
  return { taskId: task.id, title: task.title, category: task.category, text: built.text, lines: mergeModel(built.lines), tip: built.tip };
}

/** 급수·분야에 맞는 거래 하나. 직전 템플릿(avoid)은 되도록 피한다 */
export function makeJournalQuestion(grade: JournalGrade, category: JournalCategory | "all" = "all", rand: Rand = Math.random, avoid?: string): JournalQuestion {
  let pool = tasksFor(grade, category);
  if (!pool.length) pool = tasksFor(grade);
  const fresh = pool.length > 1 && avoid ? pool.filter((t) => t.id !== avoid) : pool;
  const r = rand();
  const task = fresh[Math.floor((r >= 0 && r < 1 ? r : 0) * fresh.length)];
  return buildJournalQuestion(task, rand);
}

/* ------------------------------------------------------------------ 채점 */

export type JournalFeedback =
  | { status: "ok"; side: JournalSide; account: string; expected: number }
  | { status: "amount"; side: JournalSide; account: string; expected: number; given: number }
  | { status: "side"; side: JournalSide; account: string; expected: number; given: number }
  | { status: "missing"; side: JournalSide; account: string; expected: number }
  | { status: "extra"; side: JournalSide; account: string; given: number; known: boolean };

export type JournalResult = {
  correct: boolean;
  feedback: JournalFeedback[];
  debit: number;
  credit: number;
  balanced: boolean;
};

export function sumSide(lines: readonly JournalLine[], side: JournalSide): number {
  return lines.reduce((s, l) => s + (l.side === side && Number.isFinite(l.amount) ? l.amount : 0), 0);
}

/**
 * 다중집합 비교: 줄 순서는 상관없고, 같은 쪽·같은 계정 줄은 합쳐서 본다.
 * 계정이 반대쪽에만 있으면 "side", 금액만 다르면 "amount", 없으면 "missing", 모범 분개에 없는 줄은 "extra".
 */
export function gradeJournal(question: Pick<JournalQuestion, "lines">, input: readonly JournalLine[]): JournalResult {
  const given = mergeLines(input);
  const expected = mergeLines(question.lines);
  const used = new Set<number>();
  const feedback: JournalFeedback[] = [];
  for (const exp of expected) {
    const i = given.findIndex((g, k) => !used.has(k) && g.side === exp.side && g.account === exp.account);
    if (i >= 0) {
      used.add(i);
      feedback.push(given[i].amount === exp.amount
        ? { status: "ok", side: exp.side, account: exp.account, expected: exp.amount }
        : { status: "amount", side: exp.side, account: exp.account, expected: exp.amount, given: given[i].amount });
      continue;
    }
    const other = given.findIndex((g, k) => !used.has(k) && g.side !== exp.side && g.account === exp.account && !expected.some((e) => e.side === g.side && e.account === g.account));
    if (other >= 0) {
      used.add(other);
      feedback.push({ status: "side", side: exp.side, account: exp.account, expected: exp.amount, given: given[other].amount });
      continue;
    }
    feedback.push({ status: "missing", side: exp.side, account: exp.account, expected: exp.amount });
  }
  given.forEach((g, k) => {
    if (!used.has(k)) feedback.push({ status: "extra", side: g.side, account: g.account, given: g.amount, known: canonicalAccount(g.account) !== null });
  });
  const debit = sumSide(given, "차변"), credit = sumSide(given, "대변");
  return { correct: feedback.every((f) => f.status === "ok"), feedback, debit, credit, balanced: debit === credit };
}

/* ------------------------------------------------------------------ 기록 */

export const JOURNAL_STATS_KEY = "passmate:practical:journal:stats";
export type JournalStats = Partial<Record<JournalGrade, { tried: number; correct: number; best: number }>>;
