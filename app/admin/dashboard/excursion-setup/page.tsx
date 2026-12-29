import type { Metadata } from "next";
import { ExcursionSetupHubComp } from "@/components/adminComp/Hubs";

export const metadata: Metadata = {
  title: "Excursion Setup | Admin Dashboard",
  description: "Manage excursion categories, attractions, extra services, and private vehicles.",
};

export default function AdminExcursionSetupPage() {
  return <ExcursionSetupHubComp />;
}
