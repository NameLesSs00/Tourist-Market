/**
 * Site-wide destination ordering for trips, trip types, and excursion listings.
 * Priority sequence:
 * 1. Hurghada
 * 2. Sharm El Sheikh
 * 3. Luxor
 * 4. Cairo
 * 5. Marsa Alam
 * 6. Other destinations
 */

const SHARM_PATTERNS = [
  /\bsharm\b/i,
  /sharm[\s-]el[\s-]sheikh/i,
  /ras[\s-]moham+ed/i,
  /\btiran\b/i,
  /\bdahab\b/i,
  /\bsinai\b/i,
  /naama[\s-]bay/i,
  /شرم\s*الشيخ/,
  /شرم/,
  /шарм/i,
];

const LUXOR_PATTERNS = [
  /\bluxor\b/i,
  /\blouxor\b/i,
  /الأقصر/,
  /الاقصر/,
  /луксор/i,
];

const CAIRO_PATTERNS = [
  /\bcairo\b/i,
  /\bkairo\b/i,
  /le[\s-]caire/i,
  /\bsaqq?ara\b/i,
  /\bsakkara\b/i,
  /\bgiza\b/i,
  /\bpyramid/i,
  /القاهرة/,
  /القاهره/,
  /каир/i,
  /саккара/i,
];

const MARSA_ALAM_PATTERNS = [
  /marsa[\s-]alam/i,
  /abu[\s-]dabbab/i,
  /\bsataya\b/i,
  /port[\s-]ghalib/i,
  /wadi[\s-]el[\s-]gemal/i,
  /مرسى\s*علم/,
  /مرسي\s*علم/,
  /марса[\s-]алам/i,
];

const OTHER_EGYPT_PATTERNS = [
  /\baswan\b/i,
  /\bassuan\b/i,
  /abu[\s-]simb/i,
  /\besna\b/i,
  /\bedfu\b/i,
  /\bdendera\b/i,
  /\bab[yi]dos\b/i,
  /kom[\s-]ombo/i,
  /st\.?\s*anthony/i,
  /st\.?\s*paul/i,
  /monasteries/i,
  /أسوان/,
  /اسوان/,
  /асуан/i,
];

const HURGHADA_EXPLICIT_PATTERNS = [
  /\bhurghada\b/i,
  /الغردقة/,
  /الغردقه/,
  /хургада/i,
  /el[\s-]gouna/i,
  /sahl[\s-]hasheesh/i,
  /\bmakadi\b/i,
  /soma[\s-]bay/i,
  /orange[\s-](island|bay)/i,
  /paradise[\s-]island/i,
  /\bmahmya\b/i,
];

function matchesAny(text: string, patterns: RegExp[]): boolean {
  return patterns.some((re) => re.test(text));
}

/**
 * Returns destination priority rank for a trip (1 = Hurghada ... 5 = Marsa Alam, 6 = Other).
 * Explicit non-Hurghada destinations are checked first so trips such as
 * "Luxor Full Day Tour from Hurghada" rank under Luxor (3) instead of Hurghada (1).
 */
export function getTripDestinationRank(text: string): number {
  const normalized = (text || "").trim();
  if (!normalized) return 6;

  if (matchesAny(normalized, SHARM_PATTERNS)) return 2;
  if (matchesAny(normalized, LUXOR_PATTERNS)) return 3;
  if (matchesAny(normalized, CAIRO_PATTERNS)) return 4;
  if (matchesAny(normalized, MARSA_ALAM_PATTERNS)) return 5;
  if (matchesAny(normalized, OTHER_EGYPT_PATTERNS)) return 6;
  if (matchesAny(normalized, HURGHADA_EXPLICIT_PATTERNS)) return 1;

  // Local Red Sea / Hurghada activity trips without another city name default to Hurghada (1)
  return 1;
}

/**
 * Returns destination priority rank for a trip type / category name.
 * Only ranks categories that explicitly mention one of the 5 destinations;
 * generic activity categories return 99 so they preserve their backend displayOrder.
 */
export function getTripTypeDestinationRank(text: string): number {
  const normalized = (text || "").trim();
  if (!normalized) return 99;

  if (matchesAny(normalized, HURGHADA_EXPLICIT_PATTERNS)) return 1;
  if (matchesAny(normalized, SHARM_PATTERNS)) return 2;
  if (matchesAny(normalized, LUXOR_PATTERNS)) return 3;
  if (matchesAny(normalized, CAIRO_PATTERNS)) return 4;
  if (matchesAny(normalized, MARSA_ALAM_PATTERNS)) return 5;
  return 99;
}

/**
 * Sorts trips in strict destination priority order:
 * Hurghada -> Sharm El Sheikh -> Luxor -> Cairo -> Marsa Alam -> Other.
 * Within each destination tier, preserves backend displayOrder ascending.
 */
export function sortTripsByDestinationOrder<T>(
  items: T[],
  getText: (item: T) => string,
  getDisplayOrder?: (item: T) => number | undefined
): T[] {
  return items
    .map((item, index) => ({
      item,
      index,
      rank: getTripDestinationRank(getText(item)),
      order: getDisplayOrder?.(item) ?? Number.MAX_SAFE_INTEGER,
    }))
    .sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      if (a.order !== b.order) return a.order - b.order;
      return a.index - b.index;
    })
    .map((entry) => entry.item);
}

/**
 * Sorts excursion categories / trip types so any destination-named types follow
 * Hurghada -> Sharm El Sheikh -> Luxor -> Cairo -> Marsa Alam,
 * while non-destination activity types preserve their displayOrder.
 */
export function sortTripTypesByDestinationOrder<
  T extends { name?: string; slug?: string; displayOrder?: number }
>(items: T[]): T[] {
  return items
    .map((item, index) => ({
      item,
      index,
      rank: getTripTypeDestinationRank(`${item.name || ""} ${item.slug || ""}`),
      order: item.displayOrder ?? Number.MAX_SAFE_INTEGER,
    }))
    .sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      if (a.order !== b.order) return a.order - b.order;
      return a.index - b.index;
    })
    .map((entry) => entry.item);
}
