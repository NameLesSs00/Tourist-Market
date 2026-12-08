"use client";

import React from "react";
import Link from "next/link";
import { FiArrowRight, FiInbox } from "react-icons/fi";
import type {
  NormalizedBookingStatus,
  RecentBookingEntry,
} from "@/features/dashboard/useAdminDashboardStats";

interface DashboardRecentBookingsProps {
  isLoading: boolean;
  recentBookings: RecentBookingEntry[];
}

const STATUS_BADGE: Record<NormalizedBookingStatus, string> = {
  Pending: "bg-[#D48C281F] text-[#B37015] border-[#D48C2840]",
  Confirmed: "bg-sky-50 text-sky-700 border-sky-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

function formatShortDate(iso: string): string {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function DashboardRecentBookings({
  isLoading,
  recentBookings,
}: DashboardRecentBookingsProps) {
  return (
    <section className="rounded-3xl border border-[#0E4A6815] bg-white p-6 shadow-2xs">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#083952]">
            Recent Bookings Activity
          </h2>
          <p className="mt-0.5 text-xs text-[#64748B]">
            Latest reservations across excursions, transfers, store, and services
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="mt-5 space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-12 w-full animate-pulse rounded-xl bg-slate-100"
            />
          ))}
        </div>
      ) : recentBookings.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center py-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E4A680C] text-[#0E4A68]">
            <FiInbox className="h-5 w-5" />
          </div>
          <p className="mt-3 text-sm font-medium text-[#083952]">
            No bookings recorded yet
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            New customer reservations will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="mt-4 divide-y divide-[#0E4A6810]">
          {recentBookings.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-1 transition-colors hover:bg-[#F8FAFC] -mx-2 px-2 rounded-xl"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate text-sm font-semibold text-[#083952]">
                    {item.customerName}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${item.verticalBadgeClass}`}
                  >
                    {item.vertical}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-[#64748B]">
                  {item.subtitle} · {formatShortDate(item.createdAt)}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[item.status]}`}
                >
                  {item.status}
                </span>
                <FiArrowRight className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0E4A68]" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default DashboardRecentBookings;
