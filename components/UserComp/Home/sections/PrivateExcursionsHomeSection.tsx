"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { PrivateExcursionsCarousel } from "@/components/UserComp/Home/components/PrivateExcursionsCarousel";
import { GoldenCtaButton } from "@/components/UserComp/Shared/GoldenCtaButton";
import { useClientPrivateExcursionsQuery } from "@/features/privateExcursions/useClientPrivateExcursions";
import { useExcursionCategoriesQuery } from "@/features/groupExcursions/useClientGroupExcursions";
import { mapBackendPrivateExcursionToCard } from "@/components/UserComp/PrivateExcursions/utils/privateExcursionAdapter";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface PrivateExcursionsHomeSectionProps {
  locale?: string;
}

export function PrivateExcursionsHomeSection({
  locale = "en",
}: PrivateExcursionsHomeSectionProps) {
  const dict = useClientDictionary();
  const t = dict.privateExcursions;
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const { data: categories = [] } = useExcursionCategoriesQuery(locale, true);

  const { data, isLoading, isError, refetch } = useClientPrivateExcursionsQuery(
    {
      page: 1,
      pageSize: 9,
      categoryId: selectedCategoryId || undefined,
    },
    locale
  );

  const excursions = useMemo(
    () =>
      data?.items?.map((item) =>
        mapBackendPrivateExcursionToCard(
          item,
          categories,
          t.grid.defaultBadge || "Private Tour"
        )
      ) ?? [],
    [data, categories, t.grid.defaultBadge]
  );

  if (!isLoading && !isError && !selectedCategoryId && excursions.length === 0) {
    return null;
  }

  const viewAllHref = selectedCategoryId
    ? `/${locale}/private-excursions?category=${selectedCategoryId}`
    : `/${locale}/private-excursions`;

  return (
    <section
      id="private-excursions"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#FFEFDA] py-14 sm:py-24 lg:py-28"
      aria-label="Private Excursions"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-7 text-center sm:mb-10"
        >
          {t.vipBanner?.badge && (
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#D48C28]/35 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#B9741A] shadow-2xs">
              <FiStar className="h-3.5 w-3.5 fill-[#D48C28] text-[#D48C28]" />
              <span>{t.vipBanner.badge}</span>
            </div>
          )}

          <h2
            className="font-poppins font-semibold text-[32px] sm:text-[36px] lg:text-[40px] text-center tracking-normal align-middle"
            style={{ lineHeight: "42px" }}
          >
            <span className="text-[#003D5B]">{t.titlePrefix}</span>{" "}
            <span className="text-[#D48C28]">{t.titleAccent}</span>
          </h2>
          <p className="font-poppins text-sm sm:text-base text-[#646464] mt-2 font-normal">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Interactive Category Filter Pills */}
        {categories.length > 0 && (
          <div className="mb-8 sm:mb-10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => setSelectedCategoryId("")}
              className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedCategoryId === ""
                  ? "bg-[#0E4A68] text-white shadow-sm"
                  : "bg-white/90 text-[#083952] border border-[#0E4A68]/15 hover:border-[#0E4A68]/40 hover:bg-white"
              }`}
            >
              {t.filter.allCategories}
            </button>
            {categories.map((cat) => {
              const isSelected = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#0E4A68] text-white shadow-sm"
                      : "bg-white/90 text-[#083952] border border-[#0E4A68]/15 hover:border-[#0E4A68]/40 hover:bg-white"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex gap-4 overflow-hidden sm:gap-5">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-full shrink-0 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <div className="bg-white rounded-[12px] border-[0.5px] border-[#888888]/40 overflow-hidden flex flex-col justify-between h-full min-h-[440px] animate-pulse">
                  <div className="w-full h-[220px] sm:h-[240px] bg-slate-200" />
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="h-4 bg-slate-200 rounded w-1/3" />
                        <div className="h-4 bg-slate-200 rounded w-1/4" />
                      </div>
                      <div className="h-5 bg-slate-200 rounded w-3/4" />
                      <div className="h-3.5 bg-slate-200 rounded w-full" />
                      <div className="h-3.5 bg-slate-200 rounded w-5/6" />
                    </div>
                    <div className="h-11 bg-slate-200 rounded-[12px] w-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!isLoading && isError && (
          <div className="w-full max-w-xl mx-auto my-6 p-8 sm:p-10 text-center bg-white rounded-[18px] border border-[#0E4A68]/15 shadow-sm">
            <h3 className="font-poppins text-xl sm:text-2xl font-semibold text-[#0E4A68]">
              {t.grid.errorTitle}
            </h3>
            <p className="font-poppins text-sm sm:text-base text-[#646464] mt-2 mb-6 max-w-md mx-auto">
              {t.grid.errorDesc}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="inline-flex items-center justify-center bg-[#DE7423] hover:bg-[#c46116] active:scale-95 text-white font-poppins font-semibold text-sm sm:text-base py-2.5 px-8 rounded-[12px] shadow-sm transition-all duration-200 cursor-pointer"
            >
              {t.grid.tryAgain}
            </button>
          </div>
        )}

        {/* Filtered Empty State */}
        {!isLoading && !isError && excursions.length === 0 && selectedCategoryId && (
          <div className="w-full max-w-xl mx-auto my-6 p-8 text-center bg-white rounded-[18px] border border-[#D48C28]/30 shadow-sm">
            <h3 className="font-poppins text-lg sm:text-xl font-semibold text-[#0E4A68]">
              {t.grid.noExcursions}
            </h3>
            <p className="font-poppins text-sm text-[#646464] mt-2 mb-5">
              {t.grid.noExcursionsDesc}
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategoryId("")}
              className="inline-flex items-center justify-center bg-[#0E4A68] hover:bg-[#083952] text-white font-poppins font-semibold text-sm py-2.5 px-6 rounded-[12px] transition cursor-pointer"
            >
              {t.filter.allCategories}
            </button>
          </div>
        )}

        {/* Success State: Live Private Excursions Carousel */}
        {!isLoading && !isError && excursions.length > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <PrivateExcursionsCarousel
                excursions={excursions}
                locale={locale}
                viewAllHref={viewAllHref}
              />
            </motion.div>

            {/* Center CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
              className="mt-8 flex justify-center sm:mt-12"
            >
              <GoldenCtaButton
                href={viewAllHref}
                label={t.vipBanner?.button || t.explore}
              />
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}

export default PrivateExcursionsHomeSection;
