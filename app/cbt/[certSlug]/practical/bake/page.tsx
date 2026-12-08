import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BakePractice } from "@/components/practical/bake-practice";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";
import { BAKE_KINDS, type BakeKind } from "@/lib/practical/bake-meta";

type Props = { params: Promise<{ certSlug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

// 개인 연습 화면이라 검색에서 제외한다. 공개 정보는 CBT 종목 페이지가 담당한다.
export const metadata: Metadata = { title: "배합·온도 계산 연습 | PASSMATE", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PracticalBakePage({ params, searchParams }: Props) {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide || guide.simulator !== "bake-process") notFound();
  const query = await searchParams;
  const fallback: BakeKind = guide.bake?.field === "제빵" ? "water" : "weigh";
  const kind = BAKE_KINDS.find((k) => k.kind === query.kind)?.kind ?? fallback;
  return <div className="esim-page wsim-page"><BakePractice key={kind} slug={guide.slug} backHref={practicalGuideHref(guide.slug)} initialKind={kind} /></div>;
}
