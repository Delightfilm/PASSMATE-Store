"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";

/** 실기는 PC 화면 전용이다. 이 너비보다 좁으면 안내만 보여 준다 (practical.css의 같은 값과 맞춘다) */
const NARROW_QUERY = "(max-width: 1023px)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(NARROW_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const isNarrow = () => window.matchMedia(NARROW_QUERY).matches;
// 서버와 첫 그리기는 PC 화면으로 맞춘다. 좁은 화면은 CSS가 먼저 내용을 가리고, 그린 뒤에 내용을 빼서 연습 도구가 돌지 않게 한다
const serverSnapshot = () => false;

/**
 * 실기 화면 감싸기. 내용은 서버에서 그대로 그려 검색엔진이 읽을 수 있게 두고,
 * 좁은 화면에서는 CSS로 즉시 가린 다음 연습 도구를 내려 휴대폰에서 시뮬레이터가 돌지 않게 한다.
 */
export function PracticalPcOnly({ children, backHref, backLabel }: { children: ReactNode; backHref: string; backLabel: string }) {
  const narrow = useSyncExternalStore(subscribe, isNarrow, serverSnapshot);
  return <>
    <div className="pc-only-content">{narrow ? null : children}</div>
    <PcOnlyNotice backHref={backHref} backLabel={backLabel} />
  </>;
}

function PcOnlyNotice({ backHref, backLabel }: { backHref: string; backLabel: string }) {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }
  return <section className="pc-only-notice" aria-labelledby="pc-only-title">
    <svg className="pc-only-icon" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="6" y="9" width="36" height="24" rx="3" />
      <path d="M18 39h12M24 33v6" />
    </svg>
    <h2 id="pc-only-title">실기 연습은 PC에서 이용할 수 있어요</h2>
    <p>결선판, 답안 입력, 과제 시간표처럼 넓은 화면이 필요한 기능이라 PC 화면에 맞춰 만들었어요. PC에서 같은 주소로 접속해 주세요.</p>
    <p className="pc-only-hint">PC에서도 창 너비가 좁으면 이 안내가 보여요. 창을 넓혀 주세요.</p>
    <div className="pc-only-actions">
      <button className="button button-primary" type="button" onClick={copyAddress}>{copied === "done" ? "주소를 복사했어요" : "PC에서 열 주소 복사"}</button>
      <Link className="button button-ghost" href={backHref}>{backLabel}</Link>
    </div>
    {copied === "failed" && <p className="pc-only-hint" role="status">복사하지 못했어요. 주소창의 주소를 PC에서 열어 주세요.</p>}
  </section>;
}
