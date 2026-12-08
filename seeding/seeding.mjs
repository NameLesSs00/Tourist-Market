#!/usr/bin/env node
/**
 * Site Settings Seed Script
 *
 * Centralizes all site settings keys used across the platform:
 *   1. Page content keys (localized tagline, title, description per page)
 *   2. General site keys (brand, email, phone, whatsapp, location, hours, socials)
 *
 * Usage:
 *   ADMIN_TOKEN=<jwt> node seeding/seeding.mjs
 *   (or automatically reads dataEntry/.admin-token if present)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BASE_URL = (process.env.API_BASE_URL || "https://touristtt.runasp.net/api").replace(/\/+$/, "");

const LANGS = ["en", "fr", "de", "ru"];

export const SITE_SETTING_KEYS = {
  // Page Content Settings
  HERO: "page_content_hero",
  PRODUCT: "page_content_product",
  PRIVATE_EXCURSION: "page_content_private_excursion",
  GROUP_EXCURSION: "page_content_group_excursion",
  TRANSFER: "page_content_transfer",

  // General Site & Contact Settings
  BRAND_NAME: "site_brand_name",
  CONTACT_EMAIL: "site_contact_email",
  CONTACT_PHONE: "site_contact_phone",
  CONTACT_WHATSAPP: "site_contact_whatsapp",
  CONTACT_LOCATION: "site_contact_location",
  WORKING_HOURS: "site_working_hours",

  // Social Media Links
  SOCIAL_FACEBOOK: "site_social_facebook",
  SOCIAL_INSTAGRAM: "site_social_instagram",
  SOCIAL_X: "site_social_x",
  SOCIAL_YOUTUBE: "site_social_youtube",
  SOCIAL_TELEGRAM: "site_social_telegram",
  SOCIAL_TIKTOK: "site_social_tiktok",
};

function loadDicts() {
  return Object.fromEntries(
    LANGS.map((lang) => [
      lang,
      JSON.parse(fs.readFileSync(path.join(ROOT, "langs", `${lang}.json`), "utf8")),
    ])
  );
}

function buildLocalized(dicts, selector) {
  return Object.fromEntries(LANGS.map((lang) => [lang, selector(dicts[lang]) || ""]));
}

export function buildSiteSettingsSeed() {
  const dicts = loadDicts();

  return [
    // 1. Page Content Settings
    {
      key: SITE_SETTING_KEYS.HERO,
      value: {
        tagline: buildLocalized(dicts, (d) => d.hero?.tagline),
        title: buildLocalized(dicts, (d) => d.hero?.headline),
        description: buildLocalized(dicts, (d) => d.hero?.description),
      },
    },
    {
      key: SITE_SETTING_KEYS.PRODUCT,
      value: {
        tagline: buildLocalized(dicts, (d) => d.hotelDeliveriesPage?.hero?.tagline),
        title: buildLocalized(dicts, (d) => d.hotelDeliveriesPage?.hero?.title),
        description: buildLocalized(dicts, (d) => d.hotelDeliveriesPage?.hero?.description),
      },
    },
    {
      key: SITE_SETTING_KEYS.PRIVATE_EXCURSION,
      value: {
        tagline: buildLocalized(dicts, (d) => d.privateExcursions?.subtitle),
        title: buildLocalized(dicts, (d) =>
          [d.privateExcursions?.titlePrefix, d.privateExcursions?.titleAccent]
            .filter(Boolean)
            .join(" ")
        ),
        description: buildLocalized(dicts, (d) => d.privateExcursions?.catalogHeroSubtitle),
      },
    },
    {
      key: SITE_SETTING_KEYS.GROUP_EXCURSION,
      value: {
        tagline: buildLocalized(dicts, (d) => d.groupExcursions?.subtitle),
        title: buildLocalized(dicts, (d) =>
          [d.groupExcursions?.titlePrefix, d.groupExcursions?.titleAccent]
            .filter(Boolean)
            .join(" ")
        ),
        description: buildLocalized(dicts, (d) => d.groupExcursions?.catalogHeroSubtitle),
      },
    },
    {
      key: SITE_SETTING_KEYS.TRANSFER,
      value: {
        tagline: buildLocalized(dicts, (d) => d.transfer?.subtitle),
        title: buildLocalized(dicts, (d) => d.transfer?.title),
        description: buildLocalized(dicts, (d) => d.transfer?.description),
      },
    },

    // 2. General Site & Contact Settings
    { key: SITE_SETTING_KEYS.BRAND_NAME, value: "Egypt Tourist Market" },
    { key: SITE_SETTING_KEYS.CONTACT_EMAIL, value: "info@touristmarket-egypt.com" },
    { key: SITE_SETTING_KEYS.CONTACT_PHONE, value: "+201036234030" },
    { key: SITE_SETTING_KEYS.CONTACT_WHATSAPP, value: "+201289494715" },
    { key: SITE_SETTING_KEYS.CONTACT_LOCATION, value: "Hurghada, Red Sea, Egypt" },
    { key: SITE_SETTING_KEYS.WORKING_HOURS, value: "24/7" },

    // 3. Social Media Links
    { key: SITE_SETTING_KEYS.SOCIAL_FACEBOOK, value: "https://www.facebook.com/touristmarketegypt" },
    { key: SITE_SETTING_KEYS.SOCIAL_INSTAGRAM, value: "https://www.instagram.com/touristmarketegypt/" },
    { key: SITE_SETTING_KEYS.SOCIAL_X, value: "https://x.com/touristmarketeg" },
    { key: SITE_SETTING_KEYS.SOCIAL_YOUTUBE, value: "https://www.youtube.com/@touristmarketegypt" },
    { key: SITE_SETTING_KEYS.SOCIAL_TELEGRAM, value: "https://t.me/Touristmarketegypt" },
    { key: SITE_SETTING_KEYS.SOCIAL_TIKTOK, value: "https://www.tiktok.com/@touristmarketegypt" },
  ];
}

function resolveToken() {
  if (process.env.ADMIN_TOKEN) return process.env.ADMIN_TOKEN.trim();
  const tokenFile = path.join(ROOT, "dataEntry", ".admin-token");
  if (fs.existsSync(tokenFile)) {
    const t = fs.readFileSync(tokenFile, "utf8").trim();
    if (t) return t;
  }
  throw new Error("ADMIN_TOKEN env var (or dataEntry/.admin-token) is required.");
}

async function seed() {
  const token = resolveToken();
  const entries = buildSiteSettingsSeed();

  const existingRes = await fetch(`${BASE_URL}/Settings?pageNumber=1&pageSize=100`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
  });
  if (!existingRes.ok) {
    throw new Error(`Failed to fetch existing settings: HTTP ${existingRes.status}`);
  }
  const existingJson = await existingRes.json();
  const byKey = Object.fromEntries(
    (existingJson?.data?.items || []).map((item) => [item.key, item])
  );

  for (const entry of entries) {
    const payload = {
      key: entry.key,
      value: typeof entry.value === "string" ? entry.value : JSON.stringify(entry.value),
    };
    const existing = byKey[entry.key];

    if (existing) {
      const res = await fetch(`${BASE_URL}/Settings/${existing.id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      console.log(`PUT  ${entry.key} (id=${existing.id}) -> ${res.status}`);
    } else {
      const res = await fetch(`${BASE_URL}/Settings`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      console.log(`POST ${entry.key} -> ${res.status}`);
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seed().catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  });
}
