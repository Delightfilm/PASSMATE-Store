"use client";

import { Children, type ReactNode, useState } from "react";

export function noteMatches(name: string, search: string) {
  const normalize = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[\s()·-]+/gu, "");
  return normalize(name).includes(normalize(search));
}

export function NoteFilter({ names, children }: { names: string[]; children: ReactNode }) {
  const [search, setSearch] = useState("");
  const cards = Children.toArray(children).filter((_, i) => noteMatches(names[i], search));
  return <>
    <div className="opening-search">
      <input type="search" value={search} onChange={event => setSearch(event.target.value)}
        aria-label="자격증명 검색" placeholder="자격증명으로 찾기" aria-controls="opening-results" />
      <span role="status">{cards.length}종</span>
    </div>
    <ul className="opening-grid" id="opening-results">{cards}</ul>
    {cards.length === 0 && <p>일치하는 핵심노트가 없습니다. <button type="button" onClick={() => setSearch("")}>전체 보기</button></p>}
  </>;
}
