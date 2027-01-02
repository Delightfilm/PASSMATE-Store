import Link from "next/link";
import { notice } from "@/lib/study-tools";
import { StudyLinks } from "./study-links";
import { StudyTools } from "./study-tools";
import { practicalByCert } from "@/lib/public-slugs.mjs";
import { archiveRange, archiveYears } from "@/lib/cbt-archive-years";
import { CATEGORY_ORDER, certCategory } from "@/lib/cbt-catalog-layout";
import { publicQualifications, qualificationHref, rankedQualifications } from "@/lib/cbt-home-catalog";
import { priorityQualifications, qualificationGuide } from "@/lib/cbt-public-content";
import { findLearningGuide, learningGuides, learningGuideHref } from "@/lib/public-learning-guides";
import { findPracticalGuide, practicalGuideHref } from "@/lib/practical-guides";

type Qualification = (typeof publicQualifications)[number];

export function QualificationIntro({ qualification }: { qualification: Qualification }) {
  const guide = qualificationGuide(qualification.slug);
  const lesson = findLearningGuide(qualification.slug);
  const years = archiveYears(qualification);
  const coverage = guide?.years ?? archiveRange(years);
  return <section className={lesson?"cbt-public-intro container has-drill":"cbt-public-intro container"}>
    <nav aria-label="페이지 경로"><Link href="/">PASSMATE</Link><span aria-hidden="true"> / </span><Link href="/cbt/">CBT 문제은행</Link></nav>
    <h1>{qualification.title}</h1>
    <p className="cbt-public-coverage">{qualification.slug === "사회복지사-1급" ? `교시별 자료 ${qualification.exams}개` : `${qualification.exams.toLocaleString("ko-KR")}회차`} · {qualification.questions.toLocaleString("ko-KR")}문항{coverage ? ` · ${coverage}년 자료` : ""}</p>
    {qualification.slug === "여성복기능사" && <p className="bk-alias"><a href="https://www.q-net.or.kr/cst006.do?artlSeq=5219125&brdId=Q006&code=1204&gId=&gSite=Q&id=cst00602" target="_blank" rel="noreferrer">구 양장기능사 · 큐넷 명칭 변경 안내 ↗</a></p>}
  </section>;
}

// A single contextual link under the papers keeps the exam controls first on small screens.
export function QualificationLesson({ qualification }: { qualification: Qualification }) {
  const lesson = findLearningGuide(qualification.slug);
  const question = lesson?.questions[0];
  if (!lesson || !question) return null;
  const example = lesson.examples.find(item => item.id === question.exampleId);
  const href = learningGuideHref(lesson.slug);
  return <aside className="cert-lesson" aria-label={qualification.title + " 개념 복습"}>
    <h2>{question.question}</h2>
    <p>{question.answer}</p>
    <a href={href + "#" + question.id}>개념 근거 확인</a>
    {example && <a href={href + "#" + example.id}>{example.concept} 예제 풀이 →</a>}
  </aside>;
}

export function QualificationTools({qualification}:{qualification:Qualification}) {
  const lesson = findLearningGuide(qualification.slug);
  const practice = practicalByCert.get(qualification.slug);
  return <>
    <StudyTools key={qualification.slug} slug={qualification.slug} />
    {(lesson || practice) && <nav className="cbt-public-links" aria-label={`${qualification.title} 학습 안내`}>
      {lesson && <Link href={learningGuideHref(qualification.slug)+"#quick-practice"} prefetch={false}>{lesson.examples[0].concept} 등 {lesson.examples.length}문제 연습</Link>}
      {lesson && <Link href={learningGuideHref(qualification.slug)} prefetch={false}>{qualification.slug === "지게차운전기능사" ? "필기 공부법과 유압 계산 예시" : "공부 방법과 개념 풀이 예시"}</Link>}
      {practice && <Link href={practicalGuideHref(practice)} prefetch={false}>{qualification.slug === "지게차운전기능사" ? "지게차 실기 코스 순서와 모의연습" : "실기 시험 안내"}</Link>}
    </nav>}
  </>;
}

export function QualificationInfo({qualification}:{qualification:Qualification}) {
  const guide=qualificationGuide(qualification.slug);
  return <section className="cert-info">
    <h2>{qualification.title} 시험정보</h2>
    {guide && <p>{guide.introduction}</p>}
    {qualification.slug==="사회복지사-1급" && <>
      <p>필기 점수 기준은 1교시 20개, 2·3교시 각각 30개 이상이면서 총 120개 이상입니다. 최종 합격에는 응시자격 서류심사 등이 필요합니다.</p>
      <a href={notice} target="_blank" rel="noreferrer">큐넷 제25회 시험 시행계획 ↗</a></>}
    <ArchiveBreakdown qualification={qualification}/>
    <p>수록된 기출문제는 현재 시험의 과목 구성이나 출제기준과 다를 수 있습니다.</p>
  </section>;
}

function ArchiveBreakdown({ qualification }: { qualification: Qualification }) {
  const rows = archiveYears(qualification);
  if (!rows.length) return null;
  return <>
    <h2>연도별 수록 회차</h2>
    <ul className="cbt-year-counts">
      {rows.map(([year, count]) => <li key={year}>{year}년 <strong>{count}회차</strong></li>)}
    </ul>
    {qualification.codes.length > 1 && <p>같은 종목에 속하는 자료를 합산한 수치로, 실제 시험 시행 횟수와 다를 수 있습니다.</p>}
  </>;
}

export function QualificationStudyGuide({ qualification }: { qualification: Qualification }) {
  const guide = qualificationGuide(qualification.slug);
  if (!guide) return <QualificationBasicGuide qualification={qualification} />;
  const stageField = qualification.title.match(/^무대(음향|기계|조명)/)?.[0];
  const stageGrade = qualification.slug.match(/-([123]급)$/)?.[1];
  const related = priorityQualifications.filter(item => item.slug !== qualification.slug && (stageField ? item.title.startsWith(stageField) || item.slug.endsWith(`-${stageGrade}`) : !item.title.startsWith("무대")));
  const href = qualificationHref(qualification.slug);
  return <section className="cbt-public-guide container" aria-label={`${qualification.title} 학습 안내`}>
    <details className="cbt-study-details">
      <summary>학습 안내 및 자료 범위<DisclosureArrow /></summary>
      <div className="cbt-study-content">
        <h2>종목 안내</h2>
        <p>{guide.introduction}</p>
        <p>제공 과목: {guide.scope}</p>
        <h2>{qualification.title} 문제은행 활용 방법</h2>
        <p>{guide.practice}</p>
        <h3>복습할 때 살펴볼 내용</h3>
        <ul>{guide.checkpoints.map(point => <li key={point}>{point}</li>)}</ul>
        <ol>
          <li><strong>회차별 기출:</strong> 학습 화면에서 연도와 회차를 선택해 문제를 풉니다.</li>
          <li><strong>CBT 모의시험:</strong> 문제 범위와 풀이 방식을 선택해 연습합니다. 사이트의 모의시험 설정은 실제 시험의 운영 방식과 다를 수 있습니다.</li>
          <li><strong>오답 복습:</strong> 정답을 확인하고, 제공되는 AI 해설을 참고해 풀이 과정을 점검합니다. AI 해설에는 오류가 있을 수 있으므로 의심되는 내용은 자료와 대조하세요.</li>
        </ol>
        <nav className="cbt-public-links" aria-label={`${qualification.title} 학습 바로가기`}>
          {/* The learning client reads the requested tab from the fragment on mount: a query would
              create a second indexable URL whose canonical is this page. */}
          <a href={`${href}#mock`}>CBT 모의시험 연습</a>
          {qualification.slug !== "지게차운전기능사" && <a href={`${href}#subjects`}>단원별로 복습하기</a>}
          <a href={`${href}#records`}>내 풀이 기록 확인</a>
        </nav>
        <h2>자주 묻는 학습 질문</h2>
        <h3>{guide.question}</h3>
        <p>{guide.answer}</p>
        <h3>여기 있는 기출이 현재 시험과 같은가요?</h3>
        <p>PASSMATE는 수록된 과거 기출로 연습하는 학습 서비스입니다. CBT는 사이트에서 문제를 푸는 방식을 뜻하며, 해당 자격시험이 실제로 CBT로 시행되는지는 공식 시험 안내에서 확인해야 합니다. 수록 연도·과목과 현재 출제기준을 비교한 뒤 학습 범위를 정하세요.</p>
        <ArchiveBreakdown qualification={qualification} />
        <h2>학습 전에 확인하세요</h2>
        <p>이 페이지는 현재 제공 중인 {guide.years}년 기출 자료를 안내합니다. 수록된 기출 전체가 최신 출제기준과 일치한다는 뜻은 아닙니다. 시험 일정·응시 요건·현재 출제기준은 해당 시험의 공식 안내에서 확인하세요.</p>
        <p><a href={guide.authority.href}>{guide.authority.label}</a>에서 준비하는 종목·급수와 적용 기간을 확인하세요.</p>
        <nav className="cbt-public-links" aria-label="관련 문제은행">
          <Link href="/cbt/">전체 자격증·시험 문제은행</Link>
          {related.map(item => <Link key={item.slug} href={qualificationHref(item.slug)} prefetch={false}>{item.title}</Link>)}
        </nav>
      </div>
    </details>
  </section>;
}

// 종목 이름에서 등급 표기를 떼어 같은 분야 종목을 묶는다 (대기환경기사 ↔ 대기환경산업기사, 바리스타 1급 ↔ 2급).
const GRADE_SUFFIX = /(기술사|기능장|산업기사|기사|기능사|\s*[1-3]급)$/;
function qualificationField(title: string) { return title.replace(GRADE_SUFFIX, "").trim(); }
export function relatedQualifications(qualification: Qualification, limit = 8) {
  const field = qualificationField(qualification.title);
  if (!field || field === qualification.title) return [];
  return publicQualifications.filter(item => item.slug !== qualification.slug && qualificationField(item.title) === field).slice(0, limit);
}

/**
 * 학습 안내가 따로 없는 종목의 서버 HTML 안내.
 * 문제 화면은 브라우저에서 그려지므로, 이 부분이 없으면 검색엔진이 받는 본문은 제목과 회차 수뿐이라
 * 빈 페이지(Soft 404)로 분류되기 쉽다. 카탈로그 숫자와 사이트 기능만 적고, 기출 범위·출제 경향 같은 사실은 지어내지 않는다.
 */
function QualificationBasicGuide({ qualification }: { qualification: Qualification }) {
  const related = relatedQualifications(qualification);
  const years = archiveYears(qualification);
  const recent = years[0];
  const lesson = findLearningGuide(qualification.slug);
  const href = qualificationHref(qualification.slug);
  const exams = qualification.exams.toLocaleString("ko-KR");
  const questions = qualification.questions.toLocaleString("ko-KR");
  return <section className="cbt-public-guide container" aria-label={`${qualification.title} 문제은행 안내`}>
    <div className="archive-start">
      <h2>{qualification.title} 기출로 공부하는 순서</h2>
      {recent && <p>수록 자료 중 가장 최근 연도는 {recent[0]}년입니다. 이 해의 {recent[1]}회차 중 한 회차를 풀어 보세요.{years[1] && <> 이후 {years[1][0]}년 자료({years[1][1]}회차)에서 같은 개념을 다시 확인할 수 있습니다.</>}</p>}
      {lesson ? <p>{lesson.introduction}</p> : <p>전체 {exams}회차에서 틀린 문제에 표시해 두고, 해설을 보기 전에 고른 답의 근거를 한 줄로 적어 보세요. 오래된 법령과 기준은 응시하는 회차의 공고와 대조하세요.</p>}
      <nav className="cbt-public-links" aria-label={`${qualification.title} 복습 도구`}>
        <a href={href+"#mock"}>모의시험 구성하기</a>
        {lesson && <Link href={learningGuideHref(qualification.slug)+"#worked-examples"} prefetch={false}>{lesson.examples[0].concept} 풀이 보기</Link>}
        {related.slice(0,2).map(item => <Link key={item.slug} href={qualificationHref(item.slug)} prefetch={false}>{item.title} 기출문제</Link>)}
      </nav>
    </div>
    <details className="cbt-study-details">
      <summary>학습 안내 및 자료 범위<DisclosureArrow /></summary>
      <div className="cbt-study-content">
        <h2>{qualification.title} 문제은행 안내</h2>
        <p>PASSMATE CBT 문제은행에는 {qualification.title} 기출 {exams}회차, {questions}문항이 수록돼 있습니다. 회차를 골라 문제를 풀고 정답을 확인할 수 있습니다.</p>
        <ol>
          <li><strong>회차별 기출:</strong> 학습 화면에서 연도와 회차를 선택해 문제를 풉니다.</li>
          <li><strong>CBT 모의시험:</strong> 수록 문항에서 과목별로 무작위 출제해 실전처럼 연습합니다. 사이트의 모의시험 설정은 실제 시험의 운영 방식과 다를 수 있습니다.</li>
          <li><strong>오답 복습:</strong> 틀린 문제와 북마크한 문제를 모아 다시 풉니다.</li>
        </ol>
        <ArchiveBreakdown qualification={qualification} />
        <h2>학습 전에 확인하세요</h2>
        <p>PASSMATE는 수록된 과거 기출로 연습하는 학습 서비스입니다. 수록된 기출 전체가 최신 출제기준과 일치한다는 뜻은 아닙니다. 시험 일정·응시 요건·현재 출제기준은 해당 시험의 공식 안내에서 확인하세요.</p>
        <nav className="cbt-public-links" aria-label="관련 문제은행">
          <Link href="/cbt/">전체 자격증·시험 문제은행</Link>
          {related.map(item => <Link key={item.slug} href={qualificationHref(item.slug)} prefetch={false}>{item.title}</Link>)}
        </nav>
      </div>
    </details>
  </section>;
}

export function PriorityQualificationLinks({ embedded = false }: { embedded?: boolean } = {}) {
  const skills = priorityQualifications.filter(item => !item.title.startsWith("무대")).sort((a, b) => a.title.localeCompare(b.title, "ko"));
  return <section className={`cbt-topics${embedded ? "" : " container"}`} aria-labelledby="cbt-topics-title">
    <h2 id="cbt-topics-title">종목별 문제은행</h2>
    <div className="cbt-topic-grid">
      {skills.map(item => <Link className="cbt-topic-card" key={item.slug} href={qualificationHref(item.slug)} prefetch={false}>
        <strong>{item.title}<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></strong>
        <span>{item.exams}회차</span>
      </Link>)}
      {["무대음향", "무대기계", "무대조명"].map(field => <article className="cbt-topic-stage" key={field}>
        <h3>{field}</h3>
        <nav className="cbt-topic-grades" aria-label={`${field} 급수 선택`}>
          {[1,2,3].map(grade => {
            const item = priorityQualifications.find(item => item.slug === `${field}-${grade}급`);
            return item ? <Link key={grade} href={qualificationHref(item.slug)} prefetch={false} aria-label={`${field} ${grade}급 문제풀이`}>{grade}급</Link> : null;
          })}
        </nav>
      </article>)}
    </div>
  </section>;
}

// Native links keep the complete catalog navigable without hydration or prefetching 500 pages.
export function QualificationDirectory() {
  const sorted = [...publicQualifications].sort((a, b) => a.title.localeCompare(b.title, "ko", { numeric: true }));
  return <nav className="cbt-directory" aria-label="전체 종목 찾아보기">
    <details className="cbt-study-details">
      <summary>전체 {sorted.length}개 종목 분류별로 보기<DisclosureArrow /></summary>
      {CATEGORY_ORDER.map(category => {
        const items = sorted.filter(item => certCategory(item.title) === category);
        return items.length > 0 && <details key={category} className="cbt-study-details">
          <summary>{category} ({items.length}) · 가나다순<DisclosureArrow /></summary>
          <div>{items.map(item => <a key={item.slug} href={qualificationHref(item.slug)}>{item.title}</a>)}</div>
        </details>;
      })}
    </details>
  </nav>;
}

export function CbtPublicIntro() {
  // 보이는 제목은 아래 검색 화면이 그린다. 검색엔진용 h1만 둔다
  return <section className="sr-only"><h1>CBT 문제은행</h1></section>;
}

export function LearningGuideLinks({ embedded = false }: { embedded?: boolean } = {}) {
  return <section className={`cbt-topics${embedded ? "" : " container"}`} aria-labelledby="learning-guides-title"><h2 id="learning-guides-title">개념부터 복습하기</h2><nav className="cbt-public-links" aria-label="종목별 학습 안내">{learningGuides.map(guide => <Link key={guide.slug} href={learningGuideHref(guide.slug)} prefetch={false}>{publicQualifications.find(item => item.slug === guide.slug)!.title} 공부 방법</Link>)}</nav></section>;
}

function DisclosureArrow() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m6 9 6 6 6-6" /></svg>;
}

/**
 * 바닥글 바로가기 (모든 공개 화면 서버 HTML에 들어간다).
 * 첫 화면·문제은행 목록은 종목 검색이 브라우저에서 그려지므로, 검색엔진이 주요 종목·공부 방법·실기 화면을 찾도록
 * 화면 본문 대신 바닥글에 작은 링크로 둔다.
 */
export function FooterSeoLinks() {
  const skills = priorityQualifications.filter(item => !item.title.startsWith("무대")).sort((a, b) => a.title.localeCompare(b.title, "ko"));
  const stages = ["무대음향", "무대기계", "무대조명"].flatMap(field => [1, 2, 3].map(grade => priorityQualifications.find(item => item.slug === `${field}-${grade}급`)).filter((item): item is (typeof priorityQualifications)[number] => Boolean(item)));
  const shortcuts = [...rankedQualifications.slice(0,6),
    ...publicQualifications.filter(item=>["전기기사","굴착기운전기능사"].includes(item.title))];
  return <div className="footer-seo-links">
    <nav aria-label="내 학습 바로가기"><strong>내 학습</strong>
      <Link href="/cbt/history/" prefetch={false}>학습 기록</Link>
      <Link href="/cbt/wrong-notes/" prefetch={false}>오답노트</Link>
      <Link href="/cbt/bookmarks/" prefetch={false}>북마크</Link>
    </nav>
    <StudyLinks/>
    <nav aria-label="자격증 바로가기"><strong>문제은행</strong>
      {skills.map(item => <Link key={item.slug} href={qualificationHref(item.slug)} prefetch={false}>{item.title}</Link>)}
      {shortcuts.filter((item,i)=>shortcuts.findIndex(q=>q.slug===item.slug)===i && !priorityQualifications.some(p=>p.slug===item.slug)).map(item=>
        <Link key={item.slug} href={qualificationHref(item.slug)} prefetch={false}>{item.title}</Link>)}
      {stages.map(item => <Link key={item.slug} href={qualificationHref(item.slug)} prefetch={false} aria-label={`${item.title} 문제풀이`}>{item.title}</Link>)}
    </nav>
    <nav aria-label="종목별 학습 안내"><strong>공부 방법</strong>
      {[...learningGuides].sort((a, b) => a.slug.localeCompare(b.slug, "ko")).map(guide => <Link key={guide.slug} href={learningGuideHref(guide.slug)} prefetch={false}>{publicQualifications.find(item => item.slug === guide.slug)?.title ?? guide.slug}</Link>)}
    </nav>
    <nav aria-label="실기"><strong>실기</strong><Link href="/practical/" prefetch={false}>실기 종목 전체</Link></nav>
  </div>;
}
