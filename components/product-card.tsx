"use client";

import Link from "next/link";
import type { Product } from "@/lib/products";
import { useProductPrices } from "@/lib/use-product-prices";
import { ProductPrice } from "./product-price";
import { getCoreProductTitle, getCustomerCopy } from "@/lib/product-display";
import { ProductThumbnail } from "./product-thumbnail";

export function ProductCard({ product, initialPrice }: { product: Product; initialPrice?: number }) {
  const { prices, failed, retry } = useProductPrices([product.slug], initialPrice === undefined ? {} : { [product.slug]: initialPrice });

  return (
    <article className="product-card">
      <div className="product-visual">
        <ProductThumbnail product={product} />
      </div>
      <div className="product-card-body">
        <h3>{product.year ? product.year + " " : ""}{getCoreProductTitle(product.title)}</h3>
        <p>{getCustomerCopy(product.subtitle)}</p>
        <div className="product-card-footer">
          <strong>
            <ProductPrice price={prices[product.slug]} failed={failed} retry={retry} suffix="원부터" />
          </strong>
          <Link className="product-card-link" href={"/products/" + product.slug} aria-label={`${getCoreProductTitle(product.title)} 자세히 보기`}>자세히 보기 →</Link>
        </div>
      </div>
    </article>
  );
}
