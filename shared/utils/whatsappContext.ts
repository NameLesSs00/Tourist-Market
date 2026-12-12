import { getDictionary } from "@/shared/utils/getDictionary";
import { BRAND } from "@/shared/utils/siteConfig";
import type { WhatsAppContextInput } from "@/features/whatsapp/whatsappModalStore";

type RouteKind = NonNullable<WhatsAppContextInput["itemType"]>;

export function detectRouteKind(pathname: string): RouteKind {
  const p = pathname.toLowerCase();
  if (/\/private-excursions\/[^/]+/.test(p)) return "privateTrip";
  if (/\/group-excursions\/[^/]+/.test(p)) return "groupTrip";
  if (/\/hotel-deliveries\/[^/]+/.test(p)) return "product";
  if (/\/services\/transfer/.test(p) || /\/transfer/.test(p)) return "transfer";
  if (/\/services\/[^/]+/.test(p)) return "service";
  if (/\/blogs\/[^/]+/.test(p)) return "blog";
  return "general";
}

function cleanDocumentTitle(rawTitle: string, brandName: string): string {
  const brands = [...new Set([brandName, BRAND].filter(Boolean))];
  const baseTitle = brands.reduce((title, brand) => {
    const escapedBrandName = brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return title.replace(
      new RegExp(`\\s*[|\\u2014\\u2013-]\\s*${escapedBrandName}\\s*$`, "i"),
      ""
    );
  }, rawTitle);

  return baseTitle
    .replace(/[\s\|\u2014\u2013\-]+$/g, "")
    .trim();
}

export function buildWhatsAppPrefill(params: {
  pathname: string;
  pageTitle: string;
  url: string;
  locale: string;
  brandName?: string;
  context?: WhatsAppContextInput | null;
}): string {
  const { pathname, pageTitle, url, locale, context } = params;
  const brandName = params.brandName?.trim() || BRAND;
  if (context?.customMessage) return context.customMessage;

  const dict = getDictionary(locale);
  const wm = dict.whatsappModal;
  const kind = context?.itemType || detectRouteKind(pathname);
  const resolvedUrl = context?.targetUrl || url;
  const resolvedTitle =
    context?.itemTitle?.trim() ||
    cleanDocumentTitle(pageTitle, brandName) ||
    brandName;

  const template = wm.templates[kind] || wm.templates.general;
  const intro = template
    .replace("{title}", resolvedTitle)
    .replace("{url}", resolvedUrl);

  return `${intro}\n\n${wm.questionPrompt}`;
}
