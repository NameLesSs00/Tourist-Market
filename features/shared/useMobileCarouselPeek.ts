"use client";

import { useEffect, useRef, type RefObject } from "react";
import { animate, type MotionValue } from "framer-motion";

interface UseMobileCarouselPeekOptions {
  containerRef: RefObject<HTMLElement | null>;
  x: MotionValue<number>;
  maxOffset: number;
  peekDistance?: number;
}

/**
 * Triggers a one-time gentle horizontal peek animation on mobile (< 640px)
 * the first time a Framer Motion carousel enters the viewport, showing users
 * that additional cards can be swiped horizontally.
 */
export function useMobileCarouselPeek({
  containerRef,
  x,
  maxOffset,
  peekDistance = 64,
}: UseMobileCarouselPeekOptions) {
  const hasPeekedRef = useRef(false);
  const cancelledRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasPeekedRef.current || maxOffset <= 12) return;
    if (typeof window === "undefined" || window.innerWidth >= 640) return;

    const cancel = () => {
      cancelledRef.current = true;
    };
    el.addEventListener("pointerdown", cancel, { passive: true });
    el.addEventListener("touchstart", cancel, { passive: true });

    let timerId: number | null = null;
    let controlsOut: ReturnType<typeof animate> | null = null;
    let controlsBack: ReturnType<typeof animate> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting || hasPeekedRef.current || cancelledRef.current) {
          return;
        }
        hasPeekedRef.current = true;
        observer.disconnect();

        const target = -Math.min(peekDistance, maxOffset);
        timerId = window.setTimeout(() => {
          if (cancelledRef.current || Math.abs(x.get()) > 2) return;
          controlsOut = animate(x, target, {
            duration: 0.48,
            ease: "easeInOut",
            onComplete: () => {
              if (cancelledRef.current) return;
              controlsBack = animate(x, 0, {
                type: "spring",
                stiffness: 200,
                damping: 26,
                mass: 0.9,
              });
            },
          });
        }, 320);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timerId !== null) window.clearTimeout(timerId);
      controlsOut?.stop();
      controlsBack?.stop();
      el.removeEventListener("pointerdown", cancel);
      el.removeEventListener("touchstart", cancel);
    };
  }, [containerRef, x, maxOffset, peekDistance]);
}

interface UseMobileNativeScrollPeekOptions {
  scrollRef: RefObject<HTMLElement | null>;
  enabled: boolean;
  peekDistance?: number;
}

/**
 * Triggers a one-time gentle horizontal scroll peek on mobile (< 640px)
 * for native overflow-x-auto carousels.
 */
export function useMobileNativeScrollPeek({
  scrollRef,
  enabled,
  peekDistance = 56,
}: UseMobileNativeScrollPeekOptions) {
  const hasPeekedRef = useRef(false);
  const cancelledRef = useRef(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !enabled || hasPeekedRef.current) return;
    if (typeof window === "undefined" || window.innerWidth >= 640) return;

    const cancel = () => {
      cancelledRef.current = true;
    };
    el.addEventListener("touchstart", cancel, { passive: true });
    el.addEventListener("pointerdown", cancel, { passive: true });

    let timerOut: number | null = null;
    let timerBack: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting || hasPeekedRef.current || cancelledRef.current) {
          return;
        }
        if (el.scrollWidth <= el.clientWidth + 12) return;
        hasPeekedRef.current = true;
        observer.disconnect();

        timerOut = window.setTimeout(() => {
          if (cancelledRef.current || el.scrollLeft > 2) return;
          el.scrollTo({ left: peekDistance, behavior: "smooth" });
          timerBack = window.setTimeout(() => {
            if (cancelledRef.current) return;
            el.scrollTo({ left: 0, behavior: "smooth" });
          }, 560);
        }, 320);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timerOut !== null) window.clearTimeout(timerOut);
      if (timerBack !== null) window.clearTimeout(timerBack);
      el.removeEventListener("touchstart", cancel);
      el.removeEventListener("pointerdown", cancel);
    };
  }, [scrollRef, enabled, peekDistance]);
}
