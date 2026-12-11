"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
export function PracticalPcOnly({ children, backHref, backLabel, readable = false }: { children: ReactNode; backHref: string; backLabel: string; readable?: boolean }) {
  const narrow = useSyncExternalStore(subscribe, isNarrow, serverSnapshot);
  // 안내 화면(실기 종목 목록, 종목별 실기 안내)은 읽는 글이라 좁은 화면에서도 남긴다.
  // 구글은 휴대폰 화면으로 페이지를 읽기 때문에, 내용을 빼면 '안내 한 줄뿐인 빈 페이지'(Soft 404)로 분류된다.
  // 연습 도구는 각자의 주소(/practical/<도구>/)에서 계속 PC 전용이다.
  if (readable) return <>
    <PcOnlyNotice backHref={backHref} backLabel={backLabel} compact />
    <div className="pc-only-readable">{children}</div>
  </>;
  return <>
    <div className="pc-only-content">{narrow ? null : children}</div>
    <PcOnlyNotice backHref={backHref} backLabel={backLabel} />
  </>;
}

/** 레이아웃용: 안내 화면(주소가 /practical/로 끝남)은 읽을 수 있게 두고, 연습 도구 화면만 PC 전용으로 막는다 */
export function PracticalPcOnlyRoute(props: { children: ReactNode; backHref: string; backLabel: string }) {
  const pathname = usePathname() ?? "";
  return <PracticalPcOnly {...props} readable={/\/practical\/?$/.test(pathname)} />;
}

function PcOnlyNotice({ backHref, backLabel, compact = false }: { backHref: string; backLabel: string; compact?: boolean }) {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }
  if (compact) return <section className="pc-only-notice pc-only-notice--compact" aria-labelledby="pc-only-title">
    <h2 id="pc-only-title">실기 연습 도구는 PC에서만 이용할 수 있습니다</h2>
    <div className="pc-only-actions">
      <button className="button button-ghost" type="button" onClick={copyAddress}>{copied === "done" ? "주소 복사됨" : "주소 복사"}</button>
    </div>
    {copied === "failed" && <p className="pc-only-hint" role="status">복사 실패</p>}
  </section>;
  return <section className="pc-only-notice" aria-labelledby="pc-only-title">
    <svg className="pc-only-icon" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="6" y="9" width="36" height="24" rx="3" />
      <path d="M18 39h12M24 33v6" />
    </svg>
    <h2 id="pc-only-title">실기는 PC에서만 이용할 수 있습니다</h2>
    <div className="pc-only-actions">
      <button className="button button-primary" type="button" onClick={copyAddress}>{copied === "done" ? "주소 복사됨" : "주소 복사"}</button>
      <Link className="button button-ghost" href={backHref}>{backLabel}</Link>
    </div>
    {copied === "failed" && <p className="pc-only-hint" role="status">복사 실패</p>}
  </section>;
}
