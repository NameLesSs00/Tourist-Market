"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useClientDictionary, useDestinationTitle } from "@/shared/providers/ClientDictionaryContext";

interface PrivateDetailsHeroProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  duration?: string;
  pickup?: string;
  locale?: string;
}

/** Compact inline header placed at the top of the left column above the gallery. */
export function PrivateDetailsHero({
  title = "PRIVATE HURGHADA CITY TOUR",
  subtitle = "",
  badge,
  locale = "en",
}: PrivateDetailsHeroProps) {
  const dict = useClientDictionary();
  const t = dict.privateExcursions.details;
  const withPlace = useDestinationTitle();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-3"
    >
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={`/${locale}/private-excursions`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0E4A68] hover:text-[#DE7423] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>{t.backToExcursions || "Back to Excursions"}</span>
        </Link>

        {badge && (
          <span className="inline-flex items-center rounded-full border border-[#DE742326] bg-white px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#0E4A68] shadow-2xs">
            {badge}
          </span>
        )}
      </div>

      <h1 className="font-poppins text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#DE7423] leading-tight tracking-tight break-words uppercase">
        {withPlace(title)}
      </h1>

      {subtitle && (
        <p className="font-poppins text-sm sm:text-[15px] text-[#0E4A68]/85 leading-relaxed break-words">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

/** Compact stats strip placed directly below the gallery inside the left column. */
export function PrivateDetailsStatsBar({
  duration = "20 hours",
  pickup = "From Your Hotel",
}: Pick<PrivateDetailsHeroProps, "duration" | "pickup">) {
  const dict = useClientDictionary();
  const t = dict.privateExcursions.details;

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 rounded-2xl border border-[#DE74231A] bg-white p-4 sm:p-5 shadow-2xs">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DE742312] text-[#DE7423]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="text-[11px] text-[#64748B]">{t.durationLabel || "Duration"}</div>
          <div className="text-xs sm:text-sm font-bold text-[#DE7423] truncate">
            {duration}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DE742312] text-[#DE7423]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="text-[11px] text-[#64748B]">{t.pickupLabel || "Pickup"}</div>
          <div className="text-xs sm:text-sm font-bold text-[#DE7423] truncate">
            {pickup}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrivateDetailsHero;
