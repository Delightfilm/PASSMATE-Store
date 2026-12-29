import type { Metadata } from "next";
import { publicMetadata } from "@/lib/seo";

export const metadata: Metadata = publicMetadata(
  "CBT 문제은행 종목 찾기 | 자격증·공무원 기출문제 · PASSMATE",
  "기능사·기사·산업기사·기능장과 공무원 시험 기출문제를 종목별로 찾아보세요. 종목명이나 초성으로 검색하고, 원하는 회차를 선택하거나 매일 바뀌는 문제를 무료로 풀고 7일 학습표로 복습하세요.",
  "/cbt/"
);

import { QuestionBankClient } from "@/components/question-bank-client";
import { CbtPublicIntro, QualificationDirectory } from "@/components/cbt-public-content";

export default function CbtPage() { return <><CbtPublicIntro /><QuestionBankClient mode="home" /><QualificationDirectory /></>; }
