"use client";

import React from "react";
import { FiCalendar, FiMapPin, FiUser, FiUsers } from "react-icons/fi";
import type { PublicExcursionBookingDto } from "@/models/publicBookingLookup";
import { useCurrencyStore } from "@/features/currencies/currencyStore";

interface ExcursionLookupDetailsProps {
  booking: PublicExcursionBookingDto;
  isPrivate: boolean;
}

function formatDate(raw?: string): string {
  if (!raw) return "-";
  const d = new Date(raw);
  return Number.isNaN(d.getTime())
    ? raw
    : d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
}

function paymentLabel(method?: number | string): string {
  const s = String(method ?? "").toLowerCase();
  if (s === "2" || s.includes("whatsapp")) return "WhatsApp Direct";
  return "Cash on Arrival";
}

export function ExcursionLookupDetails({
  booking,
  isPrivate,
}: ExcursionLookupDetailsProps) {
  const formatPrice = useCurrencyStore((s) => s.formatPrice);
  const items = booking.items || [];
  const phone = booking.customerPhone || booking.phone || "";
  const wa = booking.customerWhatsApp || booking.whatsApp || "";
  const original = booking.originalPrice ?? booking.originalAmountUsd ?? 0;
  const discount = booking.discountAmount ?? booking.discountAmountUsd ?? 0;
  const finalTotal = booking.finalPrice ?? booking.totalAmountUsd ?? original;

  return (
    <div className="p-5 sm:p-7 space-y-6">
      {/* Passenger & Hotel Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm">
        <div className="space-y-1.5">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <FiUser size={13} /> Passenger Details
          </p>
          <p className="font-semibold text-[#083952]">
            {booking.customerName || "-"}
          </p>
          {phone && <p className="text-xs text-slate-600">Phone: {phone}</p>}
          {wa && <p className="text-xs text-slate-600">WhatsApp: {wa}</p>}
          {booking.email && (
            <p className="text-xs text-slate-600">Email: {booking.email}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <FiMapPin size={13} /> Pickup &amp; Payment
          </p>
          <p className="font-semibold text-[#083952]">
            {booking.hotelName || "-"}
            {booking.roomNumber ? ` (Room ${booking.roomNumber})` : ""}
          </p>
          <p className="text-xs text-slate-600">
            Payment: {paymentLabel(booking.paymentMethod)}
          </p>
          {booking.notes && (
            <p className="text-xs text-slate-600">Notes: {booking.notes}</p>
          )}
        </div>
      </div>

      {/* Excursions List */}
      {items.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#0E4A68]">
            {isPrivate ? "Private Excursions" : "Group Excursions"} ({items.length})
          </h3>
          <div className="space-y-3">
            {items.map((item, idx) => {
              const adults = item.adultsCount ?? 0;
              const children = item.childrenCount ?? 0;
              const infants = item.infantsCount ?? 0;
              const totalPax = adults + children + infants;
              const itemPrice = item.finalPrice ?? item.itemTotal ?? item.originalPrice ?? 0;
              const attractions = item.attractions || [];
              const extraServices = item.services || item.extraServices || [];

              return (
                <div
                  key={`${item.excursionId || idx}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-bold text-sm sm:text-base text-[#083952]">
                      {item.excursionTitle || "Excursion"}
                    </h4>
                    <span className="font-bold text-sm sm:text-base text-[#0E4A68]">
                      {formatPrice(itemPrice)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <FiCalendar size={12} className="text-[#D48C28]" />
                      {formatDate(item.excursionDate)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FiUsers size={12} className="text-[#D48C28]" />
                      {adults} Adult{adults === 1 ? "" : "s"}
                      {children > 0 ? `, ${children} Child${children === 1 ? "" : "ren"}` : ""}
                      {infants > 0 ? `, ${infants} Infant${infants === 1 ? "" : "s"}` : ""}
                      {" "}({totalPax} {totalPax === 1 ? "passenger" : "passengers"})
                    </span>
                    {(item.vehicleName || item.vehicleType) && (
                      <span>Vehicle: {item.vehicleName || item.vehicleType}</span>
                    )}
                  </div>

                  {attractions.length > 0 && (
                    <p className="text-xs text-slate-600">
                      <span className="font-semibold text-[#0E4A68]">Attractions: </span>
                      {attractions.map((a) => a.title || a.name).filter(Boolean).join(", ")}
                    </p>
                  )}

                  {extraServices.length > 0 && (
                    <p className="text-xs text-slate-600">
                      <span className="font-semibold text-[#0E4A68]">Extra Services: </span>
                      {extraServices.map((s) => s.title || s.name).filter(Boolean).join(", ")}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Totals */}
      <div className="rounded-xl bg-[#FFF8ED] border border-[#D48C28]/35 p-4 space-y-1.5 text-sm">
        {discount > 0 && (
          <>
            <div className="flex justify-between text-slate-600">
              <span>Original Total</span>
              <span>{formatPrice(original)}</span>
            </div>
            <div className="flex justify-between text-emerald-700 font-medium">
              <span>Discount</span>
              <span>-{formatPrice(discount)}</span>
            </div>
          </>
        )}
        <div className="flex justify-between items-center text-base font-extrabold text-[#083952] pt-1">
          <span>Total Amount</span>
          <span className="text-lg text-[#0E4A68]">{formatPrice(finalTotal)}</span>
        </div>
      </div>
    </div>
  );
}

export default ExcursionLookupDetails;
