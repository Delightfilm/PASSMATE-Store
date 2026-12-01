import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const file = new URL("../app/cbt/layout.tsx", import.meta.url);
// Without a nested layout Next renders the children directly: the pre-change baseline.
let Layout = ({ children }) => children;
if (existsSync(file)) {
  const source = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const module = { exports: {} };
  new Function("require", "module", "exports", source)(createRequire(file), module, module.exports);
  Layout = module.exports.default;
}

function render(contentUrl) {
  if (contentUrl === undefined) delete process.env.NEXT_PUBLIC_QUESTION_BANK_CONTENT_URL;
  else process.env.NEXT_PUBLIC_QUESTION_BANK_CONTENT_URL = contentUrl;
  return renderToStaticMarkup(React.createElement("html", null,
    React.createElement("head"),
    React.createElement("body", null,
      React.createElement(Layout, null, React.createElement("p", null, "CBT child retained"))),
  ));
}

for (const url of ["https://content.mypassmate.com", " https://content.mypassmate.com/ "]) {
  const html = render(url);
  const head = html.match(/<head>(.*?)<\/head>/s)?.[1] || "";
  const hints = head.match(/<link\b[^>]*rel="preconnect"[^>]*>/g) || [];
  assert.equal(hints.length, 1, "CBT SSR head should contain one early NAS connection hint");
  assert.match(hints[0], /href="https:\/\/content\.mypassmate\.com"/);
  assert.match(hints[0], /crossorigin="anonymous"/, "NAS hint must not request credentials");
  assert.match(html, /<body><p>CBT child retained<\/p><\/body>/);
  assert.doesNotMatch(html, /<script/, "The connection hint needs no client script");
}

for (const url of [undefined, "", "https://other.invalid", "http://content.mypassmate.com", "https://content.mypassmate.com/private/"]) {
  assert.doesNotMatch(render(url), /rel="preconnect"/, "Unconfigured or non-official origins must not be preconnected");
}

console.log("NAS preconnect SSR, anonymous credentials, origin allowlist and child rendering passed.");
