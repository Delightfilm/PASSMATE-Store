import type { Metadata } from "next";
import { PracticalHub } from "@/components/practical/practical-hub";
import { practicalHubGroups } from "@/lib/practical-hub";
import { publicMetadata } from "@/lib/seo";

export const metadata: Metadata = publicMetadata(
  "자격증 실기 시험 준비·연습 | PASSMATE",
  "지게차 코스운전·전기 결선 시뮬레이션, 필답형 연습 문제, 작업형 시험 전 점검표까지 종목별 실기 준비를 한곳에서 하세요. Q-Net 공식 자료 기준으로 정리했습니다.",
  "/practical/"
);

/** 상단 '실기' 서비스의 첫 화면: 실기 종목 찾기 */
export default function PracticalHome() {
  const groups = practicalHubGroups();
  return <PracticalHub groups={groups} />;
}
