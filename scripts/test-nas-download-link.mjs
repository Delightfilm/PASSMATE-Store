import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  buildNasDownloadUrl,
  componentFilename,
  encodeFilename,
  isNoteComponent,
} from "../supabase/functions/_shared/nas-download-link.mjs";

const md5 = async (input) => createHash("md5").update(input, "utf8").digest();
const secret = "x".repeat(40);
const storageKey = "issued/PM-GAS/2026-v1.1/6f1c2b9e-0d7a-4c55-9b0e-2a1f3c4d5e6f/7a8b9c0d-g1.pdf";

assert.equal(isNoteComponent("core"), true);
assert.equal(isNoteComponent("bundle"), false);
assert.equal(isNoteComponent("__proto__"), false);

assert.equal(
  componentFilename("가스기능사 핵심노트", "core"),
  "01_CORE_가스기능사_핵심개념_요약노트.pdf"
);
assert.equal(
  componentFilename("컴퓨터활용능력 2급 핵심노트", "sheet"),
  "02_SHEET_컴퓨터활용능력_2급_공식수치_한눈표.pdf"
);
assert.equal(componentFilename('a/b:"c" 핵심노트', "check"), "03_CHECK_abc_시험직전_체크리스트.pdf");
assert.equal(encodeFilename("a(1)'*!.pdf"), "a%281%29%27%2A%21.pdf");

// nginx: secure_link_md5 "$secure_link_expires$uri$arg_name <secret>"
const { url, expires } = await buildNasDownloadUrl({
  baseUrl: "https://files.mypassmate.com",
  secret,
  storageKey,
  filename: "01_CORE_가스기능사_핵심개념_요약노트.pdf",
  nowSeconds: 1_800_000_000.7,
  ttlSeconds: 60,
  md5,
});
assert.equal(expires, 1_800_000_060);
const parsed = new URL(url);
assert.equal(parsed.origin, "https://files.mypassmate.com");
assert.equal(parsed.pathname, "/" + storageKey);
const rawName = url.split("&name=")[1];
const expected = createHash("md5")
  .update(`${expires}/${storageKey}${rawName} ${secret}`, "utf8")
  .digest("base64url");
assert.equal(parsed.searchParams.get("md5"), expected);
assert.equal(parsed.searchParams.get("name"), "01_CORE_가스기능사_핵심개념_요약노트.pdf");

for (const bad of [
  "../issued/x.pdf",
  "issued/../../etc/passwd.pdf",
  "issued/PM/1/x.txt",
  "master/PM/1/2/x.pdf",
  "issued/PM-GAS/2026 v1/o/j.pdf",
]) {
  await assert.rejects(
    buildNasDownloadUrl({ baseUrl: "https://files.mypassmate.com", secret, storageKey: bad, filename: "a.pdf", nowSeconds: 0, ttlSeconds: 60, md5 }),
    /invalid storage key/
  );
}
await assert.rejects(
  buildNasDownloadUrl({ baseUrl: "http://files.mypassmate.com", secret, storageKey, filename: "a.pdf", nowSeconds: 0, ttlSeconds: 60, md5 }),
  /base URL/
);
await assert.rejects(
  buildNasDownloadUrl({ baseUrl: "https://files.mypassmate.com", secret: "short", storageKey, filename: "a.pdf", nowSeconds: 0, ttlSeconds: 60, md5 }),
  /secret/
);

console.log("nas download link OK");
