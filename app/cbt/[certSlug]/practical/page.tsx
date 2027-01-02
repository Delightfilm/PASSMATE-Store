import type { Metadata } from "next";
import Link from "next/link";
import { findLearningGuide, learningGuideHref } from "@/lib/public-learning-guides";
import { notFound, permanentRedirect } from "next/navigation";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";
import { publicMetadata, privateMetadata, SITE_URL } from "@/lib/seo";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";
import { PracticalTab } from "@/components/practical/practical-tab";

/**
 * 종목별 실기 화면 (/cbt/<종목>/practical/) — 상단 '실기' 서비스의 종목 화면.
 * 실기 안내와 연습 도구(실기 탭과 같은 부품)를 서버에서 그려 검색엔진도 내용을 읽는다.
 * 연습 화면(/practical/<도구>/)은 계속 noindex.
 */

type Props = { params: Promise<{ certSlug: string }> };
export const dynamic = "force-dynamic";

// Only describe the practice set here. Official exam facts and their sources stay separate.
function practiceScope(slug: string) {
  if (!["가스기능사", "가스산업기사", "가스기능장"].includes(slug)) return;
  const set = WRITTEN_SUMMARY[slug];
  const written = set?.parts?.find(part => part.id === "written");
  const applied = set?.parts?.find(part => part.id === "video");
  if (!written || !applied || written.count + applied.count !== set.count) return;
  const part = applied.name === "동영상" ? "동영상 유형" : applied.name;
  return `패스메이트 연습 ${set.count}문항은 ${written.name} ${written.count}문항과 ${part} ${applied.count}문항으로 구성됩니다. ${written.areas[0]}, ${applied.areas[0]} 등의 주제로 답안을 작성해 보세요.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide) return { title: "실기 안내를 찾을 수 없습니다 | PASSMATE", ...privateMetadata };
  const scope = practiceScope(guide.slug);
  if (scope) return publicMetadata(`${guide.title} | PASSMATE`, `${guide.slug} 실기 · ${scope}`, practicalGuideHref(guide.slug));
  return publicMetadata(`${guide.title} | PASSMATE`, guide.description, practicalGuideHref(guide.slug));
}

export default async function PracticalSubjectPage({ params }: Props) {
  const raw = (await params).certSlug;
  let decoded: string;
  try { decoded = decodeURIComponent(raw); } catch { notFound(); }
  const guide = findPracticalGuide(raw);
  if (!guide) notFound();
  if (decoded !== guide.slug) permanentRedirect(practicalGuideHref(guide.slug));
  const qualification = publicQualifications.find((item) => item.slug === guide.slug.replace(/ /g,"-"));
  const scope = practiceScope(guide.slug);
  const crumbs = [
    { name: "실기", item: `${SITE_URL}/practical/` },
    { name: guide.slug, item: `${SITE_URL}${practicalGuideHref(guide.slug)}` },
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: crumb.item })),
  };

  return <article className="practical-subject container">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
    <nav className="learning-guide-breadcrumb" aria-label="페이지 경로">
      <Link href="/practical/">실기</Link><span aria-hidden="true"> / </span><span>{guide.slug.replace(/-(?=\d급)/g, " ")}</span>
    </nav>
    <header className="practical-subject__head">
      <h1>{guide.title.replace("실기 실기", "실기")}</h1>
      {scope && <p className="practice-scope">{scope}</p>}
      <nav className="practical-subject__links" aria-label="관련 화면">
        {qualification && <Link href={qualificationHref(qualification.slug)} prefetch={false}>필기 문제은행</Link>}
        {qualification && findLearningGuide(qualification.slug) && <Link href={learningGuideHref(qualification.slug)} prefetch={false}>필기 공부법과 풀이</Link>}
        <Link href="/practical/" prefetch={false}>다른 실기 종목</Link>
      </nav>
    </header>
    {guide.simulator === "forklift-course" && <div className="course-summary">
      <p>지게차 실기 코스는 출발과 상차에서 시작해 전진, 하차, 재상차, 후진을 거쳐 주차로 끝납니다. 전체 순서를 확인한 뒤 헷갈리는 구간을 골라 연습해 보세요.</p>
      <nav className="cbt-public-links" aria-label="지게차 코스 바로가기"><a href="#course-order">코스 순서 보기</a><a href="#course-rules">실격 기준 확인</a><a href="#course-practice">구간 연습 고르기</a></nav>
    </div>}
    <PracticalTab guide={guide} />
  </article>;
}
