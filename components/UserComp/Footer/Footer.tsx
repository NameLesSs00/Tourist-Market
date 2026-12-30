"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, type Variants } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTelegramPlane,
  FaTiktok,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { useWhatsAppModalStore } from "@/features/whatsapp/whatsappModalStore";
import { cleanWhatsAppPhone } from "@/features/whatsapp/useWhatsAppConfig";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";

interface FooterProps {
  currentLocale?: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const columnVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

export function Footer({ currentLocale = "en" }: FooterProps) {
  const pathname = usePathname();
  const dict = useClientDictionary();
  const openWhatsAppModal = useWhatsAppModalStore((s) => s.openWhatsAppModal);
  const contactSettings = usePublicContactSettings();
  const phone = cleanWhatsAppPhone(contactSettings.phone);
  const whatsapp = cleanWhatsAppPhone(contactSettings.whatsapp);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  // Detect active locale from pathname (e.g. /en/..., /fr/..., /de/..., /ru/...)
  const segments = pathname?.split("/").filter(Boolean) || [];
  const activeLocale =
    segments[0] && ["en", "ru", "de", "fr"].includes(segments[0])
      ? segments[0]
      : currentLocale;

  const t = dict.footer;

  const quickLinks = [
    { label: t.quickLinks.home, href: `/${activeLocale}` },
    { label: t.quickLinks.services, href: `/${activeLocale}/services` },
    { label: t.quickLinks.blogs, href: `/${activeLocale}/Blogs` },
    { label: t.quickLinks.faq, href: `/${activeLocale}/faq` },
    { label: t.quickLinks.trackBooking, href: `/${activeLocale}/track-booking` },
    { label: t.quickLinks.contact, href: `/${activeLocale}/Contact` },
    { label: t.privacyPolicy, href: `/${activeLocale}/privacy` },
  ];

  const services = [
    { label: t.services.hotelDeliveries, href: `/${activeLocale}/hotel-deliveries` },
    { label: t.services.touristServices, href: `/${activeLocale}/services/tourist` },
    { label: t.services.realEstate, href: `/${activeLocale}/services/real-estate` },
    { label: t.services.carRental, href: `/${activeLocale}/services/car-rental` },
    { label: t.services.vipAirport, href: `/${activeLocale}/services/vip-airport` },
    { label: t.services.transferService, href: `/${activeLocale}/services/transfer` },
  ];

  // `href: null` renders as plain text. The location is a description, not a
  // destination, and an empty `href="#"` anchor is a link a crawler follows back
  // to the page it is already on.
  const contactItems: Array<{ label: string; href: string | null; isWhatsApp?: boolean }> = [
    ...(phone ? [{ label: `+${phone}`, href: `tel:+${phone}` }] : []),
    ...(whatsapp
      ? [{ label: t.contact.whatsAppChat, href: "#whatsapp", isWhatsApp: true }]
      : []),
    ...(contactSettings.email
      ? [{
          label: contactSettings.email,
          href: `mailto:${contactSettings.email}`,
        }]
      : []),
    ...(contactSettings.location
      ? [{ label: contactSettings.location, href: null }]
      : []),
  ];

  const socialLinks = [
    {
      icon: <FaFacebookF className="h-4 w-4" />,
      href: contactSettings.socials.facebook,
      label: "Facebook",
      style: { backgroundColor: "#1877F2" } as React.CSSProperties,
      ringClass: "",
    },
    {
      icon: <FaInstagram className="h-4 w-4" />,
      href: contactSettings.socials.instagram,
      label: "Instagram",
      style: {
        background:
          "linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)",
      } as React.CSSProperties,
      ringClass: "",
    },
    {
      icon: <FaXTwitter className="h-4 w-4" />,
      href: contactSettings.socials.x,
      label: "X",
      style: { backgroundColor: "#000000" } as React.CSSProperties,
      ringClass: "ring-1 ring-white/25",
    },
    {
      icon: <FaYoutube className="h-4 w-4" />,
      href: contactSettings.socials.youtube,
      label: "YouTube",
      style: { backgroundColor: "#FF0000" } as React.CSSProperties,
      ringClass: "",
    },
    {
      icon: <FaTelegramPlane className="h-4 w-4" />,
      href: contactSettings.socials.telegram,
      label: "Telegram",
      style: { backgroundColor: "#229ED9" } as React.CSSProperties,
      ringClass: "",
    },
    {
      icon: <FaTiktok className="h-4 w-4" />,
      href: contactSettings.socials.tiktok,
      label: "TikTok",
      style: { backgroundColor: "#000000" } as React.CSSProperties,
      ringClass: "ring-1 ring-white/25",
    },
  ].filter((link) => Boolean(link.href));

  return (
    <footer
      style={{ overflowAnchor: "none" }}
      className="w-full bg-[#0E4A68] text-white font-poppins overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 sm:px-10 lg:px-14 lg:py-16 xl:px-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1.1fr_1.35fr_0.9fr] lg:gap-8 xl:gap-12"
        >
          {/* Column 1: Logo & Tagline */}
          <motion.div variants={columnVariants} className="flex flex-col items-start">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link href={`/${activeLocale}`} className="mb-5 block">
                <Image
                  src="/shared/LogoFooter.svg"
                  alt={contactSettings.brandName}
                  width={175}
                  height={54}
                  className="h-auto w-[175px]"
                />
              </Link>
            </motion.div>
            <p className="font-poppins text-sm sm:text-[15px] leading-relaxed text-white/85 max-w-xs">
              {t.tagline}
            </p>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div variants={columnVariants}>
            <h3 className="font-poppins text-[20px] font-bold leading-[100%] text-white">
              {t.quickLinksTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                    <Link
                      href={link.href}
                      className="font-poppins-semibold-16 text-white transition-colors hover:text-[#F4DAB6]"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Services */}
          <motion.div variants={columnVariants}>
            <h3 className="font-poppins text-[20px] font-bold leading-[100%] text-white">
              {t.servicesTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                    <Link
                      href={service.href}
                      className="font-poppins-semibold-16 text-white transition-colors hover:text-[#F4DAB6]"
                    >
                      {service.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Contact Us */}
          <motion.div variants={columnVariants}>
            <h3 className="font-poppins text-[20px] font-bold leading-[100%] text-white">
              {t.contactTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {contactItems.map((item) => (
                <li key={item.label}>
                  <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                    {item.isWhatsApp ? (
                      <button
                        type="button"
                        onClick={() => openWhatsAppModal()}
                        className="font-poppins-semibold-16 text-white transition-colors hover:text-[#F4DAB6] cursor-pointer text-left"
                      >
                        {item.label}
                      </button>
                    ) : item.href ? (
                      <a
                        href={item.href}
                        className="font-poppins-semibold-16 text-white transition-colors hover:text-[#F4DAB6]"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span className="font-poppins-semibold-16 text-white">
                        {item.label}
                      </span>
                    )}
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 5: Follow Us */}
          <motion.div variants={columnVariants}>
            <h3 className="font-poppins text-[20px] font-bold leading-[100%] text-white">
              {t.followUsTitle}
            </h3>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.18 }}
                  style={social.style}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm transition-all hover:brightness-110 ${social.ringClass}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar: Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 border-t border-white/15 pt-7 text-center text-xs text-white/75"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>{t.copyright}</span>
            <span className="text-white/40">|</span>
            <Link
              href={`/${activeLocale}/privacy`}
              className="text-white/85 underline-offset-4 hover:text-[#F4DAB6] hover:underline transition-colors"
            >
              {t.privacyPolicy}
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;
