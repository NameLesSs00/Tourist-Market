import type { Metadata } from "next";
import { LocalizationHubComp } from "@/components/adminComp/Hubs";

export const metadata: Metadata = {
  title: "Pricing & Localization | Admin Dashboard",
  description: "Manage age settings, currencies, exchange rates, and countries.",
};

export default function AdminLocalizationHubPage() {
  return <LocalizationHubComp />;
}
