"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PrivateExcursion } from "../types";
import { PRIVATE_EXCURSION_FALLBACK_IMAGE } from "../utils/privateExcursionAdapter";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { useCurrencyStore } from "@/features/currencies/currencyStore";

interface PrivateExcursionCardProps {
  excursion: PrivateExcursion;
  locale?: string;
  index?: number;
}

export function PrivateExcursionCard({
  excursion,
  locale = "en",
  index = 0,
}: PrivateExcursionCardProps) {
  const dict = useClientDictionary();
  const t = dict.privateExcursions.grid;
  const formatPrice = useCurrencyStore((s) => s.formatPrice);

  const {
    id,
    slug,
    title,
    shortDescription,
    duration,
    rating,
    category,
    badge,
    imageUrl,
    adultPrice,
    childPrice,
    infantPrice,
    currency,
  } = excursion;

  const targetLink = `/${locale}/private-excursions/${slug || id}`;

  const [imgSrc, setImgSrc] = useState<string>(
    imageUrl || PRIVATE_EXCURSION_FALLBACK_IMAGE
  );

  if (imageUrl && imgSrc !== imageUrl && imgSrc !== PRIVATE_EXCURSION_FALLBACK_IMAGE) {
    setImgSrc(imageUrl);
  }

  const isFallback =
    !imgSrc || imgSrc === PRIVATE_EXCURSION_FALLBACK_IMAGE;

  // Rating stars: lime green #8CC63F matching reference
  const hasRating = rating > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3), ease: "easeOut" }}
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "12px",
        border: "0.5px solid #888888",
        boxShadow: "0px 2px 20px 2px rgba(0, 0, 0, 0.2)",
      }}
      className="group relative w-full flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_8px_30px_rgba(0,0,0,0.25)]"
    >
      {/* 1. Excursion Image Banner with Pill Badge */}
      <div className="relative w-full h-[220px] sm:h-[240px] overflow-hidden bg-slate-100 flex items-center justify-center">
        <Image
          src={imgSrc}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={() => {
            if (imgSrc !== PRIVATE_EXCURSION_FALLBACK_IMAGE) {
              setImgSrc(PRIVATE_EXCURSION_FALLBACK_IMAGE);
            }
          }}
          className={`transition-transform duration-500 group-hover:scale-105 ${
            isFallback ? "object-contain p-6 opacity-60" : "object-cover"
          }`}
        />

        {/* Category Pill Badge */}
        <div className="absolute top-3.5 left-3.5 z-10">
          <span
            className={`inline-block px-3.5 py-1 rounded-[6px] font-poppins text-xs font-semibold shadow-sm ${
              category === "FUN Trips" || excursion.categorySlug?.toLowerCase().includes("fun")
                ? "bg-[#00BCD4] text-white"
                : "bg-black/60 text-white backdrop-blur-sm"
            }`}
          >
            {badge || category}
          </span>
        </div>
      </div>

      {/* 2. Card Content Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        {/* Top Meta: Duration (left) & Rating Stars (right) */}
        <div className="flex items-center justify-between gap-2 font-poppins text-sm text-[#0E4A68]">
          {/* Duration */}
          <div className="flex items-center gap-1.5 font-semibold">
            <svg
              className="w-4 h-4 text-[#0E4A68]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
            </svg>
            <span>{excursion.durationHours ? `${excursion.durationHours} ${t.hours || "hours"}` : duration}</span>
          </div>

          {/* Star Rating */}
          {hasRating ? (
            <div className="flex items-center gap-1">
              <span className="font-bold text-[#0E4A68] text-sm">
                {rating.toFixed(1)}
              </span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFull = rating >= star;
                  const isHalf = !isFull && rating >= star - 0.5;
                  return (
                    <span key={star} className="relative inline-block w-3.5 h-3.5">
                      <svg
                        className="w-full h-full text-[#8CC63F] fill-[#8CC63F]/25"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {(isFull || isHalf) && (
                        <span
                          className="absolute inset-0 overflow-hidden"
                          style={{ width: isHalf ? "50%" : "100%" }}
                        >
                          <svg
                            className="w-full h-full text-[#8CC63F] fill-[#8CC63F]"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          ) : (
            <span className="inline-flex items-center rounded-full bg-[#0E4A68]/5 px-2.5 py-0.5 text-xs font-medium text-[#64748B]">
              {dict.privateExcursions.details.reviews.noReviews}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-poppins text-base sm:text-[17px] font-bold text-[#0E4A68] uppercase line-clamp-1 leading-snug">
          {title}
        </h3>

        {/* Description */}
        <p className="font-poppins text-xs sm:text-sm text-[#0E4A68]/85 leading-relaxed line-clamp-3">
          {shortDescription}
        </p>

        {/* Pricing Row */}
        {(() => {
          const priceItems = [
            adultPrice > 0 ? { label: t.adult || "Adult", value: adultPrice } : null,
            childPrice > 0 ? { label: t.child || "Child", value: childPrice } : null,
            infantPrice > 0 ? { label: t.infant || "Infant", value: infantPrice } : null,
          ].filter(Boolean) as { label: string; value: number }[];

          if (priceItems.length === 0) return null;

          return (
            <div className="pt-2 font-poppins text-xs sm:text-sm font-bold text-[#0E4A68] tracking-tight flex items-center gap-2 flex-wrap">
              {priceItems.map((item, idx) => (
                <React.Fragment key={item.label}>
                  <span>
                    {item.label}: {formatPrice(item.value)}
                  </span>
                  {idx < priceItems.length - 1 && (
                    <span className="text-[#0E4A68]/40 select-none">|</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          );
        })()}

        {/* View Details Action Button */}
        <Link
          href={targetLink}
          style={{
            backgroundColor: "#DE7423",
            border: "0.31px solid #DE7423",
            boxShadow: "0px 2px 20px 2px rgba(0, 0, 0, 0.25)",
            borderRadius: "8px",
          }}
          className="w-full mt-1 py-2.5 px-4 text-white font-poppins text-sm font-semibold tracking-wide text-center transition-all duration-200 hover:brightness-105 active:scale-[0.99] block cursor-pointer"
        >
          {t.viewDetails || "View Details"}
        </Link>
      </div>

      {/* Entire Card Clickable Overlay */}
      <Link
        href={targetLink}
        aria-label={`${t.viewDetails || "View details"} - ${title}`}
        className="absolute inset-0 z-0 opacity-0"
        tabIndex={-1}
      />
    </motion.div>
  );
}

export default PrivateExcursionCard;
