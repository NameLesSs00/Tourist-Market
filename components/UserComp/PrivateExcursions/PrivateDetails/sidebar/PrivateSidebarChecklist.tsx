"use client";

import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface PrivateSidebarChecklistProps {
  maxParticipants?: string;
  availability?: string;
  duration?: string;
  isReadyToBook: boolean;
  isDateValid: boolean;
  bookingDate: string;
  dateError?: string;
  hasAttractions: boolean;
  attractionsCount: number;
  hasVehicle?: boolean;
  isVehicleLoading?: boolean;
  totalPassengers?: number;
  handleScrollToDate: () => void;
  handleScrollToAttractions: () => void;
  handleBookClick: () => void;
  handleAddToCartClick?: () => void;
  locale?: string;
}

export function PrivateSidebarChecklist({
  isReadyToBook,
  isDateValid,
  bookingDate,
  dateError,
  hasAttractions,
  attractionsCount,
  hasVehicle = true,
  isVehicleLoading = false,
  totalPassengers = 1,
  handleScrollToDate,
  handleScrollToAttractions,
  handleBookClick,
  handleAddToCartClick,
}: PrivateSidebarChecklistProps) {
  const dict = useClientDictionary();
  const t = dict.privateExcursions.details.sidebar;
  const tc = dict.cartPage.trips;

  const buttonLabel = isReadyToBook
    ? t.bookNow || "Book Now"
    : !bookingDate || dateError
    ? t.selectDateToBook || "Select Date"
    : !hasAttractions
    ? t.selectAttractionToBook || "Select Attraction"
    : "Adjust Guests";

  return (
    <div className="space-y-2.5">
      {/* Only show checklist when steps are missing */}
      {!isReadyToBook && (
        <div className="p-2.5 rounded-lg bg-[#FFF8ED] border border-[#DE7423]/30 space-y-1.5">
          <div className="flex items-center justify-between text-[12px] font-bold text-[#0E4A68]">
            <span>{t.requiredToBook || "Required to Book"}</span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#DE7423]/15 text-[#DE7423]">
              {t.stepsMissing || "Steps Missing"}
            </span>
          </div>

          <div className="space-y-1 text-[11px]">
            {/* Step 1: Date */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                {isDateValid ? (
                  <svg
                    className="w-3.5 h-3.5 text-green-600 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg
                    className="w-3.5 h-3.5 text-[#DE7423] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                )}
                <span
                  className={
                    isDateValid
                      ? "text-green-700 font-medium truncate"
                      : "text-[#083952] font-medium truncate"
                  }
                >
                  {isDateValid
                    ? `${t.datePrefix || "Date"}: ${bookingDate}`
                    : dateError
                    ? dateError
                    : t.selectDate || "Select an excursion date"}
                </span>
              </div>
              {!isDateValid && (
                <button
                  type="button"
                  onClick={handleScrollToDate}
                  className="text-[11px] font-semibold text-[#155F98] hover:underline shrink-0 cursor-pointer"
                >
                  {dateError ? t.fix || "Fix" : t.pick || "Pick"}
                </button>
              )}
            </div>

            {/* Step 2: Attractions */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                {hasAttractions ? (
                  <svg
                    className="w-3.5 h-3.5 text-green-600 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg
                    className="w-3.5 h-3.5 text-[#DE7423] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                )}
                <span
                  className={
                    hasAttractions
                      ? "text-green-700 font-medium truncate"
                      : "text-[#083952] font-medium truncate"
                  }
                >
                  {hasAttractions
                    ? `${attractionsCount} ${t.attractionsSelected || "attraction(s) selected"}`
                    : t.selectAttractionsPrompt || "Select at least 1 attraction"}
                </span>
              </div>
              {!hasAttractions && (
                <button
                  type="button"
                  onClick={handleScrollToAttractions}
                  className="text-[11px] font-semibold text-[#155F98] hover:underline shrink-0 cursor-pointer"
                >
                  {t.choose || "Choose"}
                </button>
              )}
            </div>

            {/* Step 3: Vehicle availability (only shown if missing) */}
            {!isVehicleLoading && !hasVehicle && (
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <svg
                    className="w-3.5 h-3.5 text-red-600 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span className="text-red-600 font-medium truncate">
                    No vehicle available for {totalPassengers} passenger(s)
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Side-by-side Book Now & Add to Cart Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleBookClick}
          className="w-full py-2.5 px-3 text-center font-bold text-sm text-white transition-all bg-[#DE7423] hover:bg-[#C9641B] active:scale-[0.99] shadow-xs cursor-pointer rounded-[10px] truncate"
        >
          {buttonLabel}
        </button>

        {handleAddToCartClick && (
          <button
            type="button"
            onClick={handleAddToCartClick}
            className="w-full py-2.5 px-3 inline-flex items-center justify-center gap-1.5 font-semibold text-sm text-[#0E4A68] bg-[#FFF8ED] hover:bg-[#F4DAB6]/60 border border-[#DE742366] transition-colors cursor-pointer rounded-[10px] truncate"
          >
            <FiShoppingCart className="h-4 w-4 text-[#DE7423] shrink-0" />
            <span className="truncate">{tc.addToCartBtn}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default PrivateSidebarChecklist;
