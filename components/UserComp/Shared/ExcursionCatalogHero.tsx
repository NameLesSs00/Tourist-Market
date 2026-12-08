"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ContentHeading } from "@/components/UserComp/Shared/ContentHeading";
import { usePublicGenericImagesByType } from "@/features/genericImages/usePublicGenericImages";
import { usePublicPageContent } from "@/features/siteSettings/usePublicSiteSetting";
import type { ImageType } from "@/models/genericImage";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";

interface ExcursionCatalogHeroProps {
  locale?: string;
  imageType: ImageType;
  settingKey: string;
  fallbackImage: string;
  fallbackTagline: string;
  fallbackTitle: string;
  fallbackDescription: string;
  imageAlt: string;
}

export function ExcursionCatalogHero({
  locale = "en",
  imageType,
  settingKey,
  fallbackImage,
  fallbackTagline,
  fallbackTitle,
  fallbackDescription,
  imageAlt,
}: ExcursionCatalogHeroProps) {
  const { data: remoteImages = [], isLoading: isImagesLoading } =
    usePublicGenericImagesByType(imageType);
  const { tagline, title, description } = usePublicPageContent(
    settingKey,
    locale,
    {
      tagline: fallbackTagline,
      title: fallbackTitle,
      description: fallbackDescription,
    }
  );

  const remoteUrl = getBackendImageUrl(remoteImages[0]?.url);
  const heroSrc = remoteUrl || (!isImagesLoading ? fallbackImage : null);

  return (
    <section className="relative w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] bg-[#062A3D] flex items-center justify-center overflow-hidden font-poppins select-none">
      {/* Full-width edge-to-edge background photo */}
      {heroSrc && (
        <Image
          src={heroSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      )}

      {/* Contrast gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#062A3D]/85 via-[#083952]/55 to-[#083952]/35 z-10" />

      {/* Centered editorial copy */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center"
      >
        {tagline && (
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#F4DAB6] drop-shadow-xs">
            {tagline}
          </p>
        )}

        <ContentHeading className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
          {title}
        </ContentHeading>

        {description && (
          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base lg:text-lg font-normal leading-relaxed text-white/90">
            {description}
          </p>
        )}
      </motion.div>
    </section>
  );
}

export default ExcursionCatalogHero;
