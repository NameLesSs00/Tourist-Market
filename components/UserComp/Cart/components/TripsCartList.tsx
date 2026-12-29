"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiCalendar, FiClock, FiTrash2, FiUsers } from "react-icons/fi";
import {
  calculateTripCartItemTotalUsd,
  type TripCartItem,
} from "@/models/tripCart";
import { useCurrencyStore } from "@/features/currencies/currencyStore";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface TripsCartListProps {
  trips: TripCartItem[];
  locale: string;
  onRemove: (cartItemId: string) => void;
}

export function TripsCartList({ trips, locale, onRemove }: TripsCartListProps) {
  const formatPrice = useCurrencyStore((s) => s.formatPrice);
  const dict = useClientDictionary();
  const tc = dict.cartPage.trips;

  return (
    <div className="space-y-4">
      {trips.map((trip) => {
        const lineTotalUsd = calculateTripCartItemTotalUsd(trip);
        const detailHref =
          trip.kind === "group"
            ? `/${locale}/group-excursions/${trip.slug || trip.excursionId}`
            : `/${locale}/private-excursions/${trip.slug || trip.excursionId}`;

        const guestParts: string[] = [];
        if (trip.adultsCount > 0) guestParts.push(`${trip.adultsCount} ${tc.adults}`);
        if (trip.childrenCount > 0) guestParts.push(`${trip.childrenCount} ${tc.children}`);
        if (trip.infantsCount > 0) guestParts.push(`${trip.infantsCount} ${tc.infants}`);

        return (
          <div
            key={trip.cartItemId}
            className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-[#08395218] bg-white p-4 shadow-2xs"
          >
            {/* Thumbnail */}
            <Link
              href={detailHref}
              className="relative h-40 sm:h-28 sm:w-36 shrink-0 overflow-hidden rounded-xl bg-slate-100"
            >
              {trip.imageUrl ? (
                <Image
                  src={trip.imageUrl}
                  alt={trip.title}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                  {tc.noImage}
                </div>
              )}
              <span
                className={`absolute top-2 left-2 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white shadow-xs ${
                  trip.kind === "private" ? "bg-[#DE7423]" : "bg-[#0E4A68]"
                }`}
              >
                {trip.kind === "private" ? tc.privateBadge : tc.groupBadge}
              </span>
            </Link>

            {/* Details */}
            <div className="flex flex-1 flex-col justify-between gap-2 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <Link
                  href={detailHref}
                  className="text-base font-bold text-[#083952] hover:text-[#D48C28] transition-colors line-clamp-2"
                >
                  {trip.title}
                </Link>
                <button
                  type="button"
                  onClick={() => onRemove(trip.cartItemId)}
                  aria-label={tc.removeTrip}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer shrink-0"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <FiCalendar className="h-3.5 w-3.5 text-[#D48C28]" />
                  <strong className="font-semibold text-[#083952]">{trip.excursionDate}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiUsers className="h-3.5 w-3.5 text-[#0E4A68]" />
                  <span>{guestParts.join(", ")}</span>
                </span>
                {trip.duration && (
                  <span className="inline-flex items-center gap-1.5">
                    <FiClock className="h-3.5 w-3.5 text-[#0E4A68]" />
                    <span>{trip.duration}</span>
                  </span>
                )}
              </div>

              {trip.kind === "private" && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {trip.vehicleName && (
                    <span className="rounded-md bg-[#FFF8ED] border border-[#DE742333] px-2 py-0.5 text-[11px] font-medium text-[#083952]">
                      {trip.vehicleName}
                    </span>
                  )}
                  {trip.selectedAttractions.map((att) => (
                    <span
                      key={att.id}
                      className="rounded-md bg-[#0E4A680D] px-2 py-0.5 text-[11px] font-medium text-[#0E4A68]"
                    >
                      {att.title}
                    </span>
                  ))}
                  {trip.selectedExtraServices.map((ext) => (
                    <span
                      key={ext.id}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-[#475569]"
                    >
                      + {ext.title}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-end pt-1 border-t border-slate-100">
                <span className="text-base font-bold text-[#0E4A68]">
                  {formatPrice(lineTotalUsd)}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
