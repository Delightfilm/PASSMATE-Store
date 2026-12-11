import type { ReactNode } from "react";
import { PracticalPcOnlyRoute } from "@/components/practical/pc-only";

/** 상단 '실기' 서비스: PC 화면 전용이라 좁은 화면에는 안내만 보인다 */
export default function PracticalHubLayout({ children }: { children: ReactNode }) {
  return <PracticalPcOnlyRoute backHref="/cbt/" backLabel="필기 문제은행으로">{children}</PracticalPcOnlyRoute>;
}
