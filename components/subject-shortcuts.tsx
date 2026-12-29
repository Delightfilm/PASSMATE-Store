import Link from "next/link";
import Image from "next/image";

const names = ["정보처리기사","전기기능사","지게차운전기능사","한식조리기능사","컴퓨터활용능력 1급","산업안전기사"];
export function SubjectShortcuts({ items }: { items: { href: string; name: string }[] }) {
  if (!items.length) return null;
  return <nav className="subject-shortcuts" aria-label="종목 바로가기">
    {items.map(({ name, href }) => {
      const index = names.indexOf(name);
      return <Link key={href} href={href} prefetch={false} aria-label={name}>
        <Image width={68} height={68} unoptimized alt="" src={`/learn/icon${index<0?6:index}.webp`} />
        <b>{index === 4 ? "컴활 1급" : name}</b>
      </Link>;
    })}
  </nav>;
}
