"use client";

import React from "react";
import Link from "next/link";
import { FiCalendar, FiCheckCircle, FiClock, FiFileText, FiUsers } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import {
  buildWhatsAppUrl,
  useWhatsAppPhone,
} from "@/features/whatsapp/useWhatsAppConfig";
import { useCurrencyStore } from "@/features/currencies/currencyStore";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import {
  calculateTripCartItemTotalUsd,
  type TripCartItem,
} from "@/models/tripCart";
import type { TripsCheckoutFormValues } from "./TripsCheckoutForm";

export interface TripBookingReceipt {
  kind: "group" | "private";
  bookingReference: string;
  totalPrice: number;
  discountAmount?: number;
  currency: string;
  pdfUrl?: string;
  trips: TripCartItem[];
}

interface TripsCartConfirmationProps {
  receipts: TripBookingReceipt[];
  guestDetails: TripsCheckoutFormValues;
  locale: string;
}

function buildConfirmationMessage(
  receipts: TripBookingReceipt[],
  guestDetails: TripsCheckoutFormValues,
  paymentLabel: string,
  formatPrice: (usd: number) => string,
  totalUsd: number
): string {
  const lines: string[] = [
    "Hello! I just completed a trips booking:",
    "",
    ...receipts.map(
      (r) =>
        `Booking Ref (${r.kind === "private" ? "Private" : "Group"}): ${r.bookingReference} - ${formatPrice(r.totalPrice)}`
    ),
    "",
    "--- Guest & Pickup Details ---",
    `Name: ${guestDetails.customerName}`,
    ...(guestDetails.email.trim() ? [`Email: ${guestDetails.email.trim()}`] : []),
    `Phone: ${guestDetails.phone}`,
    `WhatsApp: ${guestDetails.whatsApp}`,
    `Hotel: ${guestDetails.hotelName}`,
    `Room: ${guestDetails.roomNumber}`,
    `Payment: ${paymentLabel}`,
    ...(guestDetails.notes.trim() ? [`Notes: ${guestDetails.notes.trim()}`] : []),
    "",
    "--- Booked Trips ---",
  ];

  let idx = 1;
  for (const r of receipts) {
    for (const trip of r.trips) {
      const guests: string[] = [];
      if (trip.adultsCount > 0) guests.push(`${trip.adultsCount} Adult(s)`);
      if (trip.childrenCount > 0) guests.push(`${trip.childrenCount} Child(ren)`);
      if (trip.infantsCount > 0) guests.push(`${trip.infantsCount} Infant(s)`);

      lines.push(`${idx}. ${trip.title} (${trip.kind === "private" ? "Private" : "Group"})`);
      lines.push(`   Date: ${trip.excursionDate}`);
      lines.push(`   Guests: ${guests.join(", ")}`);
      if (trip.kind === "private") {
        if (trip.vehicleName) lines.push(`   Vehicle: ${trip.vehicleName} (${formatPrice(trip.vehiclePrice)})`);
        if (trip.selectedAttractions.length > 0) {
          lines.push(`   Attractions: ${trip.selectedAttractions.map((a) => a.title).join(", ")}`);
        }
        if (trip.selectedExtraServices.length > 0) {
          lines.push(`   Extra Services: ${trip.selectedExtraServices.map((s) => s.title).join(", ")}`);
        }
      }
      lines.push(`   Trip Total: ${formatPrice(calculateTripCartItemTotalUsd(trip))}`);
      idx++;
    }
  }

  lines.push("", `Total Confirmed: ${formatPrice(totalUsd)}`);
  return lines.join("\n");
}

function TripReceiptBreakdown({
  trip,
  formatPrice,
}: {
  trip: TripCartItem;
  formatPrice: (usd: number) => string;
}) {
  const tripTotal = calculateTripCartItemTotalUsd(trip);
  const totalPassengers = trip.adultsCount + trip.childrenCount + trip.infantsCount;

  const guestParts: string[] = [];
  if (trip.adultsCount > 0) guestParts.push(`${trip.adultsCount} Adult${trip.adultsCount === 1 ? "" : "s"}`);
  if (trip.childrenCount > 0) guestParts.push(`${trip.childrenCount} Child${trip.childrenCount === 1 ? "" : "ren"}`);
  if (trip.infantsCount > 0) guestParts.push(`${trip.infantsCount} Infant${trip.infantsCount === 1 ? "" : "s"}`);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#083952]">{trip.title}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
            <span className="inline-flex items-center gap-1">
              <FiCalendar className="h-3.5 w-3.5 text-[#D48C28]" />
              {trip.excursionDate}
            </span>
            <span className="inline-flex items-center gap-1">
              <FiUsers className="h-3.5 w-3.5 text-[#0E4A68]" />
              {guestParts.join(", ")} ({totalPassengers}{" "}
              {totalPassengers === 1 ? "passenger" : "passengers"})
            </span>
            {trip.duration && (
              <span className="inline-flex items-center gap-1">
                <FiClock className="h-3.5 w-3.5 text-[#0E4A68]" />
                {trip.duration}
              </span>
            )}
          </div>
        </div>
        <span className="shrink-0 text-sm font-bold text-[#0E4A68]">
          {formatPrice(tripTotal)}
        </span>
      </div>

      {/* Itemized Price Breakdown */}
      <div className="border-t border-slate-100 pt-2 space-y-1 text-xs text-[#475569]">
        {trip.kind === "group" ? (
          <>
            {trip.adultsCount > 0 && (
              <div className="flex justify-between gap-2">
                <span>
                  Adults ({trip.adultsCount} x {formatPrice(trip.adultPrice)})
                </span>
                <span className="font-medium text-[#083952]">
                  {formatPrice(trip.adultsCount * trip.adultPrice)}
                </span>
              </div>
            )}
            {trip.childrenCount > 0 && (
              <div className="flex justify-between gap-2">
                <span>
                  Children ({trip.childrenCount} x {formatPrice(trip.childPrice)})
                </span>
                <span className="font-medium text-[#083952]">
                  {formatPrice(trip.childrenCount * trip.childPrice)}
                </span>
              </div>
            )}
            {trip.infantsCount > 0 && (
              <div className="flex justify-between gap-2">
                <span>
                  Infants ({trip.infantsCount} x {formatPrice(trip.infantPrice)})
                </span>
                <span className="font-medium text-[#083952]">
                  {formatPrice(trip.infantsCount * trip.infantPrice)}
                </span>
              </div>
            )}
          </>
        ) : (
          <>
            {trip.vehicleName && (
              <div className="flex justify-between gap-2">
                <span>Vehicle: {trip.vehicleName}</span>
                <span className="font-medium text-[#083952]">
                  {formatPrice(trip.vehiclePrice)}
                </span>
              </div>
            )}
            {trip.selectedAttractions.map((att) => {
              const attTotal =
                att.adultPrice * trip.adultsCount +
                att.childPrice * trip.childrenCount +
                att.infantPrice * trip.infantsCount;
              return (
                <div key={att.id} className="flex justify-between gap-2">
                  <span>Attraction: {att.title}</span>
                  <span className="font-medium text-[#083952]">
                    {formatPrice(attTotal)}
                  </span>
                </div>
              );
            })}
            {trip.selectedExtraServices.map((ext) => {
              const extTotal =
                ext.adultPrice * trip.adultsCount +
                ext.childPrice * trip.childrenCount +
                ext.infantPrice * trip.infantsCount;
              return (
                <div key={ext.id} className="flex justify-between gap-2">
                  <span>Extra: {ext.title}</span>
                  <span className="font-medium text-[#083952]">
                    {formatPrice(extTotal)}
                  </span>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

export function TripsCartConfirmation({
  receipts,
  guestDetails,
  locale,
}: TripsCartConfirmationProps) {
  const dict = useClientDictionary();
  const tc = dict.cartPage.trips;
  const formatPrice = useCurrencyStore((s) => s.formatPrice);
  const whatsappPhone = useWhatsAppPhone();

  const totalUsd = receipts.reduce((sum, r) => sum + (r.totalPrice || 0), 0);
  const paymentLabel =
    guestDetails.paymentMethod === 2 ? tc.whatsAppDirect : tc.cashOnArrival;

  const waUrl = buildWhatsAppUrl(
    whatsappPhone,
    buildConfirmationMessage(receipts, guestDetails, paymentLabel, formatPrice, totalUsd)
  );

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-[#16A34A33] bg-white p-5 sm:p-8 shadow-sm space-y-6">
      <div className="text-center space-y-2">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#16A34A]">
          <FiCheckCircle className="h-9 w-9" />
        </div>
        <h2 className="text-2xl font-bold text-[#083952]">{tc.confirmedTitle}</h2>
        <p className="text-sm text-[#64748B]">{tc.confirmedSubtitle}</p>
      </div>

      {/* Guest & Pickup Summary */}
      <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5 text-left">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
          {tc.checkoutTitle}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm">
          <div>
            <span className="text-[#64748B]">{tc.fullName}: </span>
            <strong className="font-semibold text-[#083952]">{guestDetails.customerName}</strong>
          </div>
          {guestDetails.email.trim() && (
            <div className="truncate">
              <span className="text-[#64748B]">Email: </span>
              <strong className="font-semibold text-[#083952]">{guestDetails.email}</strong>
            </div>
          )}
          <div>
            <span className="text-[#64748B]">{tc.phone}: </span>
            <strong className="font-semibold text-[#083952]">{guestDetails.phone}</strong>
          </div>
          <div>
            <span className="text-[#64748B]">{tc.whatsApp}: </span>
            <strong className="font-semibold text-[#083952]">{guestDetails.whatsApp}</strong>
          </div>
          <div>
            <span className="text-[#64748B]">{tc.hotelName}: </span>
            <strong className="font-semibold text-[#083952]">
              {guestDetails.hotelName} (Room {guestDetails.roomNumber})
            </strong>
          </div>
          <div>
            <span className="text-[#64748B]">{tc.paymentMethod}: </span>
            <strong className="font-semibold text-[#083952]">{paymentLabel}</strong>
          </div>
        </div>
        {guestDetails.notes.trim() && (
          <div className="pt-1.5 border-t border-slate-200/70 text-xs sm:text-sm">
            <span className="text-[#64748B]">{tc.notes}: </span>
            <span className="text-[#083952]">{guestDetails.notes}</span>
          </div>
        )}
      </div>

      {/* Itemized Receipts */}
      <div className="space-y-4 text-left">
        {receipts.map((r) => (
          <div
            key={r.bookingReference}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white ${
                    r.kind === "private" ? "bg-[#DE7423]" : "bg-[#0E4A68]"
                  }`}
                >
                  {r.kind === "private" ? tc.privateBadge : tc.groupBadge}
                </span>
                <p className="text-sm sm:text-base font-bold text-[#083952]">
                  {r.bookingReference}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {r.pdfUrl && (
                  <a
                    href={r.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#0E4A6833] bg-white px-2.5 py-1 text-xs font-semibold text-[#0E4A68] hover:bg-slate-50 transition"
                  >
                    <FiFileText className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </a>
                )}
                <span className="text-base font-bold text-[#0E4A68]">
                  {formatPrice(r.totalPrice)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {r.trips.map((trip) => (
                <TripReceiptBreakdown
                  key={trip.cartItemId}
                  trip={trip}
                  formatPrice={formatPrice}
                />
              ))}
            </div>

            {typeof r.discountAmount === "number" && r.discountAmount > 0 && (
              <div className="flex items-center justify-between px-1 text-xs font-semibold text-[#16A34A]">
                <span>Discount Applied</span>
                <span>-{formatPrice(r.discountAmount)}</span>
              </div>
            )}
          </div>
        ))}

        <div className="flex items-center justify-between rounded-2xl bg-[#FFF8ED] border border-[#D48C2840] px-5 py-4 font-bold text-[#083952]">
          <span className="text-base">{tc.totalBooked}</span>
          <span className="text-xl text-[#0E4A68]">{formatPrice(totalUsd)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
        {waUrl && (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#15803D] transition"
          >
            <FaWhatsapp className="h-4.5 w-4.5" />
            <span>{tc.confirmOnWhatsApp}</span>
          </a>
        )}

        <Link
          href={`/${locale}/group-excursions`}
          className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-[#0E4A6840] bg-white px-6 py-3 text-sm font-semibold text-[#0E4A68] hover:bg-[#F8FAFC] transition"
        >
          {tc.browseMoreTrips}
        </Link>
      </div>
    </div>
  );
}
