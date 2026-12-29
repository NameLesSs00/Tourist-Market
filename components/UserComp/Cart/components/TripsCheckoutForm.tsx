"use client";

import React from "react";
import { FiCheckCircle, FiLoader } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { useCurrencyStore } from "@/features/currencies/currencyStore";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { PrivacyConsentCheckbox } from "@/components/UserComp/Shared/PrivacyConsentCheckbox";
import { PhoneInputWithPrefix } from "@/components/UserComp/Shared/PhoneInputWithPrefix";

export interface TripsCheckoutFormValues {
  customerName: string;
  email: string;
  phone: string;
  whatsApp: string;
  hotelName: string;
  roomNumber: string;
  paymentMethod: 1 | 2;
  notes: string;
  agreedToPrivacy: boolean;
}

interface TripsCheckoutFormProps {
  values: TripsCheckoutFormValues;
  onChange: <K extends keyof TripsCheckoutFormValues>(
    field: K,
    value: TripsCheckoutFormValues[K]
  ) => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  tripCount: number;
  subtotalUsd: number;
  locale: string;
}

export function TripsCheckoutForm({
  values,
  onChange,
  onSubmit,
  isSubmitting,
  tripCount,
  subtotalUsd,
  locale,
}: TripsCheckoutFormProps) {
  const formatPrice = useCurrencyStore((s) => s.formatPrice);
  const dict = useClientDictionary();
  const tc = dict.cartPage.trips;

  const inputClass =
    "h-11 w-full rounded-xl border border-[#08395220] bg-white px-3.5 text-sm text-[#083952] placeholder:text-[#94A3B8] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15";

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-[#0839521A] bg-white p-5 sm:p-6 shadow-sm space-y-4"
    >
      <div className="border-b border-slate-100 pb-3">
        <h2 className="text-lg font-bold text-[#083952]">{tc.checkoutTitle}</h2>
        <p className="text-xs text-[#64748B] mt-0.5">{tc.checkoutSubtitle}</p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-[#083952] mb-1">
            {tc.fullName} *
          </label>
          <input
            type="text"
            required
            value={values.customerName}
            onChange={(e) => onChange("customerName", e.target.value)}
            placeholder={tc.fullNamePlaceholder}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#083952] mb-1">
            {tc.email}
          </label>
          <input
            type="email"
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder={tc.emailPlaceholder}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#083952] mb-1">
              {tc.phone} *
            </label>
            <PhoneInputWithPrefix
              value={values.phone}
              onChange={(val) => onChange("phone", val)}
              required
              locale={locale}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#083952] mb-1">
              {tc.whatsApp} *
            </label>
            <PhoneInputWithPrefix
              value={values.whatsApp}
              onChange={(val) => onChange("whatsApp", val)}
              required
              locale={locale}
              leftIcon={<FaWhatsapp className="h-4 w-4 text-[#16A34A]" />}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#083952] mb-1">
              {tc.hotelName} *
            </label>
            <input
              type="text"
              required
              value={values.hotelName}
              onChange={(e) => onChange("hotelName", e.target.value)}
              placeholder={tc.hotelPlaceholder}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#083952] mb-1">
              {tc.roomNumber} *
            </label>
            <input
              type="text"
              required
              value={values.roomNumber}
              onChange={(e) => onChange("roomNumber", e.target.value)}
              placeholder="e.g. 412"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#083952] mb-1.5">
            {tc.paymentMethod}
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onChange("paymentMethod", 1)}
              className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                values.paymentMethod === 1
                  ? "border-[#0E4A68] bg-[#0E4A68] text-white"
                  : "border-[#CBD5E1] bg-white text-[#083952] hover:bg-slate-50"
              }`}
            >
              {tc.cashOnArrival}
            </button>
            <button
              type="button"
              onClick={() => onChange("paymentMethod", 2)}
              className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                values.paymentMethod === 2
                  ? "border-[#16A34A] bg-[#16A34A] text-white"
                  : "border-[#CBD5E1] bg-white text-[#083952] hover:bg-slate-50"
              }`}
            >
              {tc.whatsAppDirect}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#083952] mb-1">
            {tc.notes}
          </label>
          <textarea
            rows={2}
            value={values.notes}
            onChange={(e) => onChange("notes", e.target.value)}
            placeholder={tc.notesPlaceholder}
            className="w-full rounded-xl border border-[#08395220] bg-white px-3.5 py-2.5 text-sm text-[#083952] placeholder:text-[#94A3B8] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
          />
        </div>
      </div>

      {/* Summary & Submit */}
      <div className="rounded-xl bg-[#FFF8ED] border border-[#D48C2840] p-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-[#475569]">
          <span>{tc.tripsSelected}</span>
          <span className="font-semibold text-[#083952]">{tripCount}</span>
        </div>
        <div className="flex items-center justify-between text-base font-bold text-[#083952] pt-1 border-t border-[#D48C2825]">
          <span>{tc.estimatedTotal}</span>
          <span className="text-[#0E4A68]">{formatPrice(subtotalUsd)}</span>
        </div>
      </div>

      <PrivacyConsentCheckbox
        checked={values.agreedToPrivacy}
        onChange={(checked) => onChange("agreedToPrivacy", checked)}
        locale={locale}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D48C28] py-3.5 text-sm sm:text-base font-bold text-white shadow-sm transition hover:bg-[#B9741A] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <FiLoader className="h-4.5 w-4.5 animate-spin" />
            <span>{tc.submitting}</span>
          </>
        ) : (
          <>
            <FiCheckCircle className="h-4.5 w-4.5" />
            <span>{tc.confirmTripsBtn}</span>
          </>
        )}
      </button>
    </form>
  );
}
