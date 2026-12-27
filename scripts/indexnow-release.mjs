// Replace the manifest with only this release's new or materially changed public pages.
// A deployment that leaves the manifest unchanged sends no notification.
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {main, SITE, KEY_LOCATION, INDEXNOW_KEY} from "./indexnow-submit.mjs";

// The workflow independently checks the Vercel event, production environment and main branch.
// Site protection may challenge CI. Verify the static files from that exact SHA in that case.
async function productionFile(url) {
  if (process.env.GITHUB_ACTIONS !== "true" || process.env.GITHUB_EVENT_NAME !== "deployment_status" ||
      execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim() !== process.env.DEPLOYED_SHA) {
    throw Error("No verified production deployment");
  }
  if (url === KEY_LOCATION) return readFileSync(new URL("../public/"+INDEXNOW_KEY+".txt",import.meta.url),"utf8");
  if (url !== SITE+"/sitemap.txt") throw Error("Unknown production file");
  const {loadAnalyticsTs}=await import("./helpers/load-analytics-ts.mjs");
  return loadAnalyticsTs("app/sitemap.ts").default().map(item=>item.url).join("\n");
}

const paths = JSON.parse(readFileSync(new URL("../data/indexnow-release.json", import.meta.url), "utf8"));
if (!Array.isArray(paths) || paths.length > 100 || new Set(paths).size !== paths.length ||
    paths.some(p => typeof p !== "string" || !p.startsWith("/") || decodeURIComponent(new URL(p,SITE).pathname) !== p)) {
  throw Error("Invalid IndexNow release list");
}
if (paths.length) {
  const args = process.argv.slice(2);
  if (args.some(a => a !== "--send")) throw Error("Use --send or omit for preview.");
  await main([...paths.map(path => SITE+path),...args],fetch,process.env.DEPLOYED_SHA ? productionFile : undefined);
}
