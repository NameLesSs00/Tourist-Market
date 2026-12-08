"use client";

import React from "react";
import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import type { VerticalStat } from "@/features/dashboard/useAdminDashboardStats";

interface DashboardBookingsBreakdownProps {
  isLoading: boolean;
  totalBookings: number;
  verticals: VerticalStat[];
}

export function DashboardBookingsBreakdown({
  isLoading,
  totalBookings,
  verticals,
}: DashboardBookingsBreakdownProps) {
  return (
    <section className="flex flex-col justify-between rounded-3xl border border-[#0E4A6815] bg-white p-6 shadow-2xs">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#083952]">
              Bookings by Vertical
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B]">
              Distribution & pending review queue
            </p>
          </div>
          <span className="rounded-full bg-[#0E4A680D] px-3 py-1 text-xs font-semibold text-[#0E4A68]">
            {totalBookings.toLocaleString()} total
          </span>
        </div>

        {/* Segmented horizontal distribution bar */}
        <div className="mt-5">
          {isLoading ? (
            <div className="h-3.5 w-full animate-pulse rounded-full bg-slate-100" />
          ) : (
            <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
              {totalBookings === 0 ? (
                <div className="h-full w-full bg-slate-200" />
              ) : (
                verticals.map((v) => {
                  const pct = (v.total / totalBookings) * 100;
                  if (pct <= 0) return null;
                  return (
                    <div
                      key={v.id}
                      style={{ width: `${pct}%`, backgroundColor: v.color }}
                      title={`${v.label}: ${v.total} (${Math.round(pct)}%)`}
                      className="h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full"
                    />
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Breakdown rows */}
        <div className="mt-5 space-y-2.5">
          {verticals.map((v) => {
            const pct =
              totalBookings > 0 ? Math.round((v.total / totalBookings) * 100) : 0;
            return (
              <Link
                key={v.id}
                href={v.href}
                className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 transition-colors hover:border-[#0E4A681A] hover:bg-[#F8FAFC]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: v.color }}
                  />
                  <span className="truncate text-sm font-medium text-[#083952]">
                    {v.label}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {v.pending > 0 && (
                    <span className="rounded-full bg-[#D48C281F] px-2.5 py-0.5 text-[11px] font-semibold text-[#B37015]">
                      {v.pending} pending
                    </span>
                  )}
                  <span className="w-16 text-right text-xs font-semibold text-[#083952]">
                    {v.total}{" "}
                    <span className="font-normal text-[#64748B]">({pct}%)</span>
                  </span>
                  <FiChevronRight className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0E4A68]" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default DashboardBookingsBreakdown;
