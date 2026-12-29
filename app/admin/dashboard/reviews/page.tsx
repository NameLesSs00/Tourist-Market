import type { Metadata } from "next";
import { ReviewsHubComp } from "@/components/adminComp/Hubs";

export const metadata: Metadata = {
  title: "Reviews Hub | Admin Dashboard",
  description: "Moderate customer reviews across excursions, products, services, and transfers.",
};

export default function AdminReviewsHubPage() {
  return <ReviewsHubComp />;
}
