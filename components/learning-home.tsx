import Link from "next/link";
import Image from "next/image";
import { CbtIcon } from "./cbt-icons";
import { CertificationSearch } from "./certification-search";
import { ResumeExam } from "./learning-shortcuts";
import { SubjectShortcuts } from "./subject-shortcuts";
import { popularItems } from "@/lib/cbt-catalog-layout";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { STORE_ENABLED } from "@/lib/store-availability";

const total = publicQualifications.reduce((sum, item) => sum + item.questions, 0);
const shortcuts = popularItems(publicQualifications.map(item => ({ name: item.title, href: qualificationHref(item.slug) })));

export function LearningHome() {
  return <section className="clean-home" aria-labelledby="learning-home-title">
    <div className="clean-hero">
      <div className="clean-wrap">
        <h1 id="learning-home-title">어떤 자격증을 <br/>준비하시나요?</h1>
        <p>{publicQualifications.length.toLocaleString("ko-KR")}개 종목 · 기출 {total.toLocaleString("ko-KR")}문항</p>
        <CertificationSearch />
        <Image src="/learn/hero.webp" alt="" priority unoptimized width={820} height={615}/>
      </div>
    </div>
    <div className="clean-wrap clean-body">
      <ResumeExam />
      <section>
        <div className="clean-heading"><h2>자주 찾는 자격증</h2><Link href="/cbt/">전체 보기 <CbtIcon name="chevron" size={16}/></Link></div>
        <SubjectShortcuts items={shortcuts.filter(item => !["전기기사","굴착기운전기능사"].includes(item.name))} />
      </section>
      {STORE_ENABLED && <Link className="learning-store" href="/store/" prefetch={false}>핵심노트 스토어 <span aria-hidden="true">→</span></Link>}
    </div>
  </section>;
}
