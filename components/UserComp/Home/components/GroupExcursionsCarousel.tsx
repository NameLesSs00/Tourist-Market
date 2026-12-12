"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { GroupExcursionCard } from "@/components/UserComp/GroupExcursions/components/GroupExcursionCard";
import type { GroupExcursion } from "@/components/UserComp/GroupExcursions/types";
import type { Dictionary } from "@/shared/utils/getDictionary";

interface GroupExcursionsCarouselProps {
  excursions: GroupExcursion[];
  locale: string;
  dict: Dictionary;
}

export function GroupExcursionsCarousel({
  excursions,
  locale,
  dict,
}: GroupExcursionsCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const suppressClickRef = useRef(false);
  const pointerStartXRef = useRef<number | null>(null);
  const [cardStep, setCardStep] = useState(0);
  const [visibleCards, setVisibleCards] = useState(1);
  const x = useMotionValue(0);

  const maxIndex = Math.max(0, excursions.length - visibleCards);
  const minX = -maxIndex * cardStep;

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const card = track.firstElementChild as HTMLElement | null;
      if (!card) return;

      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const step = card.offsetWidth + gap;
      const visible = Math.max(1, Math.floor((viewport.clientWidth + gap) / step));

      setCardStep(step);
      setVisibleCards(visible);
      const resizedMinX = -Math.max(0, excursions.length - visible) * step;
      x.set(Math.max(resizedMinX, Math.min(0, x.get())));
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    measure();

    return () => resizeObserver.disconnect();
  }, [excursions.length, x]);

  const move = (direction: 1 | -1) => {
    const target = Math.max(minX, Math.min(0, x.get() - direction * cardStep));
    animate(x, target, {
      type: "spring",
      stiffness: 180,
      damping: 24,
      mass: 0.9,
    });
  };

  const clearPendingDrag = () => {
    // A touch browser can dispatch the synthetic click just after pointer-up.
    // Keep the drag marker until it has had a chance to bubble through capture.
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 500);
  };

  return (
    <div className="relative mx-0 sm:mx-14 lg:mx-16">
      <div
        ref={viewportRef}
        role="region"
        aria-label="Group excursions carousel"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
        }}
        onPointerDownCapture={(event) => {
          pointerStartXRef.current = event.clientX;
          suppressClickRef.current = false;
        }}
        onPointerMoveCapture={(event) => {
          const startX = pointerStartXRef.current;
          if (startX !== null && Math.abs(event.clientX - startX) > 6) {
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
        onClickCapture={(event) => {
          if (!suppressClickRef.current) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClickRef.current = false;
        }}
        className="overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D48C28]/40"
      >
        <motion.div
          ref={trackRef}
          drag="x"
          dragConstraints={{ left: minX, right: 0 }}
          dragElastic={0.08}
          dragMomentum
          dragTransition={{ power: 0.35, timeConstant: 500, bounceStiffness: 300, bounceDamping: 30 }}
          style={{ x, touchAction: "pan-y" }}
          className="flex gap-4 cursor-grab select-none active:cursor-grabbing sm:gap-5"
        >
          {excursions.map((excursion) => (
            <div
              key={excursion.id}
              className="w-full shrink-0 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <GroupExcursionCard
                excursion={excursion}
                locale={locale}
                dict={dict}
                showShadow={false}
              />
            </div>
          ))}
        </motion.div>
      </div>

      {excursions.length > 1 && (
        <>
          <div className="mt-4 flex justify-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous excursions"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0E4A68]/25 bg-white text-[#0E4A68] shadow-sm transition-colors hover:bg-[#0E4A68] hover:text-white focus:outline-none focus:ring-4 focus:ring-[#0E4A68]/25"
            >
              <FaChevronLeft aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next excursions"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E4A68] text-white shadow-sm transition-colors hover:bg-[#083952] focus:outline-none focus:ring-4 focus:ring-[#0E4A68]/35"
            >
              <FaChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>
          <motion.button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous excursions"
            whileHover={{ scale: 1.04, x: -2 }}
            whileTap={{ scale: 0.96 }}
            className="absolute -left-10 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#0E4A68]/25 bg-white text-[#0E4A68] shadow-lg transition-colors hover:border-[#0E4A68] hover:bg-[#0E4A68] hover:text-white focus:outline-none focus:ring-4 focus:ring-[#0E4A68]/25 sm:flex sm:-left-14 sm:h-11 sm:w-11 lg:h-12 lg:w-12"
          >
            <FaChevronLeft aria-hidden="true" className="h-3.5 w-3.5" />
          </motion.button>
          <motion.button
            type="button"
            onClick={() => move(1)}
            aria-label="Next excursions"
            whileHover={{ scale: 1.04, x: 2 }}
            whileTap={{ scale: 0.96 }}
            className="absolute -right-10 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#0E4A68] text-white shadow-lg transition-colors hover:bg-[#083952] focus:outline-none focus:ring-4 focus:ring-[#0E4A68]/35 sm:flex sm:-right-14 sm:h-11 sm:w-11 lg:h-12 lg:w-12"
          >
            <FaChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
          </motion.button>
        </>
      )}
    </div>
  );
}

export default GroupExcursionsCarousel;
