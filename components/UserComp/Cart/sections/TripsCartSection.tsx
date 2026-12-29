"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { FiCompass, FiNavigation, FiTrash2 } from "react-icons/fi";
import { useTripCart } from "@/features/cart/useTripCart";
import { createGroupBooking } from "@/clientApi/groupBookingApi";
import { createPrivateBooking } from "@/clientApi/privateBookingApi";
import { extractErrorMessage } from "@/shared/utils/errorUtils";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { TripsCartList } from "../components/TripsCartList";
import {
  TripsCheckoutForm,
  type TripsCheckoutFormValues,
} from "../components/TripsCheckoutForm";
import {
  TripsCartConfirmation,
  type TripBookingReceipt,
} from "../components/TripsCartConfirmation";

interface TripsCartSectionProps {
  locale?: string;
}

function toIsoDate(dateStr: string): string {
  if (!dateStr) return new Date().toISOString();
  if (dateStr.includes("T")) return dateStr;
  return `${dateStr}T00:00:00.000Z`;
}

export function TripsCartSection({ locale = "en" }: TripsCartSectionProps) {
  const dict = useClientDictionary();
  const tc = dict.cartPage.trips;
  const {
    isHydrated,
    trips,
    groupTrips,
    privateTrips,
    tripCount,
    subtotalUsd,
    removeTrip,
    removeTripsByKind,
    clearTrips,
  } = useTripCart();

  const [form, setForm] = useState<TripsCheckoutFormValues>({
    customerName: "",
    email: "",
    phone: "",
    whatsApp: "",
    hotelName: "",
    roomNumber: "",
    paymentMethod: 1,
    notes: "",
    agreedToPrivacy: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipts, setReceipts] = useState<TripBookingReceipt[]>([]);
  const [confirmedGuest, setConfirmedGuest] =
    useState<TripsCheckoutFormValues | null>(null);

  const handleFieldChange = <K extends keyof TripsCheckoutFormValues>(
    field: K,
    value: TripsCheckoutFormValues[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (trips.length === 0) return;

    if (form.customerName.trim().length < 2) {
      toast.error(tc.nameRequired);
      return;
    }
    if (!form.phone.trim() || !form.whatsApp.trim()) {
      toast.error(tc.phoneRequired);
      return;
    }
    if (!form.hotelName.trim() || !form.roomNumber.trim()) {
      toast.error(tc.hotelRequired);
      return;
    }
    if (!form.agreedToPrivacy) {
      toast.error(dict.privacy.consent.requiredError);
      return;
    }

    setIsSubmitting(true);
    const createdReceipts: TripBookingReceipt[] = [];
    const errors: string[] = [];

    try {
      if (groupTrips.length > 0) {
        try {
          const res = await createGroupBooking({
            customerName: form.customerName.trim(),
            email: form.email.trim() || undefined,
            phone: form.phone.trim(),
            whatsApp: form.whatsApp.trim(),
            hotelName: form.hotelName.trim(),
            roomNumber: form.roomNumber.trim(),
            paymentMethod: form.paymentMethod,
            notes: form.notes.trim() || undefined,
            excursions: groupTrips.map((item) => ({
              excursionId: item.excursionId,
              excursionDate: toIsoDate(item.excursionDate),
              adultsCount: item.adultsCount,
              childrenCount: item.childrenCount,
              infantsCount: item.infantsCount,
            })),
          });
          const bookedGroupSnapshot = [...groupTrips];
          createdReceipts.push({
            kind: "group",
            bookingReference: res.bookingReference,
            totalPrice: res.finalPrice ?? res.totalPrice,
            discountAmount: res.discountAmount,
            currency: res.currency || "USD",
            pdfUrl: res.pdfUrl ?? undefined,
            trips: bookedGroupSnapshot,
          });
          removeTripsByKind("group");
        } catch (err) {
          errors.push(
            extractErrorMessage(err, "Failed to book group excursions.")
          );
        }
      }

      if (privateTrips.length > 0) {
        try {
          const res = await createPrivateBooking({
            customerName: form.customerName.trim(),
            email: form.email.trim() || undefined,
            phone: form.phone.trim(),
            whatsApp: form.whatsApp.trim(),
            hotelName: form.hotelName.trim(),
            roomNumber: form.roomNumber.trim(),
            paymentMethod: form.paymentMethod,
            notes: form.notes.trim() || undefined,
            excursions: privateTrips.map((item) => ({
              excursionId: item.excursionId,
              excursionDate: toIsoDate(item.excursionDate),
              adultsCount: item.adultsCount,
              childrenCount: item.childrenCount,
              infantsCount: item.infantsCount,
              attractionIds: item.selectedAttractions.map((a) => a.id),
              serviceIds: item.selectedExtraServices.map((s) => s.id),
            })),
          });
          const bookedPrivateSnapshot = [...privateTrips];
          createdReceipts.push({
            kind: "private",
            bookingReference: res.bookingReference,
            totalPrice: res.finalPrice ?? res.totalPrice,
            discountAmount: res.discountAmount,
            currency: res.currency || "USD",
            pdfUrl: res.pdfUrl ?? undefined,
            trips: bookedPrivateSnapshot,
          });
          removeTripsByKind("private");
        } catch (err) {
          errors.push(
            extractErrorMessage(err, "Failed to book private excursions.")
          );
        }
      }

      if (createdReceipts.length > 0) {
        setConfirmedGuest({
          ...form,
          customerName: form.customerName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          whatsApp: form.whatsApp.trim(),
          hotelName: form.hotelName.trim(),
          roomNumber: form.roomNumber.trim(),
          notes: form.notes.trim(),
        });
        setReceipts(createdReceipts);
        toast.success(tc.bookingSuccessToast);
      }
      if (errors.length > 0) {
        errors.forEach((msg) => toast.error(msg));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 py-12">
        <div className="h-64 animate-pulse rounded-3xl bg-white/70" />
      </div>
    );
  }

  if (receipts.length > 0 && trips.length === 0 && confirmedGuest) {
    return (
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
        <TripsCartConfirmation
          receipts={receipts}
          guestDetails={confirmedGuest}
          locale={locale}
        />
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <div className="rounded-3xl border border-[#08395215] bg-white p-8 sm:p-10 shadow-2xs space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF8ED] text-[#D48C28]">
            <FiCompass className="h-8 w-8" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#083952]">
            {tc.emptyTitle}
          </h2>
          <p className="text-sm text-[#64748B] max-w-md mx-auto">
            {tc.emptySubtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href={`/${locale}/group-excursions`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E4A68] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#093247] transition"
            >
              <FiCompass className="h-4 w-4" />
              <span>{tc.browseGroupTrips}</span>
            </Link>
            <Link
              href={`/${locale}/private-excursions`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#DE7423] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C9641B] transition"
            >
              <FiNavigation className="h-4 w-4" />
              <span>{tc.browsePrivateTrips}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 py-6 sm:py-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#083952]">
            {tc.sectionTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            {tc.sectionSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={clearTrips}
          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition cursor-pointer"
        >
          <FiTrash2 className="h-3.5 w-3.5" />
          <span>{tc.clearTripsCart}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <TripsCartList trips={trips} locale={locale} onRemove={removeTrip} />
        </div>
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <TripsCheckoutForm
            values={form}
            onChange={handleFieldChange}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            tripCount={tripCount}
            subtotalUsd={subtotalUsd}
            locale={locale}
          />
        </div>
      </div>
    </div>
  );
}

export default TripsCartSection;
