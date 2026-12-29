import Link from "next/link";

export function StudyLinks(){
  return <nav className="bk-links" aria-label="추천 학습 도구">
    <strong>바로 연습</strong>
    <Link href="/cbt/사회복지사-1급/#study-tools" prefetch={false}>사회복지사 1급 과락 계산</Link>
    <Link href="/cbt/여성복기능사/#study-tools" prefetch={false}>원단 축률</Link>
    <Link href="/cbt/무대음향-3급/#study-tools" prefetch={false}>음향 지연 계산</Link>
    <Link href="/cbt/지게차운전기능사/practical/" prefetch={false}>지게차 실기 코스</Link>
    <Link href="/cbt/전기기능사/#study-tools" prefetch={false}>전류 계산</Link>
    <Link href="/cbt/조주기능사/#study-tools" prefetch={false}>배합비 퀴즈</Link>
  </nav>;
}