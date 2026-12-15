import type { Metadata } from "next";
import { LearningHome } from "@/components/learning-home";
import { HOME_TITLE, HOME_DESCRIPTION, publicMetadata, websiteJsonLd, jsonLdText } from "@/lib/seo";

export const metadata: Metadata = publicMetadata(HOME_TITLE, HOME_DESCRIPTION, "/");

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(websiteJsonLd) }} />
    <LearningHome />
  </>;
}
