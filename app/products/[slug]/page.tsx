import type { Metadata } from "next";
import { publicMetadata } from "@/lib/seo";
export const dynamic = "force-dynamic";
import { notFound } from "next/navigation";
import { STORE_ENABLED, OPENING_CATALOG_ENABLED } from "@/lib/store-availability";
import { OpeningDetail, openingNote, noteMetadata } from "@/components/store-opening";
import { StoreUnavailable } from "@/components/store-unavailable";
import { ProductGallery } from "@/components/product-gallery";
import { getProduct } from "@/lib/products";
import { ProductPurchaseOptions } from "@/components/product-purchase-options";
import { getServerProductPrices } from "@/lib/server-product-prices";
import { getPackageSlug } from "@/lib/cart";
import { ProductSectionNav } from "@/components/product-section-nav";
import { coverTitleLines } from "@/components/product-thumbnail";
import { getProductPreviews } from "@/lib/product-previews";
import {
  getCoreProductTitle,
  getCustomerCopy,
} from "@/lib/product-display";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!STORE_ENABLED) {
    const note = OPENING_CATALOG_ENABLED && openingNote(slug);
    return note ? noteMetadata(note) : { title: "스토어 준비중 | PASSMATE", description: "패스메이트 스토어는 준비 중입니다.", robots: { index: false, follow: true } };
  }
  const product = await getProduct(slug);
  if (!product) return { title: "상품을 찾을 수 없습니다 | PASSMATE", robots: { index:false, follow:true } };
  const title = getCoreProductTitle(product.title);
  return publicMetadata(`${title} PDF | PASSMATE`, `${title}의 핵심개념 요약과 공식·수치 한눈표, 시험 직전 체크리스트 등 학습자료 구성과 미리보기를 확인하세요.`, `/products/${encodeURIComponent(product.slug)}/`);
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!STORE_ENABLED) {
    const note = OPENING_CATALOG_ENABLED && openingNote(slug);
    return note ? <OpeningDetail note={note} /> : <StoreUnavailable />;
  }
  const product = await getProduct(slug);
  if (!product) notFound();
  const passSlug = getPackageSlug(slug, "pass");
  const prices = await getServerProductPrices([getPackageSlug(slug, "core"), passSlug]);
  // Price lookup failure keeps both packages; a successful lookup without the pass slug means core only.
  const packages = prices[passSlug] !== undefined || prices[slug] === undefined ? (["core", "pass"] as const) : (["core"] as const);
  const [coverImage, ...previewPages] = getProductPreviews(product.code);
  const description = getCustomerCopy(product.description);

  const isStageSoundCore = product.code === "PM-SS3-CORE";
  const displayTitle = getCoreProductTitle(product.title);

  return (
    <section className="section page-section product-detail">
      <div className="container product-section-nav-shell"><ProductSectionNav /></div>
      <div className="container product-detail-grid">
        <div className="product-visual-column" id="product-overview">
          <ProductGallery
            theme={isStageSoundCore ? "light" : "dark"}
            year={product.year}
            titleLines={coverTitleLines(product.title)}
            series={isStageSoundCore ? "STAGE SOUND" : "PASSMATE"}
            coverImage={coverImage}
            pages={previewPages}
          />
        </div>
        <div className="product-info">
          <span className="pill">핵심노트</span>
          <h1>{product.year ? <>{product.year}<br/></> : null}{displayTitle}</h1>
          {description ? <p>{description}</p> : null}
          <div className="price-row">
            <h2 id="product-package">패키지 선택</h2>
            <span>디지털 PDF</span>
          </div>
          <ProductPurchaseOptions slug={product.slug} title={displayTitle} initialPrices={prices} packages={packages} />
        </div>
      </div>
    </section>
  );
}
