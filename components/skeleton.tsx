"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/**
 * 로딩 자리표시(스켈레톤). 실제 화면과 같은 자리·크기의 블록을 브랜드 파란빛으로 칠하고 빛이 지나가게 한다.
 * 빨리 끝나는 로딩에서 깜빡이지 않도록 기본 300ms 뒤에 나타난다 (문제 자료 로딩 안내와 같은 기준).
 */
export const SKELETON_DELAY_MS = 300;

type BoneProps = { w?: number | string; h?: number | string; r?: number | string; className?: string; style?: CSSProperties };
export function Bone({ w = "100%", h = 14, r, className = "", style }: BoneProps) {
  return <span className={`sk-bone ${className}`} style={{ width: w, height: h, borderRadius: r, ...style }} aria-hidden="true" />;
}

/** 지연 표시: delay 전에는 같은 높이의 빈 자리만 둔다 */
export function DelayedSkeleton({ children, delay = SKELETON_DELAY_MS, label = "불러오는 중" }: { children: ReactNode; delay?: number; label?: string }) {
  const [shown, setShown] = useState(delay <= 0);
  useEffect(() => {
    if (delay <= 0) return;
    const timer = window.setTimeout(() => setShown(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay]);
  return <div className={`sk-root${shown ? " is-shown" : ""}`} role="status" aria-busy="true" aria-label={label}>{children}</div>;
}

const repeat = (n: number) => Array.from({ length: n }, (_, i) => i);

/** 종목 찾기 (문제은행 첫 화면·종목 목록·실기 종목 목록) */
export function CatalogSkeleton({ delay }: { delay?: number }) {
  return <DelayedSkeleton delay={delay} label="종목 목록을 불러오는 중">
    <div className="study-shell">
      <div className="study-banner sk-catalog">
        <div><Bone w="48%" h={34} /><Bone w="62%" h={16} className="sk-gap-s" /></div>
        <Bone h={54} r={14} />
      </div>
      <div className="subject-shortcuts">{repeat(8).map(i => <Bone key={i} w={48} h={48} r={16} />)}</div>
      <Bone w={158} h={24} className="sk-gap-l" />
      <Bone w="min(620px, 100%)" h={42} className="sk-gap-m" />
      <div className="sk-grid sk-gap-m">{repeat(8).map((i) => <div key={i} className="sk-card"><Bone w="62%" h={18} /><Bone w="44%" h={13} className="sk-gap-s" /></div>)}</div>
    </div>
  </DelayedSkeleton>;
}

/** 종목 화면의 풀이 영역 (탭 + 시험지 고르기 + 선택한 시험) */
export function SubjectSkeleton({ delay }: { delay?: number }) {
  return <DelayedSkeleton delay={delay} label="문제 자료를 불러오는 중">
    <div className="container sk-page">
      <div className="sk-chips">{repeat(6).map((i) => <Bone key={i} w={i === 0 ? 96 : 76} h={38} r={19} />)}</div>
      <div className="sk-split sk-gap-l">
        <div className="sk-card sk-card--tall">
          <Bone w={180} h={20} />
          <Bone w={64} h={13} className="sk-gap-l" />
          <div className="sk-chips sk-gap-s">{repeat(6).map((i) => <Bone key={i} w={78} h={40} r={20} />)}</div>
          <Bone w={96} h={13} className="sk-gap-l" />
          <div className="sk-chips sk-gap-s">{repeat(3).map((i) => <Bone key={i} w={104} h={40} r={20} />)}</div>
        </div>
        <div className="sk-card">
          <Bone w={72} h={12} />
          <Bone w="80%" h={28} className="sk-gap-m" />
          <Bone w="100%" h={48} r={24} className="sk-gap-l" />
        </div>
      </div>
    </div>
  </DelayedSkeleton>;
}

/** 시험 화면 (문제 + 답안지) */
export function ExamSkeleton({ delay }: { delay?: number }) {
  return <DelayedSkeleton delay={delay} label="시험 화면을 불러오는 중">
    <div className="container sk-page">
      <div className="sk-row"><Bone w={180} h={20} /><Bone w={120} h={36} r={18} /></div>
      <div className="sk-split sk-split--exam sk-gap-l">
        <div className="sk-card sk-card--tall">
          <div className="sk-row"><Bone w={84} h={26} r={13} /><Bone w={140} h={32} r={16} /></div>
          <Bone w={120} h={24} className="sk-gap-l" />
          <Bone w="94%" h={20} className="sk-gap-m" /><Bone w="70%" h={20} className="sk-gap-s" />
          {repeat(4).map((i) => <Bone key={i} w="100%" h={56} r={12} className="sk-gap-m" />)}
        </div>
        <div className="sk-card sk-card--tall">
          <Bone w={80} h={22} />
          <div className="sk-sheet sk-gap-l">{repeat(40).map((i) => <Bone key={i} w="100%" h={28} r={6} />)}</div>
        </div>
      </div>
    </div>
  </DelayedSkeleton>;
}

/** 오답노트·북마크·내 기록 */
export function RecordsSkeleton({ delay }: { delay?: number }) {
  return <DelayedSkeleton delay={delay} label="학습 기록을 불러오는 중">
    <div className="container sk-page">
      <Bone w={160} h={36} r={10} />
      <div className="sk-chips sk-gap-l">{repeat(3).map((i) => <Bone key={i} w={140} h={40} r={10} />)}</div>
      <div className="sk-card sk-gap-m">{repeat(5).map((i) => <div key={i} className="sk-line-row"><Bone w="58%" h={16} /><Bone w={64} h={16} /></div>)}</div>
    </div>
  </DelayedSkeleton>;
}

/** 실기 탭·실기 종목 화면 (시험 한눈에 + 연습 고르기) */
export function PracticalSkeleton({ delay, withTitle = false }: { delay?: number; withTitle?: boolean }) {
  return <DelayedSkeleton delay={delay} label="실기 안내를 불러오는 중">
    <div className={withTitle ? "container sk-page" : "sk-page sk-page--inner"}>
      {withTitle && <><Bone w={120} h={13} /><Bone w={360} h={36} r={10} className="sk-gap-m" /></>}
      <div className="sk-facts sk-gap-l">{repeat(4).map((i) => <div key={i}><Bone w={56} h={12} /><Bone w="72%" h={18} className="sk-gap-s" /></div>)}</div>
      <div className="sk-split sk-gap-l">
        <div className="sk-card sk-card--tall">
          <Bone w={140} h={20} />
          <div className="sk-chips sk-gap-l">{repeat(2).map((i) => <Bone key={i} w={72} h={38} r={19} />)}</div>
          <div className="sk-chips sk-gap-m">{repeat(8).map((i) => <Bone key={i} w={i % 3 === 0 ? 132 : 104} h={38} r={19} />)}</div>
        </div>
        <div className="sk-card">
          <Bone w={72} h={12} />
          <Bone w="70%" h={26} className="sk-gap-m" />
          <Bone w="90%" h={14} className="sk-gap-m" />
          <Bone w="100%" h={48} r={24} className="sk-gap-l" />
        </div>
      </div>
    </div>
  </DelayedSkeleton>;
}

/** 계정 화면 */
export function AccountSkeleton({ delay }: { delay?: number }) {
  return <DelayedSkeleton delay={delay} label="계정 정보를 불러오는 중">
    <div className="sk-card">
      <div className="sk-row"><Bone w={52} h={52} r={26} /><div style={{ flex: 1 }}><Bone w="40%" h={20} /><Bone w="60%" h={14} className="sk-gap-s" /></div></div>
      <div className="sk-chips sk-gap-l"><Bone w={120} h={44} r={22} /><Bone w={96} h={44} r={22} /></div>
    </div>
  </DelayedSkeleton>;
}
