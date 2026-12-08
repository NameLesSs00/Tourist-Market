"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import { useClientProductSubcategoriesQuery } from "@/features/productCategories/useClientProductCategories";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface ProductsFilterFieldsProps {
  locale: string;
  showMoreMobile?: boolean;
}

export function ProductsFilterFields({
  locale,
  showMoreMobile = false,
}: ProductsFilterFieldsProps) {
  const router = useRouter();
  const dict = useClientDictionary();
  const hf = dict.homeFilter;

  const { data: subcategories = [] } = useClientProductSubcategoriesQuery(
    undefined,
    locale
  );

  const [search, setSearch] = useState("");
  const [subcategoryId, setSubcategoryId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (subcategoryId) params.set("subcategoryId", subcategoryId);
    const qs = params.toString();
    router.push(qs ? `/${locale}/hotel-deliveries?${qs}` : `/${locale}/hotel-deliveries`);
  };

  const inputClass =
    "h-11 w-full rounded-xl border border-[#08395220] bg-white px-3.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15";

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
    >
      <div className="relative lg:col-span-2">
        <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={hf.productSearchPlaceholder}
          className={`${inputClass} pl-10`}
        />
      </div>

      <select
        value={subcategoryId}
        onChange={(e) => setSubcategoryId(e.target.value)}
        aria-label={hf.allSubcategories}
        className={`${inputClass} cursor-pointer ${
          showMoreMobile ? "block" : "hidden sm:block"
        }`}
      >
        <option value="">{hf.allSubcategories}</option>
        {subcategories.map((sub) => (
          <option key={sub.id} value={String(sub.id)}>
            {sub.name}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="h-11 w-full rounded-xl bg-[#0E4A68] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#093247] active:scale-[0.98] cursor-pointer"
      >
        {hf.ctaProducts}
      </button>
    </form>
  );
}
