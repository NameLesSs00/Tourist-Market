"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface HeroSlideshowBackgroundProps {
  slides: string[];
  activeIndex: number;
  alt: string;
}

export function HeroSlideshowBackground({
  slides,
  activeIndex,
  alt,
}: HeroSlideshowBackgroundProps) {
  const currentSrc =
    slides.length > 0 ? slides[activeIndex % slides.length] : null;

  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0 bg-[#062A3D]">
      {currentSrc && (
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSrc}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={currentSrc}
              alt={alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      )}

      {/* Top cream fade so the transparent navy Header remains crisp */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FFF4E5]/90 via-[#FFF4E5]/40 to-transparent z-10" />

      {/* Cinematic dark-navy vignette on the left/bottom for crisp white hero text */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#062A3D]/45 via-[#062A3D]/60 to-[#062A3D]/75 lg:bg-gradient-to-r lg:from-[#062A3D]/80 lg:via-[#083952]/45 lg:to-[#062A3D]/20 z-10" />
    </div>
  );
}

export default HeroSlideshowBackground;
