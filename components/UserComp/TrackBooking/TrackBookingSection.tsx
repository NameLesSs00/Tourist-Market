"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FiAlertCircle, FiLoader, FiSearch } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { usePublicBookingLookup } from "@/features/bookings/usePublicBookingLookup";
import { useCurrencyStore } from "@/features/currencies/currencyStore";
import { buildWhatsAppUrl, useWhatsAppPhone } from "@/features/whatsapp/useWhatsAppConfig";
import type {
  PublicExcursionBookingDto,
  PublicProductBookingDto,
  PublicServiceBookingDto,
  PublicTransferBookingDto,
} from "@/models/publicBookingLookup";
import { BookingStatusHeader } from "./components/BookingStatusHeader";
import { ExcursionLookupDetails } from "./components/ExcursionLookupDetails";
import {
  ProductLookupDetails,
  ServiceLookupDetails,
  TransferLookupDetails,
} from "./components/ProductTransferServiceDetails";

const COPY: Record<
  string,
  { title: string; subtitle: string; placeholder: string; btn: string; notFoundTitle: string; notFoundDesc: string }
> = {
  en: {
    title: "Track Your Booking",
    subtitle:
      "Enter your booking reference to check live status, view full itinerary details, and download your ticket.",
    placeholder: "Enter booking reference (e.g. GRP-20261229-D3DBFF)",
    btn: "Track Booking",
    notFoundTitle: "Booking Reference Not Found",
    notFoundDesc:
      "We could not find a booking matching that reference. Double-check the spelling or contact our support team on WhatsApp.",
  },
  fr: {
    title: "Suivre votre réservation",
    subtitle:
      "Saisissez votre référence de réservation pour vérifier son statut en direct et télécharger votre billet.",
    placeholder: "Référence de réservation (ex. GRP-20261229-D3DBFF)",
    btn: "Rechercher",
    notFoundTitle: "Référence introuvable",
    notFoundDesc:
      "Aucune réservation ne correspond à cette référence. Vérifiez l'orthographe ou contactez notre équipe sur WhatsApp.",
  },
  de: {
    title: "Buchung verfolgen",
    subtitle:
      "Geben Sie Ihre Buchungsreferenz ein, um den aktuellen Status einzusehen und Ihr Ticket herunterzuladen.",
    placeholder: "Buchungsreferenz eingeben (z. B. GRP-20261229-D3DBFF)",
    btn: "Buchung suchen",
    notFoundTitle: "Buchungsreferenz nicht gefunden",
    notFoundDesc:
      "Wir konnten keine Buchung mit dieser Referenz finden. Bitte überprüfen Sie die Eingabe oder kontaktieren Sie uns auf WhatsApp.",
  },
  ru: {
    title: "Отследить бронирование",
    subtitle:
      "Введите номер бронирования, чтобы проверить актуальный статус, детали заказа и скачать билет.",
    placeholder: "Номер бронирования (напр. GRP-20261229-D3DBFF)",
    btn: "Найти",
    notFoundTitle: "Бронирование не найдено",
    notFoundDesc:
      "Мы не нашли бронирование с таким номером. Проверьте правильность ввода или свяжитесь с поддержкой в WhatsApp.",
  },
};

interface TrackBookingSectionProps {
  locale?: string;
}

export function TrackBookingSection({ locale = "en" }: TrackBookingSectionProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const currency = useCurrencyStore((s) => s.selectedCurrency?.code || "USD");
  const waPhone = useWhatsAppPhone();

  const langKey = (locale || "en").toLowerCase().split("-")[0];
  const copy = COPY[langKey] || COPY.en;

  const initialRef = searchParams.get("ref")?.trim() || "";
  const [inputValue, setInputValue] = useState(initialRef);
  const [submittedRef, setSubmittedRef] = useState(initialRef);

  useEffect(() => {
    const paramRef = searchParams.get("ref")?.trim() || "";
    if (paramRef && paramRef !== submittedRef) {
      setInputValue(paramRef);
      setSubmittedRef(paramRef);
    }
  }, [searchParams, submittedRef]);

  const { data: result, isFetching, isFetched } = usePublicBookingLookup(
    submittedRef,
    { currency }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputValue.trim();
    if (!cleaned) return;
    setSubmittedRef(cleaned);
    const params = new URLSearchParams(searchParams.toString());
    params.set("ref", cleaned);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const supportWaUrl = waPhone
    ? buildWhatsAppUrl(
        waPhone,
        `Hello! I need help finding my booking reference: ${submittedRef}`
      )
    : "";

  return (
    <section className="w-full min-h-[calc(100vh-5rem)] bg-[#FFF8ED] py-10 sm:py-14 px-4 sm:px-6 lg:px-10 font-poppins">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header & Search Form */}
        <div className="rounded-2xl border border-[#083952]/15 bg-white p-6 sm:p-8 shadow-sm space-y-5">
          <div className="text-center space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#083952] tracking-tight">
              {copy.title}
            </h1>
            <p className="mx-auto max-w-xl text-xs sm:text-sm text-[#475569]">
              {copy.subtitle}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <FiSearch
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={copy.placeholder}
                className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-4 text-sm font-medium text-[#083952] placeholder:text-slate-400 focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
              />
            </div>

            <button
              type="submit"
              disabled={!inputValue.trim() || isFetching}
              className="h-12 shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E4A68] px-6 text-sm font-bold text-white hover:bg-[#083952] transition cursor-pointer disabled:opacity-50"
            >
              {isFetching ? (
                <FiLoader size={16} className="animate-spin" />
              ) : (
                <FiSearch size={16} />
              )}
              <span>{copy.btn}</span>
            </button>
          </form>
        </div>

        {/* Loading State */}
        {isFetching && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3 shadow-sm">
            <FiLoader className="mx-auto h-8 w-8 animate-spin text-[#0E4A68]" />
            <p className="text-sm font-semibold text-[#0E4A68]">
              Looking up booking {submittedRef}...
            </p>
          </div>
        )}

        {/* Not Found State */}
        {!isFetching && isFetched && submittedRef && !result && (
          <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center space-y-4 shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
              <FiAlertCircle size={24} />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#083952]">
                {copy.notFoundTitle}
              </h2>
              <p className="mx-auto max-w-md text-xs sm:text-sm text-slate-600">
                {copy.notFoundDesc}
              </p>
            </div>
            {supportWaUrl && (
              <a
                href={supportWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#15803D] transition"
              >
                <FaWhatsapp size={16} />
                <span>Contact Support on WhatsApp</span>
              </a>
            )}
          </div>
        )}

        {/* Matched Booking Result Ticket */}
        {!isFetching && result && (
          <div className="overflow-hidden rounded-2xl border border-[#083952]/15 bg-white shadow-md">
            <BookingStatusHeader result={result} />

            {(result.type === "group" || result.type === "private") && (
              <ExcursionLookupDetails
                booking={result.data as PublicExcursionBookingDto}
                isPrivate={result.type === "private"}
              />
            )}

            {result.type === "product" && (
              <ProductLookupDetails
                booking={result.data as PublicProductBookingDto}
              />
            )}

            {result.type === "transfer" && (
              <TransferLookupDetails
                booking={result.data as PublicTransferBookingDto}
              />
            )}

            {(result.type === "real-estate" ||
              result.type === "tourist-service" ||
              result.type === "car-rental" ||
              result.type === "vip-hurghada") && (
              <ServiceLookupDetails
                booking={result.data as PublicServiceBookingDto}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default TrackBookingSection;
