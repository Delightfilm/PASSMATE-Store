"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import type { PreviewPage } from "@/lib/product-previews";
import { REFUND_CONSENT } from "@/lib/legal-config";
import styles from "./review.module.css";

export function Preview({ pages }: { pages: PreviewPage[] }) {
  const [index, setIndex] = useState(0);
  const page = pages[index];
  return <figure className={styles.preview}>
    <div className={styles.paper}>
      <a href={page.src} target="_blank" rel="noreferrer" aria-label={page.alt + " 크게 보기 (새 창)"}>
        <img alt={page.alt} src={page.src} width={410} height={580}/>
      </a>
    </div>
    <figcaption className={styles.gallery}>
      <button aria-label="이전 미리보기" onClick={() => setIndex((index + pages.length - 1) % pages.length)}>←</button>
      <span aria-live="polite">{page.alt} <small>{index + 1} / {pages.length}</small></span>
      <button aria-label="다음 미리보기" onClick={() => setIndex((index + 1) % pages.length)}>→</button>
    </figcaption>
  </figure>;
}

const stopped = "결제창을 닫았거나 결제가 진행되지 않았습니다. 주문은 생성되지 않았습니다.";
const returned = "테스트 결제창에서 돌아왔습니다. 실제 주문이나 다운로드 권한은 생성되지 않습니다.";

export function ReviewCard({ price, title }: { price: number; title: string }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const pending = useRef(false);

  useEffect(() => {
    const url = new URL(location.href);
    if (url.searchParams.has("paymentId") || url.searchParams.has("code")) {
      setNotice(url.searchParams.has("code") ? stopped : returned);
      history.replaceState(history.state, "", url.pathname);
    }
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending.current || !ready || !window.PortOne) return;
    const data = new FormData(e.currentTarget);
    if (data.get("consent") !== "yes") return;
    setNotice("");
    pending.current = true;
    setBusy(true);
    try {
      const response = await fetch("/api/review-card/", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: input.current?.value.trim(), consent: true }),
        cache: "no-store", credentials: "omit",
      });
      if (!response.ok) {
        setNotice(response.status === 403 ? "심사 코드를 확인해 주세요." :
          response.status === 409 ? "판매가를 다시 확인해 주세요." : "심사 결제창 이용 기간과 설정을 확인해 주세요.");
        return;
      }
      const order = await response.json();
      if (order.totalAmount !== price || order.payMethod !== "CARD" || order.orderName !== title ||
          order.currency !== "CURRENCY_KRW" || !order.paymentId?.startsWith("pm-review-")) throw Error("order");
      if (input.current) input.current.value = "";
      const result = await window.PortOne.requestPayment({
        ...order, redirectUrl: location.origin + "/store/notes/",
      });
      // A redirect or SDK result never grants access to files or marks an order paid.
      setNotice(result?.code || !result ? stopped : returned);
    } catch {
      setNotice("결제창을 열 수 없습니다. 브라우저의 팝업 허용 여부와 네트워크를 확인해 주세요.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return <div className={styles.checkout}>
    {!open ? <button className={styles.action} onClick={() => { setOpen(true); setNotice(""); }}>
      구매 절차 확인하기 <span aria-hidden="true">→</span>
    </button> : <>
      <Script src="https://cdn.portone.io/v2/browser-sdk.js" onReady={() => setReady(true)}
        onError={() => setNotice("결제 모듈을 불러오지 못했습니다. 페이지를 새로고침해 주세요.")}/>
      <form onSubmit={submit} autoComplete="off" className={styles.form}>
        <h2>주문 정보 확인</h2>
        <p>{title} · 1개</p>
        <strong>신용카드 일시불 · {price.toLocaleString("ko-KR")}원</strong>
        <p>{REFUND_CONSENT.notice} <a href="/refund/" target="_blank" rel="noopener">환불정책</a></p>
        <label className={styles.consent}><input type="checkbox" name="consent" value="yes" required/> {REFUND_CONSENT.checkbox}</label>
        <label>심사 코드<input ref={input} type="password" required maxLength={64} autoComplete="off" placeholder="심사 담당자 전용" spellCheck={false}/></label>
        <p className={styles.warning}>KG이니시스 테스트 채널입니다. 카드 선택 화면까지만 확인하고 닫아 주세요. 실제 카드 정보는 입력하지 마세요.</p>
        <button className={styles.action} disabled={busy || !ready} type="submit">{busy ? "결제창 확인 중…" : !ready ? "결제창 준비 중…" : "5,900원 결제창 열기"}</button>
      </form>
    </>}
    <div role="status" className={styles.status}>{notice}</div>
    <p className={styles.footnote}>심사 전용으로 실제 주문과 자료 발급은 진행되지 않습니다.</p>
  </div>;
}
