import type { Metadata } from "next";
import { reviewPrice, reviewProduct } from "@/lib/review-product";
import { getProductPreviews } from "@/lib/product-previews";
import { businessInfo } from "@/lib/business-info";
import { Preview, ReviewCard } from "./review";
import styles from "./review.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "컴퓨터활용능력 2급 핵심노트 | PASSMATE",
  description: "핵심개념 요약노트, 공식·수치 한눈표, 시험 직전 체크리스트로 구성된 자격증 학습자료입니다.",
  robots: { index: false, follow: false },
};

export default async function ReviewNotes() {
  const price = await reviewPrice();
  return <article className={styles.page}>
    <header className={styles.top}><span>PASSMATE 스토어</span><span>결제 심사용 · 일반 판매 전</span></header>
    <div className={styles.grid}>
      <Preview pages={getProductPreviews("PM-C2")} />
      <section className={styles.details}>
        <p className={styles.eyebrow}>자격증 학습자료 · PDF 3종</p>
        <h1>컴퓨터활용능력 2급<br/>핵심노트</h1>
        <p className={styles.intro}>개념을 빠르게 훑고, 자주 헷갈리는 공식을 정리한 뒤 시험 직전 체크리스트로 마무리하세요.</p>
        <div className={styles.price}>{price ? <><b>{price.toLocaleString("ko-KR")}원</b><span>1회 결제 · 추가 배송비 없음</span></> : <strong>판매가를 확인할 수 없습니다.</strong>}</div>
        <dl className={styles.specs}>
          <div><dt>판매자</dt><dd>{businessInfo.companyName}</dd></div>
          <div><dt>상품 구성</dt><dd>핵심개념 요약노트, 공식·수치 한눈표, 시험 직전 체크리스트</dd></div>
          <div><dt>제공 방법</dt><dd>결제 확인 후 <a href="/library/">내 자료</a>에서 PDF 다운로드</dd></div>
          <div><dt>환불</dt><dd>미다운로드 시 결제일부터 7일 이내 신청 가능. <a href="/refund/" target="_blank" rel="noopener">환불정책</a></dd></div>
        </dl>
        {price && <ReviewCard price={price} title={reviewProduct}/>}
      </section>
    </div>
    <section className={styles.policy}>
      <h2>구매 전 확인해 주세요</h2>
      <p>이 상품은 실물 배송이나 정기결제가 없는 디지털 자료입니다. PDF를 열 수 있는 PC와 모바일 기기에서 이용할 수 있습니다.</p>
      <p>중복 결제, 파일 오류 또는 상품 설명과 다른 내용이 있다면 <a href={"mailto:" + businessInfo.email}>{businessInfo.email}</a>로 문의해 주세요.</p>
      <nav>
        <a href="/terms/">이용약관</a><a href="/privacy/">개인정보처리방침</a><a href="/refund/">환불정책</a>
        <a href={"https://www.ftc.go.kr/bizCommPop.do?wrkr_no=" + businessInfo.registrationNumber.replace(/\D/g, "")}
          target="_blank" rel="noopener noreferrer">사업자정보 확인</a>
      </nav>
    </section>
  </article>;
}
