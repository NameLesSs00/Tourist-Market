"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  useTransferFromLocations,
  useTransferToLocations,
} from "@/features/transferBookings/useClientTransferBooking";
import { TransferTripType } from "@/models/transferBooking";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface TransferFilterFieldsProps {
  locale: string;
  showMoreMobile?: boolean;
}

export function TransferFilterFields({
  locale,
  showMoreMobile = false,
}: TransferFilterFieldsProps) {
  const router = useRouter();
  const dict = useClientDictionary();
  const hf = dict.homeFilter;

  const { data: fromLocations = [] } = useTransferFromLocations(locale);
  const { data: toLocations = [] } = useTransferToLocations(locale);

  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");
  const [tripType, setTripType] = useState<string>(String(TransferTripType.OneWay));
  const [adults, setAdults] = useState("2");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (fromId) params.set("from", fromId);
    if (toId) params.set("to", toId);
    if (tripType) params.set("tripType", tripType);
    if (adults) params.set("adults", adults);
    const qs = params.toString();
    router.push(qs ? `/${locale}/services/transfer?${qs}` : `/${locale}/services/transfer`);
  };

  const inputClass =
    "h-11 w-full rounded-xl border border-[#08395220] bg-white px-3.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15";

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
    >
      <select
        value={fromId}
        onChange={(e) => setFromId(e.target.value)}
        aria-label={hf.fromLocation}
        className={`${inputClass} cursor-pointer`}
      >
        <option value="">
          {hf.fromLocation} ({hf.selectLocation})
        </option>
        {fromLocations.map((loc) => (
          <option key={loc.id} value={loc.id}>
            {loc.name}
          </option>
        ))}
      </select>

      <select
        value={toId}
        onChange={(e) => setToId(e.target.value)}
        aria-label={hf.toLocation}
        className={`${inputClass} cursor-pointer`}
      >
        <option value="">
          {hf.toLocation} ({hf.selectLocation})
        </option>
        {toLocations.map((loc) => (
          <option key={loc.id} value={loc.id}>
            {loc.name}
          </option>
        ))}
      </select>

      <select
        value={tripType}
        onChange={(e) => setTripType(e.target.value)}
        aria-label={hf.tripType}
        className={`${inputClass} cursor-pointer ${
          showMoreMobile ? "block" : "hidden sm:block"
        }`}
      >
        <option value={String(TransferTripType.OneWay)}>{hf.oneWay}</option>
        <option value={String(TransferTripType.RoundTrip)}>{hf.roundTrip}</option>
      </select>

      <select
        value={adults}
        onChange={(e) => setAdults(e.target.value)}
        aria-label={hf.adults}
        className={`${inputClass} cursor-pointer ${
          showMoreMobile ? "block" : "hidden sm:block"
        }`}
      >
        {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
          <option key={n} value={String(n)}>
            {n} {hf.adults}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="h-11 w-full rounded-xl bg-[#D48C28] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B9741A] active:scale-[0.98] cursor-pointer"
      >
        {hf.ctaTransfer}
      </button>
    </form>
  );
}
