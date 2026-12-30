"use client";

import { useParams } from "next/navigation";
import { PracticalSkeleton } from "@/components/skeleton";

/** 실기 화면을 서버에서 그리는 동안 보이는 자리표시 */
export default function Loading() {
  const { certSlug } = useParams<{ certSlug: string }>();
  const course = certSlug === "지게차운전기능사" || certSlug === encodeURIComponent("지게차운전기능사");
  return <PracticalSkeleton withTitle course={course} />;
}
