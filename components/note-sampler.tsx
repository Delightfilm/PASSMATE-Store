"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { CbtIcon } from "./cbt-icons";

type Sample = { src: string; label: string };
type Props = { name: string; pages: Sample[] };

export function NoteSampler({ name, pages }: Props) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const page = pages[active];
  const unavailable = failed.includes(page.src);

  function openReader() {
    dialog.current?.showModal();
    viewport.current?.scrollTo(0, 0);
  }

  function select(index: number) {
    setActive((index + pages.length) % pages.length);
    viewport.current?.scrollTo(0, 0);
  }
  function onKey(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const keys: Record<string, number> = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: pages.length - 1 };
    if (Object.hasOwn(keys, event.key)) {
      event.preventDefault();
      select(keys[event.key]);
    }
  }
  function begin(event: TouchEvent) {
    const touch = event.touches[0];
    start.current = !zoom && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }
  function finish(event: TouchEvent) {
    const point = start.current;
    start.current = null;
    if (!point || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - point.x;
    const dy = event.changedTouches[0].clientY - point.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > 1.6 * Math.abs(dy)) select(active + (dx < 0 ? 1 : -1));
  }
  function markFailed(src: string) {
    setFailed(values => values.includes(src) ? values : [...values, src]);
  }
  const controls = <div className="sample-controls">
    <button type="button" aria-label="이전 미리보기" onClick={() => select(active - 1)}><CbtIcon name="chevron" size={19} /></button>
    <span aria-live="polite" aria-atomic="true">{active + 1} / {pages.length}</span>
    <button type="button" aria-label="다음 미리보기" onClick={() => select(active + 1)}><CbtIcon name="chevron" size={19} /></button>
  </div>;
  const sheet = <Image key={page.src} className="sample-page" src={page.src} alt={name + " " + page.label}
    width={1120} height={1583} loading="eager" unoptimized onError={() => markFailed(page.src)} />;
  const retry = <div className="sample-retry">
    <span>이 페이지를 불러오지 못했습니다.</span>
    <button type="button" onClick={() => setFailed(values => values.filter(s => s !== page.src))}>다시 시도</button>
  </div>;
  return <section className="note-sampler" aria-label={name + " 본문 미리보기"} onKeyDown={onKey}>
    <div className="sample-bar"><strong>본문 미리보기</strong>{controls}</div>
    <div className="sample-stage" onTouchStart={begin} onTouchEnd={finish} onTouchCancel={() => { start.current = null; }}>
      {unavailable ? retry : <button type="button" className="sample-open" aria-label={page.label + " 크게 보기"} aria-haspopup="dialog"
        onClick={openReader}>
        {sheet}
      </button>}
    </div>
    <div className="sample-caption">
      <span aria-live="polite">{page.label}</span>
      <button type="button" aria-haspopup="dialog" disabled={unavailable} onClick={openReader}><CbtIcon name="search" size={16} />크게 보기</button>
    </div>
    <div className="sample-thumbs" role="group" aria-label="미리보기 페이지 선택">
      {pages.map(({ src, label }, i) => <button key={src} type="button" aria-label={label + " 보기"} aria-pressed={i === active} onClick={() => select(i)}>
        {failed.includes(src) ? i + 1 : <Image src={src} alt="" width={56} height={79} unoptimized onError={() => markFailed(src)} />}
      </button>)}
    </div>
    <dialog className="sample-reader" ref={dialog} aria-label={name + " 크게 보기"} onClose={() => setZoom(false)}>
      <div className="sample-bar">
        <strong>{page.label}</strong>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="미리보기 닫기">닫기 <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 3l10 10M3 13 13 3" stroke="currentColor" strokeWidth="1.8" /></svg></button>
      </div>
      <div ref={viewport} className="sample-viewport" data-zoom={zoom} onTouchStart={begin} onTouchEnd={finish} onTouchCancel={() => { start.current = null; }}>
        {unavailable ? retry : sheet}
      </div>
      <div className="sample-bar">{controls}
        <button type="button" disabled={unavailable} onClick={() => { setZoom(!zoom); viewport.current?.scrollTo(0, 0); }}>
          <CbtIcon name="search" size={17} />{zoom ? "한 쪽 보기" : "확대하기"}
        </button>
      </div>
    </dialog>
  </section>;
}
