"use client";

import React from "react";
import Link from "next/link";
import { motion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

interface ExcursionViewMoreCardProps {
  href: string;
  variant: "group" | "private";
  title?: string;
  subtitle?: string;
  buttonLabel: string;
  x: MotionValue<number>;
  maxScroll: number;
}

/**
 * Sleek vertical "VIEW MORE" rail at the right edge of homepage trip carousels.
 * Smoothly widens with an elastic spring feel as the user drags/pulls to the right end.
 */
export function ExcursionViewMoreCard({
  href,
  variant,
  buttonLabel,
  x,
  maxScroll,
}: ExcursionViewMoreCardProps) {
  const safeMax = Math.max(1, maxScroll);
  const revealStart = -Math.max(0, safeMax - 180);
  const revealEnd = -safeMax;

  // Resting slim vertical bar (72px) widens smoothly as you approach & pull past the right end
  const rawWidth = useTransform(
    x,
    [revealStart, revealEnd, revealEnd - 110],
    [68, 86, 152]
  );
  const width = useSpring(rawWidth, {
    stiffness: 260,
    damping: 26,
    mass: 0.7,
  });

  const rawOpacity = useTransform(x, [revealStart, revealEnd], [0.65, 1]);
  const arrowScale = useTransform(x, [revealEnd, revealEnd - 110], [1, 1.28]);
  const arrowShiftX = useTransform(x, [revealEnd, revealEnd - 110], [0, 6]);

  const isPrivate = variant === "private";

  return (
    <motion.div
      style={{ width, opacity: rawOpacity }}
      className="h-full shrink-0 will-change-[width,opacity]"
    >
      <Link
        href={href}
        draggable={false}
        aria-label={buttonLabel}
        className="group relative flex h-full min-h-[380px] sm:min-h-[420px] w-full flex-col items-center justify-center gap-5 overflow-hidden rounded-[16px] border bg-gradient-to-b from-[#083952] via-[#0E4A68] to-[#083952] border-[#D48C28]/50 text-white hover:border-[#D48C28] transition-colors duration-300 select-none"
      >
        {/* Top subtle accent line */}
        <span
          aria-hidden="true"
          className="h-10 w-[2px] rounded-full bg-[#D48C28] opacity-75 transition-all duration-300 group-hover:h-14"
        />

        {/* Vertical "VIEW MORE" label */}
        <span className="font-poppins text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-white/95 [writing-mode:vertical-rl] whitespace-nowrap transition-colors group-hover:text-[#FDE68A]">
          {buttonLabel}
        </span>

        {/* Elastic Arrow Circle */}
        <motion.span
          style={{ scale: arrowScale, x: arrowShiftX }}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D48C28] group-hover:bg-[#B9741A] text-white shadow-md transition-colors"
        >
          <FiArrowRight className="h-4 w-4" />
        </motion.span>

        {/* Bottom subtle accent line */}
        <span
          aria-hidden="true"
          className="h-10 w-[2px] rounded-full bg-[#D48C28] opacity-75 transition-all duration-300 group-hover:h-14"
        />
      </Link>
    </motion.div>
  );
}

export default ExcursionViewMoreCard;
