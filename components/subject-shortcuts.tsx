import Link from "next/link";
import type { ReactNode } from "react";

// 작은 화면에서도 비슷한 종목의 이름과 아이콘을 함께 비교할 수 있도록 한다.
const signs: Record<string, [string, ReactNode]> = {
  정보처리기사: ["blue", <><rect x="4" y="6" width="24" height="17" rx="3" /><path d="M11 27h10M16 23v4m-3-16-4 3.5 4 3.5m6-7 4 3.5-4 3.5" /></>],
  전기기능사: ["amber", <path d="M18 3 6 18h9l-1 11 12-16h-9Z" />],
  지게차운전기능사: ["mint", <><path d="M4 22v-8h10V6h5l3 9v6H9M6 14V9h7M25 5v17h5" /><circle cx="8" cy="23" r="3" /><circle cx="19" cy="23" r="3" /></>],
  한식조리기능사: ["coral", <path d="M9 20c-7 0-8-11 0-12 3-6 11-6 14 0 8 1 7 12 0 12v7H9zm0 3h14m-10-8 1 4m5-4-1 4" />],
  "컴퓨터활용능력 1급": ["mint", <><rect x="5" y="5" width="22" height="22" rx="3" /><path d="M5 12h22M5 19h22M13 12v15" /></>],
  전기기사: ["blue", <path d="M11 4v7m10-7v7M7 11h18m-2 0v5a7 7 0 0 1-14 0v-5m7 12v5" />],
  산업안전기사: ["amber", <path d="M5 20c0-6 4-11 8-11m6 0c4 0 8 5 8 11M13 15V7h6v8M3 20h26v5H3z" />],
  굴착기운전기능사: ["coral", <><path d="M5 20v-9h8l3 9m-1-4 4-10 8 7v4m-5 3h7v-5z" /><rect x="3" y="20" width="17" height="6" rx="3" /></>],
};

export function SubjectShortcuts({ items }: { items: { href: string; name: string }[] }) {
  if (!items.length) return null;
  return <nav className="subject-shortcuts" aria-label="종목 바로가기">
    {items.map(({ name, href }) => {
      const [color, path] = signs[name] ?? signs["정보처리기사"];
      const parts = name === "컴퓨터활용능력 1급" ? ["컴활", " 1급"] : name.split(/(?=기능사$|기사$)/);
      return <Link key={href} href={href} prefetch={false} aria-label={name}>
        <span data-tone={color}><svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor"
          strokeWidth="2.15" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{path}</svg></span>
        <span>{parts[0]}<span className="subject-grade">{parts[1]}</span></span>
      </Link>;
    })}
  </nav>;
}
