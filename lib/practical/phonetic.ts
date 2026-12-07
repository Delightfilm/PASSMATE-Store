/**
 * 항공무선통신사 실기(무선통신술) 통화표 송·수신 연습용 데이터와 순수 함수.
 *
 * 근거 (2026-12-08 확인)
 * - KCA 자격검정안내 · 항공무선통신사 (https://www.cq.or.kr/qh_quagm02_003.do)
 *   실기 무선통신술: "영문보통어를 전파관계법규에서 정한 영문통화표에 따라 1분간 50자의 속도로 3분간 구술에 의한 송신 및 수신"
 * - 전파관계법규의 영문통화표 = 「무선국의 운용 등에 관한 규정」 [별표 1] 4. 나. 영문 통화표
 *   문자는 ICAO·ITU와 같은 Alfa~Zulu, 숫자는 NADAZERO~NOVENINE 합성형이다.
 *   고시 인쇄본은 K를 "Kiro", Z를 "Julu"로 적었지만 발음 안내가 KEY LOH·ZOO LOO라서 Kilo·Zulu의 오기로 본다.
 *   (원고 hr CORE 1-1·L04 및 source/HR_PHONETIC_SCOPE_DIFFERENCES_1123.json과 같은 판단) 채점은 두 인쇄형도 받아 준다.
 * - 필기 영어 과목의 ICAO 숫자 발음(TREE·FIFE·NINER)은 다른 표다. 실기 통화표 채점에 섞지 않는다.
 */

export type PhoneticKind = "letter" | "digit";
export type PhoneticEntry = {
  /** 문자 하나 (A~Z, 0~9) */
  char: string;
  /** 통화 단어 (대문자 표기) */
  word: string;
  /** 고시의 발음 안내 */
  say: string;
  /** 브라우저 음성 합성에 넘길 읽기 문자열 (영어 음성이 자연스럽게 읽도록 소문자·띄어쓰기) */
  speak: string;
  kind: PhoneticKind;
  /** 고시 인쇄본 표기가 단어와 다를 때 그 표기 (채점에서도 받아 준다) */
  printed?: string;
};

export const PHONETIC_LETTERS: readonly PhoneticEntry[] = [
  { char: "A", word: "ALFA", say: "AL FAH", speak: "alfa", kind: "letter" },
  { char: "B", word: "BRAVO", say: "BRAH VOH", speak: "bravo", kind: "letter" },
  { char: "C", word: "CHARLIE", say: "CHAR LEE 또는 SHAR LEE", speak: "charlie", kind: "letter" },
  { char: "D", word: "DELTA", say: "DELL TAH", speak: "delta", kind: "letter" },
  { char: "E", word: "ECHO", say: "ECK OH", speak: "echo", kind: "letter" },
  { char: "F", word: "FOXTROT", say: "FOKS TROT", speak: "foxtrot", kind: "letter" },
  { char: "G", word: "GOLF", say: "GOLF", speak: "golf", kind: "letter" },
  { char: "H", word: "HOTEL", say: "HOH TELL", speak: "hotel", kind: "letter" },
  { char: "I", word: "INDIA", say: "IN DEE AH", speak: "india", kind: "letter" },
  { char: "J", word: "JULIETT", say: "JEW LEE ETT", speak: "juliett", kind: "letter" },
  { char: "K", word: "KILO", say: "KEY LOH", speak: "kilo", kind: "letter", printed: "KIRO" },
  { char: "L", word: "LIMA", say: "LEE MAH", speak: "lima", kind: "letter" },
  { char: "M", word: "MIKE", say: "MIKE", speak: "mike", kind: "letter" },
  { char: "N", word: "NOVEMBER", say: "NO VEM BER", speak: "november", kind: "letter" },
  { char: "O", word: "OSCAR", say: "OSS CAH", speak: "oscar", kind: "letter" },
  { char: "P", word: "PAPA", say: "PAH PAH", speak: "papa", kind: "letter" },
  { char: "Q", word: "QUEBEC", say: "KEH BECK", speak: "quebec", kind: "letter" },
  { char: "R", word: "ROMEO", say: "ROW ME OH", speak: "romeo", kind: "letter" },
  { char: "S", word: "SIERRA", say: "SEE AIR RAH", speak: "sierra", kind: "letter" },
  { char: "T", word: "TANGO", say: "TANG GO", speak: "tango", kind: "letter" },
  { char: "U", word: "UNIFORM", say: "YOU NEE FORM 또는 OO NEE FORM", speak: "uniform", kind: "letter" },
  { char: "V", word: "VICTOR", say: "VIK TAH", speak: "victor", kind: "letter" },
  { char: "W", word: "WHISKEY", say: "WISS KEY", speak: "whiskey", kind: "letter" },
  { char: "X", word: "X-RAY", say: "ECKS RAY", speak: "x-ray", kind: "letter" },
  { char: "Y", word: "YANKEE", say: "YANG KEY", speak: "yankee", kind: "letter" },
  { char: "Z", word: "ZULU", say: "ZOO LOO", speak: "zulu", kind: "letter", printed: "JULU" },
];

export const PHONETIC_DIGITS: readonly PhoneticEntry[] = [
  { char: "0", word: "NADAZERO", say: "NAH-DAH-ZAY-ROH", speak: "nada zero", kind: "digit" },
  { char: "1", word: "UNAONE", say: "OO-NAH-WUN", speak: "oona one", kind: "digit" },
  { char: "2", word: "BISSOTWO", say: "BEES-SOH-TOO", speak: "beesso two", kind: "digit" },
  { char: "3", word: "TERRATHREE", say: "TAY-RAH-TREE", speak: "terra tree", kind: "digit" },
  { char: "4", word: "KARTEFOUR", say: "KAR-TAY-FOWER", speak: "kartay fower", kind: "digit" },
  { char: "5", word: "PANTAFIVE", say: "PAN-TAH-FIVE", speak: "panta five", kind: "digit" },
  { char: "6", word: "SOXISIX", say: "SOK-SEE-SIX", speak: "soksee six", kind: "digit" },
  { char: "7", word: "SETTESEVEN", say: "SAY-TAY-SEVEN", speak: "saytay seven", kind: "digit" },
  { char: "8", word: "OKTOEIGHT", say: "OK-TOH-AIT", speak: "okto eight", kind: "digit" },
  { char: "9", word: "NOVENINE", say: "NO-VAY-NINER", speak: "novay niner", kind: "digit" },
];

export const PHONETIC_TABLE: readonly PhoneticEntry[] = [...PHONETIC_LETTERS, ...PHONETIC_DIGITS];

export const PHONETIC_SOURCE = {
  examUrl: "https://www.cq.or.kr/qh_quagm02_003.do",
  examText: "영문보통어를 전파관계법규에서 정한 영문통화표에 따라 1분간 50자의 속도로 3분간 구술에 의한 송신 및 수신",
  passText: "과목당 100점을 만점으로 하여 매과목 40점 이상, 전과목 평균 60점 이상",
  tableName: "「무선국의 운용 등에 관한 규정」 별표 1 영문 통화표",
  examCpm: 50,
  examMinutes: 3,
} as const;

export const PHONETIC_STATS_KEY = "passmate.practical.phonetic.v1";

/** 모드별 누적 기록 (localStorage) */
export type PhoneticModeStats = { rounds: number; total: number; correct: number; best: number };
export type PhoneticStats = { send?: PhoneticModeStats; receive?: PhoneticModeStats; cards?: { seen: number; known: number } };

const BY_CHAR = new Map(PHONETIC_TABLE.map((e) => [e.char, e]));
const BY_WORD = new Map<string, string>();
for (const e of PHONETIC_TABLE) {
  BY_WORD.set(squash(e.word), e.char);
  if (e.printed) BY_WORD.set(squash(e.printed), e.char);
}
const MAX_WORD = Math.max(...Array.from(BY_WORD.keys(), (w) => w.length));

/** 하이픈·공백을 빼고 대문자로 맞춘 비교용 단어 */
function squash(word: string): string {
  return word.toUpperCase().replace(/[^A-Z]/g, "");
}

export function entryFor(char: string): PhoneticEntry | null {
  return BY_CHAR.get(char.toUpperCase()) ?? null;
}
export function wordForChar(char: string): string | null {
  return entryFor(char)?.word ?? null;
}
/** 통화 단어 하나를 문자로 (대소문자·하이픈 무시, 철자는 정확해야 함) */
export function charForWord(word: string): string | null {
  return BY_WORD.get(squash(word)) ?? null;
}

/** 연습 문자열을 비교용으로: 대문자, 문자·숫자만 */
export function normalizeChars(text: string): string {
  return text.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/** 문자열 → 통화 단어 목록 (공백 등 표에 없는 문자는 건너뜀) */
export function textToPhonetic(text: string): string[] {
  return Array.from(normalizeChars(text), (ch) => BY_CHAR.get(ch)!.word);
}

/**
 * 입력한 통화 단어들을 토큰으로 나눈다.
 * 띄어쓰기·쉼표·대소문자는 너그럽게, 철자는 엄격하게 본다.
 * 붙여 쓴 단어(ALFABRAVO)는 표 단어로 완전히 나뉠 때만 풀어 준다.
 */
export function tokenizePhonetic(input: string): { token: string; char: string | null }[] {
  const joined = input.toUpperCase().replace(/\bX[\s\-–]+RAY\b/g, "XRAY");
  const raw = joined.split(/[\s,./·;|]+/).map((t) => t.replace(/[^A-Z0-9-]/g, "")).filter(Boolean);
  const out: { token: string; char: string | null }[] = [];
  for (const token of raw) {
    const direct = charForWord(token);
    if (direct) { out.push({ token, char: direct }); continue; }
    const split = splitJoined(squash(token));
    if (split) { for (const part of split) out.push({ token: part, char: BY_WORD.get(part)! }); continue; }
    out.push({ token, char: null });
  }
  return out;
}

/** 붙여 쓴 통화 단어를 표 단어로 완전히 나눌 수 있으면 나눈 목록을 돌려준다 */
function splitJoined(s: string): string[] | null {
  if (!s) return null;
  const memo = new Map<number, string[] | null>();
  const walk = (i: number): string[] | null => {
    if (i === s.length) return [];
    if (memo.has(i)) return memo.get(i)!;
    let found: string[] | null = null;
    for (let len = Math.min(MAX_WORD, s.length - i); len >= 4 && !found; len--) {
      const part = s.slice(i, i + len);
      if (BY_WORD.has(part)) { const rest = walk(i + len); if (rest) found = [part, ...rest]; }
    }
    memo.set(i, found);
    return found;
  };
  const parts = walk(0);
  return parts && parts.length > 1 ? parts : null;
}

/** 통화 단어 입력 → 문자열 (모르는 단어는 unknown에 모으고 문자열에는 ?로 남김) */
export function phoneticToText(input: string): { text: string; unknown: string[] } {
  const tokens = tokenizePhonetic(input);
  return { text: tokens.map((t) => t.char ?? "?").join(""), unknown: tokens.filter((t) => !t.char).map((t) => t.token) };
}

// ---------- 문제 만들기 ----------

export type PhoneticContent = "plain" | "letters" | "mixed";
export const PHONETIC_CONTENTS: readonly { id: PhoneticContent; label: string; detail: string }[] = [
  { id: "plain", label: "영문 보통어", detail: "시험처럼 평범한 영어 낱말을 한 글자씩" },
  { id: "letters", label: "문자 5자 조", detail: "A~Z를 5자씩 무작위로" },
  { id: "mixed", label: "문자·숫자 5자 조", detail: "A~Z와 0~9를 섞어 5자씩" },
];

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const ALNUM = LETTERS + "0123456789";

/** 연습용 평범한 영어 낱말 (자체 선정, 철자 연습용) */
export const PLAIN_WORDS: readonly string[] = [
  "AIR", "ANSWER", "BACK", "BLUE", "BRIDGE", "CALL", "CHECK", "CITY", "CLEAR", "CLOUD", "COAST", "COLD", "DAY", "DELAY", "EAST", "ENGINE",
  "FIELD", "FIRE", "FLIGHT", "FOG", "FUEL", "GATE", "GOOD", "GREEN", "GROUND", "HEAVY", "HIGH", "HOLD", "HOUR", "ISLAND", "JUMP", "KEEP",
  "KNOW", "LAKE", "LAND", "LEFT", "LIGHT", "LINE", "LOW", "MAP", "MESSAGE", "MORNING", "NIGHT", "NORTH", "OCEAN", "OPEN", "PILOT", "PLAN",
  "POINT", "POWER", "QUICK", "QUIET", "RADIO", "RAIN", "READY", "REPORT", "RIGHT", "RIVER", "ROUTE", "RUNWAY", "SAFE", "SIGNAL", "SKY", "SLOW",
  "SNOW", "SOUTH", "SPEED", "STATION", "STORM", "SUN", "TAXI", "TIME", "TOWER", "TRAFFIC", "VALLEY", "VOICE", "WAIT", "WATER", "WEATHER", "WEST",
  "WIND", "WING", "WORK", "YELLOW", "ZONE",
];

type Rand = () => number;
const pick = <T,>(list: readonly T[] | string, rand: Rand): T => list[Math.floor(rand() * list.length)] as T;

/** 무작위 5자(기본) 조 count개. mixed는 조마다 숫자가 하나 이상 섞이도록 */
export function makeGroups(count: number, kind: "letters" | "mixed", rand: Rand = Math.random, size = 5): string[] {
  const groups: string[] = [];
  for (let g = 0; g < count; g++) {
    let s = "";
    for (let i = 0; i < size; i++) s += pick<string>(kind === "letters" ? LETTERS : ALNUM, rand);
    if (kind === "mixed" && !/\d/.test(s)) {
      const at = Math.floor(rand() * size);
      s = s.slice(0, at) + String(Math.floor(rand() * 10)) + s.slice(at + 1);
    }
    groups.push(s);
  }
  return groups;
}

/** 글자 수가 targetChars 이상이 되도록 영어 낱말을 고른다 (같은 낱말이 연달아 나오지 않게) */
export function makePlainWords(targetChars: number, rand: Rand = Math.random): string[] {
  const words: string[] = [];
  let chars = 0;
  while (chars < targetChars) {
    let w = pick(PLAIN_WORDS, rand);
    if (w === words[words.length - 1]) w = PLAIN_WORDS[(PLAIN_WORDS.indexOf(w) + 1) % PLAIN_WORDS.length];
    words.push(w);
    chars += w.length;
  }
  return words;
}

/** 내용 종류와 목표 글자 수로 연습 문제(낱말·조 목록)를 만든다 */
export function makePhoneticItems(content: PhoneticContent, targetChars: number, rand: Rand = Math.random): string[] {
  if (content === "plain") return makePlainWords(targetChars, rand);
  return makeGroups(Math.max(1, Math.ceil(targetChars / 5)), content, rand);
}

/** 1분에 cpm자를 읽을 때 한 글자에 주는 시간(ms) */
export function slotMs(cpm: number): number {
  return Math.round(60000 / Math.max(1, cpm));
}

// ---------- 채점 ----------

type Step<T> = { op: "match" | "sub" | "del"; expected: T; got: T | null } | { op: "ins"; expected: null; got: T };

/** 편집 거리 정렬: 한 칸 빠지거나 더해져도 뒤 칸이 모두 틀리지 않게 */
function align<T>(expected: readonly T[], got: readonly T[], eq: (a: T, b: T) => boolean): Step<T>[] {
  const n = expected.length, m = got.length;
  const d: number[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (eq(expected[i - 1], got[j - 1]) ? 0 : 1));
  }
  const steps: Step<T>[] = [];
  let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (eq(expected[i - 1], got[j - 1]) ? 0 : 1)) {
      steps.push({ op: eq(expected[i - 1], got[j - 1]) ? "match" : "sub", expected: expected[i - 1], got: got[j - 1] }); i--; j--;
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
      steps.push({ op: "del", expected: expected[i - 1], got: null }); i--;
    } else {
      steps.push({ op: "ins", expected: null, got: got[j - 1] }); j--;
    }
  }
  return steps.reverse();
}

export type GradeItem = { char: string; expected: string; got: string | null; ok: boolean };
export type GradeResult = { total: number; correct: number; score: number; items: GradeItem[]; extra: string[] };

const scoreOf = (correct: number, total: number, extra: number) => (total === 0 ? 0 : Math.max(0, Math.round(((correct - extra * 0.5) / total) * 100)));

/**
 * 송신 채점: 보여 준 문자(text)를 통화 단어로 바르게 입력했는지.
 * 대소문자·띄어쓰기·하이픈은 너그럽게, 철자(ALPHA·JULIET 등)는 엄격하게 본다.
 * 남는 단어는 extra로 모으고 하나당 0.5자만큼 깎는다.
 */
export function gradeSend(text: string, typed: string): GradeResult {
  const chars = Array.from(normalizeChars(text));
  const tokens = tokenizePhonetic(typed);
  const steps = align(chars, tokens.map((t) => t.char ?? `?${t.token}`), (a, b) => a === b);
  const tokenByIndex = [...tokens];
  const items: GradeItem[] = [];
  const extra: string[] = [];
  let k = 0;
  for (const s of steps) {
    if (s.op === "ins") { extra.push(tokenByIndex[k++].token); continue; }
    const token = s.op === "del" ? null : tokenByIndex[k++].token;
    items.push({ char: s.expected, expected: BY_CHAR.get(s.expected)!.word, got: token, ok: s.op === "match" });
  }
  const correct = items.filter((i) => i.ok).length;
  return { total: chars.length, correct, score: scoreOf(correct, chars.length, extra.length), items, extra };
}

/**
 * 수신 채점: 들은 통화 단어를 문자로 바르게 받아 적었는지.
 * 대소문자·띄어쓰기는 무시하고 글자 단위로 맞춘다.
 */
export function gradeReceive(text: string, typed: string): GradeResult {
  const chars = Array.from(normalizeChars(text));
  const got = Array.from(normalizeChars(typed));
  const steps = align(chars, got, (a, b) => a === b);
  const items: GradeItem[] = [];
  const extra: string[] = [];
  for (const s of steps) {
    if (s.op === "ins") { extra.push(s.got); continue; }
    items.push({ char: s.expected, expected: s.expected, got: s.got, ok: s.op === "match" });
  }
  const correct = items.filter((i) => i.ok).length;
  return { total: chars.length, correct, score: scoreOf(correct, chars.length, extra.length), items, extra };
}
