"use client";

import React from "react";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { ExcursionCatalogHero } from "@/components/UserComp/Shared/ExcursionCatalogHero";
import { ImageType } from "@/models/genericImage";

interface GroupExcursionsHeroProps {
  locale?: string;
}

export function GroupExcursionsHero({
  locale = "en",
}: GroupExcursionsHeroProps) {
  const dict = useClientDictionary();
  const t = dict.groupExcursions;
  const fallbackTitle = [t.titlePrefix || "Group", t.titleAccent || "Excursions"]
    .filter(Boolean)
    .join(" ");

  return (
    <ExcursionCatalogHero
      locale={locale}
      imageType={ImageType.GroupExcursion}
      settingKey="page_content_group_excursion"
      fallbackImage="/GroupExcursions/herobg.png"
      fallbackTagline={t.subtitle || "Group Adventures, Endless Joy"}
      fallbackTitle={fallbackTitle}
      fallbackDescription={
        t.catalogHeroSubtitle ||
        "Discover amazing Group excursions in the Red Sea with the best prices and services"
      }
      imageAlt={fallbackTitle}
    />
  );
}

export default GroupExcursionsHero;
