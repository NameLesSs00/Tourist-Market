"use client";

import React, { useEffect, useState } from "react";
import { FiRefreshCw, FiShield } from "react-icons/fi";
import useAuthStore from "@/features/auth/authStore";
import { useMeQuery } from "@/features/auth/useAuth";
import { useAdminDashboardStats } from "@/features/dashboard/useAdminDashboardStats";
import { DashboardKpiRow } from "./DashboardKpiRow";
import { DashboardBookingsBreakdown } from "./DashboardBookingsBreakdown";
import { DashboardRecentBookings } from "./DashboardRecentBookings";
import { DashboardQuickActions } from "./DashboardQuickActions";

export function AdminDashboardComp() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const storedUser = useAuthStore((s) => s.user);
  const { data: profile } = useMeQuery();
  const user = profile || storedUser;

  const {
    isLoading,
    isFetching,
    refetchAll,
    totals,
    verticals,
    recentBookings,
  } = useAdminDashboardStats();

  const name =
    mounted && (user?.firstName || user?.userName)
      ? user.firstName || user.userName
      : "Administrator";

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0E4A68] via-[#0B3D57] to-[#062A3D] p-7 text-[#FFFFFF] shadow-lg sm:p-9">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#D48C2833] blur-3xl" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF1A] px-3 py-1 text-xs font-medium text-[#F4DAB6]">
                <FiShield className="h-3.5 w-3.5" /> Admin Overview
              </span>
              {!isLoading && totals.totalPending > 0 && (
                <span className="inline-flex items-center rounded-full bg-[#D48C28] px-3 py-1 text-xs font-semibold text-white shadow-xs">
                  {totals.totalPending} Pending Review
                </span>
              )}
            </div>
            <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
              Welcome back, {name}!
            </h1>
            <p className="text-xs text-[#FFFFFFCC] sm:text-sm">
              Signed in as{" "}
              <strong className="font-semibold text-[#FFFFFF]">
                {user?.email || "Admin"}
              </strong>
              . Live overview of bookings, excursions, store orders, and website content.
            </p>
          </div>

          <button
            type="button"
            onClick={refetchAll}
            disabled={isFetching}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 disabled:opacity-60 cursor-pointer lg:self-auto"
          >
            <FiRefreshCw className={`h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`} />
            <span>{isFetching ? "Refreshing..." : "Refresh Data"}</span>
          </button>
        </div>
      </section>

      {/* KPI Summary Cards */}
      <DashboardKpiRow isLoading={isLoading} totals={totals} />

      {/* Main Analytics Grid: Vertical Breakdown + Recent Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <DashboardBookingsBreakdown
            isLoading={isLoading}
            totalBookings={totals.totalBookings}
            verticals={verticals}
          />
        </div>
        <div className="xl:col-span-7">
          <DashboardRecentBookings
            isLoading={isLoading}
            recentBookings={recentBookings}
          />
        </div>
      </div>

      {/* Quick Management Shortcuts */}
      <DashboardQuickActions totals={totals} />
    </div>
  );
}

export default AdminDashboardComp;
