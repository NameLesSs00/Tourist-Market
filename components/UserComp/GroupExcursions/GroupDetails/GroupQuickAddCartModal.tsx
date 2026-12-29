"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiShoppingCart } from "react-icons/fi";
import { toast } from "sonner";
import { DatePicker } from "@/components/UserComp/Shared/DatePicker";
import { useCurrencyStore } from "@/features/currencies/currencyStore";
import { usePublicAgeRanges } from "@/features/adminInfo/usePublicAgeInfo";
import { useTripCart } from "@/features/cart/useTripCart";
import { InfoModule } from "@/models/adminInfo";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { getTomorrowDateString } from "@/shared/utils/dateAvailability";
import type { GroupExcursionDetail } from "../types";

interface GroupQuickAddCartModalProps {
  open: boolean;
  onClose: () => void;
  detail: GroupExcursionDetail;
  locale: string;
}

/** Inline collapsible dropdown section inside the Group booking sidebar. */
export function GroupQuickAddCartModal({
  open,
  onClose,
  detail,
  locale,
}: GroupQuickAddCartModalProps) {
  const dict = useClientDictionary();
  const t = dict.groupExcursions.details.sidebar;
  const tc = dict.cartPage.trips;
  const formatPrice = useCurrencyStore((s) => s.formatPrice);
  const ageRanges = usePublicAgeRanges(InfoModule.Excursion, locale);
  const { addTrip } = useTripCart();

  const tomorrowStr = getTomorrowDateString();
  const [date, setDate] = useState(tomorrowStr);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  const maxGuests = detail.maxParticipants || 50;
  const totalGuests = adults + children + infants;
  const isDateValid = Boolean(date && date >= tomorrowStr);

  const totalUsd =
    adults * detail.adultPrice +
    children * detail.childPrice +
    infants * detail.infantPrice;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !isDateValid) {
      toast.error(tc.selectDateError);
      return;
    }
    if (totalGuests <= 0) {
      toast.error(tc.selectGuestsError);
      return;
    }

    addTrip({
      kind: "group",
      excursionId: detail.id,
      slug: detail.slug,
      title: detail.title,
      imageUrl: detail.imageUrl || detail.gallery?.[0],
      duration: detail.duration,
      excursionDate: date,
      adultsCount: adults,
      childrenCount: children,
      infantsCount: infants,
      adultPrice: detail.adultPrice,
      childPrice: detail.childPrice,
      infantPrice: detail.infantPrice,
      maxParticipants: detail.maxParticipants,
    });
    onClose();
  };

  const stepperRow = (
    label: string,
    sub: string | null,
    price: number,
    value: number,
    min: number,
    onChange: (n: number) => void
  ) => (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2">
      <div className="min-w-0">
        <p className="text-xs font-semibold text-[#083952] truncate">
          {label}{" "}
          {sub && (
            <span className="text-[11px] font-normal text-[#64748B]">({sub})</span>
          )}
        </p>
        <p className="text-[11px] font-semibold text-[#0E4A68]">
          {formatPrice(price)}
        </p>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="h-7 w-7 rounded-md border border-[#CBD5E1] bg-white text-sm font-bold text-[#083952] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
        >
          -
        </button>
        <span className="w-5 text-center text-xs font-bold text-[#083952]">
          {value}
        </span>
        <button
          type="button"
          onClick={() => {
            if (totalGuests < maxGuests) onChange(value + 1);
          }}
          disabled={totalGuests >= maxGuests}
          className="h-7 w-7 rounded-md border border-[#CBD5E1] bg-white text-sm font-bold text-[#083952] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
        >
          +
        </button>
      </div>
    </div>
  );

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <form
            onSubmit={handleConfirm}
            className="mt-2.5 rounded-xl border border-[#0E4A6826] bg-[#FFF8ED]/70 p-3.5 space-y-3 font-poppins"
          >
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#083952] mb-1">
                {tc.excursionDate}
              </label>
              <DatePicker
                value={date}
                onChange={setDate}
                min={tomorrowStr}
                locale={locale}
              />
              {date && !isDateValid && (
                <p className="mt-1 text-[11px] text-red-600">
                  {tc.selectDateError}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              {stepperRow(t.adult, ageRanges.adult, detail.adultPrice, adults, 1, setAdults)}
              {detail.childPrice > 0 &&
                stepperRow(t.child, ageRanges.child, detail.childPrice, children, 0, setChildren)}
              {detail.infantPrice > 0 &&
                stepperRow(t.infant, ageRanges.infant, detail.infantPrice, infants, 0, setInfants)}
            </div>

            <div className="flex items-center justify-between rounded-lg bg-white border border-[#D48C2840] px-3 py-2">
              <span className="text-xs font-semibold text-[#083952]">
                {tc.estimatedTotal}
              </span>
              <span className="text-sm font-bold text-[#0E4A68]">
                {formatPrice(totalUsd)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-lg border border-[#CBD5E1] bg-white py-2 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] cursor-pointer"
              >
                {tc.cancel}
              </button>
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D48C28] py-2 text-xs font-bold text-white shadow-xs hover:bg-[#B9741A] cursor-pointer"
              >
                <FiShoppingCart className="h-3.5 w-3.5" />
                <span>{tc.addToCartBtn}</span>
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
