"use client";

import React, { useMemo } from "react";
import {
  FiBriefcase,
  FiCalendar,
  FiClipboard,
  FiClock,
  FiNavigation,
} from "react-icons/fi";
import { PrivateBookingManagerComp } from "@/components/adminComp/PrivateBookings";
import { GroupBookingManagerComp } from "@/components/adminComp/GroupBookings";
import { ProductBookingManagerComp } from "@/components/adminComp/ProductBookings";
import { ServicesBookingManagerComp } from "@/components/adminComp/ServicesBookings";
import { TransferBookingManagerComp } from "@/components/adminComp/TransferBookings";
import { AdminTabbedHub, type AdminHubTab } from "@/components/adminComp/Shared/AdminTabbedHub";
import { useAdminDashboardStats } from "@/features/dashboard/useAdminDashboardStats";

export function BookingsHubComp() {
  const { verticals } = useAdminDashboardStats();

  const pendingByVertical = useMemo(() => {
    const map = new Map<string, number>();
    for (const v of verticals) {
      map.set(v.id, v.pending);
    }
    return map;
  }, [verticals]);

  const tabs: AdminHubTab[] = useMemo(
    () => [
      {
        id: "private",
        label: "Private Tours",
        icon: FiNavigation,
        badge: pendingByVertical.get("private"),
        render: () => <PrivateBookingManagerComp />,
      },
      {
        id: "group",
        label: "Group Tours",
        icon: FiCalendar,
        badge: pendingByVertical.get("group"),
        render: () => <GroupBookingManagerComp />,
      },
      {
        id: "products",
        label: "Products",
        icon: FiClipboard,
        badge: pendingByVertical.get("products"),
        render: () => <ProductBookingManagerComp />,
      },
      {
        id: "services",
        label: "Site Services",
        icon: FiBriefcase,
        badge: pendingByVertical.get("services"),
        render: () => <ServicesBookingManagerComp />,
      },
      {
        id: "transfers",
        label: "Transfers",
        icon: FiClock,
        badge: pendingByVertical.get("transfer"),
        render: () => <TransferBookingManagerComp />,
      },
    ],
    [pendingByVertical]
  );

  return (
    <AdminTabbedHub
      title="Bookings Hub"
      subtitle="Review and manage incoming reservations across all verticals in one place."
      tabs={tabs}
      defaultTab="private"
    />
  );
}

export default BookingsHubComp;
