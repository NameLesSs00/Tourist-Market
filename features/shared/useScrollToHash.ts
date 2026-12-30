"use client";

import { useEffect } from "react";

/**
 * Smoothly scrolls to the visible booking section when the URL contains
 * `#booking-section` once the async detail page content has finished loading.
 */
export function useScrollToBookingSection(isReady: boolean) {
  useEffect(() => {
    if (!isReady || typeof window === "undefined") return;
    if (window.location.hash !== "#booking-section") return;

    const timer = window.setTimeout(() => {
      const candidates = Array.from(
        document.querySelectorAll<HTMLElement>('[data-booking-section="true"], #booking-section')
      );
      const visibleTarget =
        candidates.find((el) => el.offsetParent !== null) ?? candidates[0];

      if (visibleTarget) {
        visibleTarget.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [isReady]);
}
