import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ElectricWiring } from "@/components/practical/electric-wiring";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";
import { findElectricTask } from "@/lib/practical/electric-tasks";

type Props = { params: Promise<{ certSlug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

// 개인 연습 화면이라 검색에서 제외한다. 공개 정보는 CBT 종목 페이지가 담당한다.
export const metadata: Metadata = { title: "전기기능사 결선 연습 | PASSMATE", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PracticalWiringPage({ params, searchParams }: Props) {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide || guide.simulator !== "electric-wiring") notFound();
  const query = await searchParams;
  const mode = query.mode === "exam" ? "exam" : "practice";
  const task = findElectricTask(typeof query.task === "string" ? query.task : undefined).id;
  return <div className="esim-page"><ElectricWiring backHref={practicalGuideHref(guide.slug)} initialTask={task} initialMode={mode} /></div>;
}
