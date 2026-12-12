"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface PrivateCategoryCardProps {
  title: string;
  description: string;
  imageSrc: string;
  href: string;
  exploreText?: string;
}

export function PrivateCategoryCard({
  title,
  description,
  imageSrc,
  href,
  exploreText = "Explore",
}: PrivateCategoryCardProps) {
  return (
    <Link
      href={href}
      className="group relative block w-full no-underline"
    >
      <motion.div
        whileHover={{ y: -4, scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="relative flex flex-col justify-between min-h-[108px] sm:flex-row sm:items-center sm:min-h-[135px] lg:min-h-[155px] xl:min-h-[175px] 2xl:min-h-[195px] bg-[#FFF8EE] lg:bg-[#FFF4E5] rounded-[12px] sm:rounded-[18px] lg:rounded-[22px] pl-[54px] sm:pl-[85px] lg:pl-[90px] xl:pl-[105px] 2xl:pl-[120px] pr-4 sm:pr-5 lg:pr-6 xl:pr-8 py-3 sm:py-4 lg:py-4 xl:py-5 2xl:py-6 lg:shadow-sm cursor-pointer"
        style={{
          border: "1px solid #D48C28",
        }}
      >
        {/* Hexagonal Image Centered Exactly on Left Border (50% Outside) */}
        <div className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[86px] sm:w-[125px] lg:w-[140px] xl:w-[170px] 2xl:w-[185px] h-[94px] sm:h-[135px] lg:h-[150px] xl:h-[180px] 2xl:h-[195px] shrink-0 transition-transform duration-300 group-hover:scale-105 pointer-events-none z-10">
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 640px) 86px, (max-width: 1024px) 125px, (max-width: 1280px) 140px, (max-width: 1536px) 170px, 185px"
            className="object-contain select-none"
          />
        </div>

        {/* Content: Title & Full Description */}
        <div className="flex-1 pr-0 sm:pr-4 lg:pr-5">
          <h3 className="font-poppins font-bold lg:font-semibold text-[14.5px] sm:text-[17px] lg:text-[18px] xl:text-[21px] 2xl:text-[23px] text-[#0E4A68] text-left leading-[19px] sm:leading-[22px] lg:leading-[24px] xl:leading-[28px] 2xl:leading-[32px]">
            {title}
          </h3>
          <p className="font-poppins font-normal text-[12px] sm:text-[13px] lg:text-[13px] xl:text-[14.5px] 2xl:text-[15.5px] text-[#0E4A68] text-left leading-[17px] sm:leading-[18px] lg:leading-[18px] xl:leading-[21px] 2xl:leading-[23px] mt-1 sm:mt-1.5 whitespace-normal">
            {description}
          </p>
        </div>

        {/* Explore link aligned bottom-right on all viewports */}
        <div className="mt-1.5 shrink-0 self-end sm:mt-0 sm:self-end sm:mb-1">
          <span className="font-poppins font-bold text-[13px] sm:text-[14.5px] lg:text-[16px] xl:text-[19px] text-[#0E4A68] underline decoration-solid underline-offset-[3px] sm:underline-offset-[4px] leading-[20px] sm:leading-[28px] lg:leading-[32px] xl:leading-[38px] group-hover:text-[#DE7423] transition-colors whitespace-nowrap">
            {exploreText}
          </span>
        </div>
      </motion.div>
    </Link>
  );
}

export default PrivateCategoryCard;
