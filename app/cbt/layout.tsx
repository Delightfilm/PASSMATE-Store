import type { ReactNode } from "react";

export default function CbtLayout({ children }: { children: ReactNode }) {
  const contentUrl = (process.env.NEXT_PUBLIC_QUESTION_BANK_CONTENT_URL || "").trim().replace(/\/+$/, "");

  return <>
    {contentUrl === "https://content.mypassmate.com" &&
      <link rel="preconnect" href={contentUrl} crossOrigin="anonymous" />}
    {children}
  </>;
}
