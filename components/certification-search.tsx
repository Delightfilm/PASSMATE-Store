"use client";

import { useRouter } from "next/navigation";
import { qualificationHref, publicQualifications } from "@/lib/cbt-home-catalog";
import { searchFields } from "@/lib/cbt-catalog-layout";
import { CbtHomeSearch } from "./cbt-home-search";

const items = publicQualifications.map(item => ({
  id: item.code, name: item.title, href: qualificationHref(item.slug),
  questions: item.questions, exams: item.exams,
  ...searchFields(item.title, item.aliases, item.codes),
}));

export function CertificationSearch() {
  const router = useRouter();
  return <CbtHomeSearch items={items} onShowAll={query => router.push(`/cbt/?q=${encodeURIComponent(query)}`)} />;
}
