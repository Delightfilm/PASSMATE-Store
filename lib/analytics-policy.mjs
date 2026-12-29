import {GUIDE_SLUGS, PRACTICAL_SLUGS} from "./public-slugs.mjs";
const ORIGIN = 'https://www.mypassmate.com';
const TOKEN = /^[\p{L}\p{N}_.-]{1,100}$/u;
export const CONSENT_KEY = 'passmate.analytics.consent.v1';
/** 실기 연습 화면 폴더 이름 (app/cbt/[certSlug]/practical/<도구>/) */
export const PRACTICAL_TOOLS = ['bake','cnc','course','journal','listen','measure','phonetic','projection','sheet','wiring','written'];
const PRACTICAL_EVENTS = ['practical_start','practical_complete'];

export function sanitizePage(rawUrl, publicQualifications) {
  try {
    const url = new URL(rawUrl);
    if (url.origin !== ORIGIN || url.username || url.password) return null;
    const path = decodeURIComponent(url.pathname).replace(/\/$/, '') || '/';
    if (path === '/') return { location: `${ORIGIN}/`, title: 'PASSMATE' };
    if (path === '/cbt') return { location: `${ORIGIN}/cbt/`, title: 'PASSMATE 문제은행' };
    if (path === '/cbt/video') return { location: `${ORIGIN}/cbt/video/`, title: 'PASSMATE 영상 속 계산기와 실기 연습' };
    if (path === '/practical') return { location: `${ORIGIN}/practical/`, title: 'PASSMATE 실기' };
    const guide = path.match(/^\/cbt\/([^/]+)\/guide$/u);
    if (guide) {
      if (!GUIDE_SLUGS.includes(guide[1])) return null;
      const qualification=publicQualifications.find(item=>item.slug===guide[1]);
      return qualification ? {location:`${ORIGIN}/cbt/${encodeURIComponent(qualification.slug)}/guide/`,title:`${qualification.title} 학습 안내`,qualificationSlug:qualification.slug} : null;
    }
    // 실기 안내(/practical/)와 연습 화면(/practical/<도구>/): 검색어·모드 같은 쿼리는 버리고 정해진 도구 이름만 남긴다
    const practical = path.match(/^\/cbt\/([^/]+)\/practical(?:\/([a-z]+))?$/u);
    if (practical) {
      if (practical[2] !== undefined && !PRACTICAL_TOOLS.includes(practical[2])) return null;
      if (!PRACTICAL_SLUGS.includes(practical[1])) return null;
      const qualification = publicQualifications.find(item => item.slug === practical[1].replace(/ /g,"-"));
      if (!qualification) return null;
      return { location: `${ORIGIN}/cbt/${encodeURIComponent(practical[1])}/practical/${practical[2] ? `${practical[2]}/` : ''}`, title: qualification.title + (practical[2] ? ' 실기 연습' : ' 실기 안내'), qualificationSlug: qualification.slug };
    }
    const match = path.match(/^\/cbt\/([^/]+)(?:\/exam\/([^/]+))?$/u);
    if (!match) return null;
    const qualification = publicQualifications.find(item => item.slug === match[1]);
    if (!qualification) return null;
    return { location: `${ORIGIN}/cbt/${encodeURIComponent(qualification.slug)}/${match[2] ? 'exam/' : ''}`, title: qualification.title + (match[2] ? ' 문제풀이' : ''), qualificationSlug: qualification.slug };
  } catch { return null; }
}

export function sanitizeReferrer(raw) {
  try {
    const url = new URL(raw);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.origin === ORIGIN) return '';
    return url.origin + '/';
  } catch { return ''; }
}

export function sanitizeCampaign(rawUrl) {
  try {
    const url = new URL(rawUrl);
    return Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].flatMap(key => {
      const value = url.searchParams.get(key);
      return value && TOKEN.test(value) && !/\d{7,}/.test(value) ? [[key, value]] : [];
    }));
  } catch { return {}; }
}

export function sanitizeEvent(name, params) {
  if (!params || typeof params !== 'object' || Array.isArray(params)) return null;
  if (PRACTICAL_EVENTS.includes(name)) {
    // 실기 연습: 종목·도구·모드만 보낸다 (답안·점수·문항은 보내지 않는다)
    if (Object.keys(params).some(key => !['qualification_slug','practical_tool','practical_mode'].includes(key))) return null;
    if (typeof params.qualification_slug !== 'string' || !/^[\p{L}\p{N}(),·-]{1,200}$/u.test(params.qualification_slug)) return null;
    if (!PRACTICAL_TOOLS.includes(params.practical_tool)) return null;
    if (params.practical_mode !== undefined && !['practice','exam'].includes(params.practical_mode)) return null;
    return { name, params: { ...params } };
  }
  const allowed = name === 'sign_up' ? ['method'] : ['qualification_slug','qualification_field','qualification_grade','learning_method','question_count_bucket'];
  if (!['qualification_view','exam_start','exam_complete','sign_up'].includes(name) || Object.keys(params).some(key => !allowed.includes(key))) return null;
  if (name === 'sign_up') return ['email','google','kakao'].includes(params.method) ? {name,params:{method:params.method}} : null;
  if (typeof params.qualification_slug !== 'string' || !/^[\p{L}\p{N}(),·-]{1,200}$/u.test(params.qualification_slug)) return null;
  if (params.learning_method !== undefined && !['past','mock','custom','retry'].includes(params.learning_method)) return null;
  if (params.question_count_bucket !== undefined && !['1-20','21-40','41-60','61-plus'].includes(params.question_count_bucket)) return null;
  if (params.qualification_field !== undefined && !['electrical','forklift','stage_audio','stage_machinery','stage_lighting','other'].includes(params.qualification_field)) return null;
  if (params.qualification_grade !== undefined && !['1','2','3','none'].includes(params.qualification_grade)) return null;
  return { name, params: { ...params } };
}
