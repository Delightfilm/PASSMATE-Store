// 문제은행 첫 화면 종목 목록 배열 (lib/cbt-catalog-layout.ts)
import assert from "node:assert/strict";
import fs from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { Script } from "node:vm";
import ts from "typescript";

const file = resolve("lib/cbt-catalog-layout.ts");
const code = ts.transpileModule(fs.readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const mod = { exports: {} };
new Script(`(function(require,module,exports){${code}\n})`).runInThisContext()(createRequire(file), mod, mod.exports);
const { orderCategories, popularItems, POPULAR_NAMES, topByQuestions, sortSearchResults, PREVIEW_COUNT } = mod.exports;

// 분류 순서: 기능사가 맨 앞, 공무원·기타는 뒤
assert.deepEqual(Array.from(orderCategories(["기타", "산업기사", "공무원", "기능사", "기사", "기능장", "기사"])), ["기능사", "기사", "산업기사", "기능장", "공무원", "기타"]);

// 많이 찾는 종목: 정해 둔 순서, 자료에 없는 이름은 뺀다
const pop = Array.from(popularItems([{ name: "전기기사" }, { name: "정보처리기사" }, { name: "없는종목" }]), (item) => item.name);
assert.deepEqual(pop, ["정보처리기사", "전기기사"]);
assert.ok(POPULAR_NAMES.length <= 8);

// 미리보기: 문제 많은 순, 같으면 가나다
const many = Array.from({ length: 20 }, (_, i) => ({ name: `종목${String(i).padStart(2, "0")}`, questionCount: i % 5 }));
const top = Array.from(topByQuestions(many));
assert.equal(top.length, PREVIEW_COUNT);
assert.ok(top.every((item, i) => i === 0 || top[i - 1].questionCount >= item.questionCount));
assert.equal(top[0].name, "종목04");

// 검색: 같은 이름 → 검색어로 시작하는 짧은 이름 → 나머지
assert.deepEqual(Array.from(sortSearchResults([{ name: "가스전기기사" }, { name: "전기공사기사" }, { name: "전기기능사" }, { name: "전기기사" }], "전기"), (item) => item.name), ["전기기사", "전기기능사", "전기공사기사", "가스전기기사"]);
assert.equal(sortSearchResults([{ name: "전기기능장" }, { name: "전기기능사" }], "전기기능사")[0].name, "전기기능사");

// 화면 계약
const client = fs.readFileSync(resolve("components/question-bank-client.tsx"), "utf8");
assert.match(client, /orderCategories\(/);
assert.match(client, /모두 보기/);
assert.match(client, /CbtHomeSearch/);
assert.doesNotMatch(client, /cbt-dir-index|groupByInitial/);
const search = fs.readFileSync(resolve("components/cbt-home-search.tsx"), "utf8");
assert.match(search, /role="combobox"/);
assert.match(search, /SUGGEST_COUNT = 8/);
assert.match(fs.readFileSync(resolve("app/layout.tsx"), "utf8"), /import "\.\/cbt-catalog\.css";/);

console.log("CBT catalog layout OK: category order (기능사 first), popular links, preview by question count, search order, big search box.");

// 검색어 맞추기: 이름·옛 이름·초성
const { matchItems, normalizeWord } = mod.exports;
const items = [{ name: "지게차운전기능사", haystack: normalizeWord("지게차운전기능사"), initials: "ㅈㄱㅊㅇㅈㄱㄴㅅ" }, { name: "전기기능사", haystack: normalizeWord("전기기능사"), initials: "ㅈㄱㄱㄴㅅ" }];
assert.deepEqual(Array.from(matchItems(items, "ㅈㄱㄱㄴㅅ"), (item) => item.name), ["전기기능사"]);
assert.deepEqual(Array.from(matchItems(items, "기능 사"), (item) => item.name), ["전기기능사", "지게차운전기능사"]);
assert.equal(matchItems(items, "  ").length, 0);

// 초성 검색: 초성이 검색어로 시작하는 종목 먼저
const initialItems = [{ name: "방재기사", haystack: "방재기사", initials: "ㅂㅈㄱㅅ" }, { name: "전기기사", haystack: "전기기사", initials: "ㅈㄱㄱㅅ" }];
assert.equal(matchItems(initialItems, "ㅈㄱ")[0].name, "전기기사");

// 학습 홈과 문제은행은 별칭, 종목 코드, 분해된 한글, 초성을 같은 순서로 찾는다.
const { searchFields } = mod.exports;
const indexed = [
  ["천장크레인운전기능사"], ["전기기능사"], ["전기기사"], ["컴퓨터활용능력 1급"],
  ["전파전자통신기능사", ["전파통신기능사", "전파전자기능사"], ["tt1"]],
].map(([name, aliases = [], codes = []]) => ({ name, ...searchFields(name, aliases, codes) }));
for (const [query, expected] of [
  ["전기", "전기기사"], ["전기기사".normalize("NFD"), "전기기사"], ["ㅈㄱㄱㄴㅅ", "전기기능사"],
  ["컴활 １급", "컴퓨터활용능력 1급"], ["전파통신", "전파전자통신기능사"], ["TT1", "전파전자통신기능사"],
]) assert.equal(matchItems(indexed, query)[0]?.name, expected);
assert.equal(matchItems(indexed, "능사전파").length, 0);
