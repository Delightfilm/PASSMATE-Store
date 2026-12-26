import "server-only";
import { getServerProductPrices } from "@/lib/server-product-prices";

const slug = "computer-literacy-2";

export async function reviewPrice() {
  const prices = await getServerProductPrices([slug]);
  return prices[slug] === 5900 ? prices[slug] : null;
}

export const reviewProduct = "컴퓨터활용능력 2급 핵심노트 PDF 3종";
