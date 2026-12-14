import Link from "next/link";
import { CbtIcon } from "./cbt-icons";

const contents = [
  ["핵심개념 요약노트", true],
  ["공식·수치 한눈표", true],
  ["시험 직전 체크리스트", true],
  ["상세 개념해설서", false],
  ["단원별 확인문제·해설", false],
] as const;

function Inclusion({ included = true }: { included?: boolean }) {
  return <td>
    <span className="sr-only">{included ? "포함" : "미포함"}</span>
    {included ? <CbtIcon name="check" size={22} stroke={2.5} /> : <span aria-hidden="true">—</span>}
  </td>;
}

// 공개 전 안내에는 고정 상품 구성만 사용하며 가격·결제·상품 목록을 조회하지 않는다.
export function StoreUnavailable() {
  return <section className="study-shell note-store" aria-labelledby="store-unavailable-title">
    <div className="study-banner note-banner">
      <div className="study-heading">
        <h1 id="store-unavailable-title">자격증 노트 스토어</h1>
        <p>핵심노트와 시험대비 완성패키지는 현재 판매 준비 중입니다.</p>
      </div>
      <div className="note-covers" aria-hidden="true">
        <div className="note-book note-book--pass"><b>PASSMATE</b><strong>시험대비<br />완성패키지</strong></div>
        <div className="note-book"><b>PASSMATE</b><strong>핵심노트</strong></div>
      </div>
      <div className="note-actions">
        <Link href="/cbt/" prefetch={false}>기출문제 풀기<CbtIcon name="arrow" size={18} /></Link>
        <Link href="/library/" prefetch={false}><CbtIcon name="book" size={18} />내 자료</Link>
      </div>
    </div>
    <section className="note-compare" aria-labelledby="compare-title">
      <h2 id="compare-title">노트 구성 비교</h2>
      <table aria-labelledby="compare-title">
        <thead><tr><th scope="col">학습 자료</th><th scope="col">핵심노트</th><th scope="col">시험대비 <wbr />완성패키지</th></tr></thead>
        <tbody>{contents.map(([label, core]) => <tr key={label}>
          <th scope="row">{label}</th><Inclusion included={core} /><Inclusion />
        </tr>)}</tbody>
      </table>
    </section>
    <Link className="note-practice" href="/practical/" prefetch={false}>
      <CbtIcon name="checklist" size={22} />실기 연습과 작업형 점검표 보기<CbtIcon name="chevron" size={18} />
    </Link>
  </section>;
}
