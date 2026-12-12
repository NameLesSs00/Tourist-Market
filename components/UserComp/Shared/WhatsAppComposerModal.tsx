"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useParams, usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { FiSend, FiX } from "react-icons/fi";
import { useWhatsAppModalStore } from "@/features/whatsapp/whatsappModalStore";
import { buildWhatsAppUrl, useWhatsAppPhone } from "@/features/whatsapp/useWhatsAppConfig";
import { buildWhatsAppPrefill } from "@/shared/utils/whatsappContext";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";

export function WhatsAppComposerModal() {
  const { isOpen, context, closeWhatsAppModal } = useWhatsAppModalStore();
  const phone = useWhatsAppPhone();
  const { brandName } = usePublicContactSettings();
  const pathname = usePathname();
  const params = useParams();
  const locale = (params?.local as string) || "en";
  const dict = useClientDictionary();
  const t = dict.whatsappModal;

  const [mounted, setMounted] = useState(false);
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const headingTitle =
      typeof document !== "undefined"
        ? document.querySelector("main h1")?.textContent?.trim() || ""
        : "";
    const docTitle = typeof document !== "undefined" ? document.title : "";
    const pageTitle = headingTitle || docTitle;
    const currentUrl = typeof window !== "undefined" ? window.location.href : "";
    const prefill = buildWhatsAppPrefill({
      pathname: pathname || "/",
      pageTitle,
      url: currentUrl,
      locale,
      brandName,
      context,
    });
    setMessage(prefill);

    const timer = setTimeout(() => {
      const el = textareaRef.current;
      if (el) {
        el.focus();
        const len = el.value.length;
        el.setSelectionRange(len, len);
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [isOpen, pathname, locale, brandName, context]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeWhatsAppModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeWhatsAppModal]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed || !phone) return;
    const waUrl = buildWhatsAppUrl(phone, trimmed);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    closeWhatsAppModal();
  };

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm font-poppins"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-composer-title"
      onClick={closeWhatsAppModal}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_rgba(15,23,42,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#0E6E5D] to-[#1FA855] px-6 py-4 text-white">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <FaWhatsapp className="h-5 w-5" />
            </div>
            <div>
              <h2 id="whatsapp-composer-title" className="text-base font-semibold leading-snug">
                {t.title}
              </h2>
              <p className="text-xs text-white/85">{t.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeWhatsAppModal}
            aria-label={t.cancelBtn}
            className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSend} className="p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="whatsapp-composer-textarea"
              className="text-sm font-semibold text-[#0E4A68]"
            >
              {t.messageLabel}
            </label>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1FA855]" />
              <span className="max-w-[220px] truncate">
                {context?.itemTitle ? context.itemTitle : t.contextBadge}
              </span>
            </span>
          </div>

          <div>
            <textarea
              ref={textareaRef}
              id="whatsapp-composer-textarea"
              rows={7}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.placeholder}
              className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 transition focus:border-[#128C7E] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#128C7E]/15"
            />
            <p className="mt-2 text-xs text-slate-500">{t.hint}</p>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={closeWhatsAppModal}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 cursor-pointer"
            >
              {t.cancelBtn}
            </button>
            <button
              type="submit"
              disabled={!message.trim() || !phone}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1FA855] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#199349] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <FiSend className="h-4 w-4" />
              <span>{t.sendBtn}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
