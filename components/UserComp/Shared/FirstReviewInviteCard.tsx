"use client";

import React from "react";
import { FiMessageSquare, FiStar } from "react-icons/fi";

interface FirstReviewInviteCardProps {
  title?: string;
  description?: string;
}

export function FirstReviewInviteCard({
  title = "Share Your Experience",
  description = "Traveled with us recently? Leave a quick rating and note to help other visitors plan their trip in Egypt.",
}: FirstReviewInviteCardProps) {
  return (
    <div
      className="w-full h-full rounded-2xl bg-gradient-to-br from-[#FFF8EF] via-[#FFFDF9] to-[#F5F7F8] p-6 sm:p-8 flex flex-col items-center justify-center text-center font-poppins"
      style={{
        border: "0.8px solid #BBBBBB",
        boxShadow: "0px 2px 10px 0px rgba(0, 0, 0, 0.05)",
      }}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0E4A68]/10 text-[#0E4A68]">
        <FiMessageSquare className="h-7 w-7" />
      </div>

      <div className="mb-3 flex items-center justify-center gap-1 text-[#F5A623]">
        {[1, 2, 3, 4, 5].map((star) => (
          <FiStar key={star} className="h-4 w-4 fill-[#F5A623]" />
        ))}
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-[#0E4A68]">
        {title}
      </h3>
      <p className="mt-2 max-w-xs text-xs sm:text-sm leading-relaxed text-[#475569]">
        {description}
      </p>
    </div>
  );
}

export default FirstReviewInviteCard;
