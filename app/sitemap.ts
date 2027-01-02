import type { MetadataRoute } from "next";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { archiveYears } from "@/lib/cbt-archive-years";
import { SITE_URL } from "@/lib/seo";
import { learningGuides, learningGuideHref, learningGuideCheckedAt } from "@/lib/public-learning-guides";
import { practicalGuides, practicalGuideHref, practicalGuideCheckedAt } from "@/lib/practical-guides";

// An illustration or an exercise changes the page even if its source review date stays the same.
const contentUpdate: Record<string, string> = {
  ...Object.fromEntries(learningGuides.map(item => [learningGuideHref(item.slug), "2027-01-02"])),
  ...Object.fromEntries(["가스기능사", "가스산업기사", "가스기능장"].map(slug => [practicalGuideHref(slug), "2027-01-02"])),
  [practicalGuideHref("지게차운전기능사")]: "2026-12-27",
  [practicalGuideHref("항공무선통신사")]: "2026-12-27",
};
function lastUpdate(path: string, reviewed: string) {
  return contentUpdate[path] > reviewed ? contentUpdate[path] : reviewed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/cbt/` },
    { url: `${SITE_URL}/practical/` },
    { url: `${SITE_URL}/terms/` },
    { url: `${SITE_URL}/privacy/` },
    { url: `${SITE_URL}/refund/` },
    ...publicQualifications.map(item => ({
      url: `${SITE_URL}${qualificationHref(item.slug)}`,
      ...(archiveYears(item).length || learningGuides.some(guide => guide.slug === item.slug) ? { lastModified: "2027-01-02" } : {}),
    })),
    ...learningGuides.map(item => ({ url: `${SITE_URL}${learningGuideHref(item.slug)}`, lastModified: lastUpdate(learningGuideHref(item.slug), item.checkedAt ?? learningGuideCheckedAt) })),
    ...practicalGuides.map(item => ({ url: `${SITE_URL}${practicalGuideHref(item.slug)}`, lastModified: lastUpdate(practicalGuideHref(item.slug), item.checkedAt ?? practicalGuideCheckedAt) })),
  ];
}
