import axios from "axios";
import apiClient from "./apiConfig";
import { extractErrorMessage } from "@/shared/utils/errorUtils";

export type BookingReportType =
  | "group-excursions"
  | "private-excursions"
  | "product-bookings"
  | "service-bookings"
  | "real-estate-bookings"
  | "tourist-service-bookings"
  | "car-rental-bookings"
  | "vip-hurghada-bookings";

export type BookingReportFormat = "pdf" | "excel";

export interface BookingReportFilters {
  fromDate?: string;
  toDate?: string;
  status?: number;
}

interface BookingReportEndpoint {
  path: string;
  usesPascalCaseParams: boolean;
}

const REPORT_ENDPOINTS: Record<BookingReportType, BookingReportEndpoint> = {
  "group-excursions": {
    path: "/bookings/excursions/group/export/pdf",
    usesPascalCaseParams: true,
  },
  "private-excursions": {
    path: "/bookings/excursions/private/export/pdf",
    usesPascalCaseParams: true,
  },
  "product-bookings": {
    path: "/product-bookings/export/pdf",
    usesPascalCaseParams: true,
  },
  "service-bookings": {
    path: "/services/bookings/export/pdf",
    usesPascalCaseParams: false,
  },
  "real-estate-bookings": {
    path: "/services/bookings/real-estate/export/pdf",
    usesPascalCaseParams: false,
  },
  "tourist-service-bookings": {
    path: "/services/bookings/tourist-service/export/pdf",
    usesPascalCaseParams: false,
  },
  "car-rental-bookings": {
    path: "/services/bookings/car-rental/export/pdf",
    usesPascalCaseParams: false,
  },
  "vip-hurghada-bookings": {
    path: "/services/bookings/vip-hurghada/export/pdf",
    usesPascalCaseParams: false,
  },
};

function dateTimeBoundary(date: string, endOfDay: boolean): string {
  return `${date}T${endOfDay ? "23:59:59.999" : "00:00:00.000"}Z`;
}

export async function getBookingReport(
  report: BookingReportType,
  format: BookingReportFormat,
  filters: BookingReportFilters
): Promise<Blob> {
  const endpoint = REPORT_ENDPOINTS[report];
  const params: Record<string, string | number> = {};

  if (filters.fromDate) {
    params[endpoint.usesPascalCaseParams ? "FromDate" : "fromDate"] =
      dateTimeBoundary(filters.fromDate, false);
  }
  if (filters.toDate) {
    params[endpoint.usesPascalCaseParams ? "ToDate" : "toDate"] =
      dateTimeBoundary(filters.toDate, true);
  }
  if (filters.status !== undefined) {
    params[endpoint.usesPascalCaseParams ? "Status" : "status"] = filters.status;
  }

  try {
    const reportPath = endpoint.path.replace(/\/pdf$/, `/${format}`);
    const { data } = await apiClient.get<Blob>(reportPath, {
      params,
      responseType: "blob",
      headers: {
        Accept:
          format === "pdf"
            ? "application/pdf"
            : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel",
      },
    });

    if (data.size === 0) {
      throw new Error(`The server returned an empty ${format.toUpperCase()} file.`);
    }

    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.data instanceof Blob) {
      const body = await error.response.data.text();
      let payload: unknown = body;

      try {
        payload = JSON.parse(body);
      } catch {
        // Keep plain-text API errors readable.
      }

      throw new Error(extractErrorMessage(payload, "Unable to export this report."));
    }

    throw error;
  }
}
