import Link from "next/link";
import Image from "next/image";
import { qualificationIcon } from "@/lib/qualification-icon";

export function SubjectShortcuts({ items }: { items: { href: string; name: string }[] }) {
  if (!items.length) return null;
  return <nav className="subject-shortcuts" aria-label="종목 바로가기">
    {items.map(({ name, href }) => (
      <Link key={href} href={href} prefetch={false} aria-label={name}>
        <Image width={68} height={68} unoptimized alt="" src={qualificationIcon(name)} />
        <b>{name === "컴퓨터활용능력 1급" ? "컴활 1급" : name}</b>
      </Link>
    ))}
  </nav>;
}
