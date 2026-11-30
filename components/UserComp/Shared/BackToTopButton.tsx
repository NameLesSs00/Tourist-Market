"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const VISIBILITY_SCROLL_OFFSET = 400;

export function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > VISIBILITY_SCROLL_OFFSET);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#D48C28] text-white shadow-lg shadow-black/30 transition-all duration-300 hover:scale-110 hover:bg-[#B8751D] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#D48C28]/50 active:scale-95 sm:bottom-8 sm:left-8 sm:h-14 sm:w-14 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <FaArrowUp aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
      <span className="sr-only">Back to top</span>
    </button>
  );
}

export default BackToTopButton;
