import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectionPractice } from "@/components/practical/projection-practice";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";
import { PROJECTION_KINDS } from "@/lib/practical/drawing-meta";
import type { ViewKind } from "@/lib/practical/projection";

type Props = { params: Promise<{ certSlug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

// 개인 연습 화면이라 검색에서 제외한다. 공개 정보는 CBT 종목 페이지가 담당한다.
export const metadata: Metadata = { title: "투상도 훈련 | PASSMATE", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PracticalProjectionPage({ params, searchParams }: Props) {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide || guide.simulator !== "drawing-read") notFound();
  const query = await searchParams;
  const kind = PROJECTION_KINDS.find((k) => k.kind === query.kind)?.kind ?? ("front" as ViewKind);
  return <div className="esim-page wsim-page"><ProjectionPractice key={kind} slug={guide.slug} backHref={practicalGuideHref(guide.slug)} initialKind={kind} /></div>;
}
