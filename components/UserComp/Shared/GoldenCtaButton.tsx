"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

interface BaseGoldenCtaProps {
  label: string;
  showArrow?: boolean;
  className?: string;
}

interface LinkGoldenCtaProps extends BaseGoldenCtaProps {
  href: string;
  onClick?: never;
  disabled?: never;
}

interface ActionGoldenCtaProps extends BaseGoldenCtaProps {
  href?: never;
  onClick: () => void;
  disabled?: boolean;
}

export type GoldenCtaButtonProps = LinkGoldenCtaProps | ActionGoldenCtaProps;

const BUTTON_CLASSES =
  "group inline-flex items-center justify-center gap-2.5 rounded-[14px] bg-[#D48C28] hover:bg-[#B9741A] px-9 sm:px-12 py-3.5 sm:py-4 font-poppins text-sm sm:text-base lg:text-[17px] font-semibold text-white shadow-[0_6px_22px_rgba(212,140,40,0.34)] hover:shadow-[0_10px_28px_rgba(212,140,40,0.42)] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed";

/**
 * Shared signature golden CTA button used across homepage and catalog
 * "View All", "Explore All", "Read More", and "Show More" actions.
 */
export function GoldenCtaButton({
  label,
  href,
  onClick,
  disabled,
  showArrow = true,
  className = "",
}: GoldenCtaButtonProps) {
  const inner = (
    <>
      <span>{label}</span>
      {showArrow && (
        <FiArrowRight
          aria-hidden="true"
          className="h-4 w-4 sm:h-[18px] sm:w-[18px] transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );

  return (
    <motion.div
      whileHover={disabled ? undefined : { scale: 1.03, y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={`${BUTTON_CLASSES} ${className}`}>
          {inner}
        </Link>
      ) : (
        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          className={`${BUTTON_CLASSES} ${className}`}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}

export default GoldenCtaButton;
