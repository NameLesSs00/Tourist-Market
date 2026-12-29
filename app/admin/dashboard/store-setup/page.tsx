import type { Metadata } from "next";
import { StoreSetupHubComp } from "@/components/adminComp/Hubs";

export const metadata: Metadata = {
  title: "Store Setup | Admin Dashboard",
  description: "Manage product categories, subcategories, and hotel delivery pricing.",
};

export default function AdminStoreSetupPage() {
  return <StoreSetupHubComp />;
}
