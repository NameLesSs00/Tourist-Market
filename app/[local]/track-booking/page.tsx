import { Suspense } from "react";
import type { Metadata } from "next";
import { TrackBookingSection } from "@/components/UserComp/TrackBooking/TrackBookingSection";
import { SUPPORTED_LOCALES } from "@/shared/utils/siteConfig";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((local) => ({ local }));
}

interface PageProps {
  params: Promise<{ local: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Track Your Booking | Egypt Tourist Market",
    description:
      "Check your live booking status, itinerary details, and download your booking ticket by reference number.",
  };
}

export default async function TrackBookingPage({ params }: PageProps) {
  const { local } = await params;

  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#FFF8ED] flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border-4 border-[#0E4A68] border-t-transparent animate-spin" />
        </div>
      }
    >
      <TrackBookingSection locale={local} />
    </Suspense>
  );
}
