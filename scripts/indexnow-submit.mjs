// 기본값은 미리보기다. --send는 명시한 공개 경로만 대상으로 한다.
import {pathToFileURL} from "node:url";
export const INDEXNOW_KEY = "261ca97a7216b1a84ab42fd76bfdc040";
export const SITE = "https://www.mypassmate.com";
export const KEY_LOCATION = `${SITE}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";


export function payload(urls) {
  const list = new Set();
  for (const url of urls) {
    const u = new URL(url);
    if (u.origin !== SITE || u.username || u.password || u.search || u.hash) continue;
    if (!/^\/(?:cbt\/(?:[^/]+\/(?:guide\/|practical\/)?)?|practical\/)?$/.test(u.pathname)) continue;
    const path = decodeURIComponent(u.pathname);
    if (!/^\/(?:cbt\/(?:[\p{L}\p{N}(),· -]+\/(?:guide\/|practical\/)?)?|practical\/)?$/u.test(path)) continue;
    if (/^\/cbt\/(history|bookmarks|wrong-notes)\//.test(path)) continue;
    list.add(new URL(path,SITE).href);
  }
  return {host:new URL(SITE).host, key:INDEXNOW_KEY, keyLocation:KEY_LOCATION, urlList:[...list]};
}

export async function main(args, request=fetch, deployedFile) {
  const send = args.includes("--send");
  const urls=args.filter(arg=>arg!=="--send");
  if (!urls.length) throw Error("변경된 공개 URL을 지정하세요. 사이트맵 전체는 보내지 않습니다.");
  const body=payload(urls);
  if(!body.urlList.length || urls.some(url=>!payload([url]).urlList.length)) throw Error("공개 학습 주소만 허용합니다.");
  console.log("IndexNow 대상 "+body.urlList.length+"개 "+(send?"전송 준비":"미리보기, 전송 안 함"));
  if(!send)return;
  const read=async url=>{
    const r=await request(url,{redirect:"error",signal:AbortSignal.timeout(15000)});
    if (deployedFile && r.status===429 && r.headers.get("x-vercel-mitigated")==="challenge") {
      console.log("Vercel challenge. Checking the file from the deployed production commit.");
      return (await deployedFile(url)).trim();
    }
    if(r.status!==200) throw Error("사전 검증 실패 HTTP "+r.status);
    return (await r.text()).trim();
  };
  if(await read(KEY_LOCATION)!==INDEXNOW_KEY)throw Error("운영 사이트 인증 파일 불일치");
  const sitemap=new Set((await read(SITE+"/sitemap.txt")).split(/\r?\n/).map(s=>new URL(s).href));
  if(body.urlList.some(u=>!sitemap.has(u)))throw Error("운영 사이트맵에 없는 URL");
  const res=await request(ENDPOINT,{method:"POST",redirect:"error",headers:{"Content-Type":"application/json; charset=utf-8"},body:JSON.stringify(body),signal:AbortSignal.timeout(20000)});
  console.log("IndexNow HTTP "+res.status);
  if(![200,202].includes(res.status))throw Error("IndexNow 요청 실패");
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));
