import { Suspense } from "react";
import type { Metadata } from "next";
import { FaqsHubComp } from "@/components/adminComp/Faq/FaqsHubComp";

export const metadata: Metadata = {
  title: "FAQs | Admin Portal",
};

export default function AdminFaqsPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-500">Loading FAQs...</div>}>
      <FaqsHubComp />
    </Suspense>
  );
}
