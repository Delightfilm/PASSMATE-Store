import type { Metadata } from "next";

export const SITE_URL = "https://www.mypassmate.com";
export const SITE_NAME = "패스메이트 PASSMATE";
export const HOME_TITLE = "무료 CBT 문제은행 | 자격증 필기 기출문제 풀기 · 패스메이트 PASSMATE";
export const HOME_DESCRIPTION = "패스메이트에서 자격증과 공무원 시험 기출문제를 무료로 풀어보세요. 오늘의 문제와 회차별 모의시험을 풀고 오답을 복습하세요. 7일 학습표를 기기에 저장해 공부를 이어갈 수 있습니다.";

export function publicMetadata(title: string, description: string, path: string): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "ko_KR", siteName: SITE_NAME, title, description, url },
    twitter: { card: "summary", title, description },
  };
}

export const privateMetadata: Metadata = { robots: { index: false, follow: true } };

// 구조화된 데이터(JSON-LD). 검색 결과의 사이트 이름과 페이지 경로 표시에 쓰인다.
// 화면에 실제로 보이는 이름과 주소만 담는다.
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PASSMATE",
  alternateName: ["패스메이트", SITE_NAME],
  url: `${SITE_URL}/`,
  inLanguage: "ko-KR",
};

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: `${SITE_URL}${crumb.path}` })),
  };
}

/** <script type="application/ld+json">에 넣을 문자열. "</script>"로 본문이 끊기지 않게 <를 이스케이프한다. */
export function jsonLdText(data: object) { return JSON.stringify(data).replace(/</g, "\\u003c"); }
