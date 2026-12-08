import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ForkliftSimulatorSwitch } from "@/components/practical/forklift-simulator-switch";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";
import { SEGMENTS, type Segment } from "@/lib/practical/forklift-sim";

type Props = { params: Promise<{ certSlug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

// 개인 연습 화면이라 검색에서 제외한다. 공개 정보는 CBT 종목 페이지가 담당한다.
export const metadata: Metadata = { title: "지게차 코스운전 시뮬레이션 | PASSMATE", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PracticalCoursePage({ params, searchParams }: Props) {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide || guide.simulator !== "forklift-course") notFound();
  const query = await searchParams;
  const mode = query.mode === "exam" ? "exam" : "practice";
  const segment = SEGMENTS.some((item) => item.id === query.segment) ? (query.segment as Segment) : "full";
  return <div className="fsim-page"><ForkliftSimulatorSwitch backHref={practicalGuideHref(guide.slug)} initialMode={mode} initialSegment={segment} /></div>;
}
