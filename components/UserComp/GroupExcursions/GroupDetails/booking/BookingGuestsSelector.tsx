"use client";

import React from "react";
import { FiCalendar, FiUsers } from "react-icons/fi";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { useCurrencyStore } from "@/features/currencies/currencyStore";
import { usePublicAgeRanges } from "@/features/adminInfo/usePublicAgeInfo";
import { InfoModule } from "@/models/adminInfo";
import { DatePicker } from "@/components/UserComp/Shared/DatePicker";

interface BookingGuestsSelectorProps {
  date: string;
  onDateChange: (val: string) => void;
  minDate: string;
  adults: number;
  onAdultsChange: (val: number) => void;
  adultPrice: number;
  childrenCount: number;
  onChildrenChange: (val: number) => void;
  childPrice: number;
  infants: number;
  onInfantsChange: (val: number) => void;
  infantPrice: number;
  maxParticipants?: number;
  locale?: string;
}

export function BookingGuestsSelector({
  date,
  onDateChange,
  minDate,
  adults,
  onAdultsChange,
  adultPrice,
  childrenCount,
  onChildrenChange,
  childPrice,
  infants,
  onInfantsChange,
  infantPrice,
  maxParticipants,
  locale = "en",
}: BookingGuestsSelectorProps) {
  const dict = useClientDictionary();
  const t = dict.groupExcursions.details.bookingForm;
  const formatPrice = useCurrencyStore((s) => s.formatPrice);
  const ageRanges = usePublicAgeRanges(InfoModule.Excursion, locale);

  const totalGuests = adults + childrenCount + infants;
  const isCapped = typeof maxParticipants === "number" && maxParticipants > 0;
  const canAddMore = !isCapped || totalGuests < maxParticipants;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="text-sm sm:text-base font-bold text-[#0E4A68] flex items-center gap-2">
          <FiCalendar className="text-[#DE7423]" />
          <span>{t.step1Title}</span>
        </h3>
        {isCapped ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E4A68] bg-[#0E4A680C] px-2.5 py-1 rounded-md">
            <FiUsers className="text-[#0E4A68]" />
            <span>{t.maxGuests} {maxParticipants} {t.guests} ({totalGuests}/{maxParticipants})</span>
          </span>
        ) : null}
      </div>

      <div className="space-y-4">
        {/* Trip Date */}
        <div className="max-w-sm">
          <label className="block text-xs font-semibold text-[#083952] mb-1.5">
            {t.dateLabel}
          </label>
          <DatePicker
            min={minDate}
            value={date}
            onChange={onDateChange}
            locale={locale}
            accent="orange"
          />
        </div>

        {/* Guest Steppers Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Adults Stepper */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <div className="mb-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#083952]">
                  {t.adultsLabel} *
                </span>
                <span className="text-xs font-semibold text-[#DE7423]">
                  {formatPrice(adultPrice)}{t.perPerson}
                </span>
              </div>
              {ageRanges.adult && (
                <span className="text-[11px] text-[#64748B]">
                  {ageRanges.adult}
                </span>
              )}
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-[#CBD5E1] bg-white p-1">
              <button
                type="button"
                onClick={() => onAdultsChange(Math.max(1, adults - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F1F5F9] text-base font-bold text-[#0E4A68] hover:bg-[#E2E8F0] cursor-pointer"
              >
                -
              </button>
              <span className="min-w-[2rem] text-center font-bold text-sm text-[#0E4A68]">
                {adults}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (canAddMore) onAdultsChange(adults + 1);
                }}
                disabled={!canAddMore}
                className={`flex h-8 w-8 items-center justify-center rounded-md bg-[#F1F5F9] text-base font-bold text-[#0E4A68] transition ${
                  !canAddMore
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:bg-[#E2E8F0] cursor-pointer"
                }`}
              >
                +
              </button>
            </div>
          </div>

          {/* Children Stepper */}
          {childPrice > 0 && (
            <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div className="mb-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#083952]">
                    {t.childrenLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#DE7423]">
                    {formatPrice(childPrice)}{t.perChild}
                  </span>
                </div>
                {ageRanges.child && (
                  <span className="text-[11px] text-[#64748B]">
                    {ageRanges.child}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#CBD5E1] bg-white p-1">
                <button
                  type="button"
                  onClick={() => onChildrenChange(Math.max(0, childrenCount - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F1F5F9] text-base font-bold text-[#0E4A68] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  -
                </button>
                <span className="min-w-[2rem] text-center font-bold text-sm text-[#0E4A68]">
                  {childrenCount}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (canAddMore) onChildrenChange(childrenCount + 1);
                  }}
                  disabled={!canAddMore}
                  className={`flex h-8 w-8 items-center justify-center rounded-md bg-[#F1F5F9] text-base font-bold text-[#0E4A68] transition ${
                    !canAddMore
                      ? "opacity-40 cursor-not-allowed"
                      : "hover:bg-[#E2E8F0] cursor-pointer"
                  }`}
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* Infants Stepper */}
          {infantPrice > 0 && (
            <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div className="mb-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#083952]">
                    {t.infantsLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#DE7423]">
                    {formatPrice(infantPrice)}{t.perInfant}
                  </span>
                </div>
                {ageRanges.infant && (
                  <span className="text-[11px] text-[#64748B]">
                    {ageRanges.infant}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#CBD5E1] bg-white p-1">
                <button
                  type="button"
                  onClick={() => onInfantsChange(Math.max(0, infants - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F1F5F9] text-base font-bold text-[#0E4A68] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  -
                </button>
                <span className="min-w-[2rem] text-center font-bold text-sm text-[#0E4A68]">
                  {infants}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (canAddMore) onInfantsChange(infants + 1);
                  }}
                  disabled={!canAddMore}
                  className={`flex h-8 w-8 items-center justify-center rounded-md bg-[#F1F5F9] text-base font-bold text-[#0E4A68] transition ${
                    !canAddMore
                      ? "opacity-40 cursor-not-allowed"
                      : "hover:bg-[#E2E8F0] cursor-pointer"
                  }`}
                >
                  +
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
