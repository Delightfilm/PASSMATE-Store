import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CbtIcon } from "@/components/cbt-icons";
import { qualificationIcon } from "@/lib/qualification-icon";
import styles from "./video.module.css";

export const metadata: Metadata = {
  title: "영상 속 계산기와 실기 연습 | 패스메이트",
  description: "쇼츠와 릴스에서 본 문제를 골라 직접 계산하고 연습해 보세요.",
  alternates: { canonical: "/cbt/video/" },
  robots: { index: false, follow: true },
};

// Profile numbers identify tools, not episodes. Keep them stable across videos.
const tools = [
  { no: "01", subject: "사회복지사 1급", title: "과락 계산기", question: "119점과 120점, 합격 기준은?", href: "/cbt/사회복지사-1급/#study-tools" },
  { no: "02", subject: "여성복기능사", title: "원단 축률 계산기", question: "세탁 후 90cm, 처음엔 몇 cm?", href: "/cbt/여성복기능사/#study-tools" },
  { no: "03", subject: "무대음향 3급", title: "지연 시간 계산기", question: "17m 더 멀면 몇 ms 늦을까?", href: "/cbt/무대음향-3급/#study-tools" },
  { no: "04", subject: "지게차운전기능사", title: "실기 코스 연습", question: "하차 후 바로 재상차해도 될까?", href: "/cbt/지게차운전기능사/practical/" },
  { no: "05", subject: "무대조명 3급", title: "조도 계산기", question: "2m에서 800 lx라면 4m에서는?", href: "/cbt/무대조명-3급/#study-tools" },
  { no: "06", subject: "조주기능사", title: "배합비 퀴즈", question: "1 : 2 : 5로 만든 240mL, 시럽은?", href: "/cbt/조주기능사/#study-tools" },
];

export default function VideoTools() {
  return <section className={styles.page} aria-labelledby="video-title">
    <div className={styles.heading}>
      <div>
        <p className={styles.brand}>패스메이트 · 쇼츠 &amp; 릴스</p>
        <h1 id="video-title">영상 속 <span>계산기와 실기 연습</span></h1>
        <p>영상에서 본 문제를 골라 직접 풀어보세요.</p>
      </div>
      <svg className={styles.art} aria-hidden="true" viewBox="0 0 132 106" fill="none">
        <g transform="rotate(-9 60 55)">
          <rect x="19" y="16" width="78" height="85" rx="8" fill="#dbe6ff"/>
          <rect x="14" y="10" width="78" height="85" rx="8" fill="#fffdf6" stroke="#b3c8ee" strokeWidth="2"/>
          <path d="M26 24h29" stroke="#1f50c6" strokeWidth="5" strokeLinecap="round"/>
          <path d="M26 32h48" stroke="#ffe070" strokeWidth="4"/>
          {[46,62,78].map((y,i)=><g key={y}>
            {[28,44,60,76].map((x,j)=><circle key={x} cx={x} cy={y} r="4.3" stroke="#86a1d1" strokeWidth="1.5" fill={j===[2,0,1][i]?"#345285":"none"}/>)}
          </g>)}
          <path d="M47 44q12-14 24-2c9 12-19 20-24 6q-2-6 5-10" stroke="#ec4839" strokeWidth="3" strokeLinecap="round"/>
        </g>
        <g transform="translate(107 7) rotate(36)">
          <rect width="16" height="72" rx="4" fill="#ec4236"/>
          <path fill="#fb7760" d="M3 9h5v63H3z"/>
          <path fill="#ffd594" d="M0 72h16L8 92z"/>
          <path fill="#c92b27" d="M5 84h6l-3 8z"/>
          <path fill="#ffe2ba" d="M0 8h16v4H0z"/>
        </g>
      </svg>
    </div>
    <nav aria-label="영상별 연습 도구" className={styles.tools}>
      {tools.map(({no,subject,title,question,href}) =>
        <Link key={no} href={href} prefetch={false} className={styles.tool}>
          <Image src={qualificationIcon(subject)} alt="" width={52} height={52} unoptimized />
          <span className={styles.label}>
            <span className={styles.subject}><b>{no}</b> {subject}</span>
            <strong>{title}</strong>
            <span>{question}</span>
          </span>
          <CbtIcon name="chevron" size={21} />
        </Link>
      )}
    </nav>
    <Link className={styles.more} href="/cbt/" prefetch={false}>전체 자격증 기출문제 보기 <CbtIcon name="arrow" size={18}/></Link>
  </section>;
}
