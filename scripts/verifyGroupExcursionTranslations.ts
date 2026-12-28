/**
 * Diagnostic Script: Verify Group Excursion Translations
 * 
 * This script fetches the group excursion data in all 4 languages
 * and generates a report showing which translations are complete.
 * 
 * Run with: bun run scripts/verifyGroupExcursionTranslations.ts
 */

import axios, { type AxiosInstance } from "axios";

// Configuration
const EXCURSION_ID = "292df7dc-f7b7-4056-bc9b-3b368717ad2d";
const API_BASE_URL = "https://touristtt.runasp.net/api";
const ADMIN_TOKEN = process.env.ADMIN_TOKEN;
if (!ADMIN_TOKEN) {
  throw new Error("Set ADMIN_TOKEN before running this diagnostic.");
}

const LANGUAGES = ["en", "ru", "de", "fr"] as const;
type Language = (typeof LANGUAGES)[number];
const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  ru: "Russian",
  de: "German",
  fr: "French",
};

// Create API client
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${ADMIN_TOKEN}`,
  },
  timeout: 30000,
});

interface TranslationReport {
  language: string;
  languageName: string;
  core: {
    success: boolean;
    title: string;
    subtitle: string;
    excursionType: string;
    shortDescription: string;
    fullProgramLength: number;
  } | null;
  details: {
    success: boolean;
    highlightsCount: number;
    includesCount: number;
    excludesCount: number;
    whatToBringCount: number;
    cancellationPolicyCount: number;
    literallyCount: number;
  } | null;
  faqs: {
    success: boolean;
    count: number;
  } | null;
  errors: string[];
}

interface CoreExcursion {
  title?: string;
  subtitle?: string;
  excursionType?: string;
  shortDescription?: string;
  fullProgram?: string;
}

interface ExcursionDetails {
  highlights?: string[];
  includes?: string[];
  excludes?: string[];
  whatToBring?: string[];
  cancellationPolicy?: string[];
  literally?: unknown[];
}

interface ExcursionFaq {
  id: string;
  question: string;
  answer: string;
}

type ApiPayload<T extends object> = T | { data: T };

function unwrap<T extends object>(payload: ApiPayload<T>): T {
  return "data" in payload ? payload.data : payload;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function fetchCoreExcursion(lang: Language): Promise<CoreExcursion> {
  const { data } = await apiClient.get<ApiPayload<CoreExcursion>>(
    `/admin/excursions/${EXCURSION_ID}`,
    { params: { lang, currency: "USD" } }
  );
  return unwrap(data);
}

async function fetchExcursionDetails(lang: Language): Promise<ExcursionDetails | null> {
  try {
    const { data } = await apiClient.get<ApiPayload<ExcursionDetails>>(
      `/excursions-details/excursion/${EXCURSION_ID}`,
      { params: { lang, currency: "USD" } }
    );
    return unwrap(data);
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

async function fetchFaqs(lang: Language): Promise<ExcursionFaq[]> {
  try {
    const { data } = await apiClient.get<ApiPayload<ExcursionFaq[]>>(
      `/admin/excursions/${EXCURSION_ID}/faqs`,
      { params: { lang } }
    );
    return unwrap(data);
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return [];
    }
    throw error;
  }
}

async function verifyLanguage(lang: Language): Promise<TranslationReport> {
  const report: TranslationReport = {
    language: lang,
    languageName: LANGUAGE_NAMES[lang],
    core: null,
    details: null,
    faqs: null,
    errors: [],
  };

  // 1. Check core excursion
  try {
    const core = await fetchCoreExcursion(lang);
    report.core = {
      success: true,
      title: core.title || "",
      subtitle: core.subtitle || "",
      excursionType: core.excursionType || "",
      shortDescription: core.shortDescription || "",
      fullProgramLength: (core.fullProgram || "").length,
    };
  } catch (error: unknown) {
    report.errors.push(`Core excursion: ${getErrorMessage(error)}`);
  }

  // 2. Check excursion details
  try {
    const details = await fetchExcursionDetails(lang);
    if (details) {
      report.details = {
        success: true,
        highlightsCount: details.highlights?.length || 0,
        includesCount: details.includes?.length || 0,
        excludesCount: details.excludes?.length || 0,
        whatToBringCount: details.whatToBring?.length || 0,
        cancellationPolicyCount: details.cancellationPolicy?.length || 0,
        literallyCount: details.literally?.length || 0,
      };
    } else {
      report.details = {
        success: false,
        highlightsCount: 0,
        includesCount: 0,
        excludesCount: 0,
        whatToBringCount: 0,
        cancellationPolicyCount: 0,
        literallyCount: 0,
      };
      report.errors.push("Details: Not found (404)");
    }
  } catch (error: unknown) {
    report.errors.push(`Details: ${getErrorMessage(error)}`);
  }

  // 3. Check FAQs
  try {
    const faqs = await fetchFaqs(lang);
    report.faqs = {
      success: faqs.length > 0,
      count: faqs.length,
    };
  } catch (error: unknown) {
    report.errors.push(`FAQs: ${getErrorMessage(error)}`);
  }

  return report;
}

async function generateReport() {
  console.log("\n" + "=".repeat(80));
  console.log("GROUP EXCURSION TRANSLATION VERIFICATION REPORT");
  console.log("=".repeat(80));
  console.log(`Excursion ID: ${EXCURSION_ID}`);
  console.log(`API Base URL: ${API_BASE_URL}`);
  console.log("=".repeat(80) + "\n");

  const reports: TranslationReport[] = [];

  for (const lang of LANGUAGES) {
    console.log(`[${lang.toUpperCase()}] Fetching ${LANGUAGE_NAMES[lang]} data...`);
    const report = await verifyLanguage(lang);
    reports.push(report);
  }

  console.log("\n" + "=".repeat(80));
  console.log("DETAILED RESULTS");
  console.log("=".repeat(80) + "\n");

  for (const report of reports) {
    console.log(`\n${"*".repeat(80)}`);
    console.log(`LANGUAGE: ${report.languageName.toUpperCase()} (${report.language})`);
    console.log("*".repeat(80));

    // Core Excursion
    console.log("\n[1] CORE EXCURSION DATA:");
    if (report.core) {
      console.log(`  Status: ${report.core.success ? "SUCCESS" : "FAILED"}`);
      console.log(`  Title: ${report.core.title ? `"${report.core.title.substring(0, 50)}..."` : "MISSING"}`);
      console.log(`  Subtitle: ${report.core.subtitle ? `"${report.core.subtitle.substring(0, 50)}..."` : "MISSING"}`);
      console.log(`  Type: ${report.core.excursionType || "MISSING"}`);
      console.log(`  Short Desc: ${report.core.shortDescription ? `${report.core.shortDescription.length} chars` : "MISSING"}`);
      console.log(`  Full Program: ${report.core.fullProgramLength > 0 ? `${report.core.fullProgramLength} chars` : "MISSING"}`);
    } else {
      console.log("  Status: FAILED - Could not fetch");
    }

    // Excursion Details
    console.log("\n[2] EXCURSION DETAILS:");
    if (report.details) {
      console.log(`  Status: ${report.details.success ? "SUCCESS" : "NOT FOUND"}`);
      console.log(`  Highlights: ${report.details.highlightsCount} items`);
      console.log(`  Includes: ${report.details.includesCount} items`);
      console.log(`  Excludes: ${report.details.excludesCount} items`);
      console.log(`  What to Bring: ${report.details.whatToBringCount} items`);
      console.log(`  Cancellation Policy: ${report.details.cancellationPolicyCount} items`);
      console.log(`  Literally (Key-Value): ${report.details.literallyCount} pairs`);
    } else {
      console.log("  Status: FAILED - Could not fetch");
    }

    // FAQs
    console.log("\n[3] FAQS:");
    if (report.faqs) {
      console.log(`  Status: ${report.faqs.success ? "SUCCESS" : "EMPTY"}`);
      console.log(`  Count: ${report.faqs.count} FAQs`);
    } else {
      console.log("  Status: FAILED - Could not fetch");
    }

    // Errors
    if (report.errors.length > 0) {
      console.log("\n[!] ERRORS:");
      report.errors.forEach((err) => console.log(`  - ${err}`));
    }
  }

  // Summary comparison
  console.log("\n" + "=".repeat(80));
  console.log("TRANSLATION COMPLETENESS SUMMARY");
  console.log("=".repeat(80));
  
  console.log("\n| Language | Core | Details | FAQs | Status |");
  console.log("|----------|------|---------|------|--------|");
  
  for (const report of reports) {
    const coreStatus = report.core?.success ? "OK" : "FAIL";
    const detailsStatus = report.details?.success ? "OK" : "FAIL";
    const faqsStatus = report.faqs?.success ? "OK" : "EMPTY";
    const overallStatus = 
      coreStatus === "OK" && detailsStatus === "OK" && faqsStatus === "OK" 
        ? "COMPLETE" 
        : "INCOMPLETE";
    
    console.log(
      `| ${report.languageName.padEnd(8)} | ${coreStatus.padEnd(4)} | ${detailsStatus.padEnd(7)} | ${faqsStatus.padEnd(4)} | ${overallStatus.padEnd(6)} |`
    );
  }

  console.log("\n" + "=".repeat(80));
  console.log("RECOMMENDATIONS");
  console.log("=".repeat(80) + "\n");

  const englishReport = reports.find((r) => r.language === "en");
  const incompleteLanguages = reports.filter((r) => 
    r.language !== "en" && 
    (!r.core?.success || !r.details?.success || !r.faqs?.success)
  );

  if (englishReport?.core?.success) {
    console.log("1. English data is present - can be used as reference for translations");
  } else {
    console.log("1. WARNING: English data is incomplete - fix this first!");
  }

  if (incompleteLanguages.length > 0) {
    console.log(`2. Missing translations for: ${incompleteLanguages.map((r) => r.languageName).join(", ")}`);
    console.log("3. Action: Run populate script with per-language updates");
  } else {
    console.log("2. All translations are complete!");
  }

  console.log("\n" + "=".repeat(80) + "\n");
}

// Run the report
generateReport().catch((error) => {
  console.error("\nFATAL ERROR:", error);
  process.exit(1);
});
