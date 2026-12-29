"use client";

import React, { useMemo } from "react";
import { FiBriefcase, FiCompass, FiRepeat, FiShoppingBag } from "react-icons/fi";
import { ExcursionReviewManagerComp } from "@/components/adminComp/ExcursionReviews";
import { ProductReviewManagerComp } from "@/components/adminComp/ProductReviews";
import { ServiceReviewManagerComp } from "@/components/adminComp/ServiceReviews";
import { TransferReviewManagerComp } from "@/components/adminComp/TransferReviews";
import { AdminTabbedHub, type AdminHubTab } from "@/components/adminComp/Shared/AdminTabbedHub";

export function ReviewsHubComp() {
  const tabs: AdminHubTab[] = useMemo(
    () => [
      {
        id: "excursions",
        label: "Excursions",
        icon: FiCompass,
        render: () => <ExcursionReviewManagerComp />,
      },
      {
        id: "products",
        label: "Products",
        icon: FiShoppingBag,
        render: () => <ProductReviewManagerComp />,
      },
      {
        id: "services",
        label: "Site Services",
        icon: FiBriefcase,
        render: () => <ServiceReviewManagerComp />,
      },
      {
        id: "transfers",
        label: "Transfers",
        icon: FiRepeat,
        render: () => <TransferReviewManagerComp />,
      },
    ],
    []
  );

  return (
    <AdminTabbedHub
      title="Reviews Hub"
      subtitle="Moderate, approve, and reply to customer reviews across every module."
      tabs={tabs}
      defaultTab="excursions"
    />
  );
}

export default ReviewsHubComp;
