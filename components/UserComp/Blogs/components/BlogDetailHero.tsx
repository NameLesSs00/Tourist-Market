"use client";

import React from "react";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { BlogCoverImage } from "./BlogCoverImage";
import { ShareButton } from "@/components/UserComp/Shared/ShareButton";

interface BlogDetailHeroProps {
  imageUrl?: string | null;
  title: string;
  locale?: string;
}

export function BlogDetailHero({ imageUrl, title }: BlogDetailHeroProps) {
  const dict = useClientDictionary();
  const t = dict.blogs.detail;

  return (
    <section className="w-full">
      {/* 1. Large Rounded Hero Image Banner */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/7.5] min-h-[220px] sm:min-h-[360px] lg:min-h-[460px] max-h-[580px] rounded-[20px] sm:rounded-[28px] lg:rounded-[36px] overflow-hidden shadow-sm bg-[#0A3951]/10">
        {/* Share Button Overlay */}
        <div
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20"
          onClick={(e) => e.stopPropagation()}
        >
          <ShareButton title={title} />
        </div>

        <BlogCoverImage
          key={imageUrl ?? "no-image"}
          imageUrl={imageUrl}
          alt={title || t.coverAlt}
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 95vw, 1440px"
          className="object-cover"
        />
      </div>

      {/* 2. Tagline Banner */}
      <div className="mt-6 sm:mt-8 lg:mt-12 text-center px-2 sm:px-4">
        <h2 className="font-['Poppins'] font-bold text-[20px] xs:text-[22px] sm:text-[30px] md:text-[36px] lg:text-[45px] leading-[1.25] sm:leading-[1.2] text-[#0E4A68] tracking-tight uppercase">
          {t.tagline}
        </h2>
      </div>
    </section>
  );
}

export default BlogDetailHero;
