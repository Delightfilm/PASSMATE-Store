// Manual refresh only. Never call this from a build or a page request. Keep exam years and counts, never question text.
import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { validateSnapshot } from "../lib/cbt-home-catalog-schema.mjs";

const data = new URL("../data/", import.meta.url);
const snapshot = validateSnapshot(JSON.parse(await readFile(new URL("cbt-home-catalog.generated.json", data), "utf8")));
const origin = "https://content.mypassmate.com/";
async function getJson(path) {
  const response = await fetch(origin + path, { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error(path + " HTTP " + response.status);
  if (path === "catalog.json") return response.json();
  // The archive puts all exam metadata before the question array.
  let prefix = "";
  for await (const chunk of response.body.pipeThrough(new TextDecoderStream())) {
    prefix += chunk;
    const end = prefix.indexOf(',"questions":[');
    if (end !== -1) return JSON.parse(prefix.slice(0, end) + "}");
  }
  throw Error("Missing exam metadata for " + path);
}
const catalog = await getJson("catalog.json");
assert.equal(catalog.releaseId, snapshot.releaseId);
const pending = [...snapshot.qualifications];
const years = {};
const undated = [];
async function collect() {
  while (pending.length) {
    const item = pending.shift();
    const entry = catalog.qualifications.find(q => q.code === item.code);
    assert.ok(entry && /^[a-z0-9-]+$/i.test(item.code) && entry.title === item.title && /^[a-f0-9]{64}$/.test(entry.sha256));
    const path = `bundles/${item.code}.json.gz?v=${entry.sha256}`;
    const bundle = await getJson(path).catch(error => {
      if (error.name !== "TimeoutError") throw error;
      return getJson(path);
    });
    assert.equal(bundle.schemaVersion, "passmate.question-bank.bundle.v1");
    assert.equal(bundle.releaseId, snapshot.releaseId);
    assert.equal(bundle.qualification.code, item.code);
    assert.equal(bundle.exams.length, item.exams);
    assert.equal(entry.questions, item.questions);
    const counts = {};
    // Some archives use 1100 and 1101 as placeholders. Do not date those papers.
    const dated = bundle.exams.every(({ year }) =>
      Number.isInteger(year) && year >= 1900 && year <= new Date().getFullYear());
    if (dated) {
      for (const { year } of bundle.exams) counts[year] = (counts[year] ?? 0) + 1;
    } else {
      undated.push(item.code);
    }
    years[item.code] = counts;
  }
}
await Promise.all([collect(), collect(), collect(), collect()]);
assert.equal(Object.keys(years).length, snapshot.qualifications.length);
const rows = snapshot.qualifications.map(({ code }) => `    "${code}": ${JSON.stringify(years[code])}`);
await writeFile(new URL("cbt-archive-years.generated.json", data),
  `{\n  "releaseId": ${JSON.stringify(snapshot.releaseId)},\n  "years": {\n${rows.join(",\n")}\n  }\n}\n`);
console.log("Archive coverage verified", rows.length, "undated", undated.sort());
