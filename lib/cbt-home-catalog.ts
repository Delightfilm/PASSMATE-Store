import snapshot from "@/data/cbt-home-catalog.generated.json";
import { validateSnapshot } from "./cbt-home-catalog-schema.mjs";
import { qualificationGroups } from "./question-bank-groups";
export type { HomeQualification, HomeCatalogSnapshot } from "./cbt-home-catalog-schema.mjs";

// Pure local validation also runs when Next loads the server layout for a build.
export const homeCatalog = validateSnapshot(snapshot);
const groupedQualifications = qualificationGroups(homeCatalog.qualifications.map(item => ({ id: item.code, name: item.title, questionCount: item.questions, examCount: item.exams }))).map(group => ({ code: group.id, title: group.name, slug: group.slug!, questions: group.questionCount!, exams: group.examCount!, aliases: group.sourceNames, codes: group.memberIds }));
export function qualificationHref(slug: string) { return `/cbt/${encodeURIComponent(slug)}/`; }
// Crawled Korean slugs arrive in several Unicode forms (decomposed Hangul copied from macOS,
// full-width or compatibility characters, extra spacing). They name the same qualification, so a
// lookup folds them onto the published slug instead of answering 404 for a page that exists.
export function normalizeQualificationValue(value: string) { return value.normalize("NFKC").replace(/\s+/g, " ").trim(); }
export const publicQualifications = groupedQualifications.filter(item => item.questions > 0 && item.exams > 0);
export const rankedQualifications = [...publicQualifications].sort((a, b) => b.questions - a.questions || (a.code < b.code ? -1 : 1));
