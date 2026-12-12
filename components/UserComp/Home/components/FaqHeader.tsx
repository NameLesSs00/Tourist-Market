"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiHelpCircle } from "react-icons/fi";
import { Dictionary } from "@/shared/utils/getDictionary";

interface FaqHeaderProps {
  dict: Dictionary;
}

export function FaqHeader({ dict }: FaqHeaderProps) {
  const { faq } = dict;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center text-center"
    >
      <div className="flex flex-col items-center justify-center gap-1.5 lg:flex-row lg:gap-3">
        <FiHelpCircle
          aria-hidden="true"
          className="h-6 w-6 text-[#003D5B] lg:hidden"
        />
        <Image
          src="/homepage/Faq/Questions.svg"
          alt=""
          width={46}
          height={46}
          className="hidden h-[46px] w-[46px] lg:block"
        />
        <h2 className="font-poppins text-[22px] font-semibold leading-[26px] text-[#003D5B] lg:text-[40px] lg:leading-[42px]">
          {faq.titlePrefix}{" "}
          <span className="text-[#D48C28]">{faq.titleAccent}</span>
        </h2>
      </div>

      <p className="mt-1.5 font-poppins text-[13px] font-normal leading-[18px] text-[#646464] lg:mt-2 lg:text-[21px] lg:leading-[35px]">
        {faq.subtitle}
      </p>
    </motion.div>
  );
}

export default FaqHeader;
