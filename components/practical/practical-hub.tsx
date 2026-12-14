"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CbtIcon, type CbtIconName } from "@/components/cbt-icons";
import { normalizeWord, searchFields } from "@/lib/cbt-catalog-layout";
import type { PracticalHubGroup } from "@/lib/practical-hub";

const names: Record<string, string> = { screen: "시뮬레이션·도구", written: "답안 연습", handwork: "작업형 점검표" };
const norm = (text: string) => normalizeWord(text).replace(/[·()\-]/g, "");

function practiceIcon(group: string, label: string): CbtIconName {
  if (group === "handwork") return "checklist";
  if (group === "written") return "pencil";
  if (label.includes("결선")) return "bolt";
  if (label.includes("측정")) return "ruler";
  if (label.includes("통화표")) return "headset";
  if (label.includes("정비")) return "tools";
  if (/분개|엑셀/.test(label)) return "grid";
  return "monitor";
}

// 검색 대상은 종목명과 실제 연습 내용이다. 필기와 같은 초성·컴활 검색을 지원한다.
export function PracticalHub({ groups }: { groups: PracticalHubGroup[] }) {
  const [query, setQuery] = useState("");
  const [groupId, setGroupId] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const index = useMemo(() => groups.map(group => ({
    ...group,
    items: group.items.map(item => ({
      ...item, ...searchFields(norm(item.slug), [norm(item.label)], []),
    })),
  })), [groups]);
  const q = norm(query);
  const matching = index.map(group => ({
    ...group,
    items: group.items.filter(item => !q || item.haystack.includes(q) || item.initials.includes(q)),
  }));
  const shown = matching.filter(group => !groupId || group.id === groupId);
  const count = (list: PracticalHubGroup[]) => list.reduce((sum, group) => sum + group.items.length, 0);
  const total = count(shown);

  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search);
      const type = params.get("type");
      setGroupId(groups.find(group => group.id === type)?.id ?? "");
      setQuery((params.get("q") ?? "").slice(0, 80));
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [groups]);

  function filter(value: string, type: string) {
    setQuery(value);
    setGroupId(type);
    const url = new URL(window.location.href);
    if (value) url.searchParams.set("q", value); else url.searchParams.delete("q");
    if (type) url.searchParams.set("type", type); else url.searchParams.delete("type");
    window.history.replaceState(null, "", url);
  }

  return <section className="study-shell practice-index" aria-labelledby="practical-home-title">
    <div className="study-banner practice-banner">
      <div className="study-heading">
        <h1 id="practical-home-title">실기 연습</h1>
        <p>{count(groups)}개 종목 · 유형별 연습과 점검표</p>
      </div>
      <form className="study-search" role="search" onSubmit={event => {
        event.preventDefault();
        search.current?.blur();
        results.current?.scrollIntoView({ block: "start" });
        results.current?.focus({ preventScroll: true });
      }}>
        <label className="sr-only" htmlFor="practical-query">실기 종목 검색</label>
        <input id="practical-query" ref={search} type="search" placeholder="종목명, 초성 또는 연습 내용 검색"
          autoComplete="off" enterKeyHint="search" maxLength={80} value={query}
          onChange={event => filter(event.target.value, groupId)} />
        {query && <button type="button" className="study-clear" aria-label="검색어 지우기" onClick={() => {
          filter("", groupId);
          search.current?.focus();
        }}><CbtIcon name="x" /></button>}
        <button type="submit" aria-label="실기 검색 결과 보기"><CbtIcon name="search" size={24} /></button>
      </form>
    </div>
    <div ref={results} className="practice-results" tabIndex={-1}>
      <div className="study-section-heading">
        <h2>연습 유형별 찾기</h2>
        <span role="status" aria-live="polite">{total}개 종목</span>
      </div>
      <div className="study-filters" role="group" aria-label="연습 유형">
        {[{ id: "", title: "전체", number: count(matching) }, ...matching.map(group => ({
          id: group.id, title: names[group.id] || group.title, number: group.items.length,
        }))].map(option => <button type="button" key={option.id} aria-pressed={groupId === option.id}
          onClick={() => {
            filter(query, option.id);
            if (results.current && results.current.getBoundingClientRect().top < 0) {
              results.current.scrollIntoView({ block: "start" });
            }
          }}>{option.title}<small>{option.number}</small></button>)}
      </div>
      {!total && <div className="practice-empty">
        <h3>조건에 맞는 실기 종목이 없습니다.</h3>
        <button type="button" onClick={() => { filter("", ""); search.current?.focus(); }}>검색 조건 초기화</button>
        <Link href={q ? `/cbt/?q=${encodeURIComponent(query)}` : "/cbt/"}>필기 문제은행에서 찾기</Link>
      </div>}
      {shown.map(group => group.items.length > 0 && <section className="practice-group" key={group.id} aria-labelledby={`practical-group-${group.id}`}>
        <h3 id={`practical-group-${group.id}`}>{names[group.id] || group.title} <small>{group.items.length}개</small></h3>
        <ul>
          {group.items.map(item => <li key={item.slug}><Link href={item.href} prefetch={false}>
            <span className="practice-tool" aria-hidden="true"><CbtIcon name={practiceIcon(group.id, item.label)} size={22} /></span>
            <span><strong>{item.slug.replace(/-(?=\d급)/g, " ")}</strong><span>{item.label}</span></span>
            <CbtIcon name="chevron" size={18} />
          </Link></li>)}
        </ul>
      </section>)}
    </div>
  </section>;
}
