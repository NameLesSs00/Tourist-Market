"use client";

import React, { useState } from "react";
import { FiImage } from "react-icons/fi";
import { SITE_PAGE_CONFIGS } from "@/models/siteSetting";
import { SitePageImagesPanel } from "./SitePageImagesPanel";
import { SitePageSettingsForm } from "./SitePageSettingsForm";

export function SiteImagesAdminComp() {
  const [activeTabId, setActiveTabId] = useState<string>(SITE_PAGE_CONFIGS[0].id);

  const activeConfig =
    SITE_PAGE_CONFIGS.find((c) => c.id === activeTabId) || SITE_PAGE_CONFIGS[0];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-[#083952]">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E4A6814] text-[#0E4A68]">
              <FiImage className="h-5 w-5" />
            </span>
            <span>Site Images & Page Settings</span>
          </h1>
          <p className="mt-1 text-xs text-[#64748B] sm:text-sm">
            Manage hero images, slideshows, and localized titles & descriptions for each website section.
          </p>
        </div>
      </div>

      {/* Top Page Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-[#0E4A6815] bg-white p-2 shadow-2xs">
        {SITE_PAGE_CONFIGS.map((tab) => {
          const isActive = tab.id === activeConfig.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                isActive
                  ? "bg-[#0E4A68] text-white shadow-sm"
                  : "text-[#083952] hover:bg-[#0E4A680A]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : tab.allowMultipleImages
                      ? "bg-[#D48C281F] text-[#B37015]"
                      : "bg-slate-100 text-slate-600"
                }`}
              >
                {tab.allowMultipleImages ? "Slideshow" : "Single"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Unified Tab Workspace: Images Manager + Page Settings Form */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <SitePageImagesPanel key={`img-${activeConfig.id}`} config={activeConfig} />
        </div>
        <div className="xl:col-span-5">
          <SitePageSettingsForm key={`cfg-${activeConfig.settingKey}`} config={activeConfig} />
        </div>
      </div>
    </div>
  );
}

export default SiteImagesAdminComp;
