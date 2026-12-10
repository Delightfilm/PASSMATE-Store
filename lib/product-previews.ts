import previews from "@/data/product-previews.json";

// Store preview images rendered from release PDFs
// (passmate-store-pdf/_shared/store_previews/build_previews.py), served by the NAS download server.
export const PREVIEW_BASE_URL = (process.env.NEXT_PUBLIC_STORE_PREVIEW_BASE_URL || "https://files.mypassmate.com/store-previews").replace(/\/$/, "");

export type PreviewPage = { src: string; alt: string };

type PreviewEntry = { version: string; pages: string[][] };
const index = previews as Record<string, PreviewEntry>;

export function getProductPreviews(code: string): PreviewPage[] {
  const entry = index[code];
  if (!entry) return [];
  return entry.pages.map(([file, alt = ""]) => ({
    src: `${PREVIEW_BASE_URL}/${encodeURIComponent(code)}/${encodeURIComponent(entry.version)}/${encodeURIComponent(file)}`,
    alt,
  }));
}
