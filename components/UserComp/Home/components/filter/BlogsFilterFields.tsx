"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface BlogsFilterFieldsProps {
  locale: string;
}

export function BlogsFilterFields({ locale }: BlogsFilterFieldsProps) {
  const router = useRouter();
  const dict = useClientDictionary();
  const hf = dict.homeFilter;

  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    const qs = params.toString();
    router.push(qs ? `/${locale}/Blogs?${qs}` : `/${locale}/Blogs`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-4"
    >
      <div className="relative sm:col-span-2 lg:col-span-3">
        <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={hf.blogSearchPlaceholder}
          className="h-11 w-full rounded-xl border border-[#08395220] bg-white pl-10 pr-3.5 text-sm text-[#083952] focus:border-[#0E4A68] focus:outline-none focus:ring-2 focus:ring-[#0E4A68]/15"
        />
      </div>

      <button
        type="submit"
        className="h-11 w-full rounded-xl bg-[#0E4A68] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#093247] active:scale-[0.98] cursor-pointer"
      >
        {hf.ctaBlogs}
      </button>
    </form>
  );
}
