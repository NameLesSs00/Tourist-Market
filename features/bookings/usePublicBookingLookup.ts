"use client";

import { useQuery } from "@tanstack/react-query";
import { lookupPublicBookingByReference } from "@/clientApi/publicBookingLookupApi";
import type {
  PublicBookingFilterCategory,
  PublicBookingLookupResult,
} from "@/models/publicBookingLookup";

export const PUBLIC_BOOKING_LOOKUP_KEY = ["public-booking-lookup"] as const;

export function usePublicBookingLookup(
  reference: string,
  options?: {
    category?: PublicBookingFilterCategory;
    currency?: string;
  }
) {
  const cleanRef = reference.trim();
  const category = options?.category || "all";
  const currency = options?.currency || "USD";

  return useQuery<PublicBookingLookupResult | null>({
    queryKey: [...PUBLIC_BOOKING_LOOKUP_KEY, cleanRef, category, currency],
    queryFn: () =>
      lookupPublicBookingByReference(cleanRef, { category, currency }),
    enabled: cleanRef.length >= 3,
    retry: false,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });
}
