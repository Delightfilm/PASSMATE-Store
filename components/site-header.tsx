"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CbtMateLogo, PassmateLogo } from "./logo";
import { CbtIcon } from "./cbt-icons";
import { AuthNav } from "./auth-nav";
import { ServiceSwitcher, serviceOf } from "./service-switcher";
import { STORE_ENABLED } from "@/lib/store-availability";

export function SiteHeader({ showOnExam = false }: { showOnExam?: boolean } = {}) {
  const pathname = usePathname();
  const service = serviceOf(pathname);
  // 문제은행(첫 화면 포함)과 실기는 CBT MATE 머리말, 나머지는 스토어 머리말
  const practical = service === "practical";
  const cbt = service === "cbt" || practical;
  const admin = pathname.startsWith("/admin");
  const store = /^\/(store|products|library|cart|checkout)(\/|$)/.test(pathname) || /^\/account\/(login|signup)(\/|$)/.test(pathname);
  const exam = /^\/cbt\/[^/]+\/(exam\/|practical\/[^/]+\/)/.test(pathname);
  const detailPath = /^\/cbt\/[^/]+\/?$/.test(pathname) && !/^\/cbt\/(wrong-notes|bookmarks|history)\/?$/.test(pathname);

  const studyLinks = [
    { href: "/cbt/wrong-notes/", label: "오답노트", icon: "note", active: pathname.startsWith("/cbt/wrong-notes") },
    { href: "/cbt/bookmarks/", label: "북마크", icon: "bookmark", active: pathname.startsWith("/cbt/bookmarks") },
    { href: "/cbt/history/", label: "내 기록", icon: "history", active: pathname.startsWith("/cbt/history") || exam },
  ] as const;
  const mobileLinks = [
    { href: "/cbt/", label: "문제은행", icon: "book" as const, active: pathname === "/" || pathname === "/cbt" || pathname === "/cbt/" || detailPath },
    ...studyLinks,
  ];

  if (exam && !showOnExam) return null;

  return (
    <header className={`site-header${admin || exam ? "" : " study-header"}${cbt ? " site-header--cbt" : ""}${practical ? " site-header--practical" : ""}${admin ? " site-header--admin" : ""}${store ? " site-header--store" : ""}`}>
      <div className="container nav-wrap">
        <Link href={practical ? "/practical/" : cbt ? "/" : "/store/"} className="logo-link" aria-label={practical ? "CBT MATE 실기 홈" : cbt ? "CBT MATE 홈" : "PASSMATE 홈"}>
          {cbt ? <CbtMateLogo priority /> : <PassmateLogo compact />}
        </Link>
        {!admin && <ServiceSwitcher />}
        {!admin && <nav className="main-nav" aria-label={practical ? "실기 주요 메뉴" : cbt ? "CBT 주요 메뉴" : "스토어 주요 메뉴"}>
          {practical ? (pathname.startsWith("/cbt/") && <Link href="/practical/"><CbtIcon name="grid" size={18} />실기 종목</Link>) : cbt ? studyLinks.map((item) => (
            <Link className={item.active ? "is-active" : ""} aria-current={item.active ? "page" : undefined} href={item.href} key={item.href}><CbtIcon name={item.icon} size={18} />{item.label}</Link>
          )) : <>
            {STORE_ENABLED && <Link className={pathname.startsWith("/products") ? "is-active" : ""} aria-current={pathname.startsWith("/products") ? "page" : undefined} href="/products">요약노트</Link>}
            <Link className={pathname.startsWith("/library") ? "is-active" : ""} aria-current={pathname.startsWith("/library") ? "page" : undefined} href="/library">내 자료</Link>
          </>}
        </nav>}
        {admin && <span className="header-context">관리자</span>}
        <div className="header-actions">{admin && <ServiceSwitcher />}<AuthNav service={cbt ? "cbt" : "passmate"} /></div>
      </div>
      {cbt && !practical && <nav className="mobile-cbt-nav" aria-label="CBT 모바일 주요 메뉴">
        {mobileLinks.map((item) => <Link href={item.href} aria-current={item.active ? "page" : undefined} key={item.label}><CbtIcon name={item.icon} size={20} stroke={1.8} />{item.label}</Link>)}
      </nav>}
    </header>
  );
}
