import { Suspense } from "react";
import type { Metadata } from "next";
import { FaqPageSection } from "@/components/UserComp/Faq";
import { StructuredData } from "@/components/UserComp/Shared/JsonLd";
import { faqGraph } from "@/features/seo/structuredData";
import { buildMetadata } from "@/shared/utils/localizedMetadata";

export const instant = false;

export function generateStaticParams() {
  return [
    { local: "en" },
    { local: "fr" },
    { local: "de" },
    { local: "ru" },
  ];
}

interface PageProps {
  params: Promise<{
    local: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { local } = await params;
  return buildMetadata({ locale: local, path: "/faq", section: "faq" });
}

async function FaqResolved({ params }: PageProps) {
  const { local } = await params;
  return (
    <>
      <FaqPageSection locale={local} />
      {/* FAQPage over the questions the catalog section actually lists */}
      <StructuredData graph={faqGraph(local)} />
    </>
  );
}

function FaqPageFallback() {
  return (
    <div className="w-full min-h-[70vh] bg-[#FFF8ED] py-10 sm:py-14">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-2xl border border-[#0E4A68]/15 bg-white p-4 sm:p-6 space-y-4">
          <div className="h-12 w-full rounded-xl bg-slate-100 animate-pulse" />
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-9 w-28 rounded-full bg-slate-100 animate-pulse" />
            ))}
          </div>
        </div>
        <div className="space-y-3.5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-20 w-full rounded-2xl border border-[#0E4A68]/15 bg-white animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LocalFaqPage(props: PageProps) {
  return (
    <Suspense fallback={<FaqPageFallback />}>
      <FaqResolved {...props} />
    </Suspense>
  );
}
