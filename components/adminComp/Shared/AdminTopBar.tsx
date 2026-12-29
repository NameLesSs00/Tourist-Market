"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiBell,
  FiChevronRight,
  FiExternalLink,
  FiMenu,
  FiSearch,
} from "react-icons/fi";
import { isNavItemActive, NAV_GROUPS } from "./adminNavConfig";

interface AdminTopBarProps {
  pendingBookings: number;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
}

export function AdminTopBar({
  pendingBookings,
  onOpenMobileMenu,
  onOpenSearch,
}: AdminTopBarProps) {
  const pathname = usePathname() || "";

  const breadcrumb = useMemo(() => {
    for (const group of NAV_GROUPS) {
      const matched = group.items.find((item) => isNavItemActive(item, pathname));
      if (matched) {
        return { group: group.label, page: matched.label };
      }
    }
    return { group: "Admin", page: "Dashboard" };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[#0E4A6814] bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Left: Mobile Menu + Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="rounded-xl border border-[#E2E8F0] bg-white p-2 text-[#0E4A68] shadow-2xs lg:hidden cursor-pointer"
        >
          <FiMenu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-1.5 text-sm min-w-0">
          <span className="hidden sm:inline font-medium text-[#64748B] truncate">
            {breadcrumb.group}
          </span>
          <FiChevronRight className="hidden sm:inline h-3.5 w-3.5 text-[#94A3B8] shrink-0" />
          <span className="font-semibold text-[#083952] truncate">
            {breadcrumb.page}
          </span>
        </div>
      </div>

      {/* Right: Search Trigger + Pending Alert + Live Site */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#64748B] transition hover:border-[#0E4A6840] hover:bg-white hover:text-[#083952] cursor-pointer"
        >
          <FiSearch className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Quick jump...</span>
          <kbd className="hidden md:inline rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#64748B]">
            Ctrl+K
          </kbd>
        </button>

        <Link
          href="/admin/dashboard/bookings"
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
            pendingBookings > 0
              ? "border-[#D48C2855] bg-[#D48C2812] text-[#B37015] hover:bg-[#D48C2822]"
              : "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] hover:bg-white hover:text-[#083952]"
          }`}
        >
          <FiBell className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Pending</span>
          {pendingBookings > 0 && (
            <span className="rounded-full bg-[#D48C28] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
              {pendingBookings}
            </span>
          )}
        </Link>

        <Link
          href="/en"
          target="_blank"
          rel="noopener noreferrer"
          title="Open live site"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#0E4A68] transition hover:border-[#0E4A6840] hover:bg-[#F8FAFC]"
        >
          <FiExternalLink className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">Storefront</span>
        </Link>
      </div>
    </header>
  );
}

export default AdminTopBar;
