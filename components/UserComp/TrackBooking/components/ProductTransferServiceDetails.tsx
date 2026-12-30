"use client";

import React from "react";
import { FiCalendar, FiMapPin, FiPackage, FiTruck, FiUser } from "react-icons/fi";
import type {
  PublicProductBookingDto,
  PublicServiceBookingDto,
  PublicTransferBookingDto,
} from "@/models/publicBookingLookup";
import { useCurrencyStore } from "@/features/currencies/currencyStore";

function formatDate(raw?: string | null): string {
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

export function ProductLookupDetails({
  booking,
}: {
  booking: PublicProductBookingDto;
}) {
  const formatPrice = useCurrencyStore((s) => s.formatPrice);
  const items = booking.items || [];
  const shipping = booking.shippingFee ?? booking.deliveryFee ?? 0;
  const total = booking.finalPrice ?? booking.totalAmount ?? 0;

  return (
    <div className="p-5 sm:p-7 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm">
        <div className="space-y-1">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <FiUser size={13} /> Customer
          </p>
          <p className="font-semibold text-[#083952]">
            {booking.customerName || booking.name || "-"}
          </p>
          {booking.phoneNumber && (
            <p className="text-xs text-slate-600">Phone: {booking.phoneNumber}</p>
          )}
          {booking.email && (
            <p className="text-xs text-slate-600">Email: {booking.email}</p>
          )}
        </div>

        <div className="space-y-1">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <FiMapPin size={13} /> Hotel Delivery
          </p>
          <p className="font-semibold text-[#083952]">
            {booking.hotelName || "-"}
            {booking.roomNumber ? ` (Room ${booking.roomNumber})` : ""}
          </p>
          {booking.hotelArea && (
            <p className="text-xs text-slate-600">Area: {booking.hotelArea}</p>
          )}
          {booking.deliveryDate && (
            <p className="text-xs text-slate-600">
              Delivery: {formatDate(booking.deliveryDate)}
              {booking.deliveryTime ? ` at ${booking.deliveryTime}` : ""}
            </p>
          )}
        </div>
      </div>

      {items.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#0E4A68]">
            <FiPackage size={14} /> Ordered Items ({items.length})
          </h3>
          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {items.map((item, idx) => (
              <div
                key={`${item.productId || idx}-${idx}`}
                className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-[#083952]">
                    {item.productName || item.title || "Product"}
                  </p>
                  <p className="text-xs text-slate-500">
                    Qty: {item.quantity ?? 1}
                    {typeof item.unitPrice === "number"
                      ? ` x ${formatPrice(item.unitPrice)}`
                      : ""}
                  </p>
                </div>
                <span className="font-bold text-[#0E4A68]">
                  {formatPrice(item.totalPrice ?? (item.unitPrice ?? 0) * (item.quantity ?? 1))}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-xl bg-[#FFF8ED] border border-[#D48C28]/35 p-4 space-y-1.5 text-sm">
        {shipping > 0 && (
          <div className="flex justify-between text-slate-600">
            <span>Delivery Fee</span>
            <span>{formatPrice(shipping)}</span>
          </div>
        )}
        <div className="flex justify-between items-center text-base font-extrabold text-[#083952]">
          <span>Total Amount</span>
          <span className="text-lg text-[#0E4A68]">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}

export function TransferLookupDetails({
  booking,
}: {
  booking: PublicTransferBookingDto;
}) {
  const formatPrice = useCurrencyStore((s) => s.formatPrice);
  const price = booking.finalPrice ?? booking.totalPrice ?? 0;

  return (
    <div className="p-5 sm:p-7 space-y-5">
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-sm">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          <FiTruck size={14} /> Transfer Route &amp; Vehicle
        </p>
        <p className="text-base font-bold text-[#083952]">
          {booking.fromLocationName || "Pickup"} &rarr; {booking.toLocationName || "Drop-off"}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600">
          {(booking.vehicleTypeName || booking.vehicleName) && (
            <span>Vehicle: {booking.vehicleTypeName || booking.vehicleName}</span>
          )}
          {booking.pickupDate && (
            <span>
              Pickup: {formatDate(booking.pickupDate)}
              {booking.pickupTime ? ` ${booking.pickupTime}` : ""}
            </span>
          )}
          {booking.returnDate && (
            <span>
              Return: {formatDate(booking.returnDate)}
              {booking.returnTime ? ` ${booking.returnTime}` : ""}
            </span>
          )}
          {booking.flightNumber && <span>Flight: {booking.flightNumber}</span>}
          {typeof booking.adults === "number" && (
            <span>
              Passengers: {booking.adults} Adults
              {booking.children ? `, ${booking.children} Children` : ""}
            </span>
          )}
          {typeof booking.luggageCount === "number" && (
            <span>Luggage: {booking.luggageCount}</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-4 text-xs sm:text-sm text-slate-700">
        <div>
          <span className="font-semibold text-[#0E4A68]">Passenger: </span>
          {booking.customerName || "-"}
        </div>
        {booking.phoneNumber && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Phone: </span>
            {booking.phoneNumber}
          </div>
        )}
        {booking.email && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Email: </span>
            {booking.email}
          </div>
        )}
        {booking.hotelName && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Hotel: </span>
            {booking.hotelName}
            {booking.roomNumber ? ` (Room ${booking.roomNumber})` : ""}
          </div>
        )}
      </div>

      {price > 0 && (
        <div className="rounded-xl bg-[#FFF8ED] border border-[#D48C28]/35 p-4 flex justify-between items-center text-base font-extrabold text-[#083952]">
          <span>Total Price</span>
          <span className="text-lg text-[#0E4A68]">{formatPrice(price)}</span>
        </div>
      )}
    </div>
  );
}

export function ServiceLookupDetails({
  booking,
}: {
  booking: PublicServiceBookingDto;
}) {
  return (
    <div className="p-5 sm:p-7 space-y-5">
      {booking.subServiceTitle && (
        <div className="rounded-xl border border-[#0E4A68]/20 bg-[#0E4A68]/5 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Selected Service
          </p>
          <p className="text-base font-bold text-[#083952]">
            {booking.subServiceTitle}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs sm:text-sm text-slate-700">
        <div>
          <span className="font-semibold text-[#0E4A68]">Name: </span>
          {booking.name || "-"}
        </div>
        {booking.country && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Country: </span>
            {booking.country}
          </div>
        )}
        {booking.hotel && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Hotel: </span>
            {booking.hotel}
            {booking.roomNo ? ` (Room ${booking.roomNo})` : ""}
          </div>
        )}
        {(booking.emailAddress || booking.email) && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Email: </span>
            {booking.emailAddress || booking.email}
          </div>
        )}
        {booking.date && (
          <div className="inline-flex items-center gap-1.5">
            <FiCalendar size={13} className="text-[#D48C28]" />
            <span>Date: {formatDate(booking.date)}</span>
          </div>
        )}
        {booking.numberOfDays && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Days: </span>
            {booking.numberOfDays}
          </div>
        )}
        {booking.timeFrom && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Time: </span>
            {booking.timeFrom}
            {booking.timeTo ? ` - ${booking.timeTo}` : ""}
          </div>
        )}
        {booking.flightNumber && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Flight: </span>
            {booking.flightNumber}
          </div>
        )}
        {booking.departureTime && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Departure: </span>
            {formatDate(booking.departureTime)}
          </div>
        )}
        {booking.noOfPersons && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Passengers: </span>
            {booking.noOfPersons}
          </div>
        )}
        {booking.destinationTo && (
          <div>
            <span className="font-semibold text-[#0E4A68]">Destination: </span>
            {booking.destinationTo}
          </div>
        )}
        {booking.note && (
          <div className="sm:col-span-2">
            <span className="font-semibold text-[#0E4A68]">Notes: </span>
            {booking.note}
          </div>
        )}
      </div>
    </div>
  );
}
