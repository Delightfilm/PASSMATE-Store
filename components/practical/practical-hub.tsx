"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PracticalHubGroup } from "@/lib/practical-hub";

const norm = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[\s·()\-]/g, "");

/** 실기 종목 찾기: 서버가 모든 종목을 그려 두고, 검색어로 보이는 카드만 줄인다 */
export function PracticalHub({ groups }: { groups: PracticalHubGroup[] }) {
  const [query, setQuery] = useState("");
  const q = norm(query);
  const shown = useMemo(() => groups.map((group) => ({ ...group, items: q ? group.items.filter((item) => norm(item.slug).includes(q)) : group.items })), [groups, q]);
  const total = shown.reduce((sum, group) => sum + group.items.length, 0);
  return <>
    <div className="learning-search">
      <label className="learning-search-label" htmlFor="practical-query">실기 종목 검색</label>
      <div className="learning-search-field">
        <input id="practical-query" type="search" placeholder="자격증 이름 검색" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} />
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8" /><path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      </div>
      <span className="learning-search-label" role="status" aria-live="polite">{q ? `${total}개 종목` : ""}</span>
    </div>
    {q && total === 0 && <p className="practical-hub__empty">아직 실기 연습이 없는 종목이에요. 필기 문제은행에서 찾아보세요.</p>}
    {shown.map((group) => group.items.length > 0 && <section className="practical-hub__group" key={group.id} aria-labelledby={`practical-group-${group.id}`}>
      <h2 id={`practical-group-${group.id}`}>{group.title} <span>{group.items.length}</span></h2>
      {group.desc && <p className="practical-hub__desc">{group.desc}</p>}
      <div className="practical-hub__grid">
        {group.items.map((item) => <Link href={item.href} prefetch={false} key={item.slug}>
          <strong>{item.slug}<span className="qualification-arrow" aria-hidden="true">→</span></strong><span>{item.label}</span>
        </Link>)}
      </div>
    </section>)}
  </>;
}
