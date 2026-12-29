import Link from "next/link";
import { ReturnStudy } from "./return-study";
import { StudyLinks } from "./study-links";
import { CertificationSearch } from "./certification-search";
import { QuickExams, ResumeExam } from "./learning-shortcuts";
import { SubjectShortcuts } from "./subject-shortcuts";
import { popularItems } from "@/lib/cbt-catalog-layout";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { STORE_ENABLED } from "@/lib/store-availability";

const total = publicQualifications.reduce((sum, item) => sum + item.questions, 0);
const shortcuts = popularItems(publicQualifications.map(item => ({ name: item.title, href: qualificationHref(item.slug) })));

export function LearningHome() {
  return <section className="study-shell" aria-labelledby="learning-home-title">
    <div className="study-banner bank-banner">
      <div className="study-heading">
        <h1 id="learning-home-title">필기 기출문제 찾기</h1>
        <p>{publicQualifications.length.toLocaleString("ko-KR")}개 종목 · 기출 {total.toLocaleString("ko-KR")}문항</p>
      </div>
      <CertificationSearch />
    </div>
    <ResumeExam />
    <ReturnStudy />
    <SubjectShortcuts items={shortcuts} />
    <StudyLinks />
    <QuickExams />
    {STORE_ENABLED && <Link className="learning-store" href="/store/" prefetch={false}>핵심노트 스토어 <span aria-hidden="true">→</span></Link>}
  </section>;
}
