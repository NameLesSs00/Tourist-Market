"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GroupExcursionDetail } from "../types";
import { useClientDictionary, useDestinationTitle } from "@/shared/providers/ClientDictionaryContext";
import {
  formatGroupDuration,
  formatGroupAvailability,
  formatGroupMaxParticipants,
  formatGroupPickup,
} from "../utils/groupDetailLocalization";

interface GroupDetailsHeroProps {
  detail: GroupExcursionDetail;
  locale?: string;
}

/** Compact inline header placed at the top of the left column above the gallery. */
export function GroupDetailsHero({
  detail,
  locale = "en",
}: GroupDetailsHeroProps) {
  const dict = useClientDictionary();
  const t = dict.groupExcursions.details.hero;
  const withPlace = useDestinationTitle();

  const { title, subtitle, shortDescription, badge } = detail;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-3"
    >
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={`/${locale}/group-excursions`}
          className="inline-flex items-center gap-1.5 font-poppins text-xs sm:text-sm font-medium text-[#0E4A68] hover:underline transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>{t.backLink}</span>
        </Link>

        {badge && (
          <span className="inline-flex items-center rounded-full border border-[#0E4A6820] bg-white px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#0E4A68] shadow-2xs">
            {badge}
          </span>
        )}
      </div>

      <h1 className="font-poppins text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#0E4A68] leading-tight tracking-tight break-words">
        {withPlace(title)}
      </h1>

      {(subtitle || shortDescription) && (
        <p className="font-poppins text-sm sm:text-[15px] text-[#0E4A68]/85 leading-relaxed break-words">
          {subtitle || shortDescription}
        </p>
      )}
    </motion.div>
  );
}

/** Compact stats strip placed directly below the gallery inside the left column. */
export function GroupDetailsStatsBar({
  detail,
  locale = "en",
}: GroupDetailsHeroProps) {
  const dict = useClientDictionary();
  const t = dict.groupExcursions.details.hero;

  const { duration, durationHours, availability, pickup, maxParticipants } = detail;

  const localizedDuration = formatGroupDuration(durationHours, duration, locale, t);
  const localizedAvailability = formatGroupAvailability(availability, t);
  const localizedGroupSize = formatGroupMaxParticipants(maxParticipants, locale, t);
  const localizedPickup = formatGroupPickup(pickup, t);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 rounded-2xl border border-[#0E4A6814] bg-white p-4 sm:p-5 shadow-2xs">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E4A680D] text-[#0E4A68]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="text-[11px] text-[#64748B]">{t.duration}</div>
          <div className="text-xs sm:text-sm font-bold text-[#0E4A68] truncate">
            {localizedDuration}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E4A680D] text-[#0E4A68]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="text-[11px] text-[#64748B]">{t.availability}</div>
          <div className="text-xs sm:text-sm font-bold text-[#0E4A68] truncate">
            {localizedAvailability}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E4A680D] text-[#0E4A68]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="text-[11px] text-[#64748B]">{t.pickup}</div>
          <div className="text-xs sm:text-sm font-bold text-[#0E4A68] truncate">
            {localizedPickup}
          </div>
        </div>
      </div>

      {maxParticipants && maxParticipants > 0 ? (
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E4A680D] text-[#0E4A68]">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="text-[11px] text-[#64748B]">{t.groupSize}</div>
            <div className="text-xs sm:text-sm font-bold text-[#0E4A68] truncate">
              {localizedGroupSize}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default GroupDetailsHero;
