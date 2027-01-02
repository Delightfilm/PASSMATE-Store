import { QualificationSections } from "@/components/qualification-sections";
import { QualificationTools, QualificationInfo } from "@/components/cbt-public-content";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { QuestionBankClient } from "@/components/question-bank-client";
import { publicQualifications, qualificationHref, normalizeQualificationValue } from "@/lib/cbt-home-catalog";
import { publicMetadata, privateMetadata, breadcrumbJsonLd, jsonLdText } from "@/lib/seo";
import { archiveRange, archiveYears } from "@/lib/cbt-archive-years";
import { QualificationIntro, QualificationLesson, QualificationStudyGuide } from "@/components/cbt-public-content";
import { qualificationGuide } from "@/lib/cbt-public-content";

function findQualification(raw: string) {
  const slug = normalizeQualificationValue(raw === "양장기능사" ? "여성복기능사" : raw);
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
  const count = qualification.questions.toLocaleString("ko-KR");
  const years = archiveYears(qualification);
  const range = qualificationGuide(qualification.slug)?.years ?? archiveRange(years);
  const period = range ? range + "년 " : "";
  const focused = new Map([
    ["사회복지사-1급", [`사회복지사 1급 기출문제 ${count}제 · 교시별 무료 CBT와 과락 계산기`, "1·2·3교시 기출문제와 합격점수 계산기, 7일 복습표를 제공합니다. 과거 문항은 최신 법령과 대조하세요."]],
    ["여성복기능사", [`여성복기능사(구 양장기능사) 필기 기출문제 ${count}제`, "구 양장기능사 기출을 회차별로 풀고 원단 축률과 시접을 반영한 재단 길이를 계산해 보세요."]],
    ["무대음향-3급", [`무대음향 3급 기출문제 ${count}제 · 스피커 지연 시간 계산기`, `무대음향 3급 ${period}필기 기출문제를 연도별로 풀어 보세요. 스피커 지연 시간을 계산하고 dBu와 dBV의 차이를 예제로 확인할 수 있습니다.`]],
    ["지게차운전기능사", [`지게차운전기능사 필기 기출문제 ${count}제 · 무료 CBT와 실기 코스`, "회차별 필기 문제를 풀고 틀린 문제만 다시 연습하세요. 유압 계산 연습과 실기 코스 모의연습도 연결됩니다."]],
    ["전기기능사", [`전기기능사 필기 기출문제 ${count}제 · 무료 CBT와 옴의 법칙 계산기`, "회차별 전기기능사 기출문제와 오늘의 문제를 풀어 보세요. 전압과 저항으로 전류를 구하고 틀린 문제를 복습합니다."]],
    ["무대조명-3급", [`무대조명 3급 기출문제 ${count}제 · 조도 계산과 무료 CBT`, "거리별 조도 계산 예제를 풀고 무대조명 3급 기출문제로 연습하세요. 7일 학습표를 기기에 저장할 수 있습니다."]],
    ["조주기능사", [`조주기능사 필기 기출문제 ${count}제 · CBT와 배합비 퀴즈`, "조주기능사 필기 기출을 회차별로 풀고 배합비와 단위 환산을 연습하세요. 틀린 문제만 다시 풀 수 있습니다."]],
    ["건축설비기사", [`건축설비기사 필기 기출문제 ${count}제 · 환기 현열 부하 계산기`, "건축설비기사 회차별 필기 CBT와 현열 계산기를 이용하세요. 축척과 풍량 계산을 연습하고 오답을 복습할 수 있습니다."]],
  ]).get(qualification.slug);
  if (focused) return publicMetadata(focused[0] + " | PASSMATE", focused[1], qualificationHref(qualification.slug));
  const coverage = `${qualification.exams.toLocaleString("ko-KR")}회차 · ${qualification.questions.toLocaleString("ko-KR")}문항`;
  return publicMetadata(
    qualification.slug === "유통관리사-3급"
      ? `${name} 기출문제 ${qualification.exams.toLocaleString("ko-KR")}회차 | 무료 CBT 모의시험 · PASSMATE`
      : `${name}${/기능사$/.test(name) ? " 필기" : ""} 기출문제·CBT 문제은행 | PASSMATE`,
    `${name} ${period}기출문제 ${coverage}. 회차를 골라 무료로 풀고, CBT 모의시험과 오답노트로 복습하세요.`,
    qualificationHref(qualification.slug)
  );
}

export default async function CertPage({ params }: { params: Promise<{ certSlug: string }> }) {
  const { certSlug } = await params;
  let slug: string;
  try { slug = decodeURIComponent(certSlug); } catch { notFound(); }
  const qualification = findQualification(slug);
  if (!qualification) notFound();
  if (qualification.slug !== slug) permanentRedirect(qualificationHref(qualification.slug));
  const breadcrumb = breadcrumbJsonLd([{ name: "CBT 문제은행", path: "/cbt/" }, { name: qualification.title, path: qualificationHref(qualification.slug) }]);
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(breadcrumb) }} /><QualificationSections key={qualification.slug} slug={qualification.slug}
    intro={<QualificationIntro qualification={qualification}/>}
    tools={<QualificationTools qualification={qualification}/>}
    info={<QualificationInfo qualification={qualification}/>}
    guide={<QualificationStudyGuide qualification={qualification}/>}>
    <QuestionBankClient mode="cert" certParam={certSlug} initialYears={archiveYears(qualification)} />
    <QualificationLesson qualification={qualification} />
  </QualificationSections></>;
}
