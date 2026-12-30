import assert from "node:assert/strict";
import { loadAnalyticsTs } from "./helpers/load-analytics-ts.mjs";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { Script } from "node:vm";
import ts from "typescript";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Server and hydration placeholders must use the live layout hooks, with no focus targets.
const pending = loadAnalyticsTs("components/skeleton.tsx");
const skeleton = (name, props = {}) => {
  const html = renderToStaticMarkup(React.createElement(pending[name], props));
  assert.match(html, /aria-busy="true"/);
  assert.match(html, /inert="" aria-hidden="true"/);
  assert.doesNotMatch(html, /href=|autofocus/i);
  return html;
};
const instances = (html, name) => html.split('class="' + name + '"').length - 1;
assert.equal(instances(skeleton("CatalogSkeleton"), "cbt-dir-item"), 12);
assert.equal(instances(skeleton("SubjectSkeleton", { social: true }), "year-row"), 6);
assert.equal(skeleton("RecordsSkeleton", { mode: "wrong-notes", count: 0 }).split("<select").length - 1, 4);
for (const mode of ["history", "wrong-notes", "bookmarks"]) {
  const empty = skeleton("RecordsSkeleton", { mode, count: 0 });
  assert.match(empty, /cbt-empty/);
  assert.match(empty, /<strong class="sk-bone">/);
  assert.match(empty, /class="button button-primary sk-bone"/);
}
assert.match(skeleton("RecordsSkeleton", { mode: "history", count: 1 }), /record-row/);
assert.equal(instances(skeleton("ExamSkeleton", { count: 95 }), "cbt-answer-row"), 60);
assert.equal(instances(skeleton("ExamSkeleton", { count: 5, social: true }), "cbt-answer-row"), 5);
assert.match(skeleton("ResultSkeleton"), /bk-stats/);
assert.match(skeleton("PracticalHubSkeleton"), /practice-index/);
assert.match(skeleton("PracticalSkeleton", { withTitle: true, course: true }), /course-summary/);
assert.match(skeleton("AccountSkeleton"), /account-learning-grid/);
assert.doesNotMatch(skeleton("AccountSkeleton", { profileOnly: true }), /account-metrics/);
assert.match(skeleton("StudySkeleton"), /account-history/);
for (const name of ["StudySkeleton", "AccountSkeleton"]) {
  const filled = skeleton(name, { layout: { rows: 5, chart: true } });
  assert.equal(filled.split("<tbody>")[1].split("<tr>").length - 1, 5);
  assert.match(filled, /account-chart-plot/);
  assert.doesNotMatch(skeleton(name, { layout: { rows: 0, chart: false } }), /account-chart-plot|<tbody>/);
}
assert.match(skeleton("RecordsSkeleton", { mode: "wrong-notes", count: 3 }), /cbt-note-retry/);

const path = resolve("components/cbt-exam-ui.tsx");
const output = ts.transpileModule(readFileSync(path, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
const module = { exports: {} };
new Script(`(function(require,module,exports){${output}\n})`).runInThisContext()(createRequire(path), module, module.exports);
const { toggleAnswerSelection, AnswerChoices, MockExamGuide } = module.exports;

const original = { q1: 0, q2: 3 };
const selected = toggleAnswerSelection(original, "q3", 2);
assert.deepEqual(selected, { q1: 0, q2: 3, q3: 2 });
assert.deepEqual(original, { q1: 0, q2: 3 }, "Editing another row must not mutate earlier answers");
assert.deepEqual(toggleAnswerSelection(selected, "q3", 1), { q1: 0, q2: 3, q3: 1 });
assert.deepEqual(toggleAnswerSelection(selected, "q3", 2), original);
assert.equal(Object.keys(toggleAnswerSelection(selected, "q3", 2)).length, 2, "Deselect must update the answered count");
assert.deepEqual(toggleAnswerSelection({}, "q1", 0), { q1: 0 }, "The first choice must count as an answer");

const html = renderToStaticMarkup(React.createElement(AnswerChoices, { number: 12, selected: 2, disabled: false, onSelect() {} }));
assert.equal((html.match(/role="radio"/g) || []).length, 4);
assert.equal((html.match(/aria-checked="true"/g) || []).length, 1);
assert.match(html, /aria-label="12번 문항 ③번 보기"/);
assert.equal((html.match(/tabindex="0"/g) || []).length, 1);
const disabled = renderToStaticMarkup(React.createElement(AnswerChoices, { number: 12, selected: 2, disabled: true, onSelect() {} }));
assert.equal((disabled.match(/disabled=""/g) || []).length, 4);
const five = renderToStaticMarkup(React.createElement(AnswerChoices, { number: 5, count: 5, selected: 4, disabled: false, onSelect() {} }));
assert.equal((five.match(/role="radio"/g) || []).length, 5);
assert.match(five, /aria-label="5번 문항 ⑤번 보기"/);
const guide = renderToStaticMarkup(React.createElement(MockExamGuide, { name: "수험자", onStart() {} }));
assert.match(guide, /1\/4/);
assert.doesNotMatch(guide, /20261001-12345|@/);

// Match the previous scoring rules, including repeated attempts, unanswered and stale IDs.
const { historySummary } = loadAnalyticsTs("lib/cbt-history-summary.ts");
const summary = historySummary([
  { id: "x", subjectId: "s", answer: 0, acceptedAnswers: [0, 1] },
  { id: "x", subjectId: "duplicate", answer: 2 },
  { id: "y", subjectId: "t", answer: 1 }
], [
  { questionIds: ["x", "y", "missing"], answers: { x: 1 } },
  { questionIds: ["x", "x"], answers: { x: 2 } }
]);
assert.equal(summary.rates.get("s"), 33);
assert.equal(summary.rates.get("t"), 0);
assert.equal(summary.rates.size, 2);
assert.equal(summary.byId.get("x").subjectId, "s");

// Render the authenticated list without executing effects or contacting a DB.
process.env.__NEXT_TRAILING_SLASH = "true";
const clientPath = resolve("components/question-bank-client.tsx");
const clientOutput = ts.transpileModule(readFileSync(clientPath, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
const client = { exports: {} };
const clientRequire = (name) => {
  if (name === "@/lib/cbt-history-summary") return loadAnalyticsTs("lib/cbt-history-summary.ts");
  if (name === "@/lib/question-bank-groups") return loadAnalyticsTs("lib/question-bank-groups.ts");
  if (name === "@/components/guide-review-link") return loadAnalyticsTs("components/guide-review-link.tsx");
  if (name === "@/components/highlight-query" || name === "@/components/result-rate-bar") {
    const file = resolve(name.slice(2) + ".tsx"), presentation = { exports: {} };
    const output = ts.transpileModule(readFileSync(file, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
    new Script(`(function(require,module,exports){${output}\n})`).runInThisContext()(createRequire(file), presentation, presentation.exports);
    return presentation.exports;
  }
  if (name === "next/navigation") return { useRouter: () => ({}) };
  if (name === "next/link") return { default: ({ href, children, ...props }) => React.createElement("a", { href, ...props }, children) };
  if (name === "@/components/cbt-exam-ui") return module.exports;
  if (name === "@/components/logo") return { CbtMateLogo: () => null };
  if (name === "@/components/site-header") return { SiteHeader: () => null };
  if (name === "@/components/ai-question-explanation") return { AiQuestionExplanation: () => null };
  if (name === "@/components/cbt-question-review") return { QuestionResponseStats: () => null, QuestionMemo: () => null };
  if (name === "@/components/question-bank-loading") return { QuestionBankLoading: () => null };
  if (name === "@/components/skeleton") return { CatalogSkeleton: () => null, SubjectSkeleton: () => null, ExamSkeleton: () => null, RecordsSkeleton: () => null, PracticalSkeleton: () => null, AccountSkeleton: () => null };
  if (name === "@/components/question-answer-info") return { QuestionAnswerInfo: () => null };
  if (name === "@/components/question-body") return { QuestionBody: ({ question }) => React.createElement("h1", null, question.stem) };
  if (name === "@/components/question-choice-content") return { QuestionChoiceContent: ({ choice }) => React.createElement("span", null, choice.text) };
  if (name === "@/components/practical/practical-tab") return { PracticalTab: () => null };
  if (name === "@/components/study-daily") return { DailyPractice: () => null };
  if (name === "@/components/saved-qualifications") return { SavedQualifications: () => null };
  if (name === "@/components/learning-shortcuts") return { ResumeExam: () => null };
  if (name === "@/components/return-study") return { ReturnStudy: () => null, Reminder: () => null };
  if (name === "@/components/study-links") return { StudyLinks: () => null };
  if (name === "@/components/subject-shortcuts") return { SubjectShortcuts: () => null };
  if (name === "@/components/cbt-home-search") return { CbtHomeSearch: () => null };
  if (name === "@/components/cbt-my-study") return { hasMyStudy: () => false, CbtMyStudy: () => null, VerdictText: () => null, firstUnanswered: () => 0, resumableAttempt: () => undefined };
  if (name === "@/components/cbt-icons") return { CbtIcon: () => null };
  if (name.startsWith("@/lib/")) return { certSlug: (cert) => cert.name, readAttemptMeta: () => ({}), writeAttemptMeta: () => {} };
  return createRequire(clientPath)(name);
};
new Script(`(function(require,module,exports){${clientOutput}\nexports.LearningScreen=LearningScreen;exports.historyMatches=historyMatches;})`).runInThisContext()(clientRequire, client, client.exports);
// Period 2 is part of a group whose primary ID belongs to period 1.
const periods = {
  certs: [1, 2].map(n => ({ id: "f" + n, name: `사회복지사 1급(${n}교시)` })),
  exams: [{ id: "f220250111", certId: "f2", year: 2025, round: "1회" }],
  subjects: [], questions: [{ id: "q", certId: "f2" }],
};
const periodAttempt = {
  id: "test-2", status: "submitted", questionIds: ["q"], submittedAt: "2026-12-29T00:00:00Z",
  config: { certId: "f1", examIds: ["f220250111"], sourceCertIds: ["f2"] },
};
assert.equal(client.exports.historyMatches(periodAttempt, periods, "f1"), false);
assert.equal(client.exports.historyMatches(periodAttempt, periods, "f2"), true);
const periodList = renderToStaticMarkup(React.createElement(client.exports.LearningScreen, {
  mode: "history", dataset: periods, store: { attempts: [periodAttempt], bookmarks: [], wrongNotes: {} },
  user: {}, authReady: true, saveStore() { throw new Error("History rendering must not write data"); },
}));
assert.match(periodList, /<span>사회복지사 1급<small>2025년 2교시/);
const questions = Array.from({ length: 25 }, (_, i) => ({ id: `q${i}`, certId: "test", subjectId: "test", no: i + 1, stem: `검증용 문항 ${i + 1}` }));
const wrongNotes = Object.fromEntries(questions.map((question) => [question.id, { wrongCount: 3, lastWrongAt: "2026-10-01T00:00:00Z", memo: "", mastered: false }]));
questions.unshift({ id: "memo-only", certId: "test", subjectId: "test", no: 0, stem: "정답 메모 전용 문항" });
wrongNotes["memo-only"] = { wrongCount: 0, lastWrongAt: "2026-10-05T00:00:00Z", memo: "맞힌 문제의 메모", mastered: false };
const list = renderToStaticMarkup(React.createElement(client.exports.LearningScreen, { mode: "wrong-notes", dataset: { certs: [{ id: "test", name: "검증용 종목" }], subjects: [{ id: "test", certId: "test", name: "검증용 과목" }], questions }, store: { attempts: [], bookmarks: [], wrongNotes }, user: {}, authReady: true, saveStore() { throw new Error("Rendering must not write data"); } }));
assert.equal((list.match(/class="cbt-learning-row cbt-wrong-row"/g) || []).length, 20);
assert.equal((list.match(/type="checkbox"/g) || []).length, 20);
assert.doesNotMatch(list, /<textarea/);
assert.doesNotMatch(list, /정답 메모 전용 문항/, "Memo-only questions must not appear as wrong answers");
assert.match(list, /많이 틀린 순/);
assert.match(list, /20문항 풀기/);
const guestList = renderToStaticMarkup(React.createElement(client.exports.LearningScreen, { mode: "wrong-notes", dataset: { certs: [{ id: "test", name: "한식조리기능사" }], subjects: [{ id: "test", certId: "test", name: "검증용 과목" }], questions }, store: { attempts: [], bookmarks: [], wrongNotes }, user: null, authReady: true, saveStore() { throw new Error("Rendering must not write data"); } }));
assert.equal((guestList.match(/class="cbt-learning-row cbt-wrong-row"/g) || []).length, 20, "Guests see their own browser-stored wrong notes");
assert.doesNotMatch(guestList, /로그인이 필요한 화면/);
assert.match(guestList, /class="cbt-guest-note"/);
assert.doesNotMatch(list, /#worked-examples/, "Do not link to missing guides");
assert.ok(guestList.includes(`href="/cbt/${encodeURIComponent("한식조리기능사")}/guide/#worked-examples"`));
assert.equal(guestList.split("#worked-examples").length, 2, "One public review link per retry batch");
assert.doesNotMatch(list, /class="cbt-guest-note"/, "Signed-in users do not see the guest note");
console.log("CBT UI OK: answer selection/change/deselect, isolation, counters, radio semantics, locked controls, guide identity, 20-row paging, collapsed memos, sort controls; no DB writes");

const { reviewGroups } = loadAnalyticsTs("lib/question-bank-answers.ts");
const paper = Array.from({ length: 100 }, (_, i) => ({ id: String(i), answer: 0 }));
paper[61].acceptedAnswers = [0, 2];
const review = reviewGroups(paper, { 0: 0, 4: 3, 61: 2, 90: 1 });
assert.deepEqual([...review.wrong], [4, 90]);
assert.equal(review.unanswered.length, 96);
assert.equal(review.unanswered[60], 63, "Filtered pages keep original question numbers");
assert.equal(review.all.length, 100);

const { CbtMyStudy, firstUnanswered, resumableAttempt } = loadAnalyticsTs("components/cbt-my-study.tsx", {}, {
  "@/lib/question-bank": { certSlug: cert => cert.name },
  "next/link": ({ href, children }) => React.createElement("a", { href }, children),
});
const expired = { id: "prior", config: { certId: "test" }, startedAt: "2020-01-01", endAt: "2020-01-02", status: "in_progress", questionIds: ["a", "b"], answers: { a: 0 } };
assert.equal(resumableAttempt([expired]), undefined);
assert.equal(firstUnanswered(expired), 1);
const expiredOnly = renderToStaticMarkup(React.createElement(CbtMyStudy, {
  dataset: { certs: [{ id: "test", name: "검증용 종목" }] },
  store: { attempts: [expired], bookmarks: [], wrongNotes: {} },
  finder: "종목 검색",
}));
assert.match(expiredOnly, /종목 검색/);
assert.match(expiredOnly, /시간 종료/);
assert.doesNotMatch(expiredOnly, /이어 풀기/);
