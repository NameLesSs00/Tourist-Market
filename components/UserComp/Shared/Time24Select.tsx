"use client";

import React from "react";
import { FiChevronDown } from "react-icons/fi";

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

export interface Time24SelectProps {
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  disabled?: boolean;
  className?: string;
  selectClassName?: string;
  ariaLabel?: string;
}

/**
 * Browser-independent 24-hour time picker ("HH:mm") using two native select
 * dropdowns (00-23 hours and 00-59 minutes), avoiding OS/locale 12h AM/PM rendering.
 */
export function Time24Select({
  value,
  onChange,
  hasError = false,
  disabled = false,
  className = "",
  selectClassName = "",
  ariaLabel = "Time (24-hour)",
}: Time24SelectProps) {
  const [rawHour = "", rawMinute = ""] = value ? value.split(":") : [];
  const hour = /^\d{2}$/.test(rawHour) ? rawHour : "";
  const minute = /^\d{2}$/.test(rawMinute) ? rawMinute : "";

  const handleHourChange = (nextHour: string) => {
    if (!nextHour) {
      onChange("");
      return;
    }
    onChange(`${nextHour}:${minute || "00"}`);
  };

  const handleMinuteChange = (nextMinute: string) => {
    if (!nextMinute) {
      onChange("");
      return;
    }
    onChange(`${hour || "00"}:${nextMinute}`);
  };

  const baseSelect =
    selectClassName ||
    `w-full h-11 pl-3 pr-7 text-sm text-[#0E4A68] font-medium bg-white border-[0.42px] rounded-[5.24px] appearance-none focus:outline-none focus:ring-1 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
      hasError
        ? "border-rose-500 focus:ring-rose-500"
        : "border-[#00000066] focus:ring-[#0E4A68]"
    }`;

  return (
    <div dir="ltr" className={`flex items-center gap-1.5 ${className}`} aria-label={ariaLabel}>
      <div className="relative flex-1">
        <select
          value={hour}
          disabled={disabled}
          onChange={(e) => handleHourChange(e.target.value)}
          aria-label={`${ariaLabel} hour`}
          className={baseSelect}
        >
          <option value="">HH</option>
          {HOURS.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
        <FiChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#0E4A68]/70 pointer-events-none" />
      </div>

      <span className="text-sm font-bold text-[#0E4A68] select-none">:</span>

      <div className="relative flex-1">
        <select
          value={minute}
          disabled={disabled}
          onChange={(e) => handleMinuteChange(e.target.value)}
          aria-label={`${ariaLabel} minute`}
          className={baseSelect}
        >
          <option value="">MM</option>
          {MINUTES.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <FiChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#0E4A68]/70 pointer-events-none" />
      </div>
    </div>
  );
}

export default Time24Select;
