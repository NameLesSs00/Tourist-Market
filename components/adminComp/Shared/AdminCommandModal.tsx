"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FiCornerDownLeft, FiSearch, FiX } from "react-icons/fi";
import { COMMAND_ITEMS } from "./adminNavConfig";

interface AdminCommandModalProps {
  open: boolean;
  isSuper: boolean;
  onClose: () => void;
}

export function AdminCommandModal({
  open,
  isSuper,
  onClose,
}: AdminCommandModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMAND_ITEMS.filter((item) => {
      if (item.superAdminOnly && !isSuper) return false;
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.keywords?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, isSuper]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        router.push(filtered[selectedIndex].href);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, filtered, selectedIndex, router, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]">
          <motion.div
            className="absolute inset-0 bg-[#0F172A80] backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick jump to admin page"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#0E4A6820] bg-white shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3.5">
              <FiSearch className="h-4.5 w-4.5 text-[#64748B] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to any module, booking tab, or setting..."
                className="w-full bg-transparent text-sm text-[#083952] placeholder-[#94A3B8] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1 text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#64748B]">
                  No matching modules found.
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const active = idx === selectedIndex;
                    return (
                      <li key={item.href}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => {
                            router.push(item.href);
                            onClose();
                          }}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? "bg-[#0E4A68] text-white"
                              : "text-[#083952] hover:bg-[#F1F5F9]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? "text-[#F4DAB6]" : "text-[#64748B]"
                              }`}
                            />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold">
                                {item.label}
                              </p>
                              <p
                                className={`truncate text-xs ${
                                  active ? "text-white/70" : "text-[#64748B]"
                                }`}
                              >
                                {item.group}
                              </p>
                            </div>
                          </div>
                          {active && (
                            <FiCornerDownLeft className="h-3.5 w-3.5 text-[#F4DAB6] shrink-0" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default AdminCommandModal;
