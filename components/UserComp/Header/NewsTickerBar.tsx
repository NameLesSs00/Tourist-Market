"use client";

import React, { useMemo } from "react";
import { usePathname } from "next/navigation";
import { FiVolume2 } from "react-icons/fi";
import { usePublicNews } from "@/features/news/usePublicNews";
import { usePublicNewsTickerSettings } from "@/features/news/useNewsTickerSettings";

const NEWS_LABELS: Record<string, string> = {
  en: "News",
  fr: "Actualités",
  de: "Neuigkeiten",
  ru: "Новости",
};

interface NewsTickerBarProps {
  locale?: string;
}

export function NewsTickerBar({ locale = "en" }: NewsTickerBarProps) {
  const pathname = usePathname();
  const normalizedLang = (locale || "en").toLowerCase().split("-")[0];
  const { isEnabled, speed, isLoading: isSettingsLoading } =
    usePublicNewsTickerSettings();
  const { items, isLoading } = usePublicNews(normalizedLang, {
    enabled: isEnabled && !isSettingsLoading,
  });

  // Repeat the sequence enough times per half-track so each half is ALWAYS wider
  // than even ultrawide desktop viewports (2560px+), guaranteeing zero empty gap.
  const { repeatedItems, durationSeconds } = useMemo(() => {
    if (items.length === 0) {
      return { repeatedItems: [], durationSeconds: 28 };
    }
    const singlePassChars = items.reduce(
      (sum, item) => sum + item.description.trim().length + 10,
      0
    );
    const minPassChars = 360;
    const repeats = Math.max(2, Math.ceil(minPassChars / Math.max(singlePassChars, 1)));
    const repeated = Array.from({ length: repeats }, () => items).flat();
    const totalTrackChars = singlePassChars * repeats;
    // Scale duration inversely with admin-configured speed multiplier (1.0 = normal)
    const baseSeconds = totalTrackChars * 0.11;
    const duration = Math.max(
      8,
      Math.min(140, Number((baseSeconds / Math.max(speed, 0.4)).toFixed(1)))
    );
    return { repeatedItems: repeated, durationSeconds: duration };
  }, [items, speed]);

  if (
    pathname?.startsWith("/admin") ||
    isSettingsLoading ||
    !isEnabled ||
    isLoading ||
    repeatedItems.length === 0
  ) {
    return null;
  }

  const badgeLabel = NEWS_LABELS[normalizedLang] || NEWS_LABELS.en;

  const renderTrackItems = (keyPrefix: string) =>
    repeatedItems.map((item, idx) => (
      <span
        key={`${keyPrefix}-${item.id}-${idx}`}
        className="inline-flex items-center gap-4 sm:gap-6 shrink-0 pr-6 sm:pr-8"
      >
        <span className="text-xs sm:text-[13px] font-medium text-white/95 tracking-[0.01em] whitespace-nowrap">
          {item.description.trim()}
        </span>
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#D48C28] shrink-0"
        />
      </span>
    ));

  return (
    <div
      role="region"
      aria-label={badgeLabel}
      className="group relative z-40 w-full bg-[#083952] text-white border-b border-[#D48C28]/40 shadow-sm font-poppins overflow-hidden select-none"
    >
      <div className="flex h-9 sm:h-10 items-center">
        {/* Fixed Left News Pill Badge */}
        <div className="relative z-20 flex h-full shrink-0 items-center gap-1.5 bg-[#D48C28] px-3 sm:px-4 text-[#083952] font-bold text-[11px] sm:text-xs uppercase tracking-wider shadow-sm">
          <FiVolume2 className="h-3.5 w-3.5 shrink-0" />
          <span>{badgeLabel}</span>
        </div>

        {/* Scrolling Marquee Track with Subtle Edge Fades */}
        <div className="relative flex-1 h-full overflow-hidden flex items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-6 sm:w-10 bg-gradient-to-r from-[#083952] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-6 sm:w-10 bg-gradient-to-l from-[#083952] to-transparent"
          />

          <div
            className="news-marquee-track flex w-max items-center will-change-transform"
            style={{
              animationDuration: `${durationSeconds}s`,
            }}
          >
            <div className="flex shrink-0 items-center">
              {renderTrackItems("a")}
            </div>
            <div className="flex shrink-0 items-center" aria-hidden="true">
              {renderTrackItems("b")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsTickerBar;
