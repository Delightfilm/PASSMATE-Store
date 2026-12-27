import Link from "next/link";
import { GUIDE_SLUGS } from "@/lib/public-slugs.mjs";

// Keep the full guide text on the server. The link only carries the public qualification.
export function GuideReviewLink({ slug, name }: { slug: string; name: string }) {
  if (!GUIDE_SLUGS.includes(slug)) return null;
  return <Link prefetch={false} href={`/cbt/${encodeURIComponent(slug)}/guide/#worked-examples`}>{name} 개념 풀이 보기</Link>;
}
