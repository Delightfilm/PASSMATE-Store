/**
 * 문제은행 첫 화면(/cbt/) 종목 목록 배열 (2026-12-09).
 * - 분류 순서: 기능사 → 기사 → 산업기사 → 기능장 → 공무원 → 기타 (가나다순이 아님)
 * - 전체 보기: 분류마다 문제가 많은 종목 몇 개만 먼저 보여 주고 "모두 보기"로 넘긴다
 * - 분류 하나를 고르면: 한 줄씩 읽는 목록, 문제 많은 순 또는 가나다순
 */

export const CATEGORY_ORDER = ["기능사", "기사", "산업기사", "기능장", "공무원", "기타"] as const;
export const PREVIEW_COUNT = 12;

export function certCategory(name: string) { return ["산업기사", "기능사", "기능장", "기사", "공무원"].find((item) => name.includes(item)) || "기타"; }

export function orderCategories(names: string[]) {
  const rank = (name: string) => { const index = (CATEGORY_ORDER as readonly string[]).indexOf(name); return index < 0 ? CATEGORY_ORDER.length - 1 : index; };
  return Array.from(new Set(names)).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, "ko"));
}

export function byName<T extends { name: string }>(a: T, b: T) { return a.name.localeCompare(b.name, "ko", { numeric: true }); }

/** 검색창 아래 바로가기: 많이 찾는 종목 (자료가 있는 것만 보여 준다) */
export const POPULAR_NAMES = ["정보처리기사", "전기기능사", "지게차운전기능사", "한식조리기능사", "컴퓨터활용능력 1급", "전기기사", "산업안전기사", "굴착기운전기능사"];
export function popularItems<T extends { name: string }>(items: T[]) {
  return POPULAR_NAMES.map((name) => items.find((item) => item.name === name)).filter((item): item is T => Boolean(item));
}

/** 문제가 많은 순 (같으면 가나다순) */
export function topByQuestions<T extends { name: string; questionCount?: number }>(items: T[], count = PREVIEW_COUNT) {
  return [...items].sort((a, b) => (b.questionCount ?? 0) - (a.questionCount ?? 0) || byName(a, b)).slice(0, count);
}

/** 검색 결과: 이름이 검색어와 같은 종목 → 검색어로 시작하는 종목 → 나머지. 같은 단계에서는 짧은 이름(더 가까운 이름) 먼저 */
export function sortSearchResults<T extends { name: string }>(items: T[], word: string) {
  const key = normalizeWord(word);
  const tier = (item: T) => { const name = normalizeWord(item.name); return !key ? 2 : name === key ? 0 : name.startsWith(key) ? 1 : 2; };
  return [...items].sort((a, b) => tier(a) - tier(b) || a.name.length - b.name.length || byName(a, b));
}

const initials = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";

// NFKC also folds standalone Korean consonants into leading jamo.
export function normalizeWord(value: string) {
  return value.normalize("NFKC").replace(/[ᄀ-ᄒ]/g, ch => initials[ch.charCodeAt(0) - 0x1100])
    .replace(/\s/g, "").toLowerCase().replace(/컴활/g, "컴퓨터활용능력");
}

export function searchFields(name: string, aliases: string[], codes: string[]) {
  // Keep boundaries so an alias suffix and the next prefix cannot form a match.
  const titles = [...new Set([name, ...aliases, ...(name === "여성복기능사" ? ["양장기능사"] : [])].map(normalizeWord))].join(" ");
  return {
    haystack: [titles, ...codes.map(normalizeWord)].join(" "),
    initials: titles.replace(/[가-힣]/g, ch => initials[Math.floor((ch.charCodeAt(0) - 0xac00) / 588)]),
  };
}

/** 이름(옛 이름 포함)이나 초성에 검색어가 들어간 종목. 같은 이름 → 이름·초성이 검색어로 시작 → 나머지, 같은 단계는 짧은 이름 먼저 */
export function matchItems<T extends { haystack: string; initials: string; name: string }>(items: T[], query: string) {
  const word = normalizeWord(query);
  if (!word) return [];
  const tier = (item: T) => { const name = normalizeWord(item.name); return name === word || item.initials.split(" ", 1)[0] === word ? 0 : name.startsWith(word) || item.initials.startsWith(word) ? 1 : 2; };
  return items.filter((item) => item.haystack.includes(word) || item.initials.includes(word))
    .sort((a, b) => tier(a) - tier(b) || a.name.length - b.name.length || byName(a, b));
}
