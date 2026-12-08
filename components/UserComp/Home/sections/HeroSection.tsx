"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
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
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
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
        <div className="flex flex-col items-start justify-center">
          <HeroContent
            dict={dict}
            currentLocale={locale}
            tagline={tagline}
            headline={title}
            description={description}
            variant="dark"
          />

          {/* Mobile Stacked Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
            className="mt-7 w-full max-w-[340px] flex lg:hidden flex-col gap-3.5 z-20"
          >
            <Link
              href={`/${locale}/services/tourist`}
              className="flex items-center justify-center gap-3 w-full rounded-[14px] bg-[#D48C28] py-3.5 px-6 font-['Poppins'] text-[18px] font-medium leading-none text-white shadow-md active:scale-95 transition-all"
            >
              <Image
                src="/homepage/hero/campas.svg"
                alt="Explore"
                width={22}
                height={22}
                className="h-5 w-5 object-contain"
              />
              <span>{hero.buttons.exploreServices}</span>
            </Link>

            <Link
              href={`/${locale}/hotel-deliveries`}
              className="flex items-center justify-center gap-3 w-full rounded-[14px] bg-[#0E4A68] py-3.5 px-6 font-['Poppins'] text-[18px] font-medium leading-none text-white shadow-md active:scale-95 transition-all"
            >
              <Image
                src="/homepage/hero/cart.svg"
                alt="Cart"
                width={22}
                height={22}
                className="h-5 w-5 object-contain"
              />
              <span>{hero.buttons.hotelDeliveries}</span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* 3. Slideshow Controls (positioned cleanly above the overlapping filter card) */}
      {slides.length > 1 && (
        <div className="absolute bottom-16 sm:bottom-20 lg:bottom-24 inset-x-0 z-20 flex items-center justify-between px-6 sm:px-10 lg:px-12 xl:px-16 max-w-[1440px] mx-auto pointer-events-none">
          {/* Dots */}
          <div className="flex items-center gap-2 pointer-events-auto rounded-full bg-black/35 backdrop-blur-md px-3 py-1.5">
            {slides.map((_, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-7 bg-[#D48C28]"
                      : "w-2 bg-white/60 hover:bg-white"
                  }`}
                />
              );
            })}
          </div>

          {/* Prev / Next Arrows */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#083952] shadow-md backdrop-blur-sm transition hover:bg-[#083952] hover:text-white active:scale-95 cursor-pointer"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#083952] shadow-md backdrop-blur-sm transition hover:bg-[#083952] hover:text-white active:scale-95 cursor-pointer"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default HeroSection;
