"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { PRACTICAL_TOOLS } from "@/lib/analytics-policy.mjs";
import { PRACTICAL_WRITE_EVENT } from "@/lib/practical/record-events";

/**
 * 실기 연습 사용량: 분석에 동의한 경우에만(GA4 동의 확인은 trackAnalyticsEvent가 한다)
 * 연습 화면을 열면 practical_start, 기록이 저장될 때마다 practical_complete를 보낸다.
 * 보내는 값은 종목·도구·모드뿐이다 (답안·점수·문항은 보내지 않는다). 화면에는 아무것도 그리지 않는다.
 */
export function PracticalUsage() {
  const pathname = usePathname();
  useEffect(() => {
    let path = "";
    try { path = decodeURIComponent(pathname); } catch { return; }
    const match = path.match(/^\/cbt\/([^/]+)\/practical\/([a-z]+)\/?$/u);
    if (!match || !PRACTICAL_TOOLS.includes(match[2])) return;
    const mode = new URLSearchParams(window.location.search).get("mode") === "exam" ? "exam" : "practice";
    const params = { qualification_slug: match[1], practical_tool: match[2], practical_mode: mode };
    const visit = `${pathname}:${Date.now()}`;
    trackAnalyticsEvent("practical_start", params, visit);
    let completes = 0;
    const onWrite = () => {
      if (completes >= 20) return; // 한 번 들어와서 끝없이 푸는 연습도 20번까지만 센다
      completes += 1;
      trackAnalyticsEvent("practical_complete", params, `${visit}:${completes}`);
    };
    window.addEventListener(PRACTICAL_WRITE_EVENT, onWrite);
    return () => window.removeEventListener(PRACTICAL_WRITE_EVENT, onWrite);
  }, [pathname]);
  return null;
}
