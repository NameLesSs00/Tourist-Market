import type { Metadata } from "next";
import { ServicesLandingSection } from "@/components/UserComp/Services";
import { buildMetadata } from "@/shared/utils/localizedMetadata";

interface PageProps {
  params: Promise<{ local: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { local } = await params;
  return buildMetadata({ locale: local, path: "/services", section: "services" });
}

export default async function ServicesPage({ params }: PageProps) {
  const { local } = await params;
  return <ServicesLandingSection locale={local} />;
}
