"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ProductListItem } from "@/models/product";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";
import { useFormattedPrice } from "@/features/currencies/useFormattedPrice";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { hotelDeliveryHref } from "@/shared/utils/contentUrl";

export interface HotelProduct {
  id: string | number;
  title: string;
  price: string;
  image: string;
  category?: string;
}

interface HotelDeliveriesCardProps {
  product: ProductListItem | HotelProduct;
  locale?: string;
  onAddToCart?: (product: ProductListItem | HotelProduct) => void;
}

const DEFAULT_PRODUCT_IMAGE = "/GroupExcursions/HeroLogo.webp";

export function HotelDeliveriesCard({
  product,
  locale = "en",
  onAddToCart,
}: HotelDeliveriesCardProps) {
  const dict = useClientDictionary();
  const t = dict.hotelDeliveriesPage.products;
  // Determine if product is ProductListItem or legacy HotelProduct
  const isListItem = "subCategoryId" in product;
  const averageReviewRate = isListItem
    ? Number((product as ProductListItem).averageReviewRate || 0)
    : 0;

  const id = product.id;
  const title = product.title || t.untitledProduct;

  // Base USD price for both list items and legacy products
  const priceValue = isListItem
    ? Number((product as ProductListItem).price || 0)
    : parseFloat(String((product as HotelProduct).price || "0").replace(/[^0-9.]/g, "")) || 0;
  const unit =
    isListItem && (product as ProductListItem).priceFor?.trim()
      ? ` / ${(product as ProductListItem).priceFor.trim()}`
      : "";
  const priceFormatted = `${useFormattedPrice(priceValue)}${unit}`;

  // Determine initial image url with default fallback
  let initialImageUrl: string = DEFAULT_PRODUCT_IMAGE;
  if (isListItem) {
    const p = product as ProductListItem;
    if (p.images && p.images.length > 0) {
      const heroImg = p.images
        .slice()
        .sort((a, b) => a.displayOrder - b.displayOrder)[0];
      if (heroImg?.imageUrl && heroImg.imageUrl.trim()) {
        const resolved = getBackendImageUrl(heroImg.imageUrl.trim());
        if (resolved) {
          initialImageUrl = resolved;
        }
      }
    }
  } else {
    const legacyImg = (product as HotelProduct).image;
    if (legacyImg && legacyImg.trim()) {
      initialImageUrl = legacyImg.trim();
    }
  }

  const [imgSrc, setImgSrc] = useState<string>(initialImageUrl);
  const [prevImageUrl, setPrevImageUrl] = useState<string>(initialImageUrl);

  // Sync state if product changes
  if (prevImageUrl !== initialImageUrl) {
    setPrevImageUrl(initialImageUrl);
    setImgSrc(initialImageUrl);
  }

  const isFallback = !imgSrc || imgSrc === DEFAULT_PRODUCT_IMAGE;
  const productHref = hotelDeliveryHref(locale, id, title);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex flex-col font-poppins select-none group"
    >
      {/* ─── Image Box ─── */}
      <div
        className="relative w-full aspect-square rounded-[5px] overflow-hidden transition-shadow duration-200 group-hover:shadow-md"
        style={{
          border: "0.5px solid #888888",
        }}
      >
        <Link
          href={productHref}
          className="absolute inset-0 transition-transform duration-300 group-hover:scale-105 block"
        >
          <Image
            src={imgSrc || DEFAULT_PRODUCT_IMAGE}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
            className={`transition-opacity duration-300 ${
              isFallback ? "object-contain opacity-70 p-3" : "object-cover"
            }`}
            unoptimized={typeof imgSrc === "string" && imgSrc.startsWith("http")}
            onError={() => {
              if (imgSrc !== DEFAULT_PRODUCT_IMAGE) {
                setImgSrc(DEFAULT_PRODUCT_IMAGE);
              }
            }}
          />
        </Link>
      </div>

      {/* ─── Card Info ─── */}
      <div className="mt-2.5 sm:mt-3 flex flex-col gap-0.5 sm:gap-1">
        {/* Title & View Icon */}
        <div className="flex items-center justify-between gap-1">
          <h3 className="text-[12px] sm:text-[14px] lg:text-[15px] font-semibold text-[#444444] lg:text-[#0E4A68] tracking-wide uppercase truncate">
            <Link
              href={productHref}
              className="hover:underline"
            >
              {title}
            </Link>
          </h3>
          <Link
            href={productHref}
            aria-label={t.ariaViewProduct.replace("{title}", title)}
            className="p-0.5 sm:p-1 text-[#0E4A68] hover:opacity-80 transition-opacity cursor-pointer shrink-0"
          >
            <Image
              src="/Hoteldeliveries/Group.svg"
              alt={t.viewAlt}
              width={18}
              height={13}
              className="object-contain w-4 h-3 sm:w-5 sm:h-3.5"
            />
          </Link>
        </div>

        {/* Average Rating */}
        {averageReviewRate > 0 && (
          <div className="flex items-center gap-1 text-[11px] sm:text-xs">
            <svg
              className="w-3.5 h-3.5 text-[#F5A623] fill-[#F5A623] shrink-0"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-semibold text-[#0E4A68]">
              {averageReviewRate.toFixed(1)}
            </span>
          </div>
        )}

        {/* Price & Cart Icon */}
        <div className="relative z-20 flex items-center justify-between gap-1">
          <Link href={productHref} className="text-[13px] sm:text-[15px] lg:text-[16px] font-bold text-[#0E4A68] hover:underline">
            {priceFormatted}
          </Link>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart?.(product);
            }}
            aria-label={t.ariaAddToCart.replace("{title}", title)}
            className="p-0.5 sm:p-1 text-[#0E4A68] hover:opacity-80 transition-opacity cursor-pointer shrink-0 active:scale-95"
          >
            <Image
              src="/Hoteldeliveries/Vector.svg"
              alt={t.addToCartAlt}
              width={16}
              height={16}
              className="object-contain w-3.5 h-3.5 sm:w-4 sm:h-4"
            />
          </button>
        </div>

        {/* Dual Action Buttons: View Details + Book Now */}
        <div className="relative z-20 mt-2 grid grid-cols-2 gap-1.5 sm:gap-2">
          <Link
            href={productHref}
            className="py-1.5 sm:py-2 px-1.5 sm:px-2 rounded-lg border border-[#0E4A68] bg-white hover:bg-[#0E4A68] text-[#0E4A68] hover:text-white text-[10.5px] sm:text-xs font-semibold text-center whitespace-nowrap transition-colors active:scale-[0.98]"
          >
            {locale === "fr"
              ? "Voir détails"
              : locale === "de"
              ? "Details"
              : locale === "ru"
              ? "Подробнее"
              : "View Details"}
          </Link>
          <Link
            href={`${productHref}#booking-section`}
            className="py-1.5 sm:py-2 px-1.5 sm:px-2 rounded-lg bg-[#D48C28] hover:bg-[#B9741A] text-white text-[10.5px] sm:text-xs font-semibold text-center whitespace-nowrap shadow-2xs transition-colors active:scale-[0.98]"
          >
            {locale === "fr"
              ? "Réserver"
              : locale === "de"
              ? "Jetzt buchen"
              : locale === "ru"
              ? "Заказать"
              : "Book Now"}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default HotelDeliveriesCard;
