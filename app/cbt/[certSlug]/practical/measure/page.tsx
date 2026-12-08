import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MeasurePractice } from "@/components/practical/measure-practice";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";
import { MEASURE_KINDS, type MeasureKind } from "@/lib/practical/measure";

type Props = { params: Promise<{ certSlug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

// 개인 연습 화면이라 검색에서 제외한다. 공개 정보는 CBT 종목 페이지가 담당한다.
export const metadata: Metadata = { title: "정밀측정 측정 연습 | PASSMATE", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PracticalMeasurePage({ params, searchParams }: Props) {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide || guide.simulator !== "precision-measure") notFound();
  const query = await searchParams;
  const mode = query.mode === "exam" ? "exam" : "practice";
  const kindParam = typeof query.kind === "string" ? query.kind : undefined;
  const kind = MEASURE_KINDS.some((k) => k.kind === kindParam) ? (kindParam as MeasureKind) : undefined;
  return <div className="esim-page wsim-page"><MeasurePractice key={`${mode}-${kind ?? ""}`} backHref={practicalGuideHref(guide.slug)} initialMode={mode} initialKind={kind} /></div>;
}
