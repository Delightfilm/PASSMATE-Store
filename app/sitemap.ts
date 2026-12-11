import type { MetadataRoute } from "next";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { SITE_URL } from "@/lib/seo";
import { learningGuides, learningGuideHref, learningGuideCheckedAt } from "@/lib/public-learning-guides";
import { practicalGuides, practicalGuideHref, practicalGuideCheckedAt } from "@/lib/practical-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/cbt/` },
    { url: `${SITE_URL}/practical/` },
    { url: `${SITE_URL}/terms/` },
    { url: `${SITE_URL}/privacy/` },
    { url: `${SITE_URL}/refund/` },
    ...publicQualifications.map(item => ({ url: `${SITE_URL}${qualificationHref(item.slug)}` })),
    ...learningGuides.map(item => ({ url: `${SITE_URL}${learningGuideHref(item.slug)}`, lastModified: item.checkedAt ?? learningGuideCheckedAt })),
    ...practicalGuides.map(item => ({ url: `${SITE_URL}${practicalGuideHref(item.slug)}`, lastModified: item.checkedAt ?? practicalGuideCheckedAt })),
  ];
}
