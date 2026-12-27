import Link from "next/link";
import { publicMetadata } from "@/lib/seo";
import notes from "@/lib/store-opening.json";
import { CbtIcon } from "./cbt-icons";
import { NoteFilter } from "./note-filter";
import "./store-opening.css";

type Note = (typeof notes)[number];
const parts = ["핵심개념 요약노트", "공식·수치 한눈표", "시험 직전 체크리스트"];
const pages = (note: Note) => note.pages.reduce((n, count) => n + count, 0);
const price = (note: Note) => note.price.toLocaleString("ko-KR") + "원";

// Public copy only. Never query inactive rows or use these prices for checkout.
export const openingMetadata = publicMetadata(
  "자격증 핵심노트 " + notes.length + "종 | PASSMATE 스토어",
  "자격증별 학습 범위와 PDF 구성, 분량, 판매 예정가를 확인하세요. 현재 판매 준비 중입니다.",
  "/store/",
);

export function openingNote(slug: string) {
  return notes.find(note => note.slug === slug);
}

export function noteMetadata(note: Note) {
  return publicMetadata(
    note.name + " 핵심노트 | PASSMATE 스토어",
    note.name + " " + note.units + "단원, PDF 3개 총 " + pages(note) + "쪽. 학습 범위와 판매 예정가를 확인하세요. 현재 판매 준비 중입니다.",
    "/products/" + note.slug + "/",
  );
}

function Cover({ note }: { note: Note }) {
  return <div className="opening-cover" data-note={note.slug} data-tone={note.slug.charCodeAt(note.slug.length - 1) % 4} aria-hidden="true">
    <span>PASSMATE</span>
    <strong>{note.name}</strong>
    <b>핵심노트</b>
    <svg viewBox="0 0 140 76" fill="none" stroke="currentColor" strokeWidth="1.1">
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M-5 ${32+i*4} Q46 ${90-i*6} 84 ${44-i*2} T148 ${5+i*4}`} />)}
    </svg>
  </div>;
}

export function OpeningCatalog() {
  return <section className="opening-store" aria-labelledby="opening-title">
    <header className="opening-heading">
      <h1 id="opening-title">자격증 핵심노트 <span>{notes.length}종</span></h1>
      <p>요약노트로 개념을 정리하고, 공식·수치 한눈표와 시험 직전 체크리스트로 복습하세요.</p>
      <p className="opening-status">판매 준비 중 · 지금은 구성과 예정가만 확인할 수 있습니다.</p>
    </header>
    <NoteFilter names={notes.map(note => note.name)}>
      {notes.map(note => <li key={note.slug}>
        <Link className="opening-card" href={"/products/" + note.slug + "/"} prefetch={false}>
          <Cover note={note} />
          <div>
            <h2>{note.name}</h2>
            <p>{note.units}단원 · PDF 3개 · 총 {pages(note)}쪽</p>
            <p className="opening-price">예정가 <strong>{price(note)}</strong></p>
            <span className="opening-more">구성 보기 <CbtIcon name="chevron" size={15} /></span>
          </div>
        </Link>
      </li>)}
    </NoteFilter>
  </section>;
}

export function OpeningDetail({ note }: { note: Note }) {
  return <section className="opening-store opening-detail" aria-labelledby="note-title">
    <Link className="opening-return" href="/store/"><CbtIcon name="chevron" size={17} />핵심노트 전체 보기</Link>
    <div className="opening-layout">
      <div className="opening-display"><Cover note={note} /></div>
      <div>
        <h1 id="note-title">{note.name} 핵심노트</h1>
        <p className="opening-price">판매 예정가 <strong>{price(note)}</strong></p>
        <p className="opening-status">판매 준비 중 · 아직 결제할 수 없습니다.</p>
        <h2>학습 범위 <span>{note.units}단원</span></h2>
        <p>{note.topics}</p>
        <h2>PDF 구성 <span>총 {pages(note)}쪽</span></h2>
        <dl>{parts.map((part, i) => <div key={part}><dt>{part}</dt><dd>{note.pages[i]}쪽</dd></div>)}</dl>
        <h2>구매 전 확인</h2>
        <p>{note.notice}</p>
        <p>판매가 시작되면 구매한 PDF 3개를 내 자료에서 내려받을 수 있습니다. 종이책은 배송되지 않습니다.</p>
        <Link className="opening-more" href="/refund/">환불 정책 보기 <CbtIcon name="chevron" size={15} /></Link>
      </div>
    </div>
  </section>;
}
