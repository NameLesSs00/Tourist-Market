"use client";

import React from "react";
import { motion } from "framer-motion";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface PrivateDetailsIncludesProps {
  includes?: string[];
  excludes?: string[];
}

export function PrivateDetailsIncludes({
  includes,
  excludes,
}: PrivateDetailsIncludesProps) {
  const dict = useClientDictionary();
  const t = dict.privateExcursions.details.includes;

  const displayIncludes = (includes || []).filter((item) => item.trim().length > 0);
  const displayExcludes = (excludes || []).filter((item) => item.trim().length > 0);

  const hasIncludes = displayIncludes.length > 0;
  const hasExcludes = displayExcludes.length > 0;

  if (!hasIncludes && !hasExcludes) return null;

  const gridCols = hasIncludes && hasExcludes ? "md:grid-cols-2" : "md:grid-cols-1";

  return (
    <div className={`w-full grid grid-cols-1 ${gridCols} gap-6 items-stretch font-poppins`}>
      {/* ─── PRICE INCLUDES CARD ─── */}
      {hasIncludes && (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full bg-[#F0FDF4] border border-[#86EFAC] rounded-2xl p-6 sm:p-7 flex flex-col shadow-2xs"
      >
        {/* Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-[#BBF7D0]">
          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#16A34A] text-white shrink-0">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-[20px] sm:text-[22px] font-bold text-[#15803D]">
            {t.priceIncludes || "Price Includes"}
          </h3>
        </div>

        {/* Bullets List */}
        <ul className="mt-5 space-y-3.5 flex-1">
          {displayIncludes.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[14px] sm:text-[15px] text-[#14532D] leading-[1.6]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0 mt-2.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>
      )}

      {/* ─── PRICE EXCLUDES CARD ─── */}
      {hasExcludes && (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        className="w-full bg-[#FEF2F2] border border-[#FCA5A5] rounded-2xl p-6 sm:p-7 flex flex-col shadow-2xs"
      >
        {/* Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-[#FECACA]">
          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-[#DC2626] text-white shrink-0">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h3 className="text-[20px] sm:text-[22px] font-bold text-[#B91C1C]">
            {t.priceExcludes || "Price Excludes"}
          </h3>
        </div>

        {/* Bullets List */}
        <ul className="mt-5 space-y-3.5 flex-1">
          {displayExcludes.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[14px] sm:text-[15px] text-[#7F1D1D] leading-[1.6]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0 mt-2.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>
      )}
    </div>
  );
}

export default PrivateDetailsIncludes;
