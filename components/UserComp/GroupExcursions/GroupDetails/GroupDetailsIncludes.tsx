"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { GroupExcursionDetail } from "../types";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface GroupDetailsIncludesProps {
  detail: GroupExcursionDetail;
  locale?: string;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export function GroupDetailsIncludes({
  detail,
  locale = "en",
}: GroupDetailsIncludesProps) {
  const { priceIncludes, priceExcludes } = detail;
  const dict = useClientDictionary();
  const t = dict.groupExcursions.details.includes;

  const hasIncludes = priceIncludes.length > 0;
  const hasRoundTrip = priceExcludes.roundTripTransfer.length > 0;
  const hasTickets = priceExcludes.entranceTickets.length > 0;
  const hasOther = priceExcludes.other.length > 0;
  const hasExcludes = hasRoundTrip || hasTickets || hasOther;

  if (!hasIncludes && !hasExcludes) return null;

  const gridCols = hasIncludes && hasExcludes ? "md:grid-cols-2" : "md:grid-cols-1";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-30px" }}
      transition={{ staggerChildren: 0.12 }}
      className={`w-full grid grid-cols-1 ${gridCols} gap-4 sm:gap-6 lg:gap-7`}
    >
      {/* 1. Price Includes Card */}
      {hasIncludes && (
      <motion.div
        variants={cardVariants}
        className="w-full bg-[#F0FDF4] rounded-[12px] border border-[#86EFAC] p-4 sm:p-6 flex flex-col justify-start shadow-2xs"
      >
        <div className="flex items-center gap-2.5 pb-3 sm:pb-4 border-b border-[#BBF7D0] mb-4 sm:mb-5">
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
          <h3 className="font-poppins text-base sm:text-lg lg:text-xl font-bold text-[#15803D]">
            {t.priceIncludes}
          </h3>
        </div>

        <ul className="space-y-2.5 sm:space-y-3 font-poppins text-xs sm:text-sm text-[#14532D] leading-relaxed">
          {priceIncludes.map((item, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span className="font-bold text-[#16A34A] mt-0.5 shrink-0">•</span>
              <span className="break-words">{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>
      )}

      {/* 2. Price Excludes Card */}
      {hasExcludes && (
      <motion.div
        variants={cardVariants}
        className="w-full bg-[#FEF2F2] rounded-[12px] border border-[#FCA5A5] p-4 sm:p-6 flex flex-col justify-start shadow-2xs"
      >
        <div className="flex items-center gap-2.5 pb-3 sm:pb-4 border-b border-[#FECACA] mb-4 sm:mb-5">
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
          <h3 className="font-poppins text-base sm:text-lg lg:text-xl font-bold text-[#B91C1C]">
            {t.priceExcludes}
          </h3>
        </div>

        <div className="space-y-3 sm:space-y-3.5 font-poppins text-xs sm:text-sm text-[#7F1D1D] leading-relaxed">
          {/* Round trip transfer */}
          {hasRoundTrip && (
          <div>
            <div className="font-bold text-[#7F1D1D] flex items-center gap-2">
              <span className="text-[#DC2626] shrink-0">•</span>
              <span className="break-words">{t.roundTripTransfer}</span>
            </div>
            <ul className="pl-5 space-y-1 mt-1 text-[#991B1B]">
              {priceExcludes.roundTripTransfer.map((subItem, sIdx) => (
                <li key={sIdx} className="list-disc list-inside break-words">
                  {subItem}
                </li>
              ))}
            </ul>
          </div>
          )}

          {/* Entrance inside pyramids */}
          {hasTickets && (
          <div>
            <div className="font-bold text-[#7F1D1D] flex items-center gap-2">
              <span className="text-[#DC2626] shrink-0">•</span>
              <span className="break-words">{t.entranceTickets}</span>
            </div>
            <ul className="pl-5 space-y-1 mt-1 text-[#991B1B]">
              {priceExcludes.entranceTickets.map((ticket, tIdx) => (
                <li key={tIdx} className="list-disc list-inside break-words">
                  {ticket}
                </li>
              ))}
            </ul>
          </div>
          )}

          {/* Other excluded items */}
          {priceExcludes.other.map((item, oIdx) => (
            <div key={oIdx} className="flex items-start gap-2.5">
              <span className="font-bold text-[#DC2626] mt-0.5 shrink-0">•</span>
              <span className="break-words">{item}</span>
            </div>
          ))}
        </div>
      </motion.div>
      )}
    </motion.div>
  );
}

export default GroupDetailsIncludes;