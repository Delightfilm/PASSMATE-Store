"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";
import { businessInfo } from "@/lib/business-info";
import { BusinessInformation } from "./business-information";
import { analyticsAvailable } from "@/lib/analytics";
import { firstPartyAnalyticsAvailable } from "@/lib/traffic-aggregate";

export function SiteFooter({ links }: { links?: ReactNode } = {}) {
  const pathname = usePathname();
  if (/^\/cbt\/[^/]+\/(exam\/|practical\/[^/]+\/)/.test(pathname)) return null;
  return (
    <footer className="site-footer site-footer--business clean-foot">
      <div className="footer-container">
        <div className="footer-topline">
          <p className="footer-brand">PASSMATE</p>
          <nav className="footer-navigation" aria-label="하단 메뉴">
            <Link href="/cbt/" prefetch={false}>문제은행</Link>
            <Link href="/practical/" prefetch={false}>실기</Link>
            <Link href="/store/" prefetch={false}>스토어</Link>
            <Link href="/library/" prefetch={false}>내 자료</Link>
          </nav>
        </div>
        <details className="all-study"><summary>전체 학습 메뉴</summary>{links}</details>
        <div className="footer-business-block">
          <nav className="footer-legal" aria-label="약관 및 문의">
            <Link href="/terms/" prefetch={false}>이용약관</Link>
            <Link href="/privacy/" prefetch={false}><strong>개인정보처리방침</strong></Link>
            <Link href="/refund/" prefetch={false}>환불정책</Link>
            {(analyticsAvailable || firstPartyAnalyticsAvailable) && <Link href="/analytics-settings/" prefetch={false}>분석 설정</Link>}
            {businessInfo.email && <a href={`mailto:${businessInfo.email}`}>문의</a>}
          </nav>
          <BusinessInformation />
          <p className="footer-copyright">© 2026 PASSMATE</p>
        </div>
      </div>
    </footer>
  );
}
