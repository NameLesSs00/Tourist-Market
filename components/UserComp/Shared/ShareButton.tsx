"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaFacebook,
  FaInstagram,
  FaTelegram,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { FiChevronDown, FiLink, FiShare2 } from "react-icons/fi";
import { toast } from "sonner";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

export interface ShareButtonProps {
  title?: string;
  className?: string;
}

export function ShareButton({ title, className = "" }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0,
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const dict = useClientDictionary();
  const t = dict.shareMenu;

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePosition = () => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const menuWidth = 230;
    const viewportW = window.innerWidth;
    const preferredLeft = rect.right - menuWidth;
    const clampedLeft = Math.max(
      12,
      Math.min(preferredLeft, viewportW - menuWidth - 12)
    );
    setCoords({
      top: rect.bottom + 8,
      left: clampedLeft,
    });
  };

  useEffect(() => {
    if (!isOpen) return;
    updatePosition();

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const handleScrollOrResize = () => {
      setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isOpen]);

  const getShareDetails = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const shareTitle =
      title || (typeof document !== "undefined" ? document.title : "");
    return { url, shareTitle };
  };

  const openExternal = (href: string) => {
    window.open(href, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  const handleCopy = async (successMsg = t.copied) => {
    const { url } = getShareDetails();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      toast.success(successMsg);
    } catch {
      toast.error(t.copyFailed);
    } finally {
      setIsOpen(false);
    }
  };

  const handleInstagramShare = async () => {
    const { url, shareTitle } = getShareDetails();
    if (!url) return;
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: shareTitle, url });
        setIsOpen(false);
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") {
          setIsOpen(false);
          return;
        }
      }
    }
    await handleCopy(t.instagramCopied);
  };

  const { url, shareTitle } = getShareDetails();
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(shareTitle);

  const items: Array<{
    key: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeStyle: React.CSSProperties;
    onClick: () => void;
  }> = [
    {
      key: "whatsapp",
      label: t.whatsapp,
      icon: FaWhatsapp,
      badgeStyle: { backgroundColor: "#25D366" },
      onClick: () =>
        openExternal(
          `https://wa.me/?text=${encodeURIComponent(`${shareTitle} ${url}`.trim())}`
        ),
    },
    {
      key: "facebook",
      label: t.facebook,
      icon: FaFacebook,
      badgeStyle: { backgroundColor: "#1877F2" },
      onClick: () =>
        openExternal(
          `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
        ),
    },
    {
      key: "instagram",
      label: t.instagram,
      icon: FaInstagram,
      badgeStyle: {
        background:
          "linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)",
      },
      onClick: handleInstagramShare,
    },
    {
      key: "x",
      label: t.x,
      icon: FaXTwitter,
      badgeStyle: { backgroundColor: "#000000" },
      onClick: () =>
        openExternal(
          `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`
        ),
    },
    {
      key: "telegram",
      label: t.telegram,
      icon: FaTelegram,
      badgeStyle: { backgroundColor: "#229ED9" },
      onClick: () =>
        openExternal(
          `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`
        ),
    },
  ];

  const menuPortal =
    mounted &&
    createPortal(
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            style={{ top: coords.top, left: coords.left }}
            role="menu"
            className="fixed z-[9999] w-[230px] overflow-hidden rounded-2xl border border-[#0E4A681A] bg-white py-1.5 shadow-[0px_14px_38px_rgba(8,57,82,0.16)]"
          >
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="menuitem"
                  onClick={item.onClick}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13.5px] font-medium text-[#1E293B] transition-colors hover:bg-[#F8FAFC] cursor-pointer"
                >
                  <span
                    style={item.badgeStyle}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white shadow-2xs"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="my-1 border-t border-slate-100" />

            <button
              type="button"
              role="menuitem"
              onClick={() => handleCopy(t.copied)}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13.5px] font-medium text-[#1E293B] transition-colors hover:bg-[#F8FAFC] cursor-pointer"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0E4A68] text-white shadow-2xs">
                <FiLink className="h-3.5 w-3.5" />
              </span>
              <span>{t.copyLink}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
    );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className={`inline-flex items-center gap-1.5 rounded-full border border-[#0E4A68]/20 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 text-sm font-semibold text-[#0E4A68] shadow-md transition-all hover:bg-white hover:border-[#0E4A68] focus:outline-none focus:ring-4 focus:ring-[#0E4A68]/15 active:scale-[0.98] cursor-pointer ${className}`}
      >
        <FiShare2 aria-hidden="true" className="h-3.5 w-3.5" />
        <span>{t.share}</span>
        <FiChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {menuPortal}
    </>
  );
}

export default ShareButton;
