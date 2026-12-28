"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { usePublicGenericImagesByType } from "@/features/genericImages/usePublicGenericImages";
import { usePublicPageContent } from "@/features/siteSettings/usePublicSiteSetting";
import { ImageType } from "@/models/genericImage";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";
import { HeroContent } from "../components/HeroContent";
import { HeroSlideshowBackground } from "../components/HeroSlideshowBackground";

interface HeroSectionProps {
  locale?: string;
}

const AUTOPLAY_INTERVAL_MS = 5500;

export function HeroSection({ locale = "en" }: HeroSectionProps) {
  const dict = useClientDictionary();
  const { hero } = dict;

  const { data: remoteSlides = [], isLoading: isImagesLoading } =
    usePublicGenericImagesByType(ImageType.Hero);
  const { tagline, title, description } = usePublicPageContent(
    "page_content_hero",
    locale,
    {
      tagline: hero.tagline,
      title: hero.headline,
      description: hero.description,
    }
  );

  const slides = useMemo(() => {
    const urls = remoteSlides
      .map((item) => getBackendImageUrl(item.url))
      .filter((u): u is string => Boolean(u));
    if (urls.length > 0) return urls;
    return isImagesLoading ? [] : ["/homepage/hero/homeHeroBg.webp"];
  }, [remoteSlides, isImagesLoading]);

  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section
      className="relative w-full overflow-hidden min-h-[78vh] lg:min-h-[86vh] lg:max-h-[920px] flex items-center justify-center -mt-20 pt-28 pb-24 sm:pb-28 lg:pt-32 lg:pb-32"
    >
      {/* 1. Full-Bleed Slideshow Background */}
      <HeroSlideshowBackground
        slides={slides}
        activeIndex={safeIndex}
        alt={hero.alt?.background ?? "Egypt Destinations"}
      />

      {/* 2. Main Content Container */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16">
        <div className="flex flex-col items-center lg:items-start justify-center">
          <HeroContent
            dict={dict}
            currentLocale={locale}
            tagline={tagline}
            headline={title}
            description={description}
            variant="dark"
          />

          {/* Mobile Stacked Action Buttons (swapped order: Hotel Deliveries first) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
            className="mt-6 w-full max-w-[300px] flex lg:hidden flex-col gap-3 z-20"
          >
            <Link
              href={`/${locale}/hotel-deliveries`}
              className="flex items-center justify-center gap-2.5 w-full rounded-[14px] bg-[#0E4A68] py-3 px-5 font-['Poppins'] text-[16px] font-medium leading-none text-white shadow-md active:scale-95 transition-all"
            >
              <Image
                src="/homepage/hero/cart.svg"
                alt="Cart"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
              <span>{hero.buttons.hotelDeliveries}</span>
            </Link>

            <Link
              href={`/${locale}/services/tourist`}
              className="flex items-center justify-center gap-2.5 w-full rounded-[14px] bg-[#D48C28] py-3 px-5 font-['Poppins'] text-[16px] font-medium leading-none text-white shadow-md active:scale-95 transition-all"
            >
              <Image
                src="/homepage/hero/campas.svg"
                alt="Explore"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
              <span>{hero.buttons.exploreServices}</span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* 3. Read-only Slide Indicator */}
      {slides.length > 1 && (
        <div
          aria-label={`Slide ${safeIndex + 1} of ${slides.length}`}
          className="absolute bottom-16 sm:bottom-20 lg:bottom-24 inset-x-0 z-20 flex items-center justify-center lg:justify-start px-6 sm:px-10 lg:px-12 xl:px-16 max-w-[1440px] mx-auto pointer-events-none"
        >
          <div className="flex items-center gap-2 rounded-full bg-black/35 backdrop-blur-md px-3 py-1.5">
            {slides.map((_, idx) => {
              const isActive = idx === safeIndex;
              return (
                <span
                  key={idx}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive ? "w-7 bg-[#D48C28]" : "w-2 bg-white/60"
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

export default HeroSection;
