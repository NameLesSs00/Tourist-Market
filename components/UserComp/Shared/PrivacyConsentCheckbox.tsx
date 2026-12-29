"use client";

import React from "react";
import Link from "next/link";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface PrivacyConsentCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  locale?: string;
  accent?: "navy" | "orange";
  className?: string;
}

export function PrivacyConsentCheckbox({
  checked,
  onChange,
  locale = "en",
  accent = "navy",
  className = "",
}: PrivacyConsentCheckboxProps) {
  const dict = useClientDictionary();
  const c = dict.privacy.consent;

  const accentClass =
    accent === "orange"
      ? "accent-[#DE7423] focus:ring-[#DE7423]/30"
      : "accent-[#0E4A68] focus:ring-[#0E4A68]/30";

  return (
    <label
      className={`flex items-start gap-2.5 rounded-xl border border-[#08395218] bg-[#FFF8ED]/70 px-3.5 py-2.5 text-xs sm:text-sm text-[#083952] cursor-pointer select-none ${className}`}
    >
      <input
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className={`mt-0.5 h-4 w-4 shrink-0 rounded border-[#CBD5E1] cursor-pointer ${accentClass}`}
      />
      <span className="leading-snug">
        {c.agreePrefix}{" "}
        <Link
          href={`/${locale}/privacy`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="font-semibold text-[#0E4A68] underline underline-offset-2 hover:text-[#D48C28] transition-colors"
        >
          {c.linkLabel}
        </Link>{" "}
        <span className="text-red-500 font-bold">*</span>
      </span>
    </label>
  );
}

export default PrivacyConsentCheckbox;
