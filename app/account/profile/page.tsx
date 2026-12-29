import Link from "next/link";
import { CbtIcon } from "@/components/cbt-icons";
import { AccountClient } from "@/components/account-client";

export const metadata = { title: "내 정보 | PASSMATE", robots: { index: false, follow: false } };

export default function ProfilePage() {
  return <section className="section page-section account-page pm-profile"><div className="container account-shell">
    <div className="clean-heading"><h1>내 정보</h1><Link href="/" aria-label="내 정보 닫고 홈으로"><CbtIcon name="x" size={22}/></Link></div>
    <AccountClient profileOnly qualificationNames={{}}/>
  </div></section>;
}
