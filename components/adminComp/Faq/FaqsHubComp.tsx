"use client";

import React from "react";
import { FiFolder, FiHelpCircle, FiLayers } from "react-icons/fi";
import { AdminTabbedHub } from "@/components/adminComp/Shared/AdminTabbedHub";
import { WebsiteFaqManagerComp } from "./WebsiteFaqManagerComp";
import { FaqCategoryManagerComp } from "./FaqCategoryManagerComp";
import { FaqManagerComp } from "./FaqManagerComp";

export function FaqsHubComp() {
  return (
    <AdminTabbedHub
      title="FAQs Management"
      subtitle="Manage Website FAQs, FAQ Categories, and entity-specific FAQs in one place."
      defaultTab="website"
      tabs={[
        {
          id: "website",
          label: "Website FAQs",
          icon: FiHelpCircle,
          render: () => <WebsiteFaqManagerComp />,
        },
        {
          id: "categories",
          label: "FAQ Categories",
          icon: FiFolder,
          render: () => <FaqCategoryManagerComp />,
        },
        {
          id: "entity",
          label: "Entity FAQs",
          icon: FiLayers,
          render: () => <FaqManagerComp />,
        },
      ]}
    />
  );
}

export default FaqsHubComp;
