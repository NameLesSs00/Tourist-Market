"use client";

import React, { useMemo, useState, useEffect, useLayoutEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { extractErrorMessage } from "@/features/auth/useAuth";
import {
  useGroupExcursionDetailsQuery,
  useRelatedGroupExcursionsQuery,
} from "@/features/groupExcursions/useGroupExcursionDetails";
import { mapGroupExcursionFullDetail } from "@/features/groupExcursions/groupExcursionDetailMapper";
import { GroupDetailsHero, GroupDetailsStatsBar } from "./GroupDetailsHero";
import { GroupDetailsGallery } from "./GroupDetailsGallery";
import { GroupDetailsTabs } from "./GroupDetailsTabs";
import { GroupDetailsIncludes } from "./GroupDetailsIncludes";
import { GroupDetailsReviews } from "./GroupDetailsReviews";
import { NeedHelpCard } from "@/components/UserComp/Shared/NeedHelpCard";
import { TripFaqSection } from "@/components/UserComp/Shared/TripFaqSection";
import { GroupDetailsBookingSidebar } from "./GroupDetailsBookingSidebar";
import { GroupDetailsRelated } from "./GroupDetailsRelated";
import { GroupBookingForm, type GroupConfirmedTicket } from "./GroupBookingForm";
import { BookingConfirmationCard as GroupBookingConfirmationCard } from "./booking/BookingConfirmationCard";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { useScrollToBookingSection } from "@/features/shared/useScrollToHash";

interface GroupDetailsSectionProps {
  excursionId: string;
  locale?: string;
}

export function GroupDetailsSection({
  excursionId,
  locale = "en",
}: GroupDetailsSectionProps) {
  const dict = useClientDictionary();
  const heroT = dict.groupExcursions.details.hero;
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [confirmedTicket, setConfirmedTicket] = useState<GroupConfirmedTicket | null>(null);
  const [minBookingDate, setMinBookingDate] = useState("");
  const pushedBookingHistoryRef = useRef(false);
  const autoOpenedBookingRef = useRef(false);

  // Pressing the browser Back button while in the booking form returns one step
  // back to the trip details instead of leaving the page.
  useEffect(() => {
    const onPopState = () => {
      if (pushedBookingHistoryRef.current) {
        pushedBookingHistoryRef.current = false;
        setIsBookingOpen(false);
        setConfirmedTicket(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const { data, isLoading, isError, error } = useGroupExcursionDetailsQuery(
    excursionId,
    locale
  );
  const { data: relatedTrips = [] } = useRelatedGroupExcursionsQuery(
    excursionId,
    locale
  );

  const detail = useMemo(
    () => (data ? mapGroupExcursionFullDetail(data) : null),
    [data]
  );

  // Auto-open the booking form synchronously before paint when navigated via "Book Now" (#booking-section)
  useLayoutEffect(() => {
    if (isLoading || !detail || autoOpenedBookingRef.current) return;
    if (typeof window !== "undefined" && window.location.hash === "#booking-section") {
      autoOpenedBookingRef.current = true;
      setMinBookingDate(
        new Date(Date.now() + 86400000).toISOString().split("T")[0]
      );
      if (!pushedBookingHistoryRef.current) {
        window.history.pushState({ bookingOpen: true }, "");
        pushedBookingHistoryRef.current = true;
      }
      setConfirmedTicket(null);
      setIsBookingOpen(true);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [isLoading, detail]);

  // Guarantee scroll resets to top upon loading or switching excursion unless jumping to booking section
  useEffect(() => {
    autoOpenedBookingRef.current = false;
    if (
      typeof window !== "undefined" &&
      window.location.hash !== "#booking-section"
    ) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [excursionId]);

  if (isLoading) {
    return (
      <div className="w-full min-h-[calc(100vh-5rem)] bg-[#FFF8ED] font-poppins flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-[#0E4A68] border-t-transparent animate-spin" />
          <p className="font-poppins text-base font-semibold text-[#0E4A68]">
            Loading Excursion Details...
          </p>
        </div>
      </div>
    );
  }

  if (isError || !detail) {
    const message = isError
      ? extractErrorMessage(error) || "Failed to load excursion details"
      : "Excursion not found";

    return (
      <div className="w-full min-h-[calc(100vh-5rem)] bg-[#FFF8ED] font-poppins flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-poppins text-lg font-semibold text-[#0E4A68]">
            {message}
          </p>
          <a
            href={`/${locale}/group-excursions`}
            className="px-6 py-2 bg-[#0E4A68] text-white rounded-lg hover:bg-[#083952] transition"
          >
            {heroT.backLink}
          </a>
        </div>
      </div>
    );
  }

  const handleOpenBooking = () => {
    setMinBookingDate(
      new Date(Date.now() + 86400000).toISOString().split("T")[0]
    );
    if (typeof window !== "undefined" && !pushedBookingHistoryRef.current) {
      window.history.pushState({ bookingOpen: true }, "");
      pushedBookingHistoryRef.current = true;
    }
    setConfirmedTicket(null);
    setIsBookingOpen(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCloseBooking = () => {
    if (typeof window !== "undefined" && pushedBookingHistoryRef.current) {
      window.history.back();
      return;
    }
    setConfirmedTicket(null);
    setIsBookingOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isBookingConfirmed = confirmedTicket !== null;
  const showDetailsContent = !isBookingOpen || isBookingConfirmed;

  return (
    <div className="w-full min-h-[calc(100vh-5rem)] bg-[#FFF8ED] font-poppins text-[#0E4A68]">
      {/* Main Content Two-Column Body */}
      <div
        className={`w-full px-3.5 sm:px-6 lg:px-10 xl:px-16 ${
          isBookingOpen && !isBookingConfirmed
            ? "pt-6 sm:pt-8 pb-12 sm:pb-16"
            : "pt-6 sm:pt-8"
        }`}
      >
        {/* Confirmed ticket centered with comfortable max width above the excursion details */}
        {confirmedTicket && (
          <div className="mb-8 sm:mb-10 max-w-2xl mx-auto">
            <GroupBookingConfirmationCard
              {...confirmedTicket}
              detail={detail}
              onBack={handleCloseBooking}
            />
          </div>
        )}

        {/* Compact Header aligned full-width above the gallery & booking card */}
        {showDetailsContent && (
          <div className="mb-5 sm:mb-6">
            <GroupDetailsHero detail={detail} locale={locale} />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* Main Content (expands to full width after booking confirmation) */}
          <div
            className={`${
              isBookingConfirmed ? "lg:col-span-12" : "lg:col-span-8"
            } space-y-6 sm:space-y-8 lg:space-y-10`}
          >
            <AnimatePresence mode="wait">
              {isBookingOpen && !isBookingConfirmed ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <GroupBookingForm
                    detail={detail}
                    locale={locale}
                    minDate={minBookingDate}
                    onBack={handleCloseBooking}
                    onBookingConfirmed={(ticket) => setConfirmedTicket(ticket)}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="details-content"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="space-y-6 sm:space-y-8 lg:space-y-10"
                >
                  {/* Gallery (hidden after booking confirmation) */}
                  {!isBookingConfirmed && (
                    <GroupDetailsGallery
                      gallery={detail.gallery}
                      badge={detail.badge}
                      locale={locale}
                      title={detail.title}
                    />
                  )}

                  {/* Trip Specs Strip */}
                  <GroupDetailsStatsBar detail={detail} locale={locale} />

                  {/* Mobile / Tablet Booking Card (hidden after booking confirmation) */}
                  {!isBookingConfirmed && (
                    <div
                      data-booking-section="true"
                      className="block lg:hidden scroll-mt-28"
                    >
                      <GroupDetailsBookingSidebar
                        detail={detail}
                        locale={locale}
                        onBookNow={handleOpenBooking}
                      />
                    </div>
                  )}

                  {/* Information Tabs */}
                  <GroupDetailsTabs detail={detail} locale={locale} />

                  {/* Price Includes & Excludes */}
                  <GroupDetailsIncludes detail={detail} locale={locale} />

                  {/* Excursion FAQs Section */}
                  <TripFaqSection faqs={detail.faqs} locale={locale} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar (Right Column - hidden after booking confirmation) */}
          {!isBookingConfirmed && (
            <div
              data-booking-section="true"
              className="hidden lg:block lg:col-span-4 lg:self-stretch scroll-mt-28"
            >
              <GroupDetailsBookingSidebar
                detail={detail}
                locale={locale}
                onBookNow={handleOpenBooking}
              />
            </div>
          )}
        </div>

        {/* Need Help Section */}
        <div className="mt-8 sm:mt-10">
          <NeedHelpCard locale={locale} layout="inline" />
        </div>

        {/* Reviews Section */}
        <div className="mt-6 sm:mt-8">
          <GroupDetailsReviews detail={detail} locale={locale} />
        </div>

        {/* 3. Explore Related Trips Section */}
        {relatedTrips.length > 0 && (
          <GroupDetailsRelated
            relatedTrips={relatedTrips}
            currentId={detail.id || excursionId}
            currentSlug={detail.slug}
            locale={locale}
          />
        )}
      </div>
    </div>
  );
}

export default GroupDetailsSection;