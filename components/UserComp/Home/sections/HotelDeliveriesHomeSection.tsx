"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useMotionValue } from "framer-motion";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import {
  useClientProductCategoriesQuery,
  useClientProductSubcategoriesQuery,
} from "@/features/productCategories/useClientProductCategories";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";
import { useMobileCarouselPeek } from "@/features/shared/useMobileCarouselPeek";
import { GoldenCtaButton } from "@/components/UserComp/Shared/GoldenCtaButton";

interface HotelDeliveriesHomeSectionProps {
  locale?: string;
}

interface HomeDeliveryCategoryCard {
  id: number;
  name: string;
  imageUrl: string;
  itemCount: number;
  href: string;
}

export function HotelDeliveriesHomeSection({
  locale = "en",
}: HotelDeliveriesHomeSectionProps) {
  const dict = useClientDictionary();
  const t = dict.hotelDeliveriesPage;
  const serviceLabel = dict.services.items.hotelDeliveries.title;

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const suppressClickRef = useRef(false);
  const pointerStartXRef = useRef<number | null>(null);
  const x = useMotionValue(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const [cardStep, setCardStep] = useState(280);

  const { data: categories = [], isLoading: isCategoriesLoading } =
    useClientProductCategoriesQuery(locale);
  const { data: subcategories = [], isLoading: isSubcategoriesLoading } =
    useClientProductSubcategoriesQuery(undefined, locale);

  const isLoading = isCategoriesLoading || isSubcategoriesLoading;

  const cards = useMemo<HomeDeliveryCategoryCard[]>(() => {
    const subsByCategory = new Map<number, typeof subcategories>();
    for (const sub of subcategories) {
      const list = subsByCategory.get(sub.categoryId) ?? [];
      list.push(sub);
      subsByCategory.set(sub.categoryId, list);
    }

    const sortedCategories = [...categories].sort(
      (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0) || a.id - b.id
    );

    const resolved: HomeDeliveryCategoryCard[] = [];

    for (const cat of sortedCategories) {
      const catSubs = [...(subsByCategory.get(cat.id) ?? [])].sort(
        (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0) || a.id - b.id
      );

      const firstSubWithImage = catSubs.find((s) => Boolean(s.imageUrl?.trim()));
      const rawImage = cat.imageUrl?.trim() || firstSubWithImage?.imageUrl?.trim() || "";
      const imageUrl = getBackendImageUrl(rawImage);

      if (!imageUrl || (cat.noOfItems ?? 0) <= 0) continue;

      const targetSubId = firstSubWithImage?.id ?? catSubs[0]?.id;
      const href = targetSubId
        ? `/${locale}/hotel-deliveries?subcategoryId=${targetSubId}`
        : `/${locale}/hotel-deliveries`;

      resolved.push({
        id: cat.id,
        name: cat.name,
        imageUrl,
        itemCount: cat.noOfItems ?? 0,
        href,
      });
    }

    return resolved;
  }, [categories, subcategories, locale]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const firstCard = track.firstElementChild as HTMLElement | null;
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 16;
      if (firstCard) {
        setCardStep(firstCard.offsetWidth + gap);
      }
      const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxScroll(nextMax);
      const clamped = Math.max(-nextMax, Math.min(0, x.get()));
      if (clamped !== x.get()) x.set(clamped);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    measure();

    return () => ro.disconnect();
  }, [cards.length, isLoading, x]);

  useMobileCarouselPeek({
    containerRef: viewportRef,
    x,
    maxOffset: maxScroll,
  });

  if (!isLoading && cards.length === 0) {
    return null;
  }

  const handleScroll = (direction: "left" | "right") => {
    if (maxScroll <= 0) return;
    const viewportWidth = viewportRef.current?.clientWidth ?? cardStep * 2;
    const step = Math.max(cardStep, viewportWidth * 0.72);
    const target =
      direction === "left"
        ? Math.min(0, x.get() + step)
        : Math.max(-maxScroll, x.get() - step);

    animate(x, target, {
      type: "spring",
      stiffness: 220,
      damping: 26,
      mass: 0.85,
    });
  };

  const clearPendingDrag = () => {
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 300);
  };

  const titleText = t.hero.title || serviceLabel;
  const titleWords = titleText.trim().split(/\s+/);
  const titlePrefix =
    titleWords.length > 1 ? titleWords.slice(0, -1).join(" ") : titleText;
  const titleAccent =
    titleWords.length > 1 ? titleWords[titleWords.length - 1] : "";

  return (
    <section
      id="hotel-deliveries"
      className="relative w-full bg-[#FFF9F0] py-14 sm:py-16 lg:py-20 font-poppins overflow-hidden"
      aria-label={serviceLabel}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-16">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <h2 className="font-poppins font-semibold text-[26px] sm:text-[34px] lg:text-[42px] xl:text-[46px] leading-tight">
            <span className="text-[#003D5B]">{titlePrefix}</span>
            {titleAccent && (
              <>
                {" "}
                <span className="text-[#D48C28]">{titleAccent}</span>
              </>
            )}
          </h2>
          {t.hero.tagline && (
            <p className="mt-2 text-xs sm:text-sm lg:text-base text-[#646464] max-w-2xl mx-auto">
              {t.hero.tagline}
            </p>
          )}
        </motion.div>

        {/* Carousel Area */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/4.2] w-full rounded-2xl bg-[#0E4A68]/10 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="relative px-0 sm:px-12 lg:px-14">
            {/* Prev Arrow (Desktop only) */}
            <button
              type="button"
              onClick={() => handleScroll("left")}
              aria-label="Previous categories"
              className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full border border-[#0E4A68]/25 bg-white text-[#0E4A68] shadow-md transition hover:border-[#0E4A68] hover:bg-[#0E4A68] hover:text-white active:scale-95 cursor-pointer"
            >
              <FiChevronLeft className="h-4 w-4 lg:h-5 lg:w-5" />
            </button>

            {/* Draggable Framer Motion Viewport */}
            <div
              ref={viewportRef}
              role="region"
              aria-label="Hotel delivery categories carousel"
              onWheel={(e) => {
                if (maxScroll <= 0 || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
                e.preventDefault();
                const next = Math.max(-maxScroll, Math.min(0, x.get() - e.deltaX * 1.4));
                x.set(next);
              }}
              onPointerDownCapture={(e) => {
                pointerStartXRef.current = e.clientX;
                suppressClickRef.current = false;
              }}
              onPointerMoveCapture={(e) => {
                const startX = pointerStartXRef.current;
                if (startX !== null && Math.abs(e.clientX - startX) > 6) {
                  suppressClickRef.current = true;
                }
              }}
              onPointerUpCapture={() => {
                pointerStartXRef.current = null;
                if (suppressClickRef.current) clearPendingDrag();
              }}
              onPointerCancelCapture={() => {
                pointerStartXRef.current = null;
                if (suppressClickRef.current) clearPendingDrag();
              }}
              onClickCapture={(e) => {
                if (!suppressClickRef.current) return;
                e.preventDefault();
                e.stopPropagation();
                suppressClickRef.current = false;
              }}
              className="overflow-x-clip py-2 select-none"
            >
              <motion.div
                ref={trackRef}
                drag={maxScroll > 0 ? "x" : false}
                dragConstraints={{ left: -maxScroll, right: 0 }}
                dragElastic={0.1}
                dragMomentum
                dragTransition={{
                  power: 0.35,
                  timeConstant: 420,
                  bounceStiffness: 320,
                  bounceDamping: 32,
                }}
                style={{ x, touchAction: "pan-y" }}
                className="flex gap-4 sm:gap-5 cursor-grab active:cursor-grabbing will-change-transform"
              >
                {cards.map((card) => (
                  <div
                    key={card.id}
                    className="shrink-0 w-[72%] sm:w-[calc((100%-1.25rem)/2)] md:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-3.75rem)/4)]"
                  >
                    <Link
                      href={card.href}
                      draggable={false}
                      className="group relative block aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[#083952]/10 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <Image
                        src={card.imageUrl}
                        alt={card.name}
                        fill
                        sizes="(max-width: 640px) 72vw, (max-width: 1024px) 45vw, 24vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none"
                      />

                      {/* Subtle Gradient Overlay for Text Contrast */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#062A3D]/85 via-[#062A3D]/25 to-transparent" />

                      {/* Item Count Pill */}
                      <div className="absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-[#0E4A68] shadow-xs">
                        {card.itemCount} items
                      </div>

                      {/* Category Title */}
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                        <h3 className="text-sm sm:text-base font-bold text-white leading-snug line-clamp-2 drop-shadow-xs">
                          {card.name}
                        </h3>
                        <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#F4DAB6] group-hover:translate-x-0.5 transition-transform">
                          <span>{dict.privateExcursions?.explore || "Explore"}</span>
                          <FiArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Next Arrow (Desktop only) */}
            <button
              type="button"
              onClick={() => handleScroll("right")}
              aria-label="Next categories"
              className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full border border-[#0E4A68]/25 bg-white text-[#0E4A68] shadow-md transition hover:border-[#0E4A68] hover:bg-[#0E4A68] hover:text-white active:scale-95 cursor-pointer"
            >
              <FiChevronRight className="h-4 w-4 lg:h-5 lg:w-5" />
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-8 sm:mt-12 text-center">
          <GoldenCtaButton
            href={`/${locale}/hotel-deliveries`}
            label={t.hero.exploreAll || "Explore All Products"}
          />
        </div>
      </div>
    </section>
  );
}

export default HotelDeliveriesHomeSection;
