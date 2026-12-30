"use client";

import React, { useState } from "react";
import {
  FiCheck,
  FiCopy,
  FiDownload,
  FiShare2,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { toast } from "sonner";
import type { PublicBookingLookupResult, PublicBookingType } from "@/models/publicBookingLookup";
import { buildWhatsAppUrl, useWhatsAppPhone } from "@/features/whatsapp/useWhatsAppConfig";

const TYPE_LABELS: Record<PublicBookingType, string> = {
  group: "Group Excursion",
  private: "Private Excursion",
  product: "Hotel Delivery",
  transfer: "Airport / City Transfer",
  "real-estate": "Real Estate",
  "tourist-service": "Tourist Service",
  "car-rental": "Car Rental",
  "vip-hurghada": "VIP Hurghada Airport",
};

function resolveStatusBadge(status: number | string): {
  label: string;
  classes: string;
} {
  const str = String(status).trim().toLowerCase();
  if (str === "2" || str === "confirmed") {
    return {
      label: "Confirmed",
      classes: "bg-emerald-100 text-emerald-800 border-emerald-200",
    };
  }
  if (str === "3" || str === "completed" || str === "delivered") {
    return {
      label: "Completed",
      classes: "bg-sky-100 text-sky-800 border-sky-200",
    };
  }
  if (str === "4" || str === "cancelled" || str === "canceled") {
    return {
      label: "Cancelled",
      classes: "bg-rose-100 text-rose-800 border-rose-200",
    };
  }
  return {
    label: "Pending",
    classes: "bg-amber-100 text-amber-800 border-amber-200",
  };
}

interface BookingStatusHeaderProps {
  result: PublicBookingLookupResult;
}

export function BookingStatusHeader({ result }: BookingStatusHeaderProps) {
  const [copied, setCopied] = useState(false);
  const waPhone = useWhatsAppPhone();
  const badge = resolveStatusBadge(result.status);
  const typeLabel = TYPE_LABELS[result.type] || "Booking";

  const createdLabel = result.createdAt
    ? new Date(result.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.bookingReference);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSharePdf = async () => {
    if (!result.pdfUrl) return;
    const shareTitle = `${typeLabel} Ticket (${result.bookingReference})`;
    const shareText = `Booking Reference: ${result.bookingReference}`;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: result.pdfUrl,
        });
        return;
      } catch (err) {
        // Ignore user cancellation
        if ((err as Error)?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(result.pdfUrl);
      toast.success("PDF ticket link copied to clipboard.");
    } catch {
      window.open(result.pdfUrl, "_blank", "noopener,noreferrer");
    }
  };

  const waUrl = waPhone
    ? buildWhatsAppUrl(
        waPhone,
        [
          `Hello! Here is my ${typeLabel} booking.`,
          `Reference: ${result.bookingReference}`,
          result.customerName ? `Name: ${result.customerName}` : "",
          result.pdfUrl ? `PDF Ticket: ${result.pdfUrl}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      )
    : "";

  return (
    <div className="rounded-t-2xl bg-gradient-to-r from-[#083952] to-[#0E4A68] p-5 sm:px-7 sm:py-6 text-white">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#D48C28] px-3 py-0.5 text-xs font-bold text-[#083952]">
              {typeLabel}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold ${badge.classes}`}
            >
              {badge.label}
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-nowrap">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight truncate">
              {result.bookingReference}
            </h2>
            <button
              type="button"
              onClick={handleCopy}
              title="Copy reference"
              className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/25 transition cursor-pointer whitespace-nowrap"
            >
              {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          {createdLabel && (
            <p className="text-xs text-white/75">Booked on {createdLabel}</p>
          )}
        </div>

        <div className="flex flex-wrap md:flex-nowrap items-center gap-2 shrink-0">
          {result.pdfUrl && (
            <>
              <a
                href={result.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D48C28] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#B9741A] transition shadow-sm whitespace-nowrap"
              >
                <FiDownload size={15} className="shrink-0" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={handleSharePdf}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/25 transition cursor-pointer whitespace-nowrap"
              >
                <FiShare2 size={15} className="shrink-0" />
                <span>Share</span>
              </button>
            </>
          )}

          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#15803D] transition shadow-sm whitespace-nowrap"
            >
              <FaWhatsapp size={15} className="shrink-0" />
              <span>WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookingStatusHeader;
