import Link from "next/link";
import { CbtIcon } from "./cbt-icons";

export function StoreUnavailable() {
  return (
    <section className="store-unavailable" aria-labelledby="store-unavailable-title">
      <svg width="96" height="88" viewBox="0 0 96 88" fill="none" aria-hidden="true">
        <path d="M29 27v-6a14 14 0 0 1 28 0v6" stroke="var(--pm-action)" strokeWidth="5" />
        <path d="M14 29a7 7 0 0 1 7-7h44a7 7 0 0 1 7 7l4 39a8 8 0 0 1-8 9H18a8 8 0 0 1-8-9z" fill="var(--blue-soft)" />
        <path d="M29 34a14 14 0 0 0 28 0" stroke="var(--pm-action)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="70" cy="63" r="22" fill="var(--pm-action)" stroke="var(--white)" strokeWidth="4" />
        <path d="M70 53v10l7 4" stroke="var(--white)" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      <h1 id="store-unavailable-title">준비중이에요!</h1>
      <Link className="button button-primary" href="/cbt/" prefetch={false}>
        문제은행으로 가기 <CbtIcon name="arrow" size={18} />
      </Link>
    </section>
  );
}
