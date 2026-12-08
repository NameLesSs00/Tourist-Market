"use client";

import React from "react";
import type { ProductKeyItem } from "@/models/product";
import {
  useClientDictionary,
  useDestinationTitle,
} from "@/shared/providers/ClientDictionaryContext";
import { ContentHeading } from "@/components/UserComp/Shared/ContentHeading";
import { ShareButton } from "@/components/UserComp/Shared/ShareButton";

interface ProductDetailsDescriptionProps {
  title?: string;
  subtitle?: string;
  keys?: ProductKeyItem[];
  locale?: string;
  copyLinkLabel: string;
  linkCopiedMessage: string;
  linkCopyFailedMessage: string;
}

export function ProductDetailsDescription({
  title,
  subtitle,
  keys = [],
  locale = "en",
  copyLinkLabel,
  linkCopiedMessage,
  linkCopyFailedMessage,
}: ProductDetailsDescriptionProps) {
  const t = useClientDictionary().hotelDeliveriesPage.details;
  // this is the product page's document heading, so it names the place the way the
  // <title> does ("Fruit Basket in Hurghada") instead of a bare catalogue name
  const withPlace = useDestinationTitle();
  const displayTitle = title || t.productFallback;
  const hasKeys = Array.isArray(keys) && keys.length > 0;

  return (
    <div
      className="w-full p-6 sm:p-8 md:p-10 font-poppins select-none shadow-xs"
      style={{
        background: "#FFFFFF",
        border: "0.8px solid #E2E8F0",
        borderRadius: "16px",
      }}
    >
      {/* ─── Main Title & Subtitle ─── */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <ContentHeading
            as="h1"
            className="text-[26px] sm:text-[30px] md:text-[34px] font-bold text-[#0E4A68] tracking-tight"
          >
            {withPlace(displayTitle)}
          </ContentHeading>
          <ShareButton title={withPlace(displayTitle)} />
        </div>

        {subtitle && subtitle !== title && (
          <p className="mt-2.5 text-[16px] sm:text-[17px] text-[#64748B] font-medium leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* ─── Dynamic Sections (Title then Description) ─── */}
      {hasKeys ? (
        <div className="flex flex-col gap-7 sm:gap-9">
          {keys.map((keyItem, index) => {
            const values = keyItem.values || [];
            return (
              <div
                key={`spec-key-${keyItem.id || index}`}
                className="space-y-3"
              >
                {/* Section Title (Key) */}
                <h4 className="text-[20px] sm:text-[22px] md:text-[24px] font-bold text-[#0E4A68] tracking-tight">
                  {keyItem.name}
                </h4>

                {/* Section Description (Values) */}
                <div className="space-y-2.5 text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed text-[#334155]">
                  {values.length > 0 ? (
                    values.map((v, valIdx) => (
                      <p
                        key={`spec-val-${v.id || valIdx}`}
                        className="whitespace-pre-line"
                      >
                        {v.value}
                      </p>
                    ))
                  ) : (
                    <p className="text-[#94A3B8] italic">{t.noDescription}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Fallback when no dynamic keys exist yet */
        <div className="text-[16px] sm:text-[17px] leading-relaxed text-[#475569]">
          <p>{subtitle || t.fallbackDescription}</p>
        </div>
      )}
    </div>
  );
}

export default ProductDetailsDescription;
