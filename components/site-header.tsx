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

  const cbtLinks = [
    { href: "/cbt/", label: "종목 선택", active: pathname === "/cbt" || pathname === "/cbt/" || detailPath },
    { href: "/cbt/wrong-notes/", label: "오답노트", active: pathname.startsWith("/cbt/wrong-notes") },
    { href: "/cbt/bookmarks/", label: "북마크", active: pathname.startsWith("/cbt/bookmarks") },
    { href: "/cbt/history/", label: "내 기록", active: pathname.startsWith("/cbt/history") },
  ];

  // 휴대폰 아래 메뉴: 학습 홈(내 학습·오답·북마크) · 문제은행(종목 찾기) · 내 기록
  const resultPath = /^\/cbt\/[^/]+\/exam\//.test(pathname);
  const mobileLinks = [
    { href: "/cbt/", label: "학습 홈", icon: "home" as const, active: pathname === "/cbt" || pathname === "/cbt/" || /^\/cbt\/(wrong-notes|bookmarks)/.test(pathname) },
    { href: "/cbt/#browse", label: "문제은행", icon: "book" as const, active: detailPath },
    { href: "/cbt/history/", label: "내 기록", icon: "history" as const, active: pathname.startsWith("/cbt/history") || resultPath },
  ];

  const practicalLinks = [
    { href: "/practical/", label: "실기 종목", active: true },
  ];
  const links = practical ? practicalLinks : cbtLinks;

  if (exam && !showOnExam) return null;

  return (
    <><header className={`site-header${cbt ? " site-header--cbt" : ""}${practical ? " site-header--practical" : ""}${admin ? " site-header--admin" : ""}${store ? " site-header--store" : ""}`}>
      <div className="container nav-wrap">
        <Link href={practical ? "/practical/" : cbt ? "/" : "/store/"} className="logo-link" aria-label={practical ? "CBT MATE 실기 홈" : cbt ? "CBT MATE 홈" : "PASSMATE 홈"}>
          {cbt ? <CbtMateLogo priority /> : <PassmateLogo compact />}
        </Link>
        {!admin && <nav className="main-nav" aria-label={practical ? "실기 주요 메뉴" : cbt ? "CBT 주요 메뉴" : "스토어 주요 메뉴"}>
          {cbt ? links.map((item) => (
            <Link className={item.active ? "is-active" : ""} aria-current={item.active ? "page" : undefined} href={item.href} key={item.href}>{item.label}</Link>
          )) : <>
            {STORE_ENABLED && <Link className={pathname.startsWith("/products") ? "is-active" : ""} aria-current={pathname.startsWith("/products") ? "page" : undefined} href="/products">요약노트</Link>}
            <Link className={pathname.startsWith("/library") ? "is-active" : ""} aria-current={pathname.startsWith("/library") ? "page" : undefined} href="/library">내 자료</Link>
          </>}
        </nav>}
        {admin && <span className="header-context">관리자</span>}
        <div className="header-actions"><ServiceSwitcher /><AuthNav service={cbt ? "cbt" : "passmate"} /></div>
      </div>
      {cbt && !practical && <nav className="mobile-cbt-nav" aria-label="CBT 모바일 주요 메뉴">
        {mobileLinks.map((item) => <Link href={item.href} aria-current={item.active ? "page" : undefined} key={item.label}><CbtIcon name={item.icon} size={20} stroke={1.8} />{item.label}</Link>)}
      </nav>}
    </header>{store && <div className="store-mobile-switcher"><div className="container"><ServiceSwitcher /></div></div>}</>
  );
}
