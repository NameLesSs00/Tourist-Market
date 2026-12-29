"use client";

import React from "react";
import Link from "next/link";
import {
  FiBookOpen,
  FiCompass,
  FiDollarSign,
  FiNavigation,
  FiRepeat,
  FiShoppingBag,
} from "react-icons/fi";

interface DashboardQuickActionsProps {
  totals: {
    privateExcursionsCount: number;
    groupExcursionsCount: number;
    productsCount: number;
    blogsCount: number;
  };
}

export function DashboardQuickActions({ totals }: DashboardQuickActionsProps) {
  const actions = [
    {
      title: "Private Excursions",
      desc: `${totals.privateExcursionsCount} listed tours`,
      href: "/admin/dashboard/private-excursions",
      icon: FiNavigation,
    },
    {
      title: "Group Excursions",
      desc: `${totals.groupExcursionsCount} shared tours`,
      href: "/admin/dashboard/group-excursions",
      icon: FiCompass,
    },
    {
      title: "Products Catalog",
      desc: `${totals.productsCount} store items`,
      href: "/admin/dashboard/products",
      icon: FiShoppingBag,
    },
    {
      title: "Transfer Services",
      desc: "Routes, vehicles & pricing",
      href: "/admin/dashboard/transfer-services",
      icon: FiRepeat,
    },
    {
      title: "Blogs & Guides",
      desc: `${totals.blogsCount} published articles`,
      href: "/admin/dashboard/blogs",
      icon: FiBookOpen,
    },
    {
      title: "Currency Rates",
      desc: "Manage exchange rates",
      href: "/admin/dashboard/localization?tab=currencies",
      icon: FiDollarSign,
    },
  ];

  return (
    <section className="rounded-3xl border border-[#0E4A6815] bg-white p-6 shadow-2xs">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-[#083952]">
          Quick Management
        </h2>
        <p className="mt-0.5 text-xs text-[#64748B]">
          Jump straight to catalog, content, and pricing settings
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {actions.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#0E4A6814] bg-[#F8FAFC] p-4 transition-all hover:border-[#0E4A6840] hover:bg-white hover:shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0E4A68] shadow-2xs transition-colors group-hover:bg-[#0E4A68] group-hover:text-white">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="mt-3">
                <p className="text-sm font-semibold text-[#083952]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">{item.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default DashboardQuickActions;
