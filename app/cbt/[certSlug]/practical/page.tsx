import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { findPracticalGuide, practicalGuideCheckedAt, practicalGuideHref, practicalTabHref, type PracticalGuide } from "@/lib/practical-guides";
import { publicMetadata, privateMetadata, SITE_URL } from "@/lib/seo";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";

/**
 * 종목별 실기 안내 공개 페이지 (/cbt/<종목>/practical/).
 * CBT 종목 페이지의 '실기' 탭은 #practical 조각이라 검색엔진에 따로 잡히지 않는다.
 * 같은 안내(공식 자료에서 확인한 내용·작업 순서·실격 기준·응시 후기)를 서버에서 그려 검색에 노출하고,
 * 실제 연습은 실기 탭으로 보낸다. 연습 화면(/practical/<도구>/)은 계속 noindex.
 */

type Props = { params: Promise<{ certSlug: string }> };
export const dynamic = "force-dynamic";

function practiceSummary(guide: PracticalGuide): string | undefined {
  const set = WRITTEN_SUMMARY[guide.slug];
  if (set) return `PASSMATE가 출제기준 범위에서 새로 만든 연습 문제 ${set.count}문항을 바로 채점하며 풀 수 있습니다.`;
  if (guide.simulator === "forklift-course") return "코스운전 순서와 실격 기준을 화면 시뮬레이션으로 연습할 수 있습니다.";
  if (guide.simulator === "electric-wiring") return "배선 결선을 화면에서 연결해 보고 채점받을 수 있습니다.";
  if (guide.simulator === "precision-measure") return "버니어캘리퍼스·마이크로미터 눈금 읽기를 연습할 수 있습니다.";
  if (guide.tool) return `${guide.tool.title}을 화면에서 바로 풀고 채점받을 수 있습니다.`;
  if (guide.simulator === "handwork-checklist") return "실제 작업은 화면으로 연습할 수 없지만, 실기 탭의 시험 전 점검표로 준비물과 실격 기준을 하나씩 확인할 수 있습니다.";
  return undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = findPracticalGuide((await params).certSlug);
  if (!guide) return { title: "실기 안내를 찾을 수 없습니다 | PASSMATE", ...privateMetadata };
  return publicMetadata(`${guide.title} | PASSMATE`, guide.description, practicalGuideHref(guide.slug));
}

export default async function PracticalGuidePage({ params }: Props) {
  const raw = (await params).certSlug;
  let decoded: string;
  try { decoded = decodeURIComponent(raw); } catch { notFound(); }
  const guide = findPracticalGuide(raw);
  if (!guide) notFound();
  if (decoded !== guide.slug) permanentRedirect(practicalGuideHref(guide.slug));
  const qualification = publicQualifications.find((item) => item.slug === guide.slug);
  const checkedAt = guide.checkedAt ?? practicalGuideCheckedAt;
  const practice = practiceSummary(guide);
  const rules = guide.disqualifications.reduce((sum, group) => sum + group.rules.length, 0);
  const reported = [...(guide.reported ?? []), ...(guide.stage?.reported ?? [])];
  const steps = guide.stage?.criteria.length ? guide.stage.criteria : guide.steps;
  const crumbs = [
    { name: "CBT 문제은행", item: `${SITE_URL}/cbt/` },
    ...(qualification ? [{ name: qualification.title, item: `${SITE_URL}${qualificationHref(qualification.slug)}` }] : []),
    { name: "실기 안내", item: `${SITE_URL}${practicalGuideHref(guide.slug)}` },
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: crumb.item })),
  };
  const toc = [
    ["exam", "시험 안내"],
    ...(steps.length ? [["steps", guide.stage ? "출제기준" : "작업 순서"]] : []),
    ...(guide.numbers.length ? [["numbers", "꼭 기억할 숫자"]] : []),
    ...(rules ? [["rules", "실격·감점 기준"]] : []),
    ...(guide.examDay.length || guide.stage?.equipment.length ? [["exam-day", "시험 당일"]] : []),
    ...(reported.length ? [["reported", "응시 후기"]] : []),
    ["practice", "연습하기"],
    ["references", "참고자료"],
  ];

  return <article className="learning-guide-page practical-guide-page container">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
    <nav className="learning-guide-breadcrumb" aria-label="페이지 경로">
      <Link href="/cbt/">CBT 문제은행</Link><span aria-hidden="true"> / </span>
      {qualification && <><Link href={qualificationHref(qualification.slug)}>{qualification.title}</Link><span aria-hidden="true"> / </span></>}
      <span>실기 안내</span>
    </nav>
    <header>
      <h1>{guide.title}</h1>
      <p>{guide.introduction}</p>
      <p className="learning-guide-meta">PASSMATE 정리 · 공식 자료 대조일 <time dateTime={checkedAt}>{checkedAt}</time></p>
    </header>
    <nav className="cbt-public-links" aria-label="실기 안내 목차">{toc.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>

    <section id="exam">
      <h2>시험 안내</h2>
      <p>{guide.examType} · {guide.taskName}</p>
      <dl className="ptab-facts">{guide.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}{fact.note && <small>{fact.note}</small>}</dd></div>)}</dl>
      {guide.notes && guide.notes.length > 0 && <ul>{guide.notes.map((note) => <li key={note}>{note}</li>)}</ul>}
    </section>

    {steps.length > 0 && <section id="steps">
      <h2>{guide.stage ? "실기 출제기준" : `작업 순서 ${steps.length}단계`}</h2>
      <ol>{steps.map((step) => <li key={step.title}><strong>{step.title}</strong>{step.actions.length > 0 && <ul>{step.actions.map((action) => <li key={action}>{action}</li>)}</ul>}</li>)}</ol>
    </section>}

    {guide.numbers.length > 0 && <section id="numbers">
      <h2>꼭 기억할 숫자</h2>
      <dl className="practical-guide-numbers">{guide.numbers.map((number) => <div key={`${number.value}-${number.meaning}`}><dt>{number.value}</dt><dd>{number.meaning}</dd></div>)}</dl>
    </section>}

    {rules > 0 && <section id="rules">
      <h2>실격·감점 기준 {rules}가지</h2>
      {guide.disqualifications.map((group) => <section key={group.id}><h3>{group.title}</h3><ul>{group.rules.map((rule) => <li key={rule.id}>{rule.text}</li>)}</ul></section>)}
    </section>}

    {(guide.examDay.length > 0 || (guide.stage?.equipment.length ?? 0) > 0) && <section id="exam-day">
      <h2>시험 당일</h2>
      {guide.examDay.length > 0 && <ul>{guide.examDay.map((item) => <li key={item}>{item}</li>)}</ul>}
      {guide.stage && guide.stage.equipment.length > 0 && <><h3>공지된 실기 장비</h3><ul>{guide.stage.equipment.map((item) => <li key={item}>{item}</li>)}</ul></>}
    </section>}

    {reported.length > 0 && <section id="reported">
      <h2>응시 후기에서 알려진 형태</h2>
      <p>공식 자료가 아니라 합격자 후기를 모은 내용입니다. 감독관과 회차마다 다를 수 있습니다.</p>
      <ul>{reported.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>}

    <section id="practice">
      <h2>연습하기</h2>
      <p>{practice ?? "이 종목은 아직 화면 연습 도구가 없습니다. 위 안내로 시험을 준비하세요."}</p>
      {guide.scopeNote && <p>{guide.scopeNote}</p>}
      {practice && <p><Link className="button button-primary" href={practicalTabHref(guide.slug)} prefetch={false}>실기 연습 시작하기</Link></p>}
      {qualification && <p><Link href={qualificationHref(qualification.slug)}>{qualification.title} 필기 기출문제 풀기</Link></p>}
    </section>

    <section id="references">
      <h2>참고자료</h2>
      <p>아래 공식 자료와 대조해 정리했습니다. 시험 전에 최신 안내를 꼭 확인하세요.</p>
      <ul>{guide.sources.map((source) => <li key={source.id}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul>
    </section>
  </article>;
}
