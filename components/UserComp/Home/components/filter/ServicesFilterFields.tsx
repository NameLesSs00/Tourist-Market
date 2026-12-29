"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import { SITE_SERVICES_CONFIG } from "@/components/UserComp/Services/config/siteServicesConfig";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface ServicesFilterFieldsProps {
  locale: string;
  showMoreMobile?: boolean;
}

export function ServicesFilterFields({
  locale,
  showMoreMobile = false,
}: ServicesFilterFieldsProps) {
  const router = useRouter();
  const dict = useClientDictionary();
  const hf = dict.homeFilter;

  const serviceOptions = [
    {
      slug: SITE_SERVICES_CONFIG.carRental.slug,
      label: dict.carRental.title,
    },
    {
      slug: SITE_SERVICES_CONFIG.realEstate.slug,
      label: dict.realEstate.title,
    },
    {
      slug: SITE_SERVICES_CONFIG.touristServices.slug,
      label: dict.touristServices.title,
    },
    {
      slug: SITE_SERVICES_CONFIG.vipAirport.slug,
      label: dict.vipAirport.title,
    },
  ];

  const [serviceSlug, setServiceSlug] = useState<string>(serviceOptions[0].slug);
  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetSlug = serviceSlug || serviceOptions[0].slug;
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    const qs = params.toString();
    router.push(
      qs
        ? `/${locale}/services/${targetSlug}?${qs}`
        : `/${locale}/services/${targetSlug}`
    );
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
          placeholder={hf.serviceSearchPlaceholder}
          className={`${inputClass} pl-10`}
        />
      </div>

      <select
        value={serviceSlug}
        onChange={(e) => setServiceSlug(e.target.value)}
        aria-label={hf.serviceType}
        className={`${inputClass} cursor-pointer ${
          showMoreMobile ? "block" : "hidden sm:block"
        }`}
      >
        {serviceOptions.map((opt) => (
          <option key={opt.slug} value={opt.slug}>
            {opt.label}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="h-11 w-full rounded-xl bg-[#0E4A68] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#093247] active:scale-[0.98] cursor-pointer"
      >
        {hf.ctaServices}
      </button>
    </form>
  );
}
