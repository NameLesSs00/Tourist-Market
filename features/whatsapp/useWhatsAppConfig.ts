import { usePublicSiteSetting } from "@/features/siteSettings/usePublicSiteSetting";

export function cleanWhatsAppPhone(phone?: string | null): string {
  const digits = String(phone || "").replace(/[^0-9]/g, "");
  return digits;
}

export function buildWhatsAppUrl(phone: string, text?: string): string {
  const clean = cleanWhatsAppPhone(phone);
  if (!clean) return "";
  if (text && text.trim()) {
    return `https://wa.me/${clean}?text=${encodeURIComponent(text.trim())}`;
  }
  return `https://wa.me/${clean}`;
}

export function useWhatsAppPhone(): string {
  const { data } = usePublicSiteSetting("site_contact_whatsapp");
  return cleanWhatsAppPhone(data?.value);
}
