"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiBriefcase,
  FiChevronDown,
  FiCompass,
  FiNavigation,
  FiRepeat,
  FiShoppingBag,
  FiSliders,
} from "react-icons/fi";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { ExcursionFilterFields } from "../components/filter/ExcursionFilterFields";
import { ProductsFilterFields } from "../components/filter/ProductsFilterFields";
import { TransferFilterFields } from "../components/filter/TransferFilterFields";
import { ServicesFilterFields } from "../components/filter/ServicesFilterFields";
import { BlogsFilterFields } from "../components/filter/BlogsFilterFields";

interface HomeFilterSectionProps {
  locale?: string;
}

type FilterTabKey =
  | "group"
  | "private"
  | "products"
  | "transfer"
  | "services"
  | "blogs";

export function HomeFilterSection({ locale = "en" }: HomeFilterSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTabKey>("group");
  const [showMoreMobile, setShowMoreMobile] = useState(false);
  const dict = useClientDictionary();
  const hf = dict.homeFilter;

  const tabs: {
    key: FilterTabKey;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { key: "group", label: hf.tabs.group, icon: FiCompass },
    { key: "private", label: hf.tabs.private, icon: FiNavigation },
    { key: "products", label: hf.tabs.products, icon: FiShoppingBag },
    { key: "transfer", label: hf.tabs.transfer, icon: FiRepeat },
    { key: "services", label: hf.tabs.services, icon: FiBriefcase },
    { key: "blogs", label: hf.tabs.blogs, icon: FiBookOpen },
  ];

  return (
    <section className="relative z-30 -mt-10 sm:-mt-14 lg:-mt-16 pb-6 sm:pb-8 font-poppins">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="rounded-3xl border border-[#08395218] bg-[#FFFEEF] p-4 sm:p-6 shadow-[0_18px_45px_rgba(8,57,82,0.14)]"
        >
          {/* Tabs: horizontal scrollable row on mobile, wrapping on sm+ */}
          <div className="mb-3.5 sm:mb-4 flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto no-scrollbar border-b border-[#08395212] pb-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-xl px-3 sm:px-3.5 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    isActive
                      ? "bg-[#0E4A68] text-white shadow-xs"
                      : "bg-white text-[#083952] border border-[#08395215] hover:bg-[#0E4A680A]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Filter Controls */}
          <div>
            {activeTab === "group" && (
              <ExcursionFilterFields
                key="group"
                mode="group"
                locale={locale}
                showMoreMobile={showMoreMobile}
              />
            )}
            {activeTab === "private" && (
              <ExcursionFilterFields
                key="private"
                mode="private"
                locale={locale}
                showMoreMobile={showMoreMobile}
              />
            )}
            {activeTab === "products" && (
              <ProductsFilterFields
                locale={locale}
                showMoreMobile={showMoreMobile}
              />
            )}
            {activeTab === "transfer" && (
              <TransferFilterFields
                locale={locale}
                showMoreMobile={showMoreMobile}
              />
            )}
            {activeTab === "services" && (
              <ServicesFilterFields
                locale={locale}
                showMoreMobile={showMoreMobile}
              />
            )}
            {activeTab === "blogs" && <BlogsFilterFields locale={locale} />}
          </div>

          {/* Mobile-only View More / Less Filters toggle */}
          {activeTab !== "blogs" && (
            <div className="mt-3 flex justify-center sm:hidden">
              <button
                type="button"
                onClick={() => setShowMoreMobile((prev) => !prev)}
                aria-expanded={showMoreMobile}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#08395220] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#083952] transition hover:bg-[#08395208] cursor-pointer"
              >
                <FiSliders className="h-3.5 w-3.5 text-[#D48C28]" />
                <span>{showMoreMobile ? hf.lessFilters : hf.moreFilters}</span>
                <FiChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    showMoreMobile ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          )}
        </motion.div>
        <a
          href="#group-excursions"
          onClick={(event) => {
            const target = document.getElementById("group-excursions");
            if (!target) return;

            event.preventDefault();
            const prefersReducedMotion = window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches;
            target.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
              block: "start",
            });
          }}
          className="mx-auto mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-[#0E4A68]/80 transition-colors hover:text-[#0E4A68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D48C28] sm:hidden"
        >
          <span>{hf.scrollForMore}</span>
          <FiChevronDown aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

export default HomeFilterSection;
