"use client";

import React, { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FiX } from "react-icons/fi";
import type { ServiceCardItem } from "../types";

export function filterServiceCardsByQuery(
  cards: ServiceCardItem[],
  query: string
): ServiceCardItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return cards;
  return cards.filter((card) => {
    const haystack = [card.title, card.description, card.badge]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function useServiceSearchQuery(): {
  query: string;
  clearQuery: () => void;
} {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const query = searchParams.get("search")?.trim() || "";

  const clearQuery = () => {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("search");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return { query, clearQuery };
}

export function ServiceSearchChip({
  query,
  count,
  onClear,
}: {
  query: string;
  count: number;
  onClear: () => void;
}) {
  const label = useMemo(() => `"${query}"`, [query]);
  if (!query) return null;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-6">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#0E4A6826] bg-white px-4 py-1.5 text-xs sm:text-sm font-medium text-[#083952] shadow-2xs">
        <span>
          Showing {count} {count === 1 ? "result" : "results"} for{" "}
          <strong className="font-semibold text-[#0E4A68]">{label}</strong>
        </span>
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search filter"
          className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0E4A6810] text-[#0E4A68] hover:bg-[#0E4A6820] cursor-pointer"
        >
          <FiX className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
