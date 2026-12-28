import type { LangCode } from "@/models/localization";

export function setLocaleCookie(locale: LangCode): void {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
}
