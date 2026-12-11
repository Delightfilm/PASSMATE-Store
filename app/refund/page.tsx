import type { Metadata } from "next";
import Link from "next/link";
import { getRefundPolicy } from "@/lib/legal-document";
import { BusinessInformation } from "@/components/business-information";
import { businessInfo } from "@/lib/business-info";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title: "환불정책 | PASSMATE",
  description: "PASSMATE 스토어 디지털 자료(PDF)의 청약철회와 환불 기준입니다.",
  alternates: { canonical: "/refund/" },
};

export default function RefundPage() {
  const document = getRefundPolicy();
  return <article className="legal-policy" aria-labelledby="legal-policy-title">
    <header><h1 id="legal-policy-title">{document.title}</h1><p className="legal-policy-date">시행일 <time dateTime={document.effectiveDate}>{document.effectiveDate}</time></p><nav className="legal-policy-links" aria-label="다른 정책"><Link href="/terms/" prefetch={false}>이용약관</Link><Link href="/privacy/" prefetch={false}>개인정보처리방침</Link></nav></header>
    <div className="legal-policy-body">{document.blocks.map((block, index) => block.kind === "heading" ? <h2 key={index}>{block.text}</h2> : block.kind === "list" ? <ol key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ol> : <p key={index}>{block.text}</p>)}</div>
    <nav className="legal-policy-links" aria-label="환불 문의"><Link href="/library/" prefetch={false}>내 자료</Link>{businessInfo.email && <a href={`mailto:${businessInfo.email}`}>환불 문의</a>}</nav>
    <section className="legal-policy-business" aria-label="사업자 정보"><BusinessInformation /></section>
  </article>;
}
