"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiChevronDown, FiLoader } from "react-icons/fi";
import { motion } from "framer-motion";
import { HotelDeliveriesCard, type HotelProduct } from "./HotelDeliveriesCard";
import { useClientProductsInfiniteQuery } from "@/features/products/useClientProducts";
import { useCart } from "@/features/cart/useCart";
import type { ProductListItem } from "@/models/product";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

const PAGE_SIZE = 12;

type SortKey = "popular" | "priceAsc" | "priceDesc" | "newest";
const SORT_KEYS: SortKey[] = ["popular", "priceAsc", "priceDesc", "newest"];
const PRODUCTS_ANCHOR_ID = "hotel-deliveries-products";

function scrollToProducts() {
  if (typeof window === "undefined") return;
  const el = document.getElementById(PRODUCTS_ANCHOR_ID);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

interface HotelDeliveriesProductsProps {
  locale?: string;
  activeSubcategoryId?: number | null;
  onToggleFilter?: () => void;
}

export function HotelDeliveriesProducts({
  locale = "en",
  activeSubcategoryId = null,
  onToggleFilter,
}: HotelDeliveriesProductsProps) {
  const dict = useClientDictionary();
  const t = dict.hotelDeliveriesPage.products;
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const { addItem } = useCart();

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [sortKey, setSortKey] = useState<SortKey>("popular");
  const [isSortOpen, setIsSortOpen] = useState(false);

  const sortRef = useRef<HTMLDivElement>(null);
  const didMountRef = useRef(true);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    if (didMountRef.current) {
      didMountRef.current = false;
      return;
    }
    const el = document.getElementById(PRODUCTS_ANCHOR_ID);
    if (el && el.getBoundingClientRect().top < 0) scrollToProducts();
  }, [activeSubcategoryId, sortKey]);

  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useClientProductsInfiniteQuery({
    search: debouncedSearch.trim() || undefined,
    subCategoryId:
      activeSubcategoryId && activeSubcategoryId > 0
        ? activeSubcategoryId
        : undefined,
    sortBy: sortKey === "popular" ? undefined : sortKey,
    language: locale,
    pageSize: PAGE_SIZE,
  });

  const products = useMemo(() => {
    const seen = new Set<number>();
    const list: ProductListItem[] = [];
    for (const page of data?.pages ?? []) {
      for (const item of page?.items ?? []) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          list.push(item);
        }
      }
    }
    return list;
  }, [data?.pages]);

  const totalCount = data?.pages?.[0]?.totalCount ?? products.length;

  const sortedProducts = useMemo(() => {
    const list = [...products];
    if (sortKey === "priceAsc") {
      return list.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    }
    if (sortKey === "priceDesc") {
      return list.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    }
    if (sortKey === "newest") {
      return list.sort((a, b) => Number(b.id || 0) - Number(a.id || 0));
    }
    return list;
  }, [products, sortKey]);

  const showingRangeText = t.showingRange
    .replace("{from}", "1")
    .replace("{to}", String(sortedProducts.length))
    .replace("{total}", String(totalCount));

  const handleAddToCart = (item: HotelProduct | ProductListItem) => {
    const isListItem = "subCategoryId" in item;
    const p = item as ProductListItem;
    let price = 0;
    let unitName = "";
    let image = "";

    if (isListItem) {
      price = Number(p.price || 0);
      unitName = p.priceFor || "";
      if (p.images && p.images.length > 0) {
        const heroImg = p.images
          .slice()
          .sort((a, b) => a.displayOrder - b.displayOrder)[0];
        image =
          getBackendImageUrl(heroImg?.imageUrl) || heroImg?.imageUrl || "";
      }
    } else {
      price =
        parseFloat(
          String((item as HotelProduct).price || "0").replace(/[^0-9.]/g, "")
        ) || 0;
      const raw = (item as HotelProduct).image || "";
      image = getBackendImageUrl(raw) || raw;
    }

    addItem(
      {
        productId: Number(item.id),
        title: item.title || dict.hotelDeliveriesPage.details.productFallback,
        price,
        unitName,
        image,
        subCategoryId: isListItem ? p.subCategoryId : undefined,
      },
      1
    );
  };

  return (
    <div
      id={PRODUCTS_ANCHOR_ID}
      className="flex-1 flex flex-col scroll-mt-24 font-poppins select-none w-full"
    >
      {/* Top Control Bar */}
      <div className="flex items-center justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
        <div className="flex items-center gap-2 sm:gap-3 order-1 lg:order-2">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-[110px] xs:w-[130px] sm:w-[220px] md:w-[260px] pl-1 sm:pl-3.5 pr-6 sm:pr-9 py-1 sm:py-1.5 text-[11px] sm:text-[13px] tracking-wide placeholder:text-[#888888] placeholder:tracking-wider outline-none text-[#555555] bg-transparent border-b border-[#CCCCCC] sm:border sm:border-[rgba(0,0,0,0.3)] rounded-none sm:rounded-[5px] focus:border-[#0E4A68]"
            />
            <span className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#888888]">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="sm:w-[15px] sm:h-[15px]"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleFilter}
            aria-label={t.ariaFilter}
            className="flex lg:hidden items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-[#0E4A68] text-white text-[11px] sm:text-[12px] font-semibold rounded-[4px] sm:rounded-[5px] hover:bg-[#0A3850] active:scale-95 transition-all cursor-pointer shadow-sm shrink-0"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
              <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V20a1 1 0 01-1.447.894l-4-2A1 1 0 018 18v-4.586a1 1 0 00-.293-.707L1.293 6.293A1 1 0 011 5.586V4z" />
            </svg>
            <span>{t.filter}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 relative order-2 lg:order-1 shrink-0">
          <span className="text-[12px] sm:text-[14px] text-[#555555] font-normal shrink-0">
            {t.sortBy}
          </span>

          <div ref={sortRef} className="relative">
            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="flex items-center justify-center sm:justify-between gap-1.5 sm:gap-3 px-2 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-[14px] text-[#555555] cursor-pointer min-w-[70px] sm:min-w-[140px] bg-white border border-[#888888] sm:border-[0.5px] rounded-[4px] sm:rounded-[5px] hover:border-[#0E4A68] transition-colors"
            >
              <span>{t.sortOptions[sortKey]}</span>
              <FiChevronDown
                size={14}
                className={`text-[#888888] transition-transform duration-200 ${
                  isSortOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {isSortOpen && (
              <div className="absolute right-0 sm:left-0 top-full mt-1 w-36 sm:w-44 bg-white border border-[#888888]/40 rounded-[5px] shadow-lg z-30 py-1">
                {SORT_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSortKey(key);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-[12px] sm:text-[13px] transition-colors cursor-pointer ${
                      sortKey === key
                        ? "bg-[#FFF9F0] text-[#0E4A68] font-semibold"
                        : "text-[#555555] hover:bg-[#FFF9F0] hover:text-[#0E4A68]"
                    }`}
                  >
                    {t.sortOptions[key]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Results Status Row */}
      <div
        aria-live="polite"
        className="h-5 mb-4 flex items-center justify-between gap-3 text-[11px] sm:text-[12px] text-[#64748B]"
      >
        <span className="min-w-0 truncate">
          {totalCount > 0 ? showingRangeText : "\u00A0"}
        </span>
      </div>

      {/* Content Area */}
      <div className="flex-1 min-h-[52vh] lg:min-h-[58vh]">
        {isLoading && (
          <div className="grid grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-3 sm:gap-5 md:gap-6 lg:gap-7 xl:gap-8">
            {Array.from({ length: PAGE_SIZE }).map((_, i) => (
              <div key={`prod-skel-${i}`} className="flex flex-col gap-2">
                <div className="aspect-square w-full rounded-[5px] bg-[#0E4A68]/10 animate-pulse" />
                <div className="h-4 w-3/4 rounded bg-[#0E4A68]/10 animate-pulse mt-1" />
                <div className="h-4 w-1/2 rounded bg-[#0E4A68]/10 animate-pulse" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && sortedProducts.length === 0 && (
          <div className="rounded-xl border border-dashed border-[#CBD5E1] p-12 text-center mt-6 bg-white/50">
            <p className="text-sm font-semibold text-[#0E4A68] mb-1">
              {t.emptyTitle}
            </p>
            <p className="text-xs text-[#64748B]">
              {debouncedSearch
                ? t.emptySearch.replace("{term}", debouncedSearch)
                : t.emptyCategory}
            </p>
          </div>
        )}

        {!isLoading && sortedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-3 sm:gap-5 md:gap-6 lg:gap-7 xl:gap-8"
          >
            {sortedProducts.map((prod) => (
              <div key={`prod-${prod.id}`} className="h-full">
                <HotelDeliveriesCard
                  product={prod}
                  locale={locale}
                  onAddToCart={handleAddToCart}
                />
              </div>
            ))}
          </motion.div>
        )}

        {/* Show More Button & Loading Indicator */}
        <div className="mt-8 mb-6 flex min-h-[48px] items-center justify-center">
          {isFetchingNextPage ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0E4A6820] bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0E4A68] shadow-2xs">
              <FiLoader className="h-4 w-4 animate-spin text-[#D48C28]" />
              <span>{t.loadingProducts}</span>
            </div>
          ) : hasNextPage ? (
            <button
              type="button"
              onClick={() => void fetchNextPage()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0E4A6840] bg-white px-7 py-2.5 text-sm font-semibold text-[#0E4A68] shadow-2xs transition-all hover:border-[#0E4A68] hover:bg-[#0E4A68] hover:text-white active:scale-[0.98] cursor-pointer"
            >
              <span>
                {locale === "fr"
                  ? "Afficher plus"
                  : locale === "de"
                  ? "Mehr anzeigen"
                  : locale === "ru"
                  ? "Показать ещё"
                  : "Show More"}
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default HotelDeliveriesProducts;
