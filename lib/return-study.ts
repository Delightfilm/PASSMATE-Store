import type { LocalStore } from "./question-bank";
import { koreanDay } from "./study-tools";

export type StudyPlanData = { slug: string; target: string; count: string; checked: boolean[]; updated: number };
export const planKey = "passmate.study-plans.v1";

export function readPlans(raw: string | null): StudyPlanData[] {
  try {
    const parsed: unknown = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(p => p && typeof p.slug === "string" && p.slug.length <= 160 &&
      typeof p.target === "string" && (!p.target || (/^\d{4}-\d{2}-\d{2}$/.test(p.target) &&
        Number.isFinite(Date.parse(p.target)) && new Date(p.target).toISOString().slice(0,10) === p.target)) &&
      typeof p.count === "string" && /^[1-9]\d{0,5}$/.test(p.count) &&
      Array.isArray(p.checked) && p.checked.length === 7 && p.checked.every((b:unknown) => typeof b === "boolean") &&
      Number.isSafeInteger(p.updated) && p.updated >= 0);
  } catch { return []; }
}

export function changePlan(plans: StudyPlanData[], slug: string, value?: StudyPlanData) {
  return [...(value ? [value] : []), ...plans.filter(p => p.slug !== slug)];
}

type Topic = { slug: string; title: string; codes: string[] };
export function returnTopics(store: LocalStore, plans: StudyPlanData[], topics: Topic[], today: string) {
  const bySlug = new Map(topics.map(t => [t.slug, t]));
  const byCode = new Map(topics.flatMap(t => t.codes.map(code => [code, t] as const)));
  const recent = new Map<string, {topic: Topic; days: Set<string>; last: number; plan?: StudyPlanData}>();
  for (const plan of plans) {
    const topic = bySlug.get(plan.slug);
    if (topic) recent.set(plan.slug, {topic, days:new Set(), last:plan.updated, plan});
  }
  for (const a of store.attempts) {
    if (a.status !== "submitted" || !a.submittedAt || !a.questionIds.length) continue;
    const stamp = Date.parse(a.submittedAt);
    const topic = bySlug.get(a.config.certSlug || "") ?? byCode.get(a.config.certId);
    if (!topic || !Number.isFinite(stamp) || koreanDay(stamp) > today) continue;
    const row = recent.get(topic.slug) ?? { topic, days:new Set<string>(), last:0 };
    row.days.add(koreanDay(stamp));
    row.last = Math.max(row.last, stamp);
    recent.set(topic.slug, row);
  }
  const weekStart = new Date(Date.parse(today) - 6*86400000).toISOString().slice(0,10);
  return Array.from(recent.values()).sort((a,b) => b.last-a.last).slice(0,3).map(({topic, days, plan}) => ({
    slug:topic.slug, title:topic.title, doneToday:days.has(today),
    days:[...days].filter(d => d >= weekStart).length,
    steps:plan?.checked.filter(Boolean).length,
  }));
}

// A reminder goes back to the public topic, never to a private attempt or its answers.
export function calendarEvent(day: string, title: string, slug: string, stamp: Date) {
  const d = day.replaceAll("-","");
  const safe = title.replace(/[\r\n;,\\]/g," ");
  const tag = Array.from(slug).map(c=>c.codePointAt(0)?.toString(36)).join("-");
  const lines = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//PASSMATE//Study//KO","BEGIN:VEVENT",
    "UID:review-"+d+"-"+tag+"@mypassmate.com","DTSTAMP:"+stamp.toISOString().replace(/[-:]/g,"").slice(0,15)+"Z",
    "DTSTART:"+d+"T100000Z","DTEND:"+d+"T101500Z","SUMMARY:"+safe+" 기출 복습",
    "URL:https://www.mypassmate.com/cbt/"+encodeURIComponent(slug)+"/#today-practice",
    "BEGIN:VALARM","TRIGGER:-PT10M","ACTION:DISPLAY","DESCRIPTION:PASSMATE","END:VALARM","END:VEVENT","END:VCALENDAR",""];
  return lines.map(line => {
    let result = "", bytes = 0;
    for (const c of line) {
      const length = new TextEncoder().encode(c).length;
      if (bytes + length > 75) { result += "\r\n "; bytes = 1; }
      result += c;
      bytes += length;
    }
    return result;
  }).join("\r\n");
}
