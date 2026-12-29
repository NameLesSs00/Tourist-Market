"use client";

import React, { useMemo } from "react";
import { FaCar } from "react-icons/fa6";
import { FiCompass, FiMapPin, FiPackage } from "react-icons/fi";
import { ExcursionCategoryManagerComp } from "@/components/adminComp/ExcursionCategories";
import { AttractionManagerComp } from "@/components/adminComp/Attractions";
import { ExcursionServiceManagerComp } from "@/components/adminComp/ExcursionServices";
import { VehiclePrivateManagerComp } from "@/components/adminComp/VehiclePrivate";
import { AdminTabbedHub, type AdminHubTab } from "@/components/adminComp/Shared/AdminTabbedHub";

export function ExcursionSetupHubComp() {
  const tabs: AdminHubTab[] = useMemo(
    () => [
      {
        id: "categories",
        label: "Categories",
        icon: FiCompass,
        render: () => <ExcursionCategoryManagerComp />,
      },
      {
        id: "attractions",
        label: "Attractions",
        icon: FiMapPin,
        render: () => <AttractionManagerComp />,
      },
      {
        id: "services",
        label: "Extra Services",
        icon: FiPackage,
        render: () => <ExcursionServiceManagerComp />,
      },
      {
        id: "vehicles",
        label: "Private Vehicles",
        icon: FaCar,
        render: () => <VehiclePrivateManagerComp />,
      },
    ],
    []
  );

  return (
    <AdminTabbedHub
      title="Excursion Setup"
      subtitle="Manage tour categories, attractions, add-ons, and private excursion vehicles."
      tabs={tabs}
      defaultTab="categories"
    />
  );
}

export default ExcursionSetupHubComp;
