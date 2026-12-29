"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiBriefcase,
  FiFileText,
  FiList,
  FiSlash,
  FiStar,
} from "react-icons/fi";
import { GroupExcursionDetail } from "../types";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface GroupDetailsTabsProps {
  detail: GroupExcursionDetail;
  locale?: string;
}

type TabType =
  | "description"
  | "highlights"
  | "whatToBring"
  | "cancellation"
  | "literally";

export function GroupDetailsTabs({
  detail,
  locale = "en",
}: GroupDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("description");
  const dict = useClientDictionary();
  const t = dict.groupExcursions.details.tabs;

  const {
    aboutTitle,
    aboutParagraphs,
    highlights,
    whatToBring,
    cancellationPolicy,
    tourInfo,
  } = detail;

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [];

  if (aboutParagraphs.length > 0) {
    tabs.push({
      id: "description",
      label: t.description,
      icon: <FiFileText className="w-[18px] h-[18px] shrink-0" />,
    });
  }

  if (tourInfo.length > 0) {
    tabs.push({
      id: "literally",
      label: t.literally,
      icon: <FiList className="w-[18px] h-[18px] shrink-0" />,
    });
  }

  if (highlights.length > 0) {
    tabs.push({
      id: "highlights",
      label: t.highlights,
      icon: <FiStar className="w-[18px] h-[18px] shrink-0" />,
    });
  }

  if (whatToBring.length > 0) {
    tabs.push({
      id: "whatToBring",
      label: t.whatToBring,
      icon: <FiBriefcase className="w-[18px] h-[18px] shrink-0" />,
    });
  }

  if (cancellationPolicy.length > 0) {
    tabs.push({
      id: "cancellation",
      label: t.cancellation,
      icon: <FiSlash className="w-[18px] h-[18px] shrink-0" />,
    });
  }

  if (tabs.length === 0) return null;

  const currentTab = tabs.some((tab) => tab.id === activeTab)
    ? activeTab
    : tabs[0].id;

  return (
    <div className="w-full bg-[#FFFFFF] rounded-[12px] border-[0.8px] border-[#BBBBBB] p-4 sm:p-6 lg:p-7">
      {/* Tabs header */}
      <div className="w-full border-b border-[#BBBBBB]/70 overflow-hidden">
        <div className="flex items-center gap-4 sm:gap-6 lg:gap-8 overflow-x-auto scrollbar-none flex-nowrap whitespace-nowrap pb-1">
          {tabs.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-2 shrink-0 whitespace-nowrap pb-3 font-poppins text-xs sm:text-sm md:text-base font-semibold transition-colors relative cursor-pointer select-none ${
                  isActive ? "text-[#0E4A68]" : "text-[#646464] hover:text-[#0E4A68]"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeTabUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#0E4A68] rounded-full"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Tab Panels Content */}
      <div className="pt-5 sm:pt-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {currentTab === "description" && (
              <div>
                <h2 className="font-poppins text-lg sm:text-xl lg:text-2xl font-bold text-[#0E4A68] tracking-tight mb-3 sm:mb-4">
                  {aboutTitle}
                </h2>
                <div className="space-y-3.5 sm:space-y-4 font-poppins text-xs sm:text-sm md:text-base text-[#0E4A68] leading-relaxed break-words">
                  {aboutParagraphs.map((para, index) => (
                    <p key={index}>{para}</p>
                  ))}
                </div>
              </div>
            )}

            {currentTab === "highlights" && (
              <div>
                <h2 className="font-poppins text-lg sm:text-xl lg:text-2xl font-bold text-[#0E4A68] tracking-tight mb-3 sm:mb-4">
                  {t.highlightsTitle}
                </h2>
                <ul className="space-y-3 font-poppins text-xs sm:text-sm md:text-base text-[#0E4A68]">
                  {highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-[#8CC63F] mt-1 shrink-0">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <span className="leading-relaxed break-words">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {currentTab === "whatToBring" && (
              <div>
                <h2 className="font-poppins text-lg sm:text-xl lg:text-2xl font-bold text-[#0E4A68] tracking-tight mb-3 sm:mb-4">
                  {t.whatToBringTitle}
                </h2>
                <ul className="space-y-3 font-poppins text-xs sm:text-sm md:text-base text-[#0E4A68]">
                  {whatToBring.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-[#0E4A68] mt-1 shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="leading-relaxed break-words">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {currentTab === "cancellation" && (
              <div>
                <h2 className="font-poppins text-lg sm:text-xl lg:text-2xl font-bold text-[#0E4A68] tracking-tight mb-3 sm:mb-4">
                  {t.cancellationTitle}
                </h2>
                <div className="space-y-3 font-poppins text-xs sm:text-sm md:text-base text-[#0E4A68] leading-relaxed break-words">
                  {cancellationPolicy.map((item, index) => (
                    <div key={index} className="flex items-start gap-2.5">
                      <span className="text-[#0E4A68] font-bold mt-0.5">•</span>
                      <span className="break-words">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentTab === "literally" && (
              <div>
                <h2 className="font-poppins text-lg sm:text-xl lg:text-2xl font-bold text-[#0E4A68] tracking-tight mb-4 sm:mb-5">
                  {t.literally}
                </h2>
                <div className="space-y-5 sm:space-y-6">
                  {tourInfo.map((info, index) => {
                    const valueLines = info.value
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean);
                    const isTitle = info.label.toLowerCase() === "title";
                    return (
                      <div key={index} className="space-y-1.5">
                        <h3
                          className={`font-poppins font-bold text-[#0E4A68] break-words ${
                            isTitle ? "text-lg sm:text-xl lg:text-2xl" : "text-sm sm:text-base lg:text-lg"
                          }`}
                        >
                          {info.label}
                        </h3>
                        {valueLines.length > 1 ? (
                          <ul className="space-y-1.5 pl-5 list-disc marker:text-[#165F84]">
                            {valueLines.map((line, lIdx) => (
                              <li key={lIdx} className="font-poppins text-xs sm:text-sm md:text-base text-[#444444] leading-relaxed break-words">
                                {line}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="font-poppins text-xs sm:text-sm md:text-base text-[#444444] leading-relaxed break-words">
                            {info.value}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default GroupDetailsTabs;