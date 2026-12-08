"use client";

import React from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiCompass,
  FiShoppingBag,
} from "react-icons/fi";

interface DashboardKpiRowProps {
  isLoading: boolean;
  totals: {
    totalBookings: number;
    totalPending: number;
    excursionsCount: number;
    groupExcursionsCount: number;
    privateExcursionsCount: number;
    storeAndContentCount: number;
    productsCount: number;
    blogsCount: number;
  };
}

export function DashboardKpiRow({ isLoading, totals }: DashboardKpiRowProps) {
  const cards = [
    {
      label: "Total Bookings",
      value: totals.totalBookings,
      sub: "Across all 5 verticals",
      href: "/admin/dashboard/group-bookings",
      icon: FiCalendar,
      iconBg: "bg-[#0E4A6814] text-[#0E4A68]",
      accent: "border-[#0E4A681A]",
    },
    {
      label: "Pending Review",
      value: totals.totalPending,
      sub: totals.totalPending > 0 ? "Awaiting confirmation" : "All caught up",
      href: "/admin/dashboard/private-bookings",
      icon: FiClock,
      iconBg:
        totals.totalPending > 0
          ? "bg-[#D48C281F] text-[#B37015]"
          : "bg-emerald-50 text-emerald-700",
      accent:
        totals.totalPending > 0 ? "border-[#D48C2855]" : "border-[#0E4A681A]",
    },
    {
      label: "Active Excursions",
      value: totals.excursionsCount,
      sub: `${totals.groupExcursionsCount} Group · ${totals.privateExcursionsCount} Private`,
      href: "/admin/dashboard/private-excursions",
      icon: FiCompass,
      iconBg: "bg-[#1B6B9318] text-[#1B6B93]",
      accent: "border-[#0E4A681A]",
    },
    {
      label: "Store & Content",
      value: totals.storeAndContentCount,
      sub: `${totals.productsCount} Products · ${totals.blogsCount} Blogs`,
      href: "/admin/dashboard/products",
      icon: FiShoppingBag,
      iconBg: "bg-emerald-50 text-emerald-700",
      accent: "border-[#0E4A681A]",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.label}
            href={card.href}
            className={`group rounded-2xl border ${card.accent} bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md`}
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <FiArrowUpRight className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0E4A68]" />
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                {card.label}
              </p>
              {isLoading ? (
                <div className="mt-2 h-8 w-20 animate-pulse rounded-lg bg-slate-100" />
              ) : (
                <p className="mt-1 text-3xl font-bold tracking-tight text-[#083952]">
                  {card.value.toLocaleString()}
                </p>
              )}
              <p className="mt-1.5 text-xs text-[#64748B]">{card.sub}</p>
            </div>
          </Link>
        );
      })}
    </section>
  );
}

export default DashboardKpiRow;
