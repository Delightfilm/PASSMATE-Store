import Link from "next/link";
import { useEffect, useRef } from "react";
import { CbtIcon } from "./cbt-icons";

const menu = {
  overview: ["대시보드", "M3 3h7v8H3z M14 3h7v5h-7z M3 15h7v6H3z M14 12h7v9h-7z"],
  operations: ["운영 리포트", "M4 3h16v18H4z M8 7h8M8 11h4M8 17v-2m4 2v-3m4 3v-6"],
  analytics: ["방문 분석", "M3 3v18h18M7 15l5-6 3 3 6-8"],
  members: ["회원 관리", "M15 20v-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v1M12.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 4a3.4 3.4 0 0 1 0 6.5M18 14q4 1 4 6"],
  examUsage: ["인기 시험", "M6 3h12v5a6 6 0 0 1-12 0z M6 5H2q0 6 5 6M18 5h4q0 6-5 6 M12 14v6m-4 1h8"],
  ga4Analytics: ["GA4 동의자 분석", "M4 15v5h3v-5z M10.5 9v11h3V9z M17 3v17h3V3z"],
  questionBank: ["문제은행 관리", "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"],
  products: ["상품 관리", "M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M8 4.5l9 5"],
  versions: ["콘텐츠 · 버전", "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"],
  orders: ["주문 관리", "M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6m-6 4h4"],
  issuance: ["발행 · 다운로드", "M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"],
  test: ["테스트 센터", "M8 3h8m-6 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M8 14h8"],
  settings: ["관리자 설정", "M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0"],
};

export type MenuKey = keyof typeof menu;
export const menuTitle = (key: MenuKey) => menu[key][0];

const groups: [string, MenuKey[]][] = [
  ["운영 현황", ["overview", "operations", "analytics", "members", "examUsage", "ga4Analytics"]],
  ["학습 · 상품", ["questionBank", "products", "versions"]],
  ["주문 · 발행", ["orders", "issuance"]],
  ["시스템", ["test", "settings"]],
];

export function AdminIcon({ name }: { name: MenuKey | "views" | "visitor" | "refresh" }) {
  const path = name === "views" ? "M2 12Q12-3 22 12 12 27 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"
    : name === "visitor" ? "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0"
    : name === "refresh" ? "M20 5v5h-5M4 19v-5h5M20 10a8 8 0 0 0-15-2m-1 6a8 8 0 0 0 15 2"
    : menu[name][1];
  return <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true"><path d={path} /></svg>;
}

type NavigationProps = { active: MenuKey; select: (key: MenuKey) => void };

export function AdminNavigation({ active, select }: NavigationProps) {
  return <nav aria-label="관리자 메뉴" className="ops-nav">
    {groups.map(([label, items]) => <section key={label}>
      <h2>{label}</h2>
      <div>{items.map(key =>
        <button key={key} type="button" aria-current={active === key ? "page" : undefined} onClick={() => select(key)}>
          <AdminIcon name={key} />{menuTitle(key)}
        </button>
      )}</div>
    </section>)}
    <div className="ops-shortcuts">
      <Link href="/cbt/">문제은행 <CbtIcon name="arrow" size={15} /></Link>
      <Link href="/products/">스토어 <CbtIcon name="arrow" size={15} /></Link>
      <Link href="/library/">내 자료 <CbtIcon name="arrow" size={15} /></Link>
    </div>
  </nav>;
}

export function AdminMenuDialog({ active, select }: NavigationProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1081px)");
    const closeOnDesktop = () => { if (wide.matches) ref.current?.close(); };
    wide.addEventListener("change", closeOnDesktop);
    return () => wide.removeEventListener("change", closeOnDesktop);
  }, []);
  return <div className="ops-mobile">
    <button type="button" aria-label="관리자 메뉴 열기" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}><CbtIcon name="grid" /></button>
    <dialog ref={ref} aria-labelledby="ops-menu-heading">
      <header><h2 id="ops-menu-heading">관리자 메뉴</h2>
        <button type="button" aria-label="관리자 메뉴 닫기" onClick={() => ref.current?.close()}><CbtIcon name="x" /></button>
      </header>
      <AdminNavigation active={active} select={key => { ref.current?.close(); select(key); }} />
    </dialog>
  </div>;
}
