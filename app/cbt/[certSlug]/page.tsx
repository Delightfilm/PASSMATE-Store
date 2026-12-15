import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { QuestionBankClient } from "@/components/question-bank-client";
import { publicQualifications, qualificationHref, normalizeQualificationValue } from "@/lib/cbt-home-catalog";
import { publicMetadata, privateMetadata, breadcrumbJsonLd, jsonLdText } from "@/lib/seo";
import { QualificationIntro, QualificationStudyGuide } from "@/components/cbt-public-content";
import { qualificationGuide } from "@/lib/cbt-public-content";

function findQualification(raw: string) {
  const slug = normalizeQualificationValue(raw);
  if (!slug) return undefined;
  return publicQualifications.find(item => item.slug === slug || normalizeQualificationValue(item.title) === slug || item.codes.includes(slug)
    || item.aliases.some(alias => normalizeQualificationValue(alias).replace(/\s+/g, "-") === slug));
}

export async function generateMetadata({ params }: { params: Promise<{ certSlug: string }> }): Promise<Metadata> {
  const { certSlug } = await params;
  let slug: string;
  try { slug = decodeURIComponent(certSlug); }
  catch { return { title: "종목을 찾을 수 없습니다 | PASSMATE", ...privateMetadata }; }
  const qualification = findQualification(slug);
  if (!qualification) return { title: "종목을 찾을 수 없습니다 | PASSMATE", ...privateMetadata };
  const name = qualification.title;
  const guide = qualificationGuide(slug);
  return publicMetadata(`${name}${/기능사$/.test(name) ? " 필기" : ""} 기출문제·CBT 문제은행 | PASSMATE`, `${name} ${guide ? `${guide.years}년 ` : ""}기출문제를 회차별로 풀어보세요. CBT 모의시험으로 점검하고 정답 확인과 오답 복습을 이어갈 수 있습니다.`, qualificationHref(qualification.slug));
}

export default async function CertPage({ params }: { params: Promise<{ certSlug: string }> }) {
  const { certSlug } = await params;
  let slug: string;
  try { slug = decodeURIComponent(certSlug); } catch { notFound(); }
  const qualification = findQualification(slug);
  if (!qualification) notFound();
  if (qualification.slug !== slug) permanentRedirect(qualificationHref(qualification.slug));
  const breadcrumb = breadcrumbJsonLd([{ name: "CBT 문제은행", path: "/cbt/" }, { name: qualification.title, path: qualificationHref(qualification.slug) }]);
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(breadcrumb) }} /><QualificationIntro qualification={qualification} /><QuestionBankClient mode="cert" certParam={certSlug} /><QualificationStudyGuide qualification={qualification} /></>;
}
