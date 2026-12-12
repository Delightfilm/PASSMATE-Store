import type { ReactNode } from "react";
import { PracticalAccountSync } from "@/components/practical/practical-ui";
import { PracticalUsage } from "@/components/practical/practical-usage";
import { PracticalPcOnlyRoute } from "@/components/practical/pc-only";

/** 실기 연습 화면 공통: 로그인한 경우 연습 기록을 계정과 맞추고, 분석에 동의한 경우 사용량을 센다. 실기는 PC 화면 전용이라 좁은 화면에는 안내만 보인다 */
export default async function PracticalLayout({ children, params }: { children: ReactNode; params: Promise<{ certSlug: string }> }) {
  const raw = (await params).certSlug;
  let slug = raw;
  try { slug = decodeURIComponent(raw); } catch { /* 잘못된 주소는 페이지가 404로 처리한다 */ }
  return <><PracticalPcOnlyRoute backHref={`/cbt/${encodeURIComponent(slug)}/`} backLabel="필기 문제 풀기">{children}</PracticalPcOnlyRoute><PracticalAccountSync /><PracticalUsage /></>;
}
