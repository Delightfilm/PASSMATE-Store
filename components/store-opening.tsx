import Link from "next/link";
import { publicMetadata } from "@/lib/seo";
import notes from "@/lib/store-opening.json";
import samples from "@/data/opening-samples.json";
import { PREVIEW_BASE_URL } from "@/lib/product-previews";
import { NoteSampler } from "./note-sampler";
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
  "자격증별 본문 미리보기와 PDF 구성, 학습 범위, 판매 예정가를 확인하세요. 현재 판매 준비 중입니다.",
  "/store/",
);

export function openingNote(slug: string) {
  return notes.find(note => note.slug === slug);
}

export function noteMetadata(note: Note) {
  return publicMetadata(
    note.name + " 핵심노트 | PASSMATE 스토어",
    note.name + " " + note.units + "단원, PDF 3개 총 " + pages(note) + "쪽. 본문 미리보기와 판매 예정가를 확인하세요. 현재 판매 준비 중입니다.",
    "/products/" + note.slug + "/",
  );
}

// Keep the title on a single line even for long qualifications and course names.
function titleWidth(text: string) {
  return Array.from(text).reduce((width, ch) => width + (/\s/.test(ch) ? .32 : /[()·]/.test(ch) ? .46 : /[a-zA-Z0-9-]/.test(ch) ? .78 : 1), 0);
}

function Cover({ note }: { note: Note }) {
  const subject = note.name.match(/^(.+ \d차)\((.+)\)$/);
  const title = subject?.[2] || note.name;
  const units = titleWidth(title);
  return <div className="opening-cover" data-note={note.slug} data-wide={units > 10} data-tone={note.slug.charCodeAt(note.slug.length - 1) % 4} aria-hidden="true">
    <span>PASSMATE</span>
    {subject && <span className="opening-qualifier">{subject[1]}</span>}
    <strong style={{ fontSize: Math.min(12.5, 90 / units).toFixed(2) + "cqw" }}>{title}</strong>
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
      <p className="opening-status">판매 준비 중 · 상품별 본문 미리보기 제공</p>
    </header>
    <NoteFilter names={notes.map(note => note.name)}>
      {notes.map(note => <li key={note.slug}>
        <Link className="opening-card" href={"/products/" + note.slug + "/"} prefetch={false}>
          <Cover note={note} />
          <div className="opening-card-info">
            <h2 style={{ fontSize: "min(" + (103 / titleWidth(note.name)).toFixed(2) + "cqw, var(--card-title))" }}>{note.name}</h2>
            <p>{note.units}단원 · PDF 3개 · 총 {pages(note)}쪽</p>
            <p className="opening-price">예정가 <strong>{price(note)}</strong></p>
            <span className="opening-more">미리보기 <CbtIcon name="chevron" size={15} /></span>
          </div>
        </Link>
      </li>)}
    </NoteFilter>
  </section>;
}

export function OpeningDetail({ note }: { note: Note }) {
  const sample = samples[note.slug as keyof typeof samples];
  const code = "PM-" + note.slug.slice(5).toUpperCase();
  const preview = sample?.pages.map((number, i) => ({
    src: PREVIEW_BASE_URL + "/" + code + "/" + sample.version + "/0" + (i + 1) + ".webp",
    label: parts[Math.max(0, i - 2)] + " · " + number + "쪽",
  }));
  return <section className="opening-store opening-detail" aria-labelledby="note-title">
    <Link className="opening-return" href="/store/"><CbtIcon name="chevron" size={17} />핵심노트 전체 보기</Link>
    <div className="opening-layout">
      <div className="opening-summary">
        <h1 id="note-title">{note.name} 핵심노트</h1>
        <p className="opening-price">판매 예정가 <strong>{price(note)}</strong></p>
        <p className="opening-status">판매 준비 중 · 아직 결제할 수 없습니다.</p>
      </div>
      {preview?.length ? <NoteSampler key={note.slug} name={note.name} pages={preview} /> :
        <div className="opening-display"><Cover note={note} /></div>}
      <div className="opening-description">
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
