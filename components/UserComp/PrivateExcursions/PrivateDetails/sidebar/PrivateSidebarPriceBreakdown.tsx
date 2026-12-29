"use client";

import React from "react";
import { PrivateAttraction, PrivateExtraService } from "../../types";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { useCurrencyStore } from "@/features/currencies/currencyStore";

interface PrivateSidebarPriceBreakdownProps {
  selectedAttractions: PrivateAttraction[];
  selectedExtraServices: PrivateExtraService[];
  attractionsTotal: number;
  extrasTotal: number;
  vehiclePrice: number;
  totalPrice: number;
  adults: number;
  childrenCount: number;
  infants: number;
  isVehicleLoading: boolean;
  matchedVehicle?: {
    vehicleName: string;
    from: number;
    to: number;
    price: number;
    currency: string;
  } | null;
  currency?: string;
  locale?: string;
}

export function PrivateSidebarPriceBreakdown({
  selectedAttractions,
  selectedExtraServices,
  attractionsTotal,
  extrasTotal,
  vehiclePrice,
  totalPrice,
  adults,
  childrenCount,
  infants,
  isVehicleLoading,
  matchedVehicle,
}: PrivateSidebarPriceBreakdownProps) {
  const dict = useClientDictionary();
  const t = dict.privateExcursions.details.sidebar;
  const formatPrice = useCurrencyStore((s) => s.formatPrice);

  return (
    <div className="space-y-2.5">
      <h3 className="text-[13px] font-bold text-[#083952]">
        {t.priceSummary || "Price Summary"}
      </h3>

      {/* Single Compact Summary Box */}
      <div className="rounded-lg border border-[#DE7423]/40 bg-[#FFF8F2]/60 p-3 space-y-2 text-[12px]">
        {/* Attractions */}
        <div className="space-y-1">
          <div className="flex items-center justify-between font-semibold text-[#0E4A68]">
            <span>{t.attractions?.replace(/\s*:$/, "") || "Attractions"}</span>
            <span className="text-[#DE7423]">{formatPrice(attractionsTotal)}</span>
          </div>
          {selectedAttractions.length > 0 && (
            <div className="space-y-0.5 pl-2.5 border-l-2 border-[#DE7423]/25">
              {selectedAttractions.map((att) => {
                const sub =
                  att.adultPrice * adults +
                  att.childPrice * childrenCount +
                  att.infantPrice * infants;
                return (
                  <div
                    key={att.id}
                    className="flex items-center justify-between text-[11.5px] text-[#475569]"
                  >
                    <span className="truncate pr-2">{att.title}</span>
                    <span className="shrink-0 font-medium">{formatPrice(sub)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Extra Services */}
        {selectedExtraServices.length > 0 && (
          <div className="border-t border-[#DE7423]/15 pt-2 space-y-1">
            <div className="flex items-center justify-between font-semibold text-[#0E4A68]">
              <span>{t.extraServices?.replace(/\s*:$/, "") || "Extra Services"}</span>
              <span className="text-[#DE7423]">{formatPrice(extrasTotal)}</span>
            </div>
            <div className="space-y-0.5 pl-2.5 border-l-2 border-[#DE7423]/25">
              {selectedExtraServices.map((ext) => {
                const sub =
                  ext.adultPrice * adults +
                  ext.childPrice * childrenCount +
                  ext.infantPrice * infants;
                return (
                  <div
                    key={ext.id}
                    className="flex items-center justify-between text-[11.5px] text-[#475569]"
                  >
                    <span className="truncate pr-2">{ext.title}</span>
                    <span className="shrink-0 font-medium">{formatPrice(sub)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Vehicle */}
        <div className="border-t border-[#DE7423]/15 pt-2 flex items-center justify-between gap-2 font-semibold text-[#0E4A68]">
          <span className="truncate">
            {isVehicleLoading
              ? t.checkingVehicle || "Checking vehicle..."
              : matchedVehicle
              ? `${matchedVehicle.vehicleName} (${matchedVehicle.from}-${matchedVehicle.to} ${t.passengers || "passengers"})`
              : t.vehicle?.replace(/\s*:$/, "") || "Vehicle"}
          </span>
          <span className="shrink-0 text-[#DE7423]">
            {isVehicleLoading ? (
              <span className="inline-block w-3 h-3 border-2 border-[#DE7423] border-t-transparent rounded-full animate-spin" />
            ) : matchedVehicle ? (
              formatPrice(vehiclePrice)
            ) : (
              "—"
            )}
          </span>
        </div>

        {/* Total Price Row */}
        <div className="border-t border-[#DE7423]/30 pt-2 flex items-center justify-between">
          <span className="text-[15px] font-bold text-[#083952]">
            {t.totalPrice || "Total Price:"}
          </span>
          <span className="text-[20px] font-extrabold text-[#DE7423]">
            {formatPrice(totalPrice)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default PrivateSidebarPriceBreakdown;
