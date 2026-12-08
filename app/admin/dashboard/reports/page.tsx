import type { Metadata } from "next";
import { ReportsAdminComp } from "@/components/adminComp/Reports";

export const metadata: Metadata = {
  title: "Reports | Admin Dashboard",
  description: "Export booking reports as PDF or Excel",
};

export default function ReportsPage() {
  return <ReportsAdminComp />;
}
