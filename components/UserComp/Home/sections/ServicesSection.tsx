"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  type Variants,
} from "framer-motion";
import { ServiceCard } from "../components/ServiceCard";
import { getServicesData, ServiceItem } from "@/shared/utils/servicesData";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface ServicesSectionProps {
  locale?: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

const SCROLL_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 34,
  mass: 0.75,
};

export function Services({ locale = "en" }: ServicesSectionProps) {
  const dict = useClientDictionary();
  const t = dict.services;

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const hasDraggedRef = useRef(false);
  const dragDistanceRef = useRef(0);

  const services = getServicesData(locale).filter(
    (s) => s.id !== "hotel-deliveries"
  );

  const x = useMotionValue(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateEdgeState = useCallback(
    (currentX: number, limit: number) => {
      setCanScrollLeft(currentX < -2);
      setCanScrollRight(limit > 2 && currentX > -limit + 2);
    },
    []
  );

  useEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const nextMax = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxScroll(nextMax);
      const clamped = Math.max(-nextMax, Math.min(0, x.get()));
      if (clamped !== x.get()) {
        x.set(clamped);
      }
      updateEdgeState(clamped, nextMax);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [services.length, updateEdgeState, x]);

  useMotionValueEvent(x, "change", (latest) => {
    updateEdgeState(latest, maxScroll);
  });

  const handleScroll = (direction: "left" | "right") => {
    if (maxScroll <= 0) return;
    const viewportWidth = viewportRef.current?.clientWidth ?? 620;
    const step = Math.max(305, Math.min(viewportWidth * 0.72, 620));
    const target =
      direction === "left"
        ? Math.min(0, x.get() + step)
        : Math.max(-maxScroll, x.get() - step);

    animate(x, target, SCROLL_SPRING);
  };

  return (
    <section
      id="services"
      className="w-full bg-[#FFF4E5] py-14 sm:py-16 lg:py-20 relative overflow-hidden"
      aria-label={t.titlePrefix + " " + t.titleAccent}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="font-poppins text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-[#003D5B]">
            {t.titlePrefix} <span className="text-[#D48C28]">{t.titleAccent}</span>
          </h2>
          <p className="font-poppins text-sm sm:text-base text-[#646464] mt-2 font-normal">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Big Rounded Container for Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="services-carousel-panel relative pt-14 sm:pt-16 lg:pt-20 pb-10 sm:pb-12 px-5 sm:px-8 lg:px-12"
        >
          {/* Left Circular Arrow Button */}
          <motion.button
            type="button"
            whileHover={canScrollLeft ? { scale: 1.08 } : undefined}
            whileTap={canScrollLeft ? { scale: 0.92 } : undefined}
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
            aria-label={t.prev}
            className={`absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 lg:w-13 lg:h-13 bg-[#F7F7F7] rounded-full flex items-center justify-center text-[#003D5B] shadow-[0px_2px_15px_0px_#00000033] transition-opacity z-30 focus-visible:outline-2 focus-visible:outline-[#D48C28] ${
              canScrollLeft
                ? "opacity-100 cursor-pointer"
                : "opacity-45 cursor-not-allowed"
            }`}
            style={{
              boxShadow: "0px 2px 15px 0px rgba(0, 0, 0, 0.2)",
            }}
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </motion.button>

          {/* Right Circular Arrow Button */}
          <motion.button
            type="button"
            whileHover={canScrollRight ? { scale: 1.08 } : undefined}
            whileTap={canScrollRight ? { scale: 0.92 } : undefined}
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
            aria-label={t.next}
            className={`absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 lg:w-13 lg:h-13 bg-[#F7F7F7] rounded-full flex items-center justify-center text-[#003D5B] shadow-[0px_2px_15px_0px_#00000033] transition-opacity z-30 focus-visible:outline-2 focus-visible:outline-[#D48C28] ${
              canScrollRight
                ? "opacity-100 cursor-pointer"
                : "opacity-45 cursor-not-allowed"
            }`}
            style={{
              boxShadow: "0px 2px 15px 0px rgba(0, 0, 0, 0.2)",
            }}
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </motion.button>

          {/* Framer Motion Carousel Viewport */}
          <div
            ref={viewportRef}
            onWheel={(e) => {
              if (maxScroll <= 0 || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
              e.preventDefault();
              const next = Math.max(-maxScroll, Math.min(0, x.get() - e.deltaX * 1.4));
              x.set(next);
            }}
            onClickCapture={(e) => {
              if (hasDraggedRef.current) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
            className="relative z-10 w-full overflow-x-clip pb-2 -mx-1 px-1 select-none"
          >
            <motion.div
              ref={trackRef}
              style={{ x }}
              drag={maxScroll > 0 ? "x" : false}
              dragConstraints={{ left: -maxScroll, right: 0 }}
              dragElastic={0.12}
              dragTransition={{
                bounceStiffness: 420,
                bounceDamping: 36,
                power: 0.35,
                timeConstant: 180,
              }}
              onDragStart={() => {
                dragDistanceRef.current = 0;
                hasDraggedRef.current = false;
                setIsDragging(true);
              }}
              onDrag={(_, info) => {
                dragDistanceRef.current = Math.abs(info.offset.x);
                if (dragDistanceRef.current > 6) {
                  hasDraggedRef.current = true;
                }
              }}
              onDragEnd={() => {
                setIsDragging(false);
                setTimeout(() => {
                  hasDraggedRef.current = false;
                }, 60);
              }}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              className={`flex gap-4 sm:gap-5 xl:gap-6 items-start w-max touch-pan-y will-change-transform ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              {services.map((item) => (
                <motion.div
                  key={item.id}
                  variants={cardItemVariants}
                  className="w-[260px] sm:w-[275px] xl:w-[290px] flex-shrink-0"
                >
                  <ServiceCard item={item} exploreText={t.explore} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
export { Services as ServicesSection };
export type { ServiceItem };
