"use client";

import React from "react";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { ExcursionCatalogHero } from "@/components/UserComp/Shared/ExcursionCatalogHero";
import { ImageType } from "@/models/genericImage";

interface PrivateExcursionsHeroProps {
  locale?: string;
}

export function PrivateExcursionsHero({
  locale = "en",
}: PrivateExcursionsHeroProps) {
  const dict = useClientDictionary();
  const p = dict.privateExcursions;
  const fallbackTitle = [p.titlePrefix || "Private", p.titleAccent || "Excursions"]
    .filter(Boolean)
    .join(" ");

  return (
    <ExcursionCatalogHero
      locale={locale}
      imageType={ImageType.PrivateExcursion}
      settingKey="page_content_private_excursion"
      fallbackImage="/GroupExcursions/herobg.png"
      fallbackTagline={p.subtitle || "Discover Privacy, Enjoy Exclusivity"}
      fallbackTitle={fallbackTitle}
      fallbackDescription={
        p.catalogHeroSubtitle ||
        "Discover amazing private excursions in the Red Sea with the best prices and services"
      }
      imageAlt={fallbackTitle}
    />
  );
}

export default PrivateExcursionsHero;
