import Link from "next/link";
import { CertificationSearch } from "./certification-search";
import { QuickExams, ResumeExam } from "./learning-shortcuts";
import { publicQualifications } from "@/lib/cbt-home-catalog";
import { STORE_ENABLED } from "@/lib/store-availability";

const total = publicQualifications.reduce((sum, item) => sum + item.questions, 0);

export function LearningHome() {
  return <section className="learning-home study-home" aria-labelledby="learning-home-title">
    <div className="study-banner">
      <div className="container learning-home-container">
        <div className="learning-hero">
          <p>{publicQualifications.length.toLocaleString("ko-KR")}개 종목 <span>·</span> 기출 {total.toLocaleString("ko-KR")}문항</p>
          <h1 id="learning-home-title">내 시험 기출부터,<br /><em>틀린 문제 복습</em>까지.</h1>
          <CertificationSearch />
        </div>
      </div>
    </div>
    <div className="container learning-home-container">
      <ResumeExam />
      <QuickExams />
      {STORE_ENABLED && <Link className="learning-store" href="/store/" prefetch={false}>핵심노트 스토어 <span aria-hidden="true">→</span></Link>}
    </div>
  </section>;
}
