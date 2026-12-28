"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiCalendar, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

interface DatePickerProps {
  id?: string;
  value: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  min?: string; // YYYY-MM-DD
  placeholder?: string;
  locale?: string;
  hasError?: boolean;
  disabled?: boolean;
  accent?: "blue" | "orange";
  className?: string;
  inputClassName?: string;
  name?: string;
  required?: boolean;
}

function parseYMD(value?: string): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function toYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function DatePicker({
  id,
  value,
  onChange,
  min,
  placeholder = "Select date",
  locale = "en",
  hasError = false,
  disabled = false,
  accent = "blue",
  className = "",
  inputClassName = "",
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; width: number } | null>(
    null
  );

  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const selectedDate = useMemo(() => parseYMD(value), [value]);
  const minDate = useMemo(() => parseYMD(min), [min]);

  const initialMonth = useMemo(() => {
    const base = selectedDate || minDate || new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  }, [selectedDate, minDate]);

  const [viewMonth, setViewMonth] = useState<Date>(initialMonth);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      const base = selectedDate || minDate || new Date();
      setViewMonth(new Date(base.getFullYear(), base.getMonth(), 1));
    }
  }, [open, selectedDate, minDate]);

  const updatePosition = () => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const popWidth = Math.max(288, Math.min(312, rect.width));
    const spaceBelow = window.innerHeight - rect.bottom;
    const popHeight = 330;
    const openAbove = spaceBelow < popHeight && rect.top > popHeight;
    const top = openAbove ? rect.top - popHeight - 6 : rect.bottom + 6;
    const maxLeft = window.innerWidth - popWidth - 12;
    const left = Math.max(12, Math.min(rect.left, maxLeft));
    setCoords({ top, left, width: popWidth });
  };

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleScrollOrResize = () => updatePosition();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const accentBg = accent === "orange" ? "bg-[#DE7423]" : "bg-[#0E4A68]";
  const accentText = accent === "orange" ? "text-[#DE7423]" : "text-[#0E4A68]";
  const accentBorderFocus =
    accent === "orange" ? "border-[#DE7423] ring-[#DE7423]/15" : "border-[#0E4A68] ring-[#0E4A68]/15";
  const accentHoverBg = accent === "orange" ? "hover:bg-[#DE7423]/10" : "hover:bg-[#0E4A68]/10";

  const weekdayLabels = useMemo(() => {
    try {
      const fmt = new Intl.DateTimeFormat(locale, { weekday: "short" });
      return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2024, 0, 7 + i)).slice(0, 2));
    } catch {
      return ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    }
  }, [locale]);

  const monthLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(viewMonth);
    } catch {
      return `${viewMonth.getMonth() + 1}/${viewMonth.getFullYear()}`;
    }
  }, [viewMonth, locale]);

  const displayLabel = useMemo(() => {
    if (!selectedDate) return "";
    try {
      return new Intl.DateTimeFormat(locale, {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(selectedDate);
    } catch {
      return value;
    }
  }, [selectedDate, locale, value]);

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<{ date: Date; inMonth: boolean }> = [];

    for (let i = firstDay - 1; i >= 0; i--) {
      cells.push({ date: new Date(year, month, -i), inMonth: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ date: new Date(year, month, d), inMonth: true });
    }
    const remaining = 42 - cells.length;
    for (let d = 1; d <= remaining; d++) {
      cells.push({ date: new Date(year, month + 1, d), inMonth: false });
    }
    return cells;
  }, [viewMonth]);

  const isDisabledDay = (d: Date) => {
    if (!minDate) return false;
    return toYMD(d) < toYMD(minDate);
  };

  const canGoPrev = useMemo(() => {
    if (!minDate) return true;
    const prevEnd = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 0);
    return toYMD(prevEnd) >= toYMD(minDate);
  }, [viewMonth, minDate]);

  const handleSelectDate = (d: Date) => {
    if (isDisabledDay(d)) return;
    onChange(toYMD(d));
    setOpen(false);
  };

  const handleTomorrow = () => {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    if (minDate && toYMD(t) < toYMD(minDate)) {
      onChange(toYMD(minDate));
    } else {
      onChange(toYMD(t));
    }
    setOpen(false);
  };

  return (
    <div className={`relative w-full ${className}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => {
          if (disabled) return;
          if (!open) {
            updatePosition();
            setOpen(true);
          } else {
            setOpen(false);
          }
        }}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border bg-white text-left text-[13px] sm:text-[14px] transition-all cursor-pointer focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed ${
          hasError
            ? "border-red-500 ring-2 ring-red-500/10"
            : open
            ? `${accentBorderFocus} ring-2`
            : "border-[#BBBBBB] hover:border-[#0E4A68]/60"
        } ${inputClassName}`}
      >
        <span className={displayLabel ? "text-[#083952] font-medium truncate" : "text-[#64748B] truncate"}>
          {displayLabel || placeholder}
        </span>
        <span className="flex items-center gap-1.5 shrink-0">
          {value && !disabled && (
            <span
              role="button"
              tabIndex={0}
              aria-label="Clear date"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.stopPropagation();
                  onChange("");
                }
              }}
              className="rounded-full p-0.5 text-[#94A3B8] hover:bg-gray-100 hover:text-[#475569]"
            >
              <FiX className="h-3.5 w-3.5" />
            </span>
          )}
          <FiCalendar className={`h-4 w-4 ${open ? accentText : "text-[#64748B]"}`} />
        </span>
      </button>

      {mounted &&
        open &&
        coords &&
        createPortal(
          <div
            ref={popoverRef}
            style={{
              position: "fixed",
              top: coords.top,
              left: coords.left,
              width: coords.width,
              zIndex: 9999,
            }}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-[0_16px_40px_rgba(8,57,82,0.18)] font-poppins select-none"
          >
            {/* Header */}
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                disabled={!canGoPrev}
                onClick={() =>
                  setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))
                }
                aria-label="Previous month"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0E4A68] transition hover:bg-[#F1F5F9] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-sm font-bold capitalize text-[#083952]">
                {monthLabel}
              </span>
              <button
                type="button"
                onClick={() =>
                  setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))
                }
                aria-label="Next month"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0E4A68] transition hover:bg-[#F1F5F9] cursor-pointer"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Weekdays */}
            <div className="mb-1.5 grid grid-cols-7 gap-1 text-center">
              {weekdayLabels.map((wd, idx) => (
                <span key={idx} className="text-[11px] font-semibold uppercase text-[#94A3B8]">
                  {wd}
                </span>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map(({ date, inMonth }, idx) => {
                const ymd = toYMD(date);
                const isSelected = value === ymd;
                const isDisabled = isDisabledDay(date);
                const isToday = ymd === toYMD(new Date());

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleSelectDate(date)}
                    className={`flex h-8 w-full items-center justify-center rounded-lg text-xs transition cursor-pointer ${
                      isSelected
                        ? `${accentBg} font-bold text-white shadow-xs`
                        : isDisabled
                        ? "text-[#CBD5E1] cursor-not-allowed"
                        : inMonth
                        ? `text-[#083952] font-medium ${accentHoverBg} ${
                            isToday ? "ring-1 ring-[#0E4A68]/30 font-bold" : ""
                          }`
                        : `text-[#94A3B8] ${accentHoverBg}`
                    }`}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="mt-3 flex items-center justify-between border-t border-[#F1F5F9] pt-2.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="font-medium text-[#64748B] hover:text-[#083952] cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleTomorrow}
                className={`font-semibold ${accentText} hover:underline cursor-pointer`}
              >
                Tomorrow
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

export default DatePicker;
