"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

interface MobileSwipeImageTrackProps {
  images: string[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  getAlt: (index: number) => string;
  getSrc?: (src: string, index: number) => string;
  getImageClassName?: (src: string, index: number) => string;
  slideWrapperClassName?: string;
  slideInnerClassName?: string;
  onImageError?: (index: number) => void;
  isUnoptimized?: (src: string) => boolean;
}

/**
 * Native CSS scroll-snap horizontal image carousel for mobile (< md) single-page galleries.
 * Keeps activeIndex synced bidirectionally with thumbnail clicks and swipe gestures.
 */
export function MobileSwipeImageTrack({
  images,
  activeIndex,
  onIndexChange,
  getAlt,
  getSrc,
  getImageClassName,
  slideWrapperClassName = "",
  slideInnerClassName = "relative w-full h-full",
  onImageError,
  isUnoptimized,
}: MobileSwipeImageTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastIndexRef = useRef<number>(activeIndex);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || activeIndex === lastIndexRef.current) return;
    lastIndexRef.current = activeIndex;
    if (el.clientWidth > 0) {
      el.scrollTo({
        left: activeIndex * el.clientWidth,
        behavior: "smooth",
      });
    }
  }, [activeIndex]);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el || el.clientWidth <= 0) return;
    const nextIndex = Math.max(
      0,
      Math.min(images.length - 1, Math.round(el.scrollLeft / el.clientWidth))
    );
    if (nextIndex !== lastIndexRef.current) {
      lastIndexRef.current = nextIndex;
      onIndexChange(nextIndex);
    }
  };

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="flex md:hidden absolute inset-0 w-full h-full overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {images.map((rawSrc, idx) => {
        const src = getSrc ? getSrc(rawSrc, idx) : rawSrc;
        const imgClass = getImageClassName
          ? getImageClassName(src, idx)
          : "object-cover object-center";
        return (
          <div
            key={`${idx}-${src}`}
            className={`relative w-full h-full shrink-0 snap-center snap-always ${slideWrapperClassName}`}
          >
            <div className={slideInnerClassName}>
              <Image
                src={src}
                alt={getAlt(idx)}
                fill
                priority={idx === 0}
                sizes="100vw"
                unoptimized={isUnoptimized ? isUnoptimized(src) : undefined}
                onError={onImageError ? () => onImageError(idx) : undefined}
                className={imgClass}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MobileSwipeImageTrack;
