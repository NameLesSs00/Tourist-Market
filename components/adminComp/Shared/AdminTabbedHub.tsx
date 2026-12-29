"use client";

import React, { Suspense, useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { IconType } from "react-icons";
import { PageHeader } from "./PageHeader";

export interface AdminHubTab {
  id: string;
  label: string;
  icon?: IconType;
  badge?: number;
  render: () => React.ReactNode;
}

interface AdminTabbedHubProps {
  title: string;
  subtitle?: string;
  tabs: AdminHubTab[];
  defaultTab?: string;
}

function AdminTabbedHubInner({
  title,
  subtitle,
  tabs,
  defaultTab,
}: AdminTabbedHubProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const fallbackTab = defaultTab || tabs[0]?.id || "";
  const requestedTab = searchParams.get("tab");
  const activeTab = tabs.some((t) => t.id === requestedTab)
    ? (requestedTab as string)
    : fallbackTab;

  const handleSelectTab = useCallback(
    (tabId: string) => {
      const next = new URLSearchParams(searchParams.toString());
      next.set("tab", tabId);
      router.replace(`${pathname}?${next.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const current = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <div className="space-y-5">
      <PageHeader title={title} description={subtitle} />

      {/* URL-Synced Tab Bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#0E4A6814] bg-white p-1.5 shadow-2xs">
        {tabs.map((tab) => {
          const isActive = tab.id === current?.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectTab(tab.id)}
              aria-selected={isActive}
              role="tab"
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#0E4A68] text-white shadow-xs"
                  : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#083952]"
              }`}
            >
              {Icon && (
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-[#F4DAB6]" : "text-[#64748B]"
                  }`}
                />
              )}
              <span>{tab.label}</span>
              {typeof tab.badge === "number" && tab.badge > 0 && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold leading-none ${
                    isActive
                      ? "bg-[#D48C28] text-white"
                      : "bg-[#D48C281F] text-[#B37015]"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      <div className="min-w-0">{current?.render()}</div>
    </div>
  );
}

export function AdminTabbedHub(props: AdminTabbedHubProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-10 w-64 animate-pulse rounded-xl bg-slate-200" />
          <div className="h-12 w-full animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-64 w-full animate-pulse rounded-2xl bg-slate-100" />
        </div>
      }
    >
      <AdminTabbedHubInner {...props} />
    </Suspense>
  );
}

export default AdminTabbedHub;
