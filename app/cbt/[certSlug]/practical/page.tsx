import type { Metadata } from "next";
import Link from "next/link";
import { findLearningGuide, learningGuideHref } from "@/lib/public-learning-guides";
import { notFound, permanentRedirect } from "next/navigation";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";
import { publicMetadata, privateMetadata, SITE_URL } from "@/lib/seo";
import { PracticalTab } from "@/components/practical/practical-tab";

/**
 * 종목별 실기 화면 (/cbt/<종목>/practical/) — 상단 '실기' 서비스의 종목 화면.
 * 실기 안내와 연습 도구(실기 탭과 같은 부품)를 서버에서 그려 검색엔진도 내용을 읽는다.
 * 연습 화면(/practical/<도구>/)은 계속 noindex.
 */

type Props = { params: Promise<{ certSlug: string }> };
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide) return { title: "실기 안내를 찾을 수 없습니다 | PASSMATE", ...privateMetadata };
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
