import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WrittenPractice } from "@/components/practical/written-practice";
import { findPracticalGuide, practicalGuideHref, usesWrittenSet } from "@/lib/practical-guides";
import { findWrittenSet } from "@/lib/practical/written-data";

type Props = { params: Promise<{ certSlug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

// 개인 연습 화면이라 검색에서 제외한다. 공개 정보는 CBT 종목 페이지가 담당한다.
export const metadata: Metadata = { title: "실기 답안 연습 | PASSMATE", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PracticalWrittenPage({ params, searchParams }: Props) {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide || !usesWrittenSet(guide)) notFound();
  const set = findWrittenSet(guide.slug);
  if (!set) notFound();
  const query = await searchParams;
  const mode = query.mode === "exam" ? "exam" : "practice";
  const partParam = typeof query.part === "string" ? query.part : undefined;
  const part = mode === "practice" && partParam && set.parts?.some((p) => p.id === partParam) ? partParam : undefined;
  const areaParam = typeof query.area === "string" ? query.area : undefined;
  const area = mode === "practice" && areaParam && set.items.some((item) => item.area === areaParam && (!part || item.part === part)) ? areaParam : undefined;
  const retryWrong = mode === "practice" && query.retry === "wrong";
  // 내부 근거 기록(basis)은 화면 데이터로 보내지 않는다
  const publicSet = { ...set, items: set.items.map((item) => ({ ...item, basis: "" })) };
  return <div className="esim-page wsim-page"><WrittenPractice key={`${mode}-${part ?? ""}-${area ?? ""}-${retryWrong}`} set={publicSet}backHref={practicalGuideHref(guide.slug)} initialMode={mode} part={part} area={area} retryWrong={retryWrong} label={guide.simulator === "stage-practice" ? (mode === "exam" ? "실전 연습" : "실기 연습") : guide.simulator === "bake-process" ? "공정 확인 문제" : guide.simulator === "drawing-read" ? "도면 읽기 문제" : guide.tool?.route === "written" ? guide.tool.title : undefined} /></div>;
}
