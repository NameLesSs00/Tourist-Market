"use client";

import React, { useMemo } from "react";
import { FiDollarSign, FiGlobe, FiUsers } from "react-icons/fi";
import { AgeSettingsAdminComp } from "@/components/adminComp/AgeSettings";
import { CurrencyManagerComp } from "@/components/adminComp/Currencies";
import { CountryManagerComp } from "@/components/adminComp/Countries";
import { AdminTabbedHub, type AdminHubTab } from "@/components/adminComp/Shared/AdminTabbedHub";

export function LocalizationHubComp() {
  const tabs: AdminHubTab[] = useMemo(
    () => [
      {
        id: "age-settings",
        label: "Age Settings",
        icon: FiUsers,
        render: () => <AgeSettingsAdminComp />,
      },
      {
        id: "currencies",
        label: "Currencies",
        icon: FiDollarSign,
        render: () => <CurrencyManagerComp />,
      },
      {
        id: "countries",
        label: "Countries",
        icon: FiGlobe,
        render: () => <CountryManagerComp />,
      },
    ],
    []
  );

  return (
    <AdminTabbedHub
      title="Pricing & Localization"
      subtitle="Manage age brackets, supported currencies, exchange rates, and countries."
      tabs={tabs}
      defaultTab="age-settings"
    />
  );
}

export default LocalizationHubComp;
