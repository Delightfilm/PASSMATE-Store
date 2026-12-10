import { ProductCover } from "./product-cover";
import { getProductFamilyTitle } from "@/lib/product-display";
import type { Product } from "@/lib/products";

export function coverTitleLines(title: string) {
  const family = getProductFamilyTitle(title);
  const match = family.match(/^(.*\S)\s+(\S+)$/);
  return match && match[2].length <= 4 ? [match[1], match[2]] : [family];
}

export function ProductThumbnail({ product }: { product: Pick<Product, "title" | "year" | "coverSrc"> }) {
  if (product.coverSrc) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="product-cover-image product-cover-image--small" src={product.coverSrc} alt={`${getProductFamilyTitle(product.title)} 핵심노트 표지`} width={160} height={226} loading="lazy" />;
  }
  return <ProductCover small year={product.year || undefined} titleLines={coverTitleLines(product.title)} label="핵심노트" subtitle="핵심개념 · 공식·수치 · 시험 직전 체크" series="PASSMATE" />;
}
