import type { ReactNode } from "react";
import { PracticalAccountSync } from "@/components/practical/practical-ui";
import { PracticalUsage } from "@/components/practical/practical-usage";

export default function PracticalLayout({ children }: { children: ReactNode }) {
  return <>{children}<PracticalAccountSync /><PracticalUsage /></>;
}
