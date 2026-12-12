"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { BRAND } from "@/shared/utils/siteConfig";
import { usePublicContactSettings } from "@/features/siteSettings/usePublicContactSettings";

export function SiteBrandTitleSync() {
  const { brandName } = usePublicContactSettings();
  const pathname = usePathname();
  const previousBrand = useRef(BRAND);

  useEffect(() => {
    if (!brandName.trim()) return;

    const brands = [...new Set([previousBrand.current, BRAND, brandName])];
    const titleWithoutBrand = brands
      .reduce((title, brand) => {
        const escapedBrand = brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return title.replace(
          new RegExp(`\\s*[|\\u2014\\u2013-]\\s*${escapedBrand}\\s*$`, "i"),
          ""
        );
      }, document.title)
      .trim();

    const nextTitle = titleWithoutBrand
      ? `${titleWithoutBrand} | ${brandName}`
      : brandName;
    if (document.title !== nextTitle) document.title = nextTitle;
    previousBrand.current = brandName;
  }, [brandName, pathname]);

  return null;
}
