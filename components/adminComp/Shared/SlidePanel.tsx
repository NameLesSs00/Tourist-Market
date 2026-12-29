"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMaximize2, FiMinimize2, FiX } from "react-icons/fi";

interface SlidePanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  /** Tailwind max-width class for the panel. */
  widthClassName?: string;
}

const WIDTH_UPGRADE_MAP: Record<string, string> = {
  "max-w-xl": "max-w-3xl",
  "max-w-2xl": "max-w-4xl",
  "max-w-3xl": "max-w-5xl",
};

/** Right-hand slide-in panel used for every create / edit flow in the admin. */
export function SlidePanel({
  open,
  onClose,
  title,
  subtitle,
  icon,
  children,
  footer,
  widthClassName = "max-w-4xl",
}: SlidePanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Reset expand state when closed so each new panel opens at its clean default width.
  useEffect(() => {
    if (!open) setIsExpanded(false);
  }, [open]);

  // Close on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const resolvedWidth = isExpanded
    ? "max-w-[94vw]"
    : WIDTH_UPGRADE_MAP[widthClassName] ?? widthClassName;

  const showExpandButton = widthClassName !== "max-w-md";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex justify-end">
          <motion.div
            key="overlay"
            className="absolute inset-0 bg-[#0F172A80] backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={`relative flex h-full w-full ${resolvedWidth} flex-col bg-[#FFFFFF] shadow-2xl transition-[max-width] duration-200 ease-out`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
          >
            <header className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-[#FFFFFF] px-6 sm:px-8 py-5 shrink-0">
              <div className="flex items-start gap-3 min-w-0">
                {icon && (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E4A681A] text-[#0E4A68]">
                    {icon}
                  </div>
                )}
                <div className="min-w-0">
                  <h2 className="font-poppins text-lg sm:text-xl font-semibold text-[#083952] truncate">
                    {title}
                  </h2>
                  {subtitle && (
                    <p className="mt-0.5 text-xs sm:text-sm text-[#64748B]">
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {showExpandButton && (
                  <button
                    type="button"
                    onClick={() => setIsExpanded((prev) => !prev)}
                    aria-label={isExpanded ? "Restore panel width" : "Expand panel to full width"}
                    title={isExpanded ? "Restore width" : "Expand width"}
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#083952] cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        <FiMinimize2 className="h-3.5 w-3.5" />
                        <span>Restore</span>
                      </>
                    ) : (
                      <>
                        <FiMaximize2 className="h-3.5 w-3.5" />
                        <span>Expand</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close panel"
                  className="rounded-lg p-2 text-[#94A3B8] transition-colors hover:bg-[#F1F5F9] hover:text-[#334155] cursor-pointer"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto overflow-x-hidden bg-[#F8FAFC]/50 px-6 sm:px-8 py-6 text-[15px] [&_input]:text-[15px] [&_textarea]:text-[15px] [&_select]:text-[15px] [&_label]:text-sm">
              {children}
            </div>

            {footer && (
              <footer className="flex items-center justify-end gap-3 border-t border-[#E2E8F0] bg-[#FFFFFF] px-6 sm:px-8 py-4 shrink-0">
                {footer}
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default SlidePanel;
