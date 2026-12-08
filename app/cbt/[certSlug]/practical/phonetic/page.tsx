import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PhoneticPractice } from "@/components/practical/phonetic-practice";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";

type Props = { params: Promise<{ certSlug: string }> };

// 개인 연습 화면이라 검색에서 제외한다. 공개 정보는 CBT 종목 페이지가 담당한다.
export const metadata: Metadata = { title: "통화표 송·수신 연습 | PASSMATE", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PracticalPhoneticPage({ params }: Props) {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide || guide.tool?.route !== "phonetic") notFound();
  return <div className="esim-page wsim-page"><PhoneticPractice slug={guide.slug} backHref={practicalGuideHref(guide.slug)} /></div>;
}
