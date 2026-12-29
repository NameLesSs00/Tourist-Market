import apiClient from "./apiConfig";
import { getExcursionFaqs } from "./excursionFaqApi";
import { getClientPrivateExcursions } from "./privateExcursionApi";
import type { PrivateExcursionDetail } from "@/models/privateExcursion";
import type { ExcursionFaqItem } from "@/models/excursionDetails";
import type {
  PrivateAttractionItem,
  PrivateServiceItem,
  PrivateExcursionFullDetail,
} from "@/models/privateExcursionDetails";
import {
  unwrap,
  normalizePrivateExcursionImages,
  fetchExcursionDetails,
  fetchPrivateAttractions,
  fetchPrivateServices,
  fetchExcursionReviews,
  fetchAvailabilityDays,
} from "./privateExcursionFetchers";

export type {
  PrivateAttractionItem,
  PrivateServiceItem,
  PrivateExcursionFullDetail,
};

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EXCURSION_LOOKUP_PAGE_SIZE = 100;
const MAX_EXCURSION_LOOKUP_PAGES = 10;

async function findPrivateExcursionId(
  slug: string,
  lang: string
): Promise<string | null> {
  for (let page = 1; page <= MAX_EXCURSION_LOOKUP_PAGES; page += 1) {
    const result = await getClientPrivateExcursions({
      lang,
      currency: "USD",
      page,
      pageSize: EXCURSION_LOOKUP_PAGE_SIZE,
    });
    const match = result.items.find(
      (item) =>
        item.slug?.toLowerCase() === slug.toLowerCase() ||
        item.id === slug
    );
    if (match?.id) return match.id;
    if (!result.hasNextPage || result.items.length === 0) return null;
  }
  return null;
}

export async function resolvePrivateExcursionId(
  idOrSlug: string,
  lang: string = "en"
): Promise<string> {
  if (!idOrSlug) return "";
  const cleanSlug = decodeURIComponent(idOrSlug).trim();
  if (UUID_REGEX.test(cleanSlug)) {
    return cleanSlug;
  }

  const localizedMatch = await findPrivateExcursionId(cleanSlug, lang);
  if (localizedMatch) return localizedMatch;

  if (lang !== "en") {
    const englishMatch = await findPrivateExcursionId(cleanSlug, "en");
    if (englishMatch) return englishMatch;
  }

  return cleanSlug;
}

export async function getPrivateExcursionFullDetails(
  excursionIdOrSlug: string,
  lang: string = "en",
  currency: string = "USD"
): Promise<PrivateExcursionFullDetail> {
  const excursionId = await resolvePrivateExcursionId(excursionIdOrSlug, lang);

  const { data: excursionData } = await apiClient.get(
    `/admin/excursions/${excursionId}`,
    { params: { lang, currency } }
  );
  let excursion = unwrap<PrivateExcursionDetail>(excursionData);

  if (!excursion?.id) {
    throw new Error(`Private excursion "${excursionId}" was not found.`);
  }

  const isStubContent =
    !excursion.fullProgram ||
    excursion.fullProgram.trim().length === 0 ||
    excursion.subtitle === "sub" ||
    excursion.shortDescription === "desc";

  if (lang !== "en" && isStubContent) {
    try {
      const { data: enData } = await apiClient.get(
        `/admin/excursions/${excursionId}`,
        { params: { lang: "en", currency } }
      );
      const enExcursion = unwrap<PrivateExcursionDetail>(enData);
      if (enExcursion) {
        excursion = {
          ...excursion,
          fullProgram: excursion.fullProgram?.trim() || enExcursion.fullProgram || "",
          subtitle:
            excursion.subtitle && excursion.subtitle !== "sub"
              ? excursion.subtitle
              : enExcursion.subtitle || excursion.subtitle,
          shortDescription:
            excursion.shortDescription && excursion.shortDescription !== "desc"
              ? excursion.shortDescription
              : enExcursion.shortDescription || excursion.shortDescription,
          title: excursion.title || enExcursion.title,
          category: excursion.category || enExcursion.category,
        };
      }
    } catch {
      // Continue with localized excursion
    }
  }

  const [
    details,
    faqs,
    attractions,
    services,
    { reviews, totalCount },
    availabilityDays,
  ] = await Promise.all([
    fetchExcursionDetails(excursionId, lang),
    getExcursionFaqs(excursionId, lang).catch(() => [] as ExcursionFaqItem[]),
    fetchPrivateAttractions(excursionId, lang, currency),
    fetchPrivateServices(excursionId, lang, currency),
    fetchExcursionReviews(excursionId),
    fetchAvailabilityDays(excursionId),
  ]);

  const ratingCounts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let totalRating = 0;
  reviews.forEach((review) => {
    const star = Math.min(5, Math.max(1, Math.round(review.rating)));
    ratingCounts[star] = (ratingCounts[star] || 0) + 1;
    totalRating += review.rating;
  });

  const averageRating =
    totalCount > 0 && reviews.length > 0
      ? totalRating / reviews.length
      : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: ratingCounts[star] || 0,
    percentage:
      totalCount > 0 && reviews.length > 0
        ? ((ratingCounts[star] || 0) / reviews.length) * 100
        : 0,
  }));

  return {
    excursion: normalizePrivateExcursionImages(excursion),
    details,
    faqs,
    attractions,
    services,
    reviews,
    availabilityDays,
    reviewStats: {
      totalReviews: totalCount,
      averageRating,
      ratingDistribution,
    },
  };
}
