import apiClient from "./apiConfig";
import type {
  PublicBookingFilterCategory,
  PublicBookingLookupResult,
  PublicBookingType,
  PublicExcursionBookingDto,
  PublicProductBookingDto,
  PublicServiceBookingDto,
  PublicTransferBookingDto,
} from "@/models/publicBookingLookup";

const ENDPOINTS: Record<PublicBookingType, (ref: string) => string> = {
  group: (ref) => `/bookings/excursions/group/public/${encodeURIComponent(ref)}`,
  private: (ref) => `/bookings/excursions/private/public/${encodeURIComponent(ref)}`,
  product: (ref) => `/product-bookings/public/${encodeURIComponent(ref)}`,
  transfer: (ref) => `/transfer-bookings/public/${encodeURIComponent(ref)}`,
  "real-estate": (ref) =>
    `/services/bookings/real-estate/public/${encodeURIComponent(ref)}`,
  "tourist-service": (ref) =>
    `/services/bookings/tourist-service/public/${encodeURIComponent(ref)}`,
  "car-rental": (ref) =>
    `/services/bookings/car-rental/public/${encodeURIComponent(ref)}`,
  "vip-hurghada": (ref) =>
    `/services/bookings/vip-hurghada/public/${encodeURIComponent(ref)}`,
};

const ALL_TYPES: PublicBookingType[] = [
  "group",
  "private",
  "product",
  "transfer",
  "real-estate",
  "tourist-service",
  "car-rental",
  "vip-hurghada",
];

function unwrapPayload<T>(raw: unknown): T | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as { data?: T; success?: boolean; isSuccess?: boolean };
  if ("data" in obj) {
    if (obj.success === false || obj.isSuccess === false) return null;
    return obj.data ?? null;
  }
  return raw as T;
}

function guessTypesFromPrefix(ref: string): PublicBookingType[] {
  const upper = ref.trim().toUpperCase();
  if (upper.startsWith("GRP")) return ["group"];
  if (upper.startsWith("PRV") || upper.startsWith("PRI") || upper.startsWith("PVT")) {
    return ["private"];
  }
  if (upper.startsWith("TRF") || upper.startsWith("TRN")) return ["transfer"];
  if (upper.startsWith("PRD") || upper.startsWith("ORD") || upper.startsWith("PRO")) {
    return ["product"];
  }
  if (upper.startsWith("RE-") || upper.startsWith("RST")) return ["real-estate"];
  if (upper.startsWith("CAR")) return ["car-rental"];
  if (upper.startsWith("TRS") || upper.startsWith("TOU")) return ["tourist-service"];
  if (upper.startsWith("VIP")) return ["vip-hurghada"];
  return [];
}

function typesForCategory(category: PublicBookingFilterCategory): PublicBookingType[] {
  switch (category) {
    case "group":
      return ["group"];
    case "private":
      return ["private"];
    case "product":
      return ["product"];
    case "transfer":
      return ["transfer"];
    case "services":
      return ["real-estate", "tourist-service", "car-rental", "vip-hurghada"];
    default:
      return ALL_TYPES;
  }
}

async function tryFetchType(
  type: PublicBookingType,
  reference: string,
  currency: string
): Promise<PublicBookingLookupResult | null> {
  try {
    const params = type === "product" ? { currency } : undefined;
    const { data: raw } = await apiClient.get(ENDPOINTS[type](reference), {
      params,
    });
    const unwrapped = unwrapPayload<
      | PublicExcursionBookingDto
      | PublicProductBookingDto
      | PublicTransferBookingDto
      | PublicServiceBookingDto
    >(raw);

    if (!unwrapped) return null;

    const rec = unwrapped as Record<string, unknown>;
    const bookingReference =
      String(rec.bookingReference || "").trim() || reference.trim();
    const customerName = String(rec.customerName || rec.name || "").trim();
    const status = (rec.bookingStatus ?? rec.status ?? 1) as number | string;
    const createdAt = rec.createdAt ? String(rec.createdAt) : undefined;
    const pdfUrl = rec.pdfUrl ? String(rec.pdfUrl) : null;

    return {
      type,
      bookingReference,
      status,
      customerName,
      createdAt,
      pdfUrl,
      data: unwrapped,
    };
  } catch {
    return null;
  }
}

/**
 * Looks up a booking by its public reference across all 8 backend booking endpoints.
 * Uses reference-prefix fast-pathing (1 HTTP call when prefix matches), falling back
 * to parallel checks across the remaining allowed endpoints on miss.
 */
export async function lookupPublicBookingByReference(
  reference: string,
  options?: {
    category?: PublicBookingFilterCategory;
    currency?: string;
  }
): Promise<PublicBookingLookupResult | null> {
  const cleanRef = reference.trim();
  if (!cleanRef) return null;

  const currency = options?.currency || "USD";
  const allowed = typesForCategory(options?.category || "all");
  const guessed = guessTypesFromPrefix(cleanRef).filter((t) =>
    allowed.includes(t)
  );

  // 1. Fast path: try prefix-matched endpoint(s) first
  if (guessed.length > 0) {
    const primaryResults = await Promise.all(
      guessed.map((t) => tryFetchType(t, cleanRef, currency))
    );
    const hit = primaryResults.find(Boolean);
    if (hit) return hit;
  }

  // 2. Fallback: query remaining allowed endpoints in parallel
  const remaining = allowed.filter((t) => !guessed.includes(t));
  if (remaining.length === 0) return null;

  const fallbackResults = await Promise.all(
    remaining.map((t) => tryFetchType(t, cleanRef, currency))
  );
  return fallbackResults.find(Boolean) ?? null;
}
