"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const SERVICE_TABS = [
  { key: "passmate", label: "스토어", href: "/store/" },
  { key: "cbt", label: "문제은행", href: "/cbt/" },
  { key: "practical", label: "실기", href: "/practical/" },
] as const;

export type ServiceKey = (typeof SERVICE_TABS)[number]["key"];

/** 지금 화면이 어느 서비스인지: 실기(실기 종목 목록·종목별 실기 안내) / 문제은행(첫 화면·CBT) / 스토어(나머지) */
export function serviceOf(pathname: string): ServiceKey {
  if (/^\/practical(\/|$)/.test(pathname) || /^\/cbt\/[^/]+\/practical\/?$/.test(pathname)) return "practical";
  if (pathname === "/" || pathname.startsWith("/cbt")) return "cbt";
  return "passmate";
}

export function ServiceSwitcher() {
  const pathname = usePathname();
  if (/^\/cbt\/[^/]+\/(exam\/|practical\/[^/]+\/)/.test(pathname)) return null;
  const current = serviceOf(pathname);
  return (
    <nav className="service-switcher" aria-label="서비스 전환">
      {SERVICE_TABS.map((tab) => {
        const active = tab.key === current;
        return <Link className={`service-switcher__tab${active ? " is-active" : ""}`} aria-current={active ? "page" : undefined} href={tab.href} prefetch={false} key={tab.key}>{tab.label}</Link>;
      })}
    </nav>
  );
}
