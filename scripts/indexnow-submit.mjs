// IndexNow로 공개 URL 변경을 네이버·Bing 등에 알린다. https://www.indexnow.org
// 기본은 미리보기(아무것도 보내지 않음). 실제 전송은 --send를 붙였을 때만 한다.
//   node scripts/indexnow-submit.mjs            # 운영 sitemap.txt의 URL 수만 확인
//   node scripts/indexnow-submit.mjs --send     # 전체 URL 전송
//   node scripts/indexnow-submit.mjs --send https://www.mypassmate.com/cbt/전기기사/   # 지정 URL만 전송
// 같은 URL을 자주 다시 보내지 않는다. 내용이 바뀐 배포 뒤에 한 번만 보낸다.
export const INDEXNOW_KEY = "261ca97a7216b1a84ab42fd76bfdc040";
export const SITE = "https://www.mypassmate.com";
export const KEY_LOCATION = `${SITE}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

export function payload(urls) {
  const host = new URL(SITE).host;
  const list = [...new Set(urls)].filter(url => new URL(url).host === host);
  return { host, key: INDEXNOW_KEY, keyLocation: KEY_LOCATION, urlList: list };
}

async function main() {
  const args = process.argv.slice(2);
  const send = args.includes("--send");
  let urls = args.filter(arg => arg.startsWith("https://"));
  if (!urls.length) {
    const res = await fetch(`${SITE}/sitemap.txt`);
    if (!res.ok) throw new Error(`sitemap.txt HTTP ${res.status}`);
    urls = (await res.text()).split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  }
  const body = payload(urls);
  console.log(`IndexNow 대상 ${body.urlList.length}개 (${send ? "전송" : "미리보기, 전송 안 함"})`);
  if (!send) return;
  for (let i = 0; i < body.urlList.length; i += 10000) {
    const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ ...body, urlList: body.urlList.slice(i, i + 10000) }) });
    console.log(`${i + 1}~${Math.min(i + 10000, body.urlList.length)}: HTTP ${res.status}`);
    if (res.status >= 400) process.exitCode = 1;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
