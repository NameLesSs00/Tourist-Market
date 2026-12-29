"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { FiCheck, FiChevronDown, FiSearch, FiX } from "react-icons/fi";
import type { CountryItem } from "@/models/country";

const SEARCH_LABELS: Record<string, { placeholder: string; empty: string }> = {
  en: { placeholder: "Search country or +code...", empty: "No matching countries found" },
  fr: { placeholder: "Rechercher un pays ou +indicatif...", empty: "Aucun pays trouvé" },
  de: { placeholder: "Land oder +Vorwahl suchen...", empty: "Keine Länder gefunden" },
  ru: { placeholder: "Поиск страны или +кода...", empty: "Страны не найдены" },
};

export interface SearchableCountrySelectProps {
  countries: CountryItem[];
  value: string;
  matchBy?: "id" | "name" | "code";
  onSelect: (country: CountryItem) => void;
  placeholder?: string;
  isLoading?: boolean;
  disabled?: boolean;
  required?: boolean;
  hasError?: boolean;
  locale?: string;
  buttonClassName?: string;
}

export function SearchableCountrySelect({
  countries,
  value,
  matchBy = "id",
  onSelect,
  placeholder = "Select country",
  isLoading = false,
  disabled = false,
  required = false,
  hasError = false,
  locale = "en",
  buttonClassName = "",
}: SearchableCountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const langKey = (locale || "en").toLowerCase().split("-")[0];
  const labels = SEARCH_LABELS[langKey] || SEARCH_LABELS.en;

  const selected = useMemo(() => {
    if (!value) return undefined;
    const normalized = value.trim().toLowerCase();
    return countries.find((c) => {
      if (matchBy === "id") return c.id === value;
      if (matchBy === "code") return c.code.toLowerCase() === normalized;
      return c.name.toLowerCase() === normalized;
    });
  }, [countries, value, matchBy]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    const digits = q.replace(/^\+/, "");
    return countries.filter((c) => {
      const nameMatch = (c.name || "").toLowerCase().includes(q);
      const codeMatch = (c.code || "").toLowerCase().includes(q);
      const phoneRaw = (c.phoneCode || "").toLowerCase();
      const phoneDigits = phoneRaw.replace(/^\+/, "");
      const phoneMatch =
        phoneRaw.includes(q) || (digits.length > 0 && phoneDigits.includes(digits));
      return nameMatch || codeMatch || phoneMatch;
    });
  }, [countries, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
    setQuery("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const handleSelect = (country: CountryItem) => {
    onSelect(country);
    setOpen(false);
    setQuery("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        if (!disabled && !isLoading) setOpen(true);
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      handleSelect(filtered[activeIndex]);
    }
  };

  const displayLabel = selected
    ? selected.name
    : value && matchBy === "name"
    ? value
    : "";

  return (
    <div ref={containerRef} className="relative w-full" onKeyDown={handleKeyDown}>
      {/* Hidden input for native HTML5 form validation when required */}
      {required && (
        <input
          type="text"
          tabIndex={-1}
          aria-hidden="true"
          required
          readOnly
          value={selected ? selected.id : matchBy === "name" ? value : ""}
          className="sr-only"
        />
      )}

      <button
        type="button"
        disabled={disabled || isLoading}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={
          buttonClassName ||
          `w-full h-11 px-3.5 rounded-lg border text-sm bg-white flex items-center justify-between gap-2 text-left transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
            hasError
              ? "border-rose-400 focus:border-rose-500"
              : "border-[#888888]/60 focus:border-[#0E4A68]"
          }`
        }
      >
        <span className="flex items-center gap-2 min-w-0 truncate">
          {selected ? (
            <>
              <span className="shrink-0 inline-flex items-center justify-center rounded bg-[#0E4A68]/10 px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-[#0E4A68]">
                {selected.code}
              </span>
              <span className="truncate font-medium text-[#0E4A68]">
                {selected.name}
              </span>
              {selected.phoneCode && (
                <span className="shrink-0 text-xs text-slate-500">
                  ({selected.phoneCode})
                </span>
              )}
            </>
          ) : displayLabel ? (
            <span className="truncate font-medium text-[#0E4A68]">
              {displayLabel}
            </span>
          ) : (
            <span className="truncate text-[#00000066]">
              {isLoading ? "Loading..." : placeholder}
            </span>
          )}
        </span>
        <FiChevronDown
          className={`shrink-0 text-slate-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          size={16}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-1.5 rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2 bg-slate-50/70">
            <FiSearch className="shrink-0 text-slate-400" size={15} />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.placeholder}
              className="w-full bg-transparent text-sm text-[#083952] placeholder:text-slate-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <FiX size={14} />
              </button>
            )}
          </div>

          <ul className="max-h-60 overflow-y-auto py-1 divide-y divide-slate-50">
            {filtered.length === 0 ? (
              <li className="px-3.5 py-4 text-center text-xs text-slate-500">
                {labels.empty}
              </li>
            ) : (
              filtered.map((country, idx) => {
                const isSelected = selected?.id === country.id;
                const isActive = idx === activeIndex;
                return (
                  <li key={country.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(country)}
                      className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#0E4A68]/10 text-[#0E4A68] font-semibold"
                          : isActive
                          ? "bg-slate-100 text-[#083952]"
                          : "text-[#083952] hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0 truncate">
                        <span className="shrink-0 w-7 text-center rounded bg-slate-100 px-1 py-0.5 text-[10px] font-bold tracking-wide text-[#0E4A68]">
                          {country.code}
                        </span>
                        <span className="truncate">{country.name}</span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {country.phoneCode && (
                          <span className="text-xs font-medium text-slate-500">
                            {country.phoneCode}
                          </span>
                        )}
                        {isSelected && <FiCheck className="text-[#0E4A68]" size={14} />}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default SearchableCountrySelect;
