"use client";

import React, { useMemo } from "react";
import { FiLayers, FiMapPin, FiTag } from "react-icons/fi";
import { ProductCategoryManagerComp } from "@/components/adminComp/ProductCategories";
import { ProductSubcategoryManagerComp } from "@/components/adminComp/ProductSubcategories";
import { DeliveryProductsManagerComp } from "@/components/adminComp/DeliveryProducts";
import { AdminTabbedHub, type AdminHubTab } from "@/components/adminComp/Shared/AdminTabbedHub";

export function StoreSetupHubComp() {
  const tabs: AdminHubTab[] = useMemo(
    () => [
      {
        id: "categories",
        label: "Categories",
        icon: FiLayers,
        render: () => <ProductCategoryManagerComp />,
      },
      {
        id: "subcategories",
        label: "Subcategories",
        icon: FiTag,
        render: () => <ProductSubcategoryManagerComp />,
      },
      {
        id: "delivery",
        label: "Delivery Pricing",
        icon: FiMapPin,
        render: () => <DeliveryProductsManagerComp />,
      },
    ],
    []
  );

  return (
    <AdminTabbedHub
      title="Store Setup"
      subtitle="Configure product categories, subcategories, and hotel delivery fees."
      tabs={tabs}
      defaultTab="categories"
    />
  );
}

export default StoreSetupHubComp;
