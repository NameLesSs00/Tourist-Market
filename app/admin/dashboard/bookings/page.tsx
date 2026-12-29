import type { Metadata } from "next";
import { BookingsHubComp } from "@/components/adminComp/Hubs";

export const metadata: Metadata = {
  title: "Bookings Hub | Admin Dashboard",
  description: "Manage all incoming bookings across tours, products, services, and transfers.",
};

export default function AdminBookingsHubPage() {
  return <BookingsHubComp />;
}
