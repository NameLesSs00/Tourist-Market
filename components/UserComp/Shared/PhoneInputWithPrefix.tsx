"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { FiCheck, FiChevronDown, FiSearch, FiX } from "react-icons/fi";
import type { CountryItem } from "@/models/country";
import { usePublicCountries } from "@/features/countries/usePublicCountries";

const SEARCH_LABELS: Record<string, { placeholder: string; empty: string }> = {
  en: { placeholder: "Search country or +code...", empty: "No matching countries found" },
  fr: { placeholder: "Rechercher un pays ou +indicatif...", empty: "Aucun pays trouvé" },
  de: { placeholder: "Land oder +Vorwahl suchen...", empty: "Keine Länder gefunden" },
  ru: { placeholder: "Поиск страны или +кода...", empty: "Страны не найдены" },
};

function normalizeDialPrefix(code?: string): string {
  if (!code) return "+20";
  const digits = code.replace(/\D/g, "");
  return digits ? `+${digits}` : "+20";
}

function findMatchingCountryByPhone(
  phoneValue: string,
  countries: CountryItem[]
): CountryItem | undefined {
  const cleaned = phoneValue.trim().replace(/\s+/g, "");
  if (!cleaned.startsWith("+")) return undefined;

  // Match longest prefix first (e.g., +1876 before +1, +380 before +3)
  const sorted = [...countries]
    .filter((c) => Boolean(c.phoneCode))
    .sort((a, b) => (b.phoneCode?.length || 0) - (a.phoneCode?.length || 0));

  return sorted.find((c) => {
    const prefix = normalizeDialPrefix(c.phoneCode);
    return cleaned.startsWith(prefix);
  });
}

export interface PhoneInputWithPrefixProps {
  value: string;
  onChange: (fullPhone: string) => void;
  locale?: string;
  countries?: CountryItem[];
  preferredCountryCode?: string;
  preferredPhoneCode?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
}

export function PhoneInputWithPrefix({
  value,
  onChange,
  locale = "en",
  countries: providedCountries,
  preferredCountryCode,
  preferredPhoneCode,
  placeholder = "100 000 0000",
  required = false,
  disabled = false,
  hasError = false,
  leftIcon,
  className = "",
}: PhoneInputWithPrefixProps) {
  const { countries: fetchedCountries } = usePublicCountries(locale);
  const allCountries = useMemo(
    () =>
      providedCountries && providedCountries.length > 0
        ? providedCountries
        : fetchedCountries,
    [providedCountries, fetchedCountries]
  );

  const defaultCountry = useMemo(() => {
    if (preferredCountryCode) {
      const byIso = allCountries.find(
        (c) => c.code.toUpperCase() === preferredCountryCode.toUpperCase()
      );
      if (byIso) return byIso;
    }
    if (preferredPhoneCode) {
      const norm = normalizeDialPrefix(preferredPhoneCode);
      const byDial = allCountries.find(
        (c) => normalizeDialPrefix(c.phoneCode) === norm
      );
      if (byDial) return byDial;
    }
    return (
      allCountries.find((c) => c.code.toUpperCase() === "EG") ||
      allCountries[0] || { id: "static-EG", code: "EG", phoneCode: "+20", name: "Egypt" }
    );
  }, [allCountries, preferredCountryCode, preferredPhoneCode]);

  const [selectedCode, setSelectedCode] = useState<string>(defaultCountry.code);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync prefix when a parent Country selector changes
  useEffect(() => {
    if (preferredCountryCode) {
      const match = allCountries.find(
        (c) => c.code.toUpperCase() === preferredCountryCode.toUpperCase()
      );
      if (match) setSelectedCode(match.code);
    } else if (preferredPhoneCode) {
      const norm = normalizeDialPrefix(preferredPhoneCode);
      const match = allCountries.find(
        (c) => normalizeDialPrefix(c.phoneCode) === norm
      );
      if (match) setSelectedCode(match.code);
    }
  }, [preferredCountryCode, preferredPhoneCode, allCountries]);

  // Sync prefix if the existing value already starts with a known dial code
  useEffect(() => {
    if (!value) return;
    const matched = findMatchingCountryByPhone(value, allCountries);
    if (matched) {
      const current = allCountries.find((c) => c.code === selectedCode);
      // Only override if prefix actually differs (preserves CA vs US for +1, KZ vs RU for +7)
      if (!current || normalizeDialPrefix(current.phoneCode) !== normalizeDialPrefix(matched.phoneCode)) {
        setSelectedCode(matched.code);
      }
    }
  }, [value, allCountries, selectedCode]);

  const activeCountry = useMemo(
    () =>
      allCountries.find((c) => c.code === selectedCode) || defaultCountry,
    [allCountries, selectedCode, defaultCountry]
  );

  const activePrefix = normalizeDialPrefix(activeCountry.phoneCode);

  // Derive local number portion (strip active prefix from full value)
  const localNumber = useMemo(() => {
    const trimmed = (value || "").trim();
    if (!trimmed) return "";
    if (trimmed.startsWith(activePrefix)) {
      return trimmed.slice(activePrefix.length).trimStart();
    }
    if (trimmed.startsWith("+")) {
      const matched = findMatchingCountryByPhone(trimmed, allCountries);
      if (matched) {
        return trimmed.slice(normalizeDialPrefix(matched.phoneCode).length).trimStart();
      }
    }
    return trimmed.replace(/^\+/, "");
  }, [value, activePrefix, allCountries]);

  const langKey = (locale || "en").toLowerCase().split("-")[0];
  const labels = SEARCH_LABELS[langKey] || SEARCH_LABELS.en;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allCountries;
    const digits = q.replace(/^\+/, "");
    return allCountries.filter((c) => {
      const nameMatch = (c.name || "").toLowerCase().includes(q);
      const codeMatch = (c.code || "").toLowerCase().includes(q);
      const phoneRaw = (c.phoneCode || "").toLowerCase();
      const phoneDigits = phoneRaw.replace(/^\+/, "");
      return (
        nameMatch ||
        codeMatch ||
        phoneRaw.includes(q) ||
        (digits.length > 0 && phoneDigits.includes(digits))
      );
    });
  }, [allCountries, query]);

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

  const handlePrefixSelect = (country: CountryItem) => {
    setSelectedCode(country.code);
    const nextPrefix = normalizeDialPrefix(country.phoneCode);
    const digitsOnly = localNumber.replace(/\D/g, "");
    onChange(digitsOnly ? `${nextPrefix}${digitsOnly}` : nextPrefix);
    setOpen(false);
    setQuery("");
  };

  const handleLocalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // If user pasted a full international number starting with '+'
    if (raw.trim().startsWith("+")) {
      const matched = findMatchingCountryByPhone(raw, allCountries);
      if (matched) {
        setSelectedCode(matched.code);
      }
      const digits = raw.replace(/\D/g, "");
      onChange(digits ? `+${digits}` : "");
      return;
    }
    const digits = raw.replace(/\D/g, "");
    onChange(digits ? `${activePrefix}${digits}` : "");
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return;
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
      handlePrefixSelect(filtered[activeIndex]);
    }
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`} onKeyDown={handleDropdownKeyDown}>
      <div
        className={`flex items-stretch h-11 w-full rounded-lg border bg-white transition-colors focus-within:border-[#0E4A68] ${
          hasError ? "border-rose-400" : "border-[#888888]/60"
        } ${disabled ? "bg-gray-100 opacity-75" : ""}`}
      >
        {/* Searchable Dial Prefix Trigger */}
        <button
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="shrink-0 inline-flex items-center gap-1.5 px-2.5 border-r border-slate-200 bg-slate-50/80 hover:bg-slate-100 rounded-l-lg text-xs font-semibold text-[#0E4A68] transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span className="text-[10px] font-bold tracking-wide text-slate-500">
            {activeCountry.code}
          </span>
          <span>{activePrefix}</span>
          <FiChevronDown
            size={13}
            className={`text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {/* Local Phone Number Input */}
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required={required}
          disabled={disabled}
          value={localNumber}
          onChange={handleLocalChange}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-3 text-sm text-[#083952] placeholder:text-[#00000055] focus:outline-none disabled:cursor-not-allowed"
        />
      </div>

      {/* Searchable Dropdown */}
      {open && !disabled && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-1.5 min-w-[240px] rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden"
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
                const isSelected = activeCountry.code === country.code;
                const isActive = idx === activeIndex;
                return (
                  <li key={`${country.id}-${country.code}`}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handlePrefixSelect(country)}
                      className={`w-full px-3.5 py-2 text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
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
                        <span className="text-xs font-medium text-slate-500">
                          {normalizeDialPrefix(country.phoneCode)}
                        </span>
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

export default PhoneInputWithPrefix;
