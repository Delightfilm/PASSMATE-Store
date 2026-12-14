"use client";
/**
 * 문제은행 첫 화면의 큰 검색창 (2026-12-09).
 * 입력하면 아래에 추천 종목이 뜨고(최대 8개), Enter나 "결과 모두 보기"로 아래 목록에 검색 결과 전체를 보여 준다.
 */
import Link from "next/link";
import { CbtIcon } from "./cbt-icons";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { HighlightQuery } from "@/components/highlight-query";
import { matchItems } from "@/lib/cbt-catalog-layout";

type Item = { id: string; name: string; href: string; category?: string; exams?: number; questions: number; haystack: string; initials: string };

export const SUGGEST_COUNT = 8;


export function CbtHomeSearch({ items, initialQuery = "", onShowAll, onClear }: {
  items: Item[];
  initialQuery?: string;
  onShowAll: (query: string) => void;
  onClear?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  // 휴대폰: 검색창을 누르면 화면 위쪽으로 올려, 키보드가 올라와도 추천 목록이 보이게 한다
  function liftOnPhone() {
    if (!box.current || !window.matchMedia("(max-width: 559px)").matches) return;
    // 포커스 직후 브라우저가 하는 스크롤에 끊기지 않게 한 박자 늦춘다
    window.setTimeout(() => {
      if (!box.current?.contains(document.activeElement)) return;
      const top = box.current.getBoundingClientRect().top + window.scrollY - 72;
      if (Math.abs(window.scrollY - top) > 8) window.scrollTo({ top, behavior: "instant" });
    }, 80);
  }
  const matches = useMemo(() => matchItems(items, query), [items, query]);
  const suggestions = matches.slice(0, SUGGEST_COUNT);
  const showAll = matches.length > suggestions.length;
  const optionCount = suggestions.length + (showAll ? 1 : 0);
  const visible = open && !!query.trim();
  const expanded = visible && optionCount > 0;
  useEffect(() => {
    if (expanded && active >= 0) {
      document.getElementById(`cbt-home-option-${active}`)?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [expanded, active]);

  function submit(index: number) {
    if (!query.trim()) { box.current?.querySelector("input")?.focus(); return; }
    if (index >= 0 && index < suggestions.length) { router.push(suggestions[index].href); return; }
    if (index === -1 && (matches.length === 1 || (matches.length && matches[0].name === query.trim()))) { router.push(matches[0].href); return; }
    setOpen(false); setActive(-1); box.current?.querySelector("input")?.blur(); onShowAll(query.trim());
  }
  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === "Escape") { setOpen(false); setActive(-1); return; }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault(); setOpen(true);
      if (optionCount) setActive((current) => event.key === "ArrowDown" ? (current + 1) % optionCount : (current <= 0 ? optionCount : current) - 1);
    } else if (event.key === "Enter" && query.trim()) {
      event.preventDefault(); submit(active);
    }
  }
  return <div className="cbt-hsearch" ref={box}>
    <label className="sr-only" htmlFor="cbt-home-query">종목 검색</label>
    <div className="study-search">
      <input id="cbt-home-query" role="combobox" aria-autocomplete="list" aria-expanded={expanded} aria-controls={expanded ? "cbt-home-results" : undefined} aria-activedescendant={expanded && active >= 0 ? `cbt-home-option-${active}` : undefined}
        autoComplete="off" enterKeyHint="search" placeholder="자격증 이름 또는 초성 검색" value={query}
        onChange={(event) => { setQuery(event.target.value); setOpen(true); setActive(-1); }} onClick={() => setOpen(true)} maxLength={80}
        onFocus={() => { setOpen(true); liftOnPhone(); }} onBlur={() => { setOpen(false); setActive(-1); }} onKeyDown={handleKey} />
      {query && <button type="button" className="study-clear" aria-label="검색어 지우기" onMouseDown={(event) => event.preventDefault()} onClick={() => {
        setQuery(""); setActive(-1); onClear?.();
        requestAnimationFrame(() => document.getElementById("cbt-home-query")?.focus());
      }}><CbtIcon name="x" /></button>}
      <button type="button" aria-label="종목 검색하기" onMouseDown={event => event.preventDefault()}
        onClick={() => submit(-1)}><CbtIcon name="search" size={24} /></button>
    </div>
    {visible && <div className="cbt-hsearch-popup">
      {optionCount ? <ul id="cbt-home-results" role="listbox" aria-label="종목 검색 결과">
        {suggestions.map((item, index) => <li role="presentation" key={item.id}>
          <Link id={`cbt-home-option-${index}`} role="option" aria-selected={active === index} tabIndex={-1} href={item.href} prefetch={false} onMouseDown={(event) => event.preventDefault()} onClick={() => setOpen(false)}>
            <strong><HighlightQuery text={item.name} query={query} /></strong><span>{item.exams !== undefined ? `${item.exams.toLocaleString("ko-KR")}개 회차` : `${item.category} · ${item.questions.toLocaleString("ko-KR")}문항`}</span>
          </Link>
        </li>)}
        {showAll && <li role="presentation"><button id={`cbt-home-option-${suggestions.length}`} role="option" aria-selected={active === suggestions.length} tabIndex={-1} type="button" className="cbt-hsearch-all" onMouseDown={(event) => event.preventDefault()} onClick={() => submit(suggestions.length)}>검색 결과 {matches.length.toLocaleString()}개 모두 보기<span aria-hidden="true">→</span></button></li>}
      </ul> : <p role="status">맞는 종목이 없어요. 이름을 다시 확인해 주세요.</p>}
    </div>}
    <span className="sr-only" role="status" aria-live="polite">{visible ? `${matches.length}개 검색 결과` : ""}</span>
  </div>;
}
