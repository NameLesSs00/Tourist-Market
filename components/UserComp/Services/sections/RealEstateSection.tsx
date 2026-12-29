"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { ServiceHero, ServiceGrid } from "../components";
import {
  filterServiceCardsByQuery,
  ServiceSearchChip,
  useServiceSearchQuery,
} from "../components/ServiceSearchFilter";
import {
  usePublicServiceSubItems,
  mapSubItemToCard,
} from "@/features/siteServiceItems/usePublicServiceItems";
import { usePublicSiteServiceByIdQuery } from "@/features/siteServices/useSiteServices";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";
import { SITE_SERVICES_CONFIG } from "../config/siteServicesConfig";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface RealEstateSectionProps {
  locale?: string;
}

export function RealEstateSection({ locale = "en" }: RealEstateSectionProps) {
  const serviceId = SITE_SERVICES_CONFIG.realEstate.id;
  const dict = useClientDictionary();
  const t = dict.realEstate;
  const billingLabels = {
    perHour: dict.serviceDetail.billingPerHour,
    perDay: dict.serviceDetail.billingPerDay,
  };

  const { data: siteService } = usePublicSiteServiceByIdQuery(serviceId, locale);
  const { data: subItems, isLoading, isError } = usePublicServiceSubItems(
    serviceId,
    locale
  );

  const { query: searchQuery, clearQuery } = useServiceSearchQuery();
  const cards = useMemo(() => {
    const mapped = subItems
      ? subItems.map((item) => mapSubItemToCard(item, "real-estate", billingLabels))
      : [];
    return filterServiceCardsByQuery(mapped, searchQuery);
  }, [subItems, searchQuery]);

  const heroImage =
    getBackendImageUrl(siteService?.imageUrl) || "/Services/RealEstate/hero.png";
  const heroTitle = siteService?.title || t.title;
  const heroDescription = siteService?.description || t.subtitle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="w-full min-h-screen bg-[#FFF8ED] pb-8"
    >
      <ServiceHero
        imageSrc={heroImage}
        altText={heroTitle || t.heroAlt}
        title={heroTitle}
        description={heroDescription}
      />
      <ServiceSearchChip
        query={searchQuery}
        count={cards.length}
        onClear={clearQuery}
      />
      <ServiceGrid
        title={t.title}
        subtitle={t.subtitle}
        cards={cards}
        locale={locale}
        isLoading={isLoading}
        isError={isError}
        errorText={t.errorLoading}
        emptyText={t.emptyState}
        viewDetailsText={dict.services.bookNow}
        whatsappText={t.whatsapp}
        hideHeader
      />
    </motion.div>
  );
}

export default RealEstateSection;
