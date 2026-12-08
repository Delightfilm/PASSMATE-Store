import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SheetPractice } from "@/components/practical/sheet-practice";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";

type Props = { params: Promise<{ certSlug: string }> };

// 개인 연습 화면이라 검색에서 제외한다. 공개 정보는 CBT 종목 페이지가 담당한다.
export const metadata: Metadata = { title: "엑셀 함수 계산 연습 | PASSMATE", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PracticalSheetPage({ params }: Props) {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide || guide.tool?.route !== "sheet" || !guide.tool.grade) notFound();
  return <div className="esim-page wsim-page"><SheetPractice key={guide.tool.grade} slug={guide.slug} backHref={practicalGuideHref(guide.slug)} grade={guide.tool.grade} /></div>;
}
