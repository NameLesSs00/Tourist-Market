"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import { useExcursionCategoriesQuery } from "@/features/groupExcursions/useClientGroupExcursions";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface ExcursionFilterFieldsProps {
  mode: "group" | "private";
  locale: string;
  showMoreMobile?: boolean;
}

export function ExcursionFilterFields({
  mode,
  locale,
  showMoreMobile = false,
}: ExcursionFilterFieldsProps) {
  const router = useRouter();
  const dict = useClientDictionary();
  const hf = dict.homeFilter;
  const tf =
    mode === "group"
      ? dict.groupExcursions.filter
      : dict.privateExcursions.filter;

  const { data: categories = [] } = useExcursionCategoriesQuery(
    locale,
    mode === "private"
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState("all");
  const [duration, setDuration] = useState("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (category !== "all") params.set("category", category);
    if (mode === "group" && price !== "all") params.set("price", price);
    if (duration !== "all") params.set("duration", duration);

    const base =
      mode === "group"
        ? `/${locale}/group-excursions`
        : `/${locale}/private-excursions`;
    const qs = params.toString();
    router.push(qs ? `${base}?${qs}` : base);
  };

  const inputClass =
    "h-11 w-full rounded-xl border border-[#08395220] bg-white px-3.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15";

  const extraClass = showMoreMobile ? "block" : "hidden sm:block";

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${
        mode === "group" ? "lg:grid-cols-5" : "lg:grid-cols-4"
      }`}
    >
      {/* Search */}
      <div className="relative">
        <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={hf.searchPlaceholder}
          className={`${inputClass} pl-10`}
        />
      </div>

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label={tf.allCategories}
        className={`${inputClass} cursor-pointer ${extraClass}`}
      >
        <option value="all">{tf.allCategories}</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* Price (Group only) */}
      {mode === "group" && (
        <select
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          aria-label={dict.groupExcursions.filter.allPrices}
          className={`${inputClass} cursor-pointer ${extraClass}`}
        >
          <option value="all">{dict.groupExcursions.filter.allPrices}</option>
          <option value="0-50">{dict.groupExcursions.filter.under50}</option>
          <option value="50-100">{dict.groupExcursions.filter.price50to100}</option>
          <option value="100+">{dict.groupExcursions.filter.price100plus}</option>
        </select>
      )}

      {/* Duration */}
      <select
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        aria-label={tf.allDurations}
        className={`${inputClass} cursor-pointer ${extraClass}`}
      >
        <option value="all">{tf.allDurations}</option>
        {mode === "group" ? (
          <>
            <option value="under-12">{dict.groupExcursions.filter.under12}</option>
            <option value="12-18">{dict.groupExcursions.filter.duration12to18}</option>
            <option value="18+">{dict.groupExcursions.filter.duration18plus}</option>
          </>
        ) : (
          <>
            <option value="under-6">{dict.privateExcursions.filter.under6}</option>
            <option value="6-12">{dict.privateExcursions.filter.duration6to12}</option>
            <option value="12-18">{dict.privateExcursions.filter.duration12to18}</option>
            <option value="18-plus">{dict.privateExcursions.filter.duration18plus}</option>
          </>
        )}
      </select>

      {/* Submit */}
      <button
        type="submit"
        className="h-11 w-full rounded-xl bg-[#D48C28] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B9741A] active:scale-[0.98] cursor-pointer"
      >
        {mode === "group" ? hf.ctaGroup : hf.ctaPrivate}
      </button>
    </form>
  );
}
