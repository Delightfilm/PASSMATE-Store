import type { ReactNode } from "react";
import { PracticalAccountSync } from "@/components/practical/practical-ui";
import { PracticalUsage } from "@/components/practical/practical-usage";

import { notFound } from "next/navigation";
import { findPracticalGuide } from "@/lib/practical-guides";

// Reject unknown subjects before loading.tsx can stream a successful status.
export default async function PracticalLayout({ children, params }: { children: ReactNode; params: Promise<{certSlug: string}> }) {
  if (!findPracticalGuide((await params).certSlug)) notFound();
  return <>{children}<PracticalAccountSync /><PracticalUsage /></>;
}
