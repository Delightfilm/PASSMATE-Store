import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListenPractice } from "@/components/practical/listen-practice";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";
import { LISTEN_KINDS, type ListenKind } from "@/lib/practical/listen-meta";

type Props = { params: Promise<{ certSlug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

// 개인 연습 화면이라 검색에서 제외한다. 공개 정보는 CBT 종목 페이지가 담당한다.
export const metadata: Metadata = { title: "청음 훈련 | PASSMATE", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PracticalListenPage({ params, searchParams }: Props) {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide || guide.stage?.field !== "무대음향") notFound();
  const query = await searchParams;
  const kind = LISTEN_KINDS.find((k) => k.kind === query.kind)?.kind ?? ("sine" as ListenKind);
  return <div className="esim-page wsim-page"><ListenPractice key={kind} slug={guide.slug} backHref={practicalGuideHref(guide.slug)} initialKind={kind} /></div>;
}
