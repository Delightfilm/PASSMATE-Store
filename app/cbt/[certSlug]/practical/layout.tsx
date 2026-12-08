import type { ReactNode } from "react";
import { PracticalAccountSync } from "@/components/practical/practical-ui";
import { PracticalUsage } from "@/components/practical/practical-usage";

/** 실기 연습 화면 공통: 로그인한 경우 연습 기록을 계정과 맞추고, 분석에 동의한 경우 사용량을 센다 (화면에는 아무것도 그리지 않는다) */
export default function PracticalLayout({ children }: { children: ReactNode }) {
  return <>{children}<PracticalAccountSync /><PracticalUsage /></>;
}
