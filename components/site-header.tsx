"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CbtMateLogo, PassmateLogo } from "./logo";
import { CbtIcon } from "./cbt-icons";
import { STORE_ENABLED } from "@/lib/store-availability";
import { AuthNav } from "./auth-nav";
import { ServiceSwitcher, serviceOf } from "./service-switcher";

export function SiteHeader({ showOnExam = false }: { showOnExam?: boolean } = {}) {
  const pathname = usePathname();
  const service = serviceOf(pathname);
  // 문제은행(첫 화면 포함)과 실기는 CBT MATE 머리말, 나머지는 스토어 머리말
  const practical = service === "practical";
  const cbt = service === "cbt" || practical || pathname.startsWith("/account/");
  const admin = pathname.startsWith("/admin");
  const store = /^\/(store|products|library|cart|checkout)(\/|$)/.test(pathname) || /^\/account\/(login|signup)(\/|$)/.test(pathname);
  const exam = /^\/cbt\/[^/]+\/(exam\/|practical\/[^/]+\/)/.test(pathname);
  const studying = /^\/cbt\/(wrong-notes|bookmarks|history)\/?/.test(pathname);
  const mobileLinks = [
    { href: "/", label: "홈", icon: "home", active: pathname === "/" },
    { href: "/cbt/", label: "문제은행", icon: "book", active: pathname.startsWith("/cbt/") && !practical && !studying },
    { href: "/practical/", label: "실기", icon: "tools", active: practical },
    { href: "/cbt/history/", label: "내 학습", icon: "history", active: studying },
  ] as const;

  if (exam && !showOnExam) return null;

  return (
    <header className={`site-header${admin ? "" : " study-header clean-header"}${cbt ? " site-header--cbt" : ""}${practical ? " site-header--practical" : ""}${admin ? " site-header--admin" : ""}${store ? " site-header--store" : ""}`}>
      <div className="container nav-wrap">
        <Link href={practical ? "/practical/" : cbt ? "/" : "/store/"} className="logo-link" aria-label={practical ? "CBT MATE 실기 홈" : cbt ? "CBT MATE 홈" : "PASSMATE 홈"}>
          {cbt ? <CbtMateLogo priority /> : <PassmateLogo compact />}
        </Link>
        {!admin && <ServiceSwitcher onResult={showOnExam} />}
        {!admin && <nav className="main-nav" aria-label="학습 메뉴">
          {store && STORE_ENABLED && <Link href="/products/">요약노트</Link>}
          <Link href="/cbt/history/" aria-current={studying ? "page" : undefined}><CbtIcon name="book" size={20}/>내 학습</Link>
        </nav>}
        {admin && <span className="header-context">관리자</span>}
        <div className="header-actions">{admin && <ServiceSwitcher />}<AuthNav service={cbt ? "cbt" : "passmate"} /></div>
      </div>
      {!admin && !exam && <nav className="mobile-cbt-nav" aria-label="CBT 모바일 주요 메뉴">
        {mobileLinks.map((item) => <Link href={item.href} aria-current={item.active ? "page" : undefined} key={item.label}><CbtIcon name={item.icon} size={20} stroke={1.8} />{item.label}</Link>)}
      </nav>}
    </header>
  );
}
