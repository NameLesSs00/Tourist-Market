"use client";

import React from "react";
import { ExcursionCatalogHero } from "@/components/UserComp/Shared/ExcursionCatalogHero";
import { ImageType } from "@/models/genericImage";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface TransferHeroProps {
  locale?: string;
}

export function TransferHero({ locale = "en" }: TransferHeroProps) {
  const dict = useClientDictionary();
  const t = dict.transfer.hero;

  return (
    <ExcursionCatalogHero
      locale={locale}
      imageType={ImageType.Transfer}
      settingKey="page_content_transfer"
      fallbackImage="/transfer/hero-image.png"
      fallbackTagline={t.subtitle || "PRIVATE DOOR-TO-DOOR RIDES"}
      fallbackTitle={t.title || "Hurghada & Red Sea Transfers"}
      fallbackDescription={
        t.description ||
        "Reliable private airport and resort transfers across Hurghada, El Gouna, Sahl Hasheesh, Makadi Bay, and Soma Bay with fixed prices."
      }
      imageAlt={t.title || "Transfer Services"}
    />
  );
}

export default TransferHero;
