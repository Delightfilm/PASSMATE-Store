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
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);
  return <section className="learning-home practical-hub" aria-labelledby="practical-home-title">
    <div className="container learning-home-container">
      <div className="learning-hero">
        <h1 id="practical-home-title">실기 시험,<br />화면으로 먼저 연습하기.</h1>
        <p className="learning-home-description">{count}개 종목의 실기 안내와 연습을 Q-Net 공식 자료 기준으로 정리했어요.</p>
      </div>
      <PracticalHub groups={groups} />
    </div>
  </section>;
}
