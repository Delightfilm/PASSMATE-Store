/**
 * 컴퓨터활용능력 실기 계산작업 연습용 작은 수식 엔진.
 * eval·Function을 쓰지 않고 수식을 직접 읽어 계산한다. Excel 2021(LTSC)의 동작을 따르되
 * 연습 문제에 필요한 범위만 구현한다. 근사 처리한 부분은 각 함수 옆에 적었다.
 */

export type ErrorCode = "#DIV/0!" | "#N/A" | "#VALUE!" | "#REF!" | "#NAME?" | "#NUM!";

/** 셀 값으로 쓰이는 Excel 오류 (#N/A 등) */
export class SheetError {
  readonly error: ErrorCode;
  constructor(code: ErrorCode) { this.error = code; }
  toString() { return this.error; }
}

/** Excel이 입력 자체를 받아 주지 않는 수식 (괄호·쉼표·인수 개수 오류 등) */
export class FormulaSyntaxError extends Error {
  constructor(message: string) { super(message); this.name = "FormulaSyntaxError"; }
}

export type CellInput = string | number | boolean;
/** 셀 주소(A1) → 입력값. "="로 시작하는 문자열은 수식이다. 빈 문자열은 빈 셀로 본다. */
export type Sheet = Record<string, CellInput>;
export type SheetValue = number | string | boolean | SheetError;
/** 빈 셀은 null */
export type CellResult = SheetValue | null;

type Scalar = CellResult;
interface RangeVal { kind: "range"; c1: number; r1: number; c2: number; r2: number }
interface ArrVal { kind: "array"; rows: Scalar[][] }
type Val = Scalar | RangeVal | ArrVal;

const MAX_COL = 16384;
const MAX_ROW = 1048576;
const ERROR_CODES: ErrorCode[] = ["#DIV/0!", "#N/A", "#VALUE!", "#REF!", "#NAME?", "#NUM!"];

const fail = (code: ErrorCode): never => { throw new SheetError(code); };
const syntax = (message: string): never => { throw new FormulaSyntaxError(message); };
export const isSheetError = (v: unknown): v is SheetError => v instanceof SheetError;

// ---------------------------------------------------------------- 주소

export function colToLetters(col: number): string {
  let s = "";
  let c = col;
  while (c > 0) { const m = (c - 1) % 26; s = String.fromCharCode(65 + m) + s; c = Math.floor((c - 1) / 26); }
  return s;
}
export function lettersToCol(letters: string): number {
  let n = 0;
  for (const ch of letters.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n;
}
export const toAddress = (col: number, row: number) => `${colToLetters(col)}${row}`;
export function parseAddress(address: string): { col: number; row: number } | null {
  const m = /^\$?([A-Za-z]{1,3})\$?(\d+)$/.exec(address.trim());
  if (!m) return null;
  const col = lettersToCol(m[1]);
  const row = Number(m[2]);
  return col >= 1 && col <= MAX_COL && row >= 1 && row <= MAX_ROW ? { col, row } : null;
}

// ---------------------------------------------------------------- 날짜 (1900 날짜 체계)

const DAY_MS = 86400000;
const EPOCH = Date.UTC(1899, 11, 30);

/** DATE(연,월,일)의 일련번호. 월·일이 넘치면 다음 달·해로 넘긴다. 1900년 2월 29일 버그도 Excel처럼 둔다. */
export function dateSerial(year: number, month: number, day: number): number {
  let y = Math.trunc(year);
  if (y >= 0 && y < 1900) y += 1900;
  if (y < 1900 || y > 9999) fail("#NUM!");
  const d = new Date(0);
  d.setUTCFullYear(y, Math.trunc(month) - 1, Math.trunc(day));
  let serial = Math.round((d.getTime() - EPOCH) / DAY_MS);
  if (serial < 61) serial -= 1;
  if (serial < 0 || serial > 2958465) fail("#NUM!");
  return serial;
}
export function serialToDate(serial: number): { y: number; m: number; d: number } {
  const s = Math.floor(serial);
  if (s < 0 || s > 2958465) fail("#NUM!");
  if (s === 0) return { y: 1900, m: 1, d: 0 };
  if (s === 60) return { y: 1900, m: 2, d: 29 };
  const date = new Date(EPOCH + (s < 60 ? s + 1 : s) * DAY_MS);
  return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
}
/** 0=일요일 … 6=토요일 (Excel 일련번호 기준) */
const dayOfWeek = (serial: number) => (((Math.floor(serial) - 1) % 7) + 7) % 7;

// ---------------------------------------------------------------- 숫자·문자 변환

/** 2진 소수 오차를 15자리에서 정리한 뒤 10^digits 만큼 옮긴다 */
function shift(x: number, digits: number): number {
  const [mant, exp] = Number(x.toPrecision(15)).toExponential().split("e");
  return Number(`${mant}e${Number(exp) + digits}`);
}
const clean15 = (x: number) => (Number.isFinite(x) ? Number(x.toPrecision(15)) : x);
/** Excel ROUND: 0에서 먼 쪽으로 반올림 */
export function roundHalfAway(x: number, digits: number): number {
  if (x === 0) return 0;
  const sign = x < 0 ? -1 : 1;
  return sign * shift(Math.round(shift(Math.abs(x), digits)), -digits);
}
const roundUp = (x: number, digits: number) => (x === 0 ? 0 : (x < 0 ? -1 : 1) * shift(Math.ceil(shift(Math.abs(x), digits)), -digits));
const roundDown = (x: number, digits: number) => (x === 0 ? 0 : (x < 0 ? -1 : 1) * shift(Math.floor(shift(Math.abs(x), digits)), -digits));

/** 숫자로 읽을 수 있는 문자열 ("1,234", "12%", "2026-03-01")을 숫자로. 못 읽으면 null */
export function parseNumberText(text: string): number | null {
  const s = text.trim();
  if (!s) return null;
  const date = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(s);
  if (date) {
    const m = Number(date[2]), d = Number(date[3]);
    if (m < 1 || m > 12 || d < 1 || d > 31) return null;
    try { return dateSerial(Number(date[1]), m, d); } catch { return null; }
  }
  const m = /^([+-]?)((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d*)?|\.\d+)(?:[eE]([+-]?\d+))?(%?)$/.exec(s);
  if (!m) return null;
  let n = Number(`${m[2].replace(/,/g, "")}${m[3] ? `e${m[3]}` : ""}`);
  if (!Number.isFinite(n)) return null;
  if (m[1] === "-") n = -n;
  return m[4] ? n / 100 : n;
}

/** Excel '일반' 형식의 문자열 (& 연산·문자 함수에서 숫자를 문자로 바꿀 때) */
export function numberToText(n: number): string {
  if (Number.isInteger(n) && Math.abs(n) < 1e15) return String(n);
  const s = String(Number(n.toPrecision(15)));
  return s.replace(/e\+?(-?)(\d+)$/, (_, sign: string, digits: string) => `E${sign || "+"}${digits.padStart(2, "0")}`);
}

function toNumber(v: Scalar): number {
  if (v === null) return 0;
  if (v instanceof SheetError) throw v;
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  const n = parseNumberText(v);
  return n === null ? fail("#VALUE!") : n;
}
function toText(v: Scalar): string {
  if (v === null) return "";
  if (v instanceof SheetError) throw v;
  if (typeof v === "string") return v;
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  return numberToText(v);
}
function toBool(v: Scalar): boolean {
  if (v === null) return false;
  if (v instanceof SheetError) throw v;
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return v !== 0;
  const u = v.trim().toUpperCase();
  if (u === "TRUE") return true;
  if (u === "FALSE") return false;
  return fail("#VALUE!");
}
const checkNumber = (n: number) => (Number.isFinite(n) ? n : fail("#NUM!"));

const typeRank = (v: number | string | boolean) => (typeof v === "number" ? 0 : typeof v === "string" ? 1 : 2);
const numEq = (a: number, b: number) => a === b || Math.abs(a - b) <= 1e-12 * Math.max(Math.abs(a), Math.abs(b));
/** Excel 비교: 숫자 < 문자 < 논리값, 문자는 대소문자를 구분하지 않는다. 빈 셀은 상대 자료형의 0·""·FALSE */
function compare(a0: Scalar, b0: Scalar): number {
  if (a0 instanceof SheetError) throw a0;
  if (b0 instanceof SheetError) throw b0;
  const blankFor = (other: Scalar) => (typeof other === "string" ? "" : typeof other === "boolean" ? false : 0);
  const a = a0 === null ? blankFor(b0) : a0;
  const b = b0 === null ? blankFor(a) : b0;
  const ra = typeRank(a), rb = typeRank(b);
  if (ra !== rb) return ra < rb ? -1 : 1;
  if (typeof a === "number" && typeof b === "number") return numEq(a, b) ? 0 : a < b ? -1 : 1;
  if (typeof a === "string" && typeof b === "string") { const x = a.toLowerCase(), y = b.toLowerCase(); return x === y ? 0 : x < y ? -1 : 1; }
  return a === b ? 0 : a ? 1 : -1;
}

/** 와일드카드(* ? ~) 패턴 → 정규식 (전체 일치, 대소문자 무시) */
function wildcardRegex(pattern: string): RegExp {
  let src = "";
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === "~" && i + 1 < pattern.length && "*?~".includes(pattern[i + 1])) { src += `\\${pattern[++i]}`; continue; }
    if (ch === "*") src += "[\\s\\S]*";
    else if (ch === "?") src += "[\\s\\S]";
    else src += ch.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  }
  return new RegExp(`^${src}$`, "i");
}
const hasWildcard = (s: string) => /[*?~]/.test(s);

/** COUNTIF·SUMIF·D함수의 조건 하나를 판정 함수로. dbMode는 조건 범위(D함수)의 '…으로 시작' 규칙 */
function makeCriterion(crit: Scalar, dbMode = false): (v: Scalar) => boolean {
  if (crit instanceof SheetError) return (v) => v instanceof SheetError && v.error === crit.error;
  if (crit === null) return dbMode ? () => true : (v) => v === null || v === "";
  if (typeof crit === "number") return (v) => (typeof v === "number" && numEq(v, crit)) || (typeof v === "string" && (() => { const n = parseNumberText(v); return n !== null && numEq(n, crit); })());
  if (typeof crit === "boolean") return (v) => v === crit;
  const m = /^(<=|>=|<>|=|<|>)?([\s\S]*)$/.exec(crit)!;
  const op = m[1] ?? "";
  const operand = m[2];
  if (operand === "") {
    if (op === "") return dbMode ? () => true : (v) => v === null || v === "";
    if (op === "=") return (v) => v === null;
    if (op === "<>") return (v) => v !== null;
    return () => false;
  }
  const n = parseNumberText(operand);
  if (n !== null) {
    const eq = (v: Scalar) => (typeof v === "number" && numEq(v, n)) || (typeof v === "string" && (() => { const x = parseNumberText(v); return x !== null && numEq(x, n); })());
    if (op === "" || op === "=") return eq;
    if (op === "<>") return (v) => !eq(v);
    return (v) => typeof v === "number" && cmpOp(op, compare(v, n));
  }
  const upper = operand.toUpperCase();
  if (upper === "TRUE" || upper === "FALSE") {
    const b = upper === "TRUE";
    if (op === "" || op === "=") return (v) => v === b;
    if (op === "<>") return (v) => v !== b;
    return (v) => typeof v === "boolean" && cmpOp(op, compare(v, b));
  }
  if (op === "" || op === "=" || op === "<>") {
    const re = wildcardRegex(dbMode && op === "" ? `${operand}*` : operand);
    const hit = (v: Scalar) => typeof v === "string" && re.test(v);
    return op === "<>" ? (v) => !hit(v) : hit;
  }
  return (v) => typeof v === "string" && cmpOp(op, compare(v, operand));
}
function cmpOp(op: string, c: number): boolean {
  switch (op) {
    case "=": return c === 0;
    case "<>": return c !== 0;
    case "<": return c < 0;
    case ">": return c > 0;
    case "<=": return c <= 0;
    case ">=": return c >= 0;
    default: return false;
  }
}

// ---------------------------------------------------------------- 수식 읽기

type Tok =
  | { t: "num"; n: number; s: number; e: number }
  | { t: "str"; v: string; s: number; e: number }
  | { t: "err"; v: ErrorCode; s: number; e: number }
  | { t: "ref"; col: number; row: number; colAbs: boolean; rowAbs: boolean; s: number; e: number }
  | { t: "name"; v: string; s: number; e: number }
  | { t: "op"; v: string; s: number; e: number }
  | { t: "(" | ")" | ","; s: number; e: number };

function lex(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) { i++; continue; }
    const s = i;
    const rest = src.slice(i);
    if (ch === '"') {
      let v = "";
      i++;
      for (;;) {
        if (i >= src.length) syntax('큰따옴표(")가 닫히지 않았어요');
        if (src[i] === '"') { if (src[i + 1] === '"') { v += '"'; i += 2; continue; } i++; break; }
        v += src[i++];
      }
      out.push({ t: "str", v, s, e: i });
      continue;
    }
    let m = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(rest);
    if (m) { i += m[0].length; out.push({ t: "num", n: Number(m[0]), s, e: i }); continue; }
    if (ch === "#") {
      const code = ERROR_CODES.find((c) => rest.toUpperCase().startsWith(c));
      if (!code) syntax(`'${rest.slice(0, 7)}'은 알 수 없는 오류 값이에요`);
      i += code!.length;
      out.push({ t: "err", v: code!, s, e: i });
      continue;
    }
    m = /^(\$?)([A-Za-z]{1,3})(\$?)(\d+)(?![A-Za-z0-9_.(])/.exec(rest);
    if (m) {
      const col = lettersToCol(m[2]);
      const row = Number(m[4]);
      i += m[0].length;
      if (col <= MAX_COL && row >= 1 && row <= MAX_ROW) out.push({ t: "ref", col, row, colAbs: m[1] === "$", rowAbs: m[3] === "$", s, e: i });
      else out.push({ t: "name", v: m[0], s, e: i });
      continue;
    }
    m = /^[A-Za-z_\\][A-Za-z0-9_.]*/.exec(rest);
    if (m) { i += m[0].length; out.push({ t: "name", v: m[0], s, e: i }); continue; }
    const two = rest.slice(0, 2);
    if (two === "<=" || two === ">=" || two === "<>") { i += 2; out.push({ t: "op", v: two, s, e: i }); continue; }
    if ("+-*/^&=<>:%".includes(ch)) { i++; out.push({ t: "op", v: ch, s, e: i }); continue; }
    if (ch === "(" || ch === ")" || ch === ",") { i++; out.push({ t: ch, s, e: i }); continue; }
    // 한글 이름 등 그 밖의 글자 묶음은 이름으로 두어 #NAME?이 되게 한다
    m = /^[^\s()",+\-*/^&=<>:%#$]+/.exec(rest);
    if (m) { i += m[0].length; out.push({ t: "name", v: m[0], s, e: i }); continue; }
    syntax(`'${ch}'를 해석할 수 없어요`);
  }
  return out;
}

type Node =
  | { k: "num"; v: number }
  | { k: "str"; v: string }
  | { k: "bool"; v: boolean }
  | { k: "err"; v: ErrorCode }
  | { k: "ref"; col: number; row: number }
  | { k: "range"; c1: number; r1: number; c2: number; r2: number }
  | { k: "fn"; name: string; args: Node[] }
  | { k: "name"; v: string }
  | { k: "neg"; e: Node }
  | { k: "pos"; e: Node }
  | { k: "pct"; e: Node }
  | { k: "bin"; op: string; l: Node; r: Node }
  | { k: "missing" };

const COMPARE_OPS = new Set(["=", "<>", "<", ">", "<=", ">="]);
const stripEquals = (formula: string) => formula.trim().replace(/^=/, "");

function parse(formula: string): Node {
  const src = stripEquals(formula);
  if (!src.trim()) syntax("수식을 입력해 주세요");
  const toks = lex(src);
  let p = 0;
  const text = (t: Tok) => src.slice(t.s, t.e);
  const isOp = (v: string) => { const t = toks[p]; return !!t && t.t === "op" && t.v === v; };

  function comparison(): Node {
    let l = concat();
    for (;;) {
      const t = toks[p];
      if (t && t.t === "op" && COMPARE_OPS.has(t.v)) { p++; l = { k: "bin", op: t.v, l, r: concat() }; } else return l;
    }
  }
  function concat(): Node { let l = additive(); while (isOp("&")) { p++; l = { k: "bin", op: "&", l, r: additive() }; } return l; }
  function additive(): Node {
    let l = multiplicative();
    for (;;) { const t = toks[p]; if (t && t.t === "op" && (t.v === "+" || t.v === "-")) { p++; l = { k: "bin", op: t.v, l, r: multiplicative() }; } else return l; }
  }
  function multiplicative(): Node {
    let l = power();
    for (;;) { const t = toks[p]; if (t && t.t === "op" && (t.v === "*" || t.v === "/")) { p++; l = { k: "bin", op: t.v, l, r: power() }; } else return l; }
  }
  // Excel은 부호(-)가 거듭제곱(^)보다 먼저다: -2^2 = 4, 2^3^2 = 64
  function power(): Node { let l = unary(); while (isOp("^")) { p++; l = { k: "bin", op: "^", l, r: unary() }; } return l; }
  function unary(): Node {
    if (isOp("-")) { p++; return { k: "neg", e: unary() }; }
    if (isOp("+")) { p++; return { k: "pos", e: unary() }; }
    let e = rangeExpr();
    while (isOp("%")) { p++; e = { k: "pct", e }; }
    return e;
  }
  function rangeExpr(): Node {
    const a = primary();
    if (!isOp(":")) return a;
    p++;
    const b = primary();
    if (a.k !== "ref" || b.k !== "ref") return syntax("범위는 A1:C5처럼 두 셀 주소를 콜론(:)으로 이어 써요");
    return { k: "range", c1: Math.min(a.col, b.col), r1: Math.min(a.row, b.row), c2: Math.max(a.col, b.col), r2: Math.max(a.row, b.row) };
  }
  function primary(): Node {
    const t = toks[p++];
    if (!t) return syntax("수식이 중간에 끝났어요");
    switch (t.t) {
      case "num": return { k: "num", v: t.n };
      case "str": return { k: "str", v: t.v };
      case "err": return { k: "err", v: t.v };
      case "ref": return { k: "ref", col: t.col, row: t.row };
      case "(": {
        const e = comparison();
        if (toks[p]?.t !== ")") syntax("괄호가 닫히지 않았어요");
        p++;
        return e;
      }
      case "name": {
        if (toks[p]?.t === "(") { p++; return call(t.v.toUpperCase()); }
        const u = t.v.toUpperCase();
        if (u === "TRUE" || u === "FALSE") return { k: "bool", v: u === "TRUE" };
        return { k: "name", v: t.v };
      }
      default: return syntax(`'${text(t)}' 앞에 값이 필요해요`);
    }
  }
  function call(name: string): Node {
    const args: Node[] = [];
    if (toks[p]?.t === ")") p++;
    else {
      for (;;) {
        const t = toks[p];
        if (t && (t.t === "," || t.t === ")")) args.push({ k: "missing" });
        else args.push(comparison());
        const sep = toks[p++];
        if (!sep) syntax(`${name} 함수의 괄호가 닫히지 않았어요`);
        if (sep.t === ")") break;
        if (sep.t !== ",") syntax(`${name} 함수의 인수 사이에는 쉼표(,)를 써요`);
      }
    }
    const fn = FUNCTIONS[name];
    if (fn) {
      if (args.length < fn.min) syntax(`${name} 함수의 인수가 부족해요`);
      if (args.length > fn.max) syntax(`${name} 함수의 인수가 너무 많아요`);
      const problem = fn.check?.(args.length);
      if (problem) syntax(`${name} 함수는 ${problem}`);
    }
    return { k: "fn", name, args };
  }

  const node = comparison();
  if (p < toks.length) syntax(`'${text(toks[p])}' 부분을 해석할 수 없어요`);
  return node;
}

const parseCache = new Map<string, Node>();
function parseCached(formula: string): Node {
  const key = stripEquals(formula);
  const hit = parseCache.get(key);
  if (hit) return hit;
  const node = parse(key);
  if (parseCache.size > 400) parseCache.clear();
  parseCache.set(key, node);
  return node;
}

// ---------------------------------------------------------------- 계산

interface Ctx { sheet: Sheet; cache: Map<string, Scalar>; busy: Set<string> }
const newCtx = (sheet: Sheet): Ctx => ({ sheet, cache: new Map(), busy: new Set() });

function cellValue(ctx: Ctx, col: number, row: number): Scalar {
  const key = toAddress(col, row);
  const raw = ctx.sheet[key];
  if (raw === undefined || raw === "") return null;
  if (typeof raw !== "string" || !raw.startsWith("=")) return raw;
  const hit = ctx.cache.get(key);
  if (hit !== undefined) return hit;
  if (ctx.busy.has(key)) return new SheetError("#REF!"); // 순환 참조
  ctx.busy.add(key);
  let v: Scalar;
  try { v = topValue(ctx, parseCached(raw)); } catch (e) { if (e instanceof FormulaSyntaxError) v = new SheetError("#NAME?"); else throw e; }
  ctx.busy.delete(key);
  ctx.cache.set(key, v);
  return v;
}

const isRange = (v: Val): v is RangeVal => typeof v === "object" && v !== null && !(v instanceof SheetError) && (v as RangeVal).kind === "range";
const isArray = (v: Val): v is ArrVal => typeof v === "object" && v !== null && !(v instanceof SheetError) && (v as ArrVal).kind === "array";
const isArea = (v: Val): v is RangeVal | ArrVal => isRange(v) || isArray(v);
function dims(v: RangeVal | ArrVal): [number, number] {
  return isRange(v) ? [v.r2 - v.r1 + 1, v.c2 - v.c1 + 1] : [v.rows.length, v.rows[0]?.length ?? 0];
}
const isMulti = (v: Val) => isArea(v) && (() => { const [h, w] = dims(v); return h * w > 1; })();

function grid(ctx: Ctx, v: Val): Scalar[][] {
  if (isRange(v)) {
    const rows: Scalar[][] = [];
    for (let r = v.r1; r <= v.r2; r++) { const row: Scalar[] = []; for (let c = v.c1; c <= v.c2; c++) row.push(cellValue(ctx, c, r)); rows.push(row); }
    return rows;
  }
  if (isArray(v)) return v.rows;
  return [[v]];
}
/** 한 값이 필요한 자리: 한 셀 범위는 그 셀, 여러 셀이면 #VALUE! (Excel 2021의 분산 결과는 다루지 않는다) */
function toScalar(ctx: Ctx, v: Val): Scalar {
  if (isRange(v) || isArray(v)) {
    if (isMulti(v)) fail("#VALUE!");
    return isRange(v) ? cellValue(ctx, v.c1, v.r1) : v.rows[0][0];
  }
  return v;
}
function guard(f: () => Scalar): Scalar {
  try { return f(); } catch (e) { if (e instanceof SheetError) return e; throw e; }
}
/** 배열끼리 원소별로 계산. 크기가 1인 쪽은 늘여 쓰고, 맞지 않는 칸은 #N/A */
function zipGrids(a: Scalar[][], b: Scalar[][], f: (x: Scalar, y: Scalar) => Scalar): ArrVal {
  const ra = a.length, ca = a[0].length, rb = b.length, cb = b[0].length;
  const R = Math.max(ra, rb), C = Math.max(ca, cb);
  const pick = (g: Scalar[][], gr: number, gc: number, r: number, c: number): Scalar => {
    const i = gr === 1 ? 0 : r, j = gc === 1 ? 0 : c;
    return i < gr && j < gc ? g[i][j] : new SheetError("#N/A");
  };
  const rows: Scalar[][] = [];
  for (let r = 0; r < R; r++) { const row: Scalar[] = []; for (let c = 0; c < C; c++) row.push(guard(() => f(pick(a, ra, ca, r, c), pick(b, rb, cb, r, c)))); rows.push(row); }
  return { kind: "array", rows };
}
function mapVal(ctx: Ctx, v: Val, f: (x: Scalar) => Scalar): Val {
  if (isMulti(v)) return { kind: "array", rows: grid(ctx, v).map((row) => row.map((x) => guard(() => f(x)))) };
  return f(toScalar(ctx, v));
}

function scalarBinary(op: string, a: Scalar, b: Scalar): Scalar {
  switch (op) {
    case "+": { const x = toNumber(a); return checkNumber(x + toNumber(b)); }
    case "-": { const x = toNumber(a); return checkNumber(x - toNumber(b)); }
    case "*": { const x = toNumber(a); return checkNumber(x * toNumber(b)); }
    case "/": { const x = toNumber(a); const y = toNumber(b); return y === 0 ? fail("#DIV/0!") : checkNumber(x / y); }
    case "^": { const x = toNumber(a); const y = toNumber(b); if (x === 0 && y === 0) fail("#NUM!"); if (x === 0 && y < 0) fail("#DIV/0!"); return checkNumber(Math.pow(x, y)); }
    case "&": { const x = toText(a); return x + toText(b); }
    default: return cmpOp(op, compare(a, b));
  }
}

function evalNode(ctx: Ctx, n: Node): Val {
  switch (n.k) {
    case "num": return n.v;
    case "str": return n.v;
    case "bool": return n.v;
    case "err": return new SheetError(n.v);
    case "missing": return null;
    case "name": return new SheetError("#NAME?");
    case "ref": return { kind: "range", c1: n.col, r1: n.row, c2: n.col, r2: n.row };
    case "range": return { kind: "range", c1: n.c1, r1: n.r1, c2: n.c2, r2: n.r2 };
    case "neg": return mapVal(ctx, evalNode(ctx, n.e), (x) => -toNumber(x) || 0);
    case "pos": return evalNode(ctx, n.e);
    case "pct": return mapVal(ctx, evalNode(ctx, n.e), (x) => toNumber(x) / 100);
    case "bin": {
      const a = evalNode(ctx, n.l);
      const b = evalNode(ctx, n.r);
      if (isMulti(a) || isMulti(b)) return zipGrids(grid(ctx, a), grid(ctx, b), (x, y) => scalarBinary(n.op, x, y));
      return scalarBinary(n.op, toScalar(ctx, a), toScalar(ctx, b));
    }
    case "fn": {
      const fn = FUNCTIONS[n.name];
      return fn ? fn.run(ctx, n.args) : new SheetError("#NAME?");
    }
  }
}

function topValue(ctx: Ctx, node: Node): SheetValue {
  try {
    const v = toScalar(ctx, evalNode(ctx, node));
    return v === null ? 0 : v;
  } catch (e) {
    if (e instanceof SheetError) return e;
    throw e;
  }
}

// ---------------------------------------------------------------- 함수

interface Fn { min: number; max: number; check?: (count: number) => string | null; run: (ctx: Ctx, args: Node[]) => Val }
const FUNCTIONS: Record<string, Fn> = {};
function def(names: string[], min: number, max: number, run: Fn["run"], check?: Fn["check"]) {
  for (const name of names) FUNCTIONS[name] = { min, max, run, check };
}

const scalarArg = (ctx: Ctx, n: Node) => toScalar(ctx, evalNode(ctx, n));
const numArg = (ctx: Ctx, n: Node) => toNumber(scalarArg(ctx, n));
const textArg = (ctx: Ctx, n: Node) => toText(scalarArg(ctx, n));
const optNum = (ctx: Ctx, args: Node[], i: number, fallback: number) => (args[i] === undefined ? fallback : numArg(ctx, args[i]));
function areaArg(ctx: Ctx, n: Node): Scalar[][] {
  const v = evalNode(ctx, n);
  if (!isArea(v)) {
    if (v instanceof SheetError) throw v;
    return fail("#VALUE!");
  }
  return grid(ctx, v);
}
const flat = <T,>(g: T[][]) => g.reduce<T[]>((all, row) => all.concat(row), []);

/** SUM·AVERAGE·MAX·MIN 규칙: 범위 안의 숫자만, 직접 쓴 인수는 논리값·숫자 문자도 숫자로 */
function numbersOf(ctx: Ctx, args: Node[]): number[] {
  const out: number[] = [];
  for (const a of args) {
    if (a.k === "missing") continue;
    const v = evalNode(ctx, a);
    if (isArea(v)) {
      for (const x of flat(grid(ctx, v))) { if (x instanceof SheetError) throw x; if (typeof x === "number") out.push(x); }
    } else if (v !== null) out.push(toNumber(v));
  }
  return out;
}
const areaNumbers = (g: Scalar[][]) => flat(g).map((x) => { if (x instanceof SheetError) throw x; return x; }).filter((x): x is number => typeof x === "number");

function evalOrError(ctx: Ctx, n: Node): Val {
  try { return evalNode(ctx, n); } catch (e) { if (e instanceof SheetError) return e; throw e; }
}

// 집계·통계
def(["SUM"], 1, 255, (ctx, a) => clean15(numbersOf(ctx, a).reduce((s, x) => s + x, 0)));
def(["AVERAGE"], 1, 255, (ctx, a) => { const xs = numbersOf(ctx, a); return xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : fail("#DIV/0!"); });
def(["MAX"], 1, 255, (ctx, a) => { const xs = numbersOf(ctx, a); return xs.length ? Math.max(...xs) : 0; });
def(["MIN"], 1, 255, (ctx, a) => { const xs = numbersOf(ctx, a); return xs.length ? Math.min(...xs) : 0; });
def(["COUNT"], 1, 255, (ctx, a) => {
  let n = 0;
  for (const arg of a) {
    if (arg.k === "missing") continue;
    const v = evalOrError(ctx, arg); // COUNT·COUNTA는 오류 인수에서 멈추지 않는다
    if (isArea(v)) n += flat(grid(ctx, v)).filter((x) => typeof x === "number").length;
    else if (typeof v === "number" || typeof v === "boolean" || (typeof v === "string" && parseNumberText(v) !== null)) n++;
  }
  return n;
});
def(["COUNTA"], 1, 255, (ctx, a) => {
  let n = 0;
  for (const arg of a) {
    if (arg.k === "missing") continue;
    const v = evalOrError(ctx, arg);
    n += isArea(v) ? flat(grid(ctx, v)).filter((x) => x !== null).length : 1;
  }
  return n;
});
def(["COUNTBLANK"], 1, 1, (ctx, a) => flat(areaArg(ctx, a[0])).filter((x) => x === null || x === "").length);
function kth(ctx: Ctx, a: Node[], largest: boolean): number {
  const v = evalNode(ctx, a[0]);
  const xs = isArea(v) ? areaNumbers(grid(ctx, v)) : [toNumber(toScalar(ctx, v))];
  const k = Math.ceil(numArg(ctx, a[1]));
  if (k < 1 || k > xs.length) fail("#NUM!");
  xs.sort((x, y) => (largest ? y - x : x - y));
  return xs[k - 1];
}
def(["LARGE"], 2, 2, (ctx, a) => kth(ctx, a, true));
def(["SMALL"], 2, 2, (ctx, a) => kth(ctx, a, false));
def(["RANK.EQ", "RANK"], 2, 3, (ctx, a) => {
  const x = numArg(ctx, a[0]);
  const xs = areaNumbers(areaArg(ctx, a[1]));
  const ascending = a[2] !== undefined && numArg(ctx, a[2]) !== 0;
  if (!xs.some((y) => numEq(y, x))) fail("#N/A");
  return 1 + xs.filter((y) => !numEq(y, x) && (ascending ? y < x : y > x)).length;
});

// 수학
def(["ROUND"], 2, 2, (ctx, a) => roundHalfAway(numArg(ctx, a[0]), Math.trunc(numArg(ctx, a[1]))));
def(["ROUNDUP"], 2, 2, (ctx, a) => roundUp(numArg(ctx, a[0]), Math.trunc(numArg(ctx, a[1]))));
def(["ROUNDDOWN"], 2, 2, (ctx, a) => roundDown(numArg(ctx, a[0]), Math.trunc(numArg(ctx, a[1]))));
def(["TRUNC"], 1, 2, (ctx, a) => roundDown(numArg(ctx, a[0]), Math.trunc(optNum(ctx, a, 1, 0))));
def(["INT"], 1, 1, (ctx, a) => Math.floor(numArg(ctx, a[0])));
def(["ABS"], 1, 1, (ctx, a) => Math.abs(numArg(ctx, a[0])));
def(["MOD"], 2, 2, (ctx, a) => {
  const n = numArg(ctx, a[0]);
  const d = numArg(ctx, a[1]);
  if (d === 0) fail("#DIV/0!");
  return clean15(n - d * Math.floor(n / d));
});
def(["SUMPRODUCT"], 1, 255, (ctx, a) => {
  const grids = a.map((n) => grid(ctx, evalNode(ctx, n)));
  const [h, w] = [grids[0].length, grids[0][0].length];
  if (grids.some((g) => g.length !== h || g[0].length !== w)) fail("#VALUE!");
  let total = 0;
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
    let prod = 1;
    for (const g of grids) { const x = g[r][c]; if (x instanceof SheetError) throw x; prod *= typeof x === "number" ? x : 0; } // 논리값·문자는 0
    total += prod;
  }
  return clean15(total);
});

// 논리
def(["TRUE"], 0, 0, () => true);
def(["FALSE"], 0, 0, () => false);
def(["IF"], 2, 3, (ctx, a) => {
  const cond = evalNode(ctx, a[0]);
  if (isMulti(cond)) {
    const yes = a[1].k === "missing" ? [[0 as Scalar]] : grid(ctx, evalNode(ctx, a[1]));
    const no = a[2] === undefined ? [[false as Scalar]] : grid(ctx, evalNode(ctx, a[2]));
    const picked = zipGrids(grid(ctx, cond), yes, (c, y) => (toBool(c) ? y : "\u0000no"));
    return zipGrids(picked.rows, no, (p, f) => (p === "\u0000no" ? f : p));
  }
  if (toBool(toScalar(ctx, cond))) return evalNode(ctx, a[1]);
  return a[2] === undefined ? false : evalNode(ctx, a[2]);
});
def(["IFS"], 2, 254, (ctx, a) => {
  for (let i = 0; i < a.length; i += 2) if (toBool(scalarArg(ctx, a[i]))) return evalNode(ctx, a[i + 1]);
  return fail("#N/A");
}, (n) => (n % 2 ? "조건과 값을 짝지어 써요" : null));
function logicals(ctx: Ctx, a: Node[]): boolean[] {
  const out: boolean[] = [];
  for (const arg of a) {
    if (arg.k === "missing") continue;
    const v = evalNode(ctx, arg);
    if (isArea(v)) {
      for (const x of flat(grid(ctx, v))) { if (x instanceof SheetError) throw x; if (typeof x === "boolean") out.push(x); else if (typeof x === "number") out.push(x !== 0); }
    } else if (v !== null) out.push(toBool(v));
  }
  if (!out.length) fail("#VALUE!");
  return out;
}
def(["AND"], 1, 255, (ctx, a) => logicals(ctx, a).every(Boolean));
def(["OR"], 1, 255, (ctx, a) => logicals(ctx, a).some(Boolean));
def(["NOT"], 1, 1, (ctx, a) => !toBool(scalarArg(ctx, a[0])));
def(["IFERROR"], 2, 2, (ctx, a) => {
  let v: Val;
  try { v = evalNode(ctx, a[0]); } catch (e) { if (e instanceof SheetError) return evalNode(ctx, a[1]); throw e; }
  if (isMulti(v)) {
    const alt = toScalar(ctx, evalNode(ctx, a[1]));
    return { kind: "array", rows: grid(ctx, v).map((row) => row.map((x) => (x instanceof SheetError ? alt : x))) };
  }
  const s = toScalar(ctx, v);
  return s instanceof SheetError ? evalNode(ctx, a[1]) : s;
});

// 조건 집계
/** SUMIF의 합계 범위처럼 기준 범위와 같은 크기로 맞춘 범위 */
function sameShape(ctx: Ctx, n: Node, h: number, w: number, resize: boolean): Scalar[][] {
  const v = evalNode(ctx, n);
  if (!isArea(v)) { if (v instanceof SheetError) throw v; return fail("#VALUE!"); }
  if (isRange(v) && resize) return grid(ctx, { kind: "range", c1: v.c1, r1: v.r1, c2: v.c1 + w - 1, r2: v.r1 + h - 1 });
  const g = grid(ctx, v);
  if (g.length !== h || g[0].length !== w) fail("#VALUE!");
  return g;
}
/** (조건 범위, 조건) 짝들을 모두 만족하는 칸 위치 */
function matchMask(ctx: Ctx, pairs: Node[], h?: number, w?: number): { mask: boolean[][]; h: number; w: number } {
  let mask: boolean[][] | null = null;
  let H = h ?? 0, W = w ?? 0;
  for (let i = 0; i < pairs.length; i += 2) {
    const g = h === undefined && i === 0 ? areaArg(ctx, pairs[0]) : sameShape(ctx, pairs[i], H, W, false);
    if (h === undefined && i === 0) { H = g.length; W = g[0].length; }
    const test = makeCriterion(scalarArg(ctx, pairs[i + 1]));
    const m = g.map((row) => row.map(test));
    mask = mask ? mask.map((row, r) => row.map((ok, c) => ok && m[r][c])) : m;
  }
  return { mask: mask ?? [], h: H, w: W };
}
function sumWhere(values: Scalar[][], mask: boolean[][]): { sum: number; count: number } {
  let sum = 0, count = 0;
  values.forEach((row, r) => row.forEach((x, c) => {
    if (!mask[r][c]) return;
    if (x instanceof SheetError) throw x;
    if (typeof x === "number") { sum += x; count++; }
  }));
  return { sum: clean15(sum), count };
}
const countTrue = (mask: boolean[][]) => flat(mask).filter(Boolean).length;
def(["COUNTIF"], 2, 2, (ctx, a) => countTrue(matchMask(ctx, a).mask));
def(["COUNTIFS"], 2, 254, (ctx, a) => countTrue(matchMask(ctx, a).mask), (n) => (n % 2 ? "조건 범위와 조건을 짝지어 써요" : null));
def(["SUMIF"], 2, 3, (ctx, a) => {
  const { mask, h, w } = matchMask(ctx, a.slice(0, 2));
  const values = a[2] !== undefined && a[2].k !== "missing" ? sameShape(ctx, a[2], h, w, true) : areaArg(ctx, a[0]);
  return sumWhere(values, mask).sum;
});
def(["AVERAGEIF"], 2, 3, (ctx, a) => {
  const { mask, h, w } = matchMask(ctx, a.slice(0, 2));
  const values = a[2] !== undefined && a[2].k !== "missing" ? sameShape(ctx, a[2], h, w, true) : areaArg(ctx, a[0]);
  const { sum, count } = sumWhere(values, mask);
  return count ? sum / count : fail("#DIV/0!");
});
const pairsCheck = (n: number) => (n % 2 ? null : "집계 범위 뒤에 조건 범위와 조건을 짝지어 써요");
def(["SUMIFS"], 3, 255, (ctx, a) => {
  const values = areaArg(ctx, a[0]);
  const { mask } = matchMask(ctx, a.slice(1), values.length, values[0].length);
  return sumWhere(values, mask).sum;
}, pairsCheck);
def(["AVERAGEIFS"], 3, 255, (ctx, a) => {
  const values = areaArg(ctx, a[0]);
  const { mask } = matchMask(ctx, a.slice(1), values.length, values[0].length);
  const { sum, count } = sumWhere(values, mask);
  return count ? sum / count : fail("#DIV/0!");
}, pairsCheck);

// 찾기·참조
function lookupEqual(cell: Scalar, look: Scalar): boolean {
  if (cell === null || cell instanceof SheetError || look === null || look instanceof SheetError) return false;
  if (typeof look === "string") return typeof cell === "string" && (hasWildcard(look) ? wildcardRegex(look).test(cell) : cell.toLowerCase() === look.toLowerCase());
  if (typeof look === "number") return typeof cell === "number" && numEq(cell, look);
  return cell === look;
}
/** 정확히 일치하는 첫 위치 (없으면 -1) */
const exactIndex = (list: Scalar[], look: Scalar) => list.findIndex((x) => lookupEqual(x, look));
/**
 * 근사 일치. Excel은 정렬됐다고 보고 이진 검색을 하지만, 여기서는 앞에서부터 읽다가
 * 찾는 값을 넘는 항목에서 멈춘다. 정렬된 목록에서는 결과가 같다.
 */
function approxIndex(list: Scalar[], look: Scalar, direction: 1 | -1): number {
  if (look === null || look instanceof SheetError) return -1;
  let best = -1;
  for (let i = 0; i < list.length; i++) {
    const x = list[i];
    if (x === null || x instanceof SheetError || typeRank(x) !== typeRank(look)) continue;
    const c = compare(x, look);
    if (direction === 1 ? c <= 0 : c >= 0) best = i; else break;
  }
  return best;
}
function lookupValue(ctx: Ctx, n: Node): Scalar {
  const v = scalarArg(ctx, n);
  if (v instanceof SheetError) throw v;
  return v;
}
def(["VLOOKUP"], 3, 4, (ctx, a) => {
  const look = lookupValue(ctx, a[0]);
  const table = areaArg(ctx, a[1]);
  const col = Math.trunc(numArg(ctx, a[2]));
  if (col < 1) fail("#VALUE!");
  if (col > table[0].length) fail("#REF!");
  const approx = a[3] === undefined ? true : toBool(scalarArg(ctx, a[3]));
  const keys = table.map((row) => row[0]);
  const i = approx ? approxIndex(keys, look, 1) : exactIndex(keys, look);
  return i < 0 ? fail("#N/A") : table[i][col - 1];
});
def(["HLOOKUP"], 3, 4, (ctx, a) => {
  const look = lookupValue(ctx, a[0]);
  const table = areaArg(ctx, a[1]);
  const row = Math.trunc(numArg(ctx, a[2]));
  if (row < 1) fail("#VALUE!");
  if (row > table.length) fail("#REF!");
  const approx = a[3] === undefined ? true : toBool(scalarArg(ctx, a[3]));
  const i = approx ? approxIndex(table[0], look, 1) : exactIndex(table[0], look);
  return i < 0 ? fail("#N/A") : table[row - 1][i];
});
def(["MATCH"], 2, 3, (ctx, a) => {
  const look = lookupValue(ctx, a[0]);
  const g = areaArg(ctx, a[1]);
  const list = g.length === 1 ? g[0] : g[0].length === 1 ? g.map((row) => row[0]) : fail("#N/A");
  const type = optNum(ctx, a, 2, 1);
  const i = type === 0 ? exactIndex(list, look) : approxIndex(list, look, type > 0 ? 1 : -1);
  return i < 0 ? fail("#N/A") : i + 1;
});
def(["INDEX"], 2, 3, (ctx, a) => {
  const v = evalNode(ctx, a[0]);
  const area: RangeVal | ArrVal = isArea(v) ? v : { kind: "array", rows: [[toScalar(ctx, v)]] };
  const [h, w] = dims(area);
  let r = Math.trunc(numArg(ctx, a[1]));
  let c: number;
  if (a[2] === undefined) {
    if (h === 1) { c = r; r = 1; } else c = w === 1 ? 1 : 0;
  } else c = Math.trunc(numArg(ctx, a[2]));
  if (r < 0 || c < 0) fail("#VALUE!");
  if (r > h || c > w) fail("#REF!");
  const [r1, r2] = r === 0 ? [1, h] : [r, r];
  const [c1, c2] = c === 0 ? [1, w] : [c, c];
  if (isRange(area)) return { kind: "range", c1: area.c1 + c1 - 1, r1: area.r1 + r1 - 1, c2: area.c1 + c2 - 1, r2: area.r1 + r2 - 1 };
  return { kind: "array", rows: area.rows.slice(r1 - 1, r2).map((row) => row.slice(c1 - 1, c2)) };
});
def(["CHOOSE"], 2, 255, (ctx, a) => {
  const i = Math.trunc(numArg(ctx, a[0]));
  if (i < 1 || i >= a.length) fail("#VALUE!");
  return evalNode(ctx, a[i]);
});

// 문자
function count(ctx: Ctx, a: Node[], i: number): number {
  const n = Math.trunc(optNum(ctx, a, i, 1));
  return n < 0 ? fail("#VALUE!") : n;
}
def(["LEFT"], 1, 2, (ctx, a) => { const s = textArg(ctx, a[0]); return s.slice(0, count(ctx, a, 1)); });
def(["RIGHT"], 1, 2, (ctx, a) => { const s = textArg(ctx, a[0]); const n = count(ctx, a, 1); return n === 0 ? "" : s.slice(-n); });
def(["MID"], 3, 3, (ctx, a) => {
  const s = textArg(ctx, a[0]);
  const start = Math.trunc(numArg(ctx, a[1]));
  const n = Math.trunc(numArg(ctx, a[2]));
  if (start < 1 || n < 0) fail("#VALUE!");
  return s.substr(start - 1, n);
});
def(["LEN"], 1, 1, (ctx, a) => textArg(ctx, a[0]).length);
def(["UPPER"], 1, 1, (ctx, a) => textArg(ctx, a[0]).toUpperCase());
def(["LOWER"], 1, 1, (ctx, a) => textArg(ctx, a[0]).toLowerCase());
def(["PROPER"], 1, 1, (ctx, a) => {
  let out = "", prevLetter = false;
  for (const ch of textArg(ctx, a[0])) {
    const isLetter = ch.toLowerCase() !== ch.toUpperCase();
    out += isLetter ? (prevLetter ? ch.toLowerCase() : ch.toUpperCase()) : ch;
    prevLetter = isLetter;
  }
  return out;
});
def(["TRIM"], 1, 1, (ctx, a) => textArg(ctx, a[0]).replace(/^ +| +$/g, "").replace(/ {2,}/g, " "));
def(["CONCAT", "CONCATENATE"], 1, 255, (ctx, a) => {
  let s = "";
  for (const arg of a) {
    if (arg.k === "missing") continue;
    const v = evalNode(ctx, arg);
    for (const x of isArea(v) ? flat(grid(ctx, v)) : [v]) s += toText(x);
  }
  return s.length > 32767 ? fail("#VALUE!") : s;
});
def(["REPT"], 2, 2, (ctx, a) => {
  const s = textArg(ctx, a[0]);
  const n = Math.trunc(numArg(ctx, a[1]));
  if (n < 0 || s.length * n > 32767) fail("#VALUE!");
  return s.repeat(n);
});
def(["VALUE"], 1, 1, (ctx, a) => {
  const v = scalarArg(ctx, a[0]);
  if (v instanceof SheetError) throw v;
  if (typeof v === "boolean") return fail("#VALUE!");
  return toNumber(v);
});
def(["TEXT"], 2, 2, (ctx, a) => {
  const v = scalarArg(ctx, a[0]);
  const format = textArg(ctx, a[1]);
  if (v instanceof SheetError) throw v;
  if (typeof v === "boolean") return toText(v);
  const n = v === null ? 0 : typeof v === "number" ? v : parseNumberText(v);
  return n === null ? (v as string) : formatNumber(n, format);
});

// 날짜
const serialArg = (ctx: Ctx, n: Node) => { const s = numArg(ctx, n); return s < 0 ? fail("#NUM!") : s; };
def(["DATE"], 3, 3, (ctx, a) => dateSerial(numArg(ctx, a[0]), numArg(ctx, a[1]), numArg(ctx, a[2])));
def(["YEAR"], 1, 1, (ctx, a) => serialToDate(serialArg(ctx, a[0])).y);
def(["MONTH"], 1, 1, (ctx, a) => serialToDate(serialArg(ctx, a[0])).m);
def(["DAY"], 1, 1, (ctx, a) => serialToDate(serialArg(ctx, a[0])).d);
def(["DAYS"], 2, 2, (ctx, a) => Math.floor(serialArg(ctx, a[0])) - Math.floor(serialArg(ctx, a[1])));
def(["WEEKDAY"], 1, 2, (ctx, a) => {
  const dow = dayOfWeek(serialArg(ctx, a[0]));
  const type = Math.trunc(optNum(ctx, a, 1, 1));
  if (type === 1 || type === 17) return dow + 1;
  if (type === 2 || type === 11) return ((dow + 6) % 7) + 1;
  if (type === 3) return (dow + 6) % 7;
  if (type >= 12 && type <= 16) { const start = (type - 10) % 7; return ((dow - start + 7) % 7) + 1; }
  return fail("#NUM!");
});

// 데이터베이스 함수: 머리글 포함 목록 · 필드 · 머리글 포함 조건 범위 (같은 행 AND, 다른 행 OR)
function dbValues(ctx: Ctx, a: Node[]): { values: Scalar[]; records: number } {
  const db = areaArg(ctx, a[0]);
  const header = db[0].map((x) => (typeof x === "string" ? x.trim().toLowerCase() : x === null ? null : toText(x).toLowerCase()));
  let field = -1;
  if (a[1] !== undefined && a[1].k !== "missing") {
    const f = scalarArg(ctx, a[1]);
    if (f instanceof SheetError) throw f;
    if (typeof f === "number") field = Math.trunc(f) - 1;
    else field = header.indexOf(toText(f).trim().toLowerCase());
    if (field < 0 || field >= header.length) fail("#VALUE!");
  }
  const crit = areaArg(ctx, a[2]);
  const critCols = crit[0].map((h) => (h === null ? -1 : header.indexOf(toText(h).trim().toLowerCase())));
  const rules = crit.slice(1).map((row) => row.map((x, j) => ({ col: critCols[j], blank: x === null || x === "", test: makeCriterion(x, true) })).filter((rule) => !rule.blank));
  const values: Scalar[] = [];
  let records = 0;
  for (const record of db.slice(1)) {
    const hit = rules.length === 0 || rules.some((row) => row.every((rule) => rule.col >= 0 && rule.test(record[rule.col])));
    if (!hit) continue;
    records++;
    if (field >= 0) values.push(record[field]);
  }
  return { values, records };
}
const dbNumbers = (values: Scalar[]) => values.map((x) => { if (x instanceof SheetError) throw x; return x; }).filter((x): x is number => typeof x === "number");
def(["DSUM"], 3, 3, (ctx, a) => clean15(dbNumbers(dbValues(ctx, a).values).reduce((s, x) => s + x, 0)));
def(["DAVERAGE"], 3, 3, (ctx, a) => { const xs = dbNumbers(dbValues(ctx, a).values); return xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : fail("#DIV/0!"); });
def(["DMAX"], 3, 3, (ctx, a) => { const xs = dbNumbers(dbValues(ctx, a).values); return xs.length ? Math.max(...xs) : 0; });
def(["DMIN"], 3, 3, (ctx, a) => { const xs = dbNumbers(dbValues(ctx, a).values); return xs.length ? Math.min(...xs) : 0; });
def(["DCOUNT"], 3, 3, (ctx, a) => { const r = dbValues(ctx, a); return a[1].k === "missing" ? r.records : r.values.filter((x) => typeof x === "number").length; });
def(["DCOUNTA"], 3, 3, (ctx, a) => { const r = dbValues(ctx, a); return a[1].k === "missing" ? r.records : r.values.filter((x) => x !== null).length; });

/** 엔진이 계산할 수 있는 함수 이름 (대문자) */
export const SUPPORTED_FUNCTIONS: readonly string[] = Object.keys(FUNCTIONS).sort();

// ---------------------------------------------------------------- TEXT 함수의 표시 형식

const WEEK_KO = ["일", "월", "화", "수", "목", "금", "토"];
const WEEK_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

type FmtPart = { lit: string } | { code: string };
function tokenizeFormat(section: string): FmtPart[] {
  const parts: FmtPart[] = [];
  for (let i = 0; i < section.length;) {
    const ch = section[i];
    if (ch === '"') { const end = section.indexOf('"', i + 1); const stop = end < 0 ? section.length : end; parts.push({ lit: section.slice(i + 1, stop) }); i = stop + 1; continue; }
    if (ch === "\\" && i + 1 < section.length) { parts.push({ lit: section[i + 1] }); i += 2; continue; }
    const run = /^(y+|m+|d+|a{3,4}|[0#,.%])/i.exec(section.slice(i));
    if (run) { parts.push({ code: run[0] }); i += run[0].length; continue; }
    parts.push({ lit: ch });
    i++;
  }
  return parts;
}
/**
 * TEXT 함수: 0 · 0.0 · #,##0 · 0% · 문자 붙이기("원") · 양수;음수;0 구역과
 * 날짜 yyyy·yy·m·mm·mmm·d·dd·ddd·dddd·aaa·aaaa를 다룬다. 시간·분수·지수 형식은 다루지 않는다.
 */
export function formatNumber(value: number, format: string): string {
  if (format === "" ) return "";
  if (/^(general|@)$/i.test(format.trim())) return numberToText(value);
  const sections: string[] = [];
  let cur = "", quoted = false;
  for (const ch of format) {
    if (ch === '"') quoted = !quoted;
    if (ch === ";" && !quoted) { sections.push(cur); cur = ""; } else cur += ch;
  }
  sections.push(cur);
  let section = sections[0];
  let n = value;
  let sign = n < 0 ? "-" : "";
  if (n < 0 && sections.length > 1) { section = sections[1]; n = -n; sign = ""; }
  else if (n === 0 && sections.length > 2) section = sections[2];
  const parts = tokenizeFormat(section);
  const isDate = parts.some((p) => "code" in p && /^(y|d|a)/i.test(p.code));
  if (isDate) {
    const { y, m, d } = serialToDate(n);
    const dow = dayOfWeek(n);
    return parts.map((p) => {
      if ("lit" in p) return p.lit;
      const code = p.code.toLowerCase();
      if (code[0] === "y") return code.length <= 2 ? String(y % 100).padStart(2, "0") : String(y);
      if (code[0] === "m") return code.length === 1 ? String(m) : code.length === 2 ? String(m).padStart(2, "0") : code.length === 3 ? MONTH_EN[m - 1].slice(0, 3) : MONTH_EN[m - 1];
      if (code[0] === "d") return code.length === 1 ? String(d) : code.length === 2 ? String(d).padStart(2, "0") : code.length === 3 ? WEEK_EN[dow].slice(0, 3) : WEEK_EN[dow];
      if (code[0] === "a") return code.length === 3 ? WEEK_KO[dow] : `${WEEK_KO[dow]}요일`;
      return p.code;
    }).join("");
  }
  const codes = parts.filter((p): p is { code: string } => "code" in p && /^[0#,.%]$/.test(p.code)).map((p) => p.code);
  if (!codes.some((c) => c === "0" || c === "#")) return sign + parts.map((p) => ("lit" in p ? p.lit : p.code)).join("");
  if (codes.includes("%")) n *= 100;
  const dot = codes.indexOf(".");
  const intCodes = dot < 0 ? codes : codes.slice(0, dot);
  const decCodes = dot < 0 ? [] : codes.slice(dot + 1).filter((c) => c === "0" || c === "#");
  const minInt = intCodes.filter((c) => c === "0").length;
  const grouping = intCodes.includes(",");
  const rounded = roundHalfAway(Math.abs(n), decCodes.length);
  const [intRaw, decRaw = ""] = rounded.toFixed(decCodes.length).split(".");
  let intPart = intRaw === "0" && minInt === 0 ? "" : intRaw.padStart(minInt, "0");
  if (grouping) intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  let decPart = decRaw;
  const required = decCodes.filter((c) => c === "0").length;
  while (decPart.length > required && decPart.endsWith("0")) decPart = decPart.slice(0, -1);
  const numberText = intPart + (dot >= 0 ? `.${decPart}` : "");
  if (sign && Number(`${intPart.replace(/,/g, "") || "0"}.${decPart || "0"}`) === 0) sign = "";
  let placed = false;
  let out = "";
  for (const p of parts) {
    if ("lit" in p) { out += p.lit; continue; }
    if (p.code === "%") { out += "%"; continue; }
    if (/^[0#,.]$/.test(p.code)) { if (!placed) { out += numberText; placed = true; } continue; }
    out += p.code;
  }
  return sign + out;
}

// ---------------------------------------------------------------- 공개 API

/** 수식 하나를 계산한다. 문법 오류는 FormulaSyntaxError를 던지고, 계산 오류는 SheetError 값으로 돌려준다. */
export function evaluateFormula(formula: string, sheet: Sheet = {}): SheetValue {
  const node = parseCached(formula);
  return topValue(newCtx(sheet), node);
}

/** 시트 계산기: 수식 셀은 한 번만 계산해 기억한다 (같은 시트를 고치면 새로 만든다) */
export function createSheetEvaluator(sheet: Sheet): (address: string) => CellResult {
  const ctx = newCtx(sheet);
  return (address) => {
    const a = parseAddress(address);
    return a ? cellValue(ctx, a.col, a.row) : new SheetError("#REF!");
  };
}
export function evaluateSheet(sheet: Sheet, addresses: string[]): Record<string, CellResult> {
  const get = createSheetEvaluator(sheet);
  const out: Record<string, CellResult> = {};
  for (const a of addresses) out[a] = get(a);
  return out;
}

/** 수식에 쓰인 함수 이름 (대문자, 처음 나온 순서) */
export function formulaFunctions(formula: string): string[] {
  const names: string[] = [];
  const walk = (n: Node) => {
    if (n.k === "fn") { if (!names.includes(n.name)) names.push(n.name); n.args.forEach(walk); }
    else if (n.k === "bin") { walk(n.l); walk(n.r); }
    else if (n.k === "neg" || n.k === "pos" || n.k === "pct") walk(n.e);
  };
  walk(parseCached(formula));
  return names;
}

/** 수식을 rows행·cols열 옮겨 붙인 것처럼 상대 참조만 바꾼다. 시트 밖으로 나가면 #REF! */
export function shiftFormula(formula: string, rows: number, cols: number): string {
  const lead = formula.trimStart().startsWith("=") ? "=" : "";
  const src = stripEquals(formula);
  let out = "", last = 0;
  for (const t of lex(src)) {
    if (t.t !== "ref") continue;
    const col = t.colAbs ? t.col : t.col + cols;
    const row = t.rowAbs ? t.row : t.row + rows;
    const ref = col < 1 || col > MAX_COL || row < 1 || row > MAX_ROW ? "#REF!" : `${t.colAbs ? "$" : ""}${colToLetters(col)}${t.rowAbs ? "$" : ""}${row}`;
    out += src.slice(last, t.s) + ref;
    last = t.e;
  }
  return lead + out + src.slice(last);
}

/** fromRow에 쓴 수식을 toRow까지 채우기 핸들로 끌어 내린 결과 (행마다 하나) */
export function fillDown(formula: string, fromRow: number, toRow: number): string[] {
  const out: string[] = [];
  for (let row = fromRow; row <= toRow; row++) out.push(shiftFormula(formula, row - fromRow, 0));
  return out;
}

export type CellFormat = "general" | "comma" | "date";
/** 격자에 보여 줄 문자열 */
export function formatCell(v: CellResult, format: CellFormat = "general"): string {
  if (v === null) return "";
  if (v instanceof SheetError) return v.error;
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  if (typeof v === "string") return v;
  if (format === "date") { try { return formatNumber(v, "yyyy-mm-dd"); } catch { return "#######"; } }
  if (format === "comma") return formatNumber(v, Number.isInteger(v) ? "#,##0" : "#,##0.0#");
  if (Number.isInteger(v)) return String(v);
  return numberToText(Number(v.toPrecision(10)));
}
