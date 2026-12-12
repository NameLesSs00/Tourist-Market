"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { CurrencySelector } from "./CurrencySelector";
import { LanguageSelector } from "./LanguageSelector";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { HeaderCartButton } from "./HeaderCartButton";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";

interface HeaderProps {
  currentLocale?: string;
}

export function Header({ currentLocale = "en" }: HeaderProps) {
  const pathname = usePathname();
  const { brandName } = usePublicContactSettings();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Automatically close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1150) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Must come after all hooks to keep hook order stable across routes.
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  // Detect active locale from pathname (e.g. /en/..., /fr/..., /de/..., /ru/...)
  const segments = pathname?.split("/").filter(Boolean) || [];
  const activeLocale =
    segments[0] && ["en", "ru", "de", "fr"].includes(segments[0])
      ? segments[0]
      : currentLocale;

  // Transparent header only on the home page (/<locale> and /<locale>/)
  const isHomePage = /^\/[a-z]{2,5}(\/)?$/.test(pathname ?? "");

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 w-full font-poppins font-poppins-semibold-16"
    >
      {/* Background layer: Isolated so backdrop-blur never traps fixed descendants */}
      <div
        className={`absolute inset-0 -z-10 transition-all duration-300 ${
          !isHomePage || isScrolled
            ? "bg-[#F4DAB6E6] backdrop-blur-md shadow-sm border-b border-[#0839521A]"
            : "bg-transparent border-b border-transparent pointer-events-none"
        }`}
      />

      <div className="flex h-20 w-full items-center justify-between px-4 sm:px-8 lg:px-6 xl:px-10 2xl:px-16">
        {/* Left: Brand Logo with subtle hover interaction */}
        <motion.div
          className="flex shrink-0 items-center"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
        >
          <Link href={`/${activeLocale}`} className="flex items-center">
            <Image
              src="/shared/logoHeader.svg"
              alt={brandName}
              width={200}
              height={50}
              priority
              className="h-10 w-auto min-w-[150px] sm:min-w-[180px] object-contain sm:h-12"
            />
          </Link>
        </motion.div>

        {/* Center: Desktop Navigation Links (1150px and above) */}
        <div className="hidden min-[1150px]:flex min-[1150px]:flex-1 min-[1150px]:items-center min-[1150px]:justify-center px-2 xl:px-4">
          <NavLinks currentLocale={activeLocale} />
        </div>

        {/* Right: Currency, Language Selectors & Mobile Hamburger Button */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 lg:gap-3">
          <div className="hidden items-center gap-1.5 sm:flex sm:gap-2.5">
            <CurrencySelector />
            <LanguageSelector currentLocale={activeLocale} />
          </div>
          <HeaderCartButton locale={activeLocale} />

          {/* Mobile & Tablet Hamburger Menu Button (< 1150px) */}
          <motion.button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            whileTap={{ scale: 0.9 }}
            aria-label="Open Navigation Menu"
            className="flex min-[1150px]:hidden rounded-xl p-1.5 sm:p-2.5 text-[#083952] hover:bg-[#FFFFFF33] focus:outline-none cursor-pointer shrink-0"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Full-Screen Mobile & Tablet Menu Overlay */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        currentLocale={activeLocale}
      />
    </motion.header>
  );
}

export default Header;
