import {GUIDE_SLUGS, PRACTICAL_SLUGS, practicalByCert} from "./public-slugs.mjs";
export const BASIC_CHOICE_KEY='passmate.analytics.basic.v1';
export function trafficPageKey(pathname,qualifications){
 try{
  if(typeof pathname!=='string'||!pathname.startsWith('/')||/[?#\\]/.test(pathname))return null;
  const path=decodeURIComponent(pathname).replace(/\/$/,'')||'/';
  if(path==='/')return 'home';
  if(path==='/cbt'||path==='/cbt/video')return 'cbt';
  if(path==='/practical')return 'practical';
  const m=path.match(/^\/cbt\/([^/]+)(?:\/(guide|practical|exam\/[^/]+))?$/u);
  if(!m)return null;
  if(m[2]==='practical'&&!PRACTICAL_SLUGS.includes(m[1]))return null;
  const slug=m[2]==='practical'?m[1].replace(/ /g,'-'):m[1];
  if(!qualifications.some(q=>q.slug===slug))return null;
  if(m[2]==='guide')return GUIDE_SLUGS.includes(slug)?'g:'+slug:null;
  return (m[2]==='practical'?'p:':m[2]?'e:':'q:')+slug;
 }catch{return null;}
}
export function verifyTrafficPageKeys(packet,qualifications){
 const slugs=new Set(qualifications.map(q=>q.slug));
 return packet.pages.every(({key})=>{
  if(['home','cbt','practical'].includes(key))return true;
  const slug=key.slice(2);
  return slugs.has(slug)&&(/^[qe]:/.test(key)||
    (key.startsWith('g:')&&GUIDE_SLUGS.includes(slug))||
    (key.startsWith('p:')&&practicalByCert.has(slug)));
 });
}
const domains={
 naver_blog:['blog.naver.com'],chatgpt:['chatgpt.com','chat.openai.com'],
 copilot:['copilot.microsoft.com'],perplexity:['perplexity.ai'],gemini:['gemini.google.com'],
 naver:['naver.com','naver.me'],google:['google.com','google.co.kr'],daum:['daum.net'],bing:['bing.com'],social:['facebook.com','instagram.com','youtube.com','youtu.be','twitter.com','x.com','t.co','threads.net','kakao.com']};
export function classifyTrafficSource(referrer,siteOrigin){
 try{
  const url=new URL(referrer);if(!['http:','https:'].includes(url.protocol)||url.username||url.password||url.origin===siteOrigin)return 'unknown';
  const host=url.hostname.toLowerCase();
  for(const [source,hosts] of Object.entries(domains))if(hosts.some(d=>host===d||host.endsWith('.'+d)))return source;
  return 'other';
 }catch{return 'unknown';}
}
export function resolveTrafficChoice({legacyConsent=null,basicChoice=null,gpc=false,storageReadable=true}){
 if(gpc||!storageReadable||![null,'granted','denied'].includes(legacyConsent)||![null,'on','off'].includes(basicChoice)||basicChoice==='off')return {basic:false,ga4:false};
 return {basic:basicChoice==='on'||legacyConsent!=='denied',ga4:legacyConsent==='granted'};
}
