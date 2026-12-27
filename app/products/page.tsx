import type { Metadata } from "next";
import { publicMetadata } from "@/lib/seo";
import { STORE_ENABLED, OPENING_CATALOG_ENABLED } from "@/lib/store-availability";
import { OpeningCatalog, openingMetadata } from "@/components/store-opening";
export const dynamic = "force-dynamic";

export const metadata: Metadata = STORE_ENABLED
  ? publicMetadata("요약노트 | PASSMATE", "자격증별 요약노트를 비교하고 내 학습에 맞는 자료를 선택하세요.", "/products/")
  : OPENING_CATALOG_ENABLED ? openingMetadata
  : { title: "스토어 준비중 | PASSMATE", description: "패스메이트 스토어는 준비 중입니다. 문제은행에서 기출문제 풀이와 복습을 이용해 보세요.", robots: { index: false, follow: true } };

import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/products";
import { getServerProductPrices } from "@/lib/server-product-prices";
import { StoreUnavailable } from "@/components/store-unavailable";

export default async function ProductsPage() {
  if (!STORE_ENABLED) return OPENING_CATALOG_ENABLED ? <OpeningCatalog /> : <StoreUnavailable />;
  const products = await getProducts();
  const prices = await getServerProductPrices(products.map(product => product.slug));

  return (
    <section className="section page-section">
      <div className="container">
        <div className="section-heading">
          <h1 className="page-title">요약노트</h1>
          <p className="page-lead">자격증별 요약노트를 순차 발행합니다.</p>
        </div>
        {products.length > 0 ? (
          <div className="product-list">{products.map((p) => <ProductCard key={p.slug} product={p} initialPrice={prices[p.slug]} />)}</div>
        ) : (
          <p className="page-lead">현재 판매 중인 요약노트가 없습니다.</p>
        )}
      </div>
    </section>
  );
}
