import { useQuery } from "@tanstack/react-query";
import { getSiteSettingByKey } from "@/clientApi/siteSettingApi";
import { CONTACT } from "@/shared/utils/siteConfig";

const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

export function cleanWhatsAppPhone(phone?: string | null): string {
  const digits = String(phone || "").replace(/[^0-9]/g, "");
  return digits || CONTACT.whatsappNumber;
}

export function buildWhatsAppUrl(phone: string, text?: string): string {
  const clean = cleanWhatsAppPhone(phone);
  if (text && text.trim()) {
    return `https://wa.me/${clean}?text=${encodeURIComponent(text.trim())}`;
  }
  return `https://wa.me/${clean}`;
}

export function useWhatsAppPhone(): string {
  const { data } = useQuery({
    queryKey: ["public", "site-settings", "by-key", "site_contact_whatsapp"],
    queryFn: () => getSiteSettingByKey("site_contact_whatsapp"),
    staleTime: CACHE_TTL_MS,
    gcTime: CACHE_TTL_MS,
  });

  return cleanWhatsAppPhone(data?.value);
}
