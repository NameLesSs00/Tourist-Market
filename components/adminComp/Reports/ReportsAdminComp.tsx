"use client";

import { useState } from "react";
import { FiDownload, FiFileText } from "react-icons/fi";
import { toast } from "sonner";
import {
  getBookingReport,
  type BookingReportFormat,
  type BookingReportType,
} from "@/clientApi/bookingReportsApi";
import { extractErrorMessage } from "@/shared/utils/errorUtils";

interface BookingReportOption {
  id: BookingReportType;
  title: string;
  description: string;
  fileName: string;
}

const REPORT_FORMATS: { value: BookingReportFormat; label: string }[] = [
  { value: "pdf", label: "PDF" },
  { value: "excel", label: "Excel" },
];

const BOOKING_REPORTS: BookingReportOption[] = [
  {
    id: "group-excursions",
    title: "Group excursion bookings",
    description: "Bookings for group excursions.",
    fileName: "group-excursion-bookings",
  },
  {
    id: "private-excursions",
    title: "Private excursion bookings",
    description: "Bookings for private excursions.",
    fileName: "private-excursion-bookings",
  },
  {
    id: "product-bookings",
    title: "Product bookings",
    description: "Product orders and delivery bookings.",
    fileName: "product-bookings",
  },
  {
    id: "service-bookings",
    title: "All site service bookings",
    description: "Combined bookings across the site service categories.",
    fileName: "site-service-bookings",
  },
  {
    id: "real-estate-bookings",
    title: "Real estate bookings",
    description: "Bookings for real estate services.",
    fileName: "real-estate-bookings",
  },
  {
    id: "tourist-service-bookings",
    title: "Tourist service bookings",
    description: "Bookings for tourist services.",
    fileName: "tourist-service-bookings",
  },
  {
    id: "car-rental-bookings",
    title: "Car rental bookings",
    description: "Bookings for car rental services.",
    fileName: "car-rental-bookings",
  },
  {
    id: "vip-hurghada-bookings",
    title: "VIP airport bookings",
    description: "Bookings for VIP Hurghada airport services.",
    fileName: "vip-airport-bookings",
  },
];

const BOOKING_STATUSES = [
  { value: "", label: "All statuses" },
  { value: "1", label: "Pending" },
  { value: "2", label: "Confirmed" },
  { value: "3", label: "Completed" },
  { value: "4", label: "Cancelled" },
];

export function ReportsAdminComp() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [status, setStatus] = useState("");
  const [format, setFormat] = useState<BookingReportFormat>("pdf");
  const [downloading, setDownloading] = useState<BookingReportType | null>(
    null
  );

  const handleExport = async (report: BookingReportOption) => {
    if (fromDate && toDate && fromDate > toDate) {
      toast.error("The start date must be on or before the end date.");
      return;
    }

    setDownloading(report.id);
    try {
      const file = await getBookingReport(report.id, format, {
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        status: status ? Number(status) : undefined,
      });
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      const extension = format === "pdf" ? "pdf" : "xlsx";
      link.download = `${report.fileName}${fromDate ? `-${fromDate}` : ""}${toDate ? `-to-${toDate}` : ""}.${extension}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success(`${report.title} ${format.toUpperCase()} downloaded.`);
    } catch (error) {
      toast.error(extractErrorMessage(error, "Unable to export this report."));
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E4A6814] text-[#0E4A68]">
            <FiFileText className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-2xl font-semibold text-[#083952]">Reports</h1>
            <p className="mt-1 text-sm text-[#64748B]">
              Export booking reports as PDF or Excel, with optional date and status filters.
            </p>
          </div>
        </div>
      </header>

      <section
        aria-label="Report filters"
        className="grid gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:grid-cols-2 xl:grid-cols-4"
      >
        <label className="space-y-1.5 text-sm font-medium text-[#334155]">
          From date
          <input
            type="date"
            value={fromDate}
            max={toDate || undefined}
            onChange={(event) => setFromDate(event.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A6833]"
          />
        </label>

        <label className="space-y-1.5 text-sm font-medium text-[#334155]">
          To date
          <input
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(event) => setToDate(event.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A6833]"
          />
        </label>

        <label className="space-y-1.5 text-sm font-medium text-[#334155]">
          Booking status
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A6833]"
          >
            {BOOKING_STATUSES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="space-y-1.5">
          <legend className="text-sm font-medium text-[#334155]">
            File format
          </legend>
          <div className="flex h-[42px] gap-2">
            {REPORT_FORMATS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={format === option.value}
                onClick={() => setFormat(option.value)}
                className={`flex-1 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                  format === option.value
                    ? "border-[#0E4A68] bg-[#0E4A68] text-white"
                    : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0E4A68]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
      </section>

      <section
        aria-label="Booking reports"
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {BOOKING_REPORTS.map((report) => {
          const isDownloading = downloading === report.id;
          return (
            <article
              key={report.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm"
            >
              <div>
                <h2 className="font-semibold text-[#083952]">{report.title}</h2>
                <p className="mt-1 text-sm text-[#64748B]">
                  {report.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleExport(report)}
                disabled={downloading !== null}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E4A68] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#093247] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FiDownload className="h-4 w-4" />
                {isDownloading
                  ? `Preparing ${format.toUpperCase()}...`
                  : `Download ${format === "pdf" ? "PDF" : "Excel"}`}
              </button>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default ReportsAdminComp;
