import archive from "@/data/cbt-archive-years.generated.json";
import { homeCatalog, type publicQualifications } from "./cbt-home-catalog";

const sources: Record<string, Record<string, number>> = archive.years;

// Grouped qualifications may include older names or separate subjects.
// Never infer a date from an identifier or publish a partial breakdown.
export function archiveYears(item: (typeof publicQualifications)[number]) {
  if (archive.releaseId !== homeCatalog.releaseId) return [];
  const counts: Record<string, number> = {};
  let total = 0;
  for (const code of item.codes) {
    for (const [year, count] of Object.entries(sources[code] ?? {})) {
      counts[year] = (counts[year] ?? 0) + count;
      total += count;
    }
  }
  return total === item.exams ? Object.entries(counts).reverse() : [];
}

// Use the same validated coverage in search descriptions, headers and study guides.
export function archiveRange(rows: ReturnType<typeof archiveYears>) {
  if (!rows.length) return undefined;
  return rows.length === 1 ? rows[0][0] : rows[rows.length - 1][0] + "–" + rows[0][0];
}
