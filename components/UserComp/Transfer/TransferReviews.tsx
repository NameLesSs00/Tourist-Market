"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  useClientTransferReviewsQuery,
  useMarkClientTransferReviewHelpfulMutation,
} from "@/features/transferReviews";
import {
  markTransferReviewHelpfulInCookie,
  readHelpfulTransferReviewIds,
} from "@/shared/utils/helpfulReviews";
import { extractErrorMessage } from "@/shared/utils/errorUtils";
import {
  TransferReviewsRatingOverview,
  TransferReviewsShareOpinion,
  TransferReviewsCommentsList,
} from "./reviews";
import { FirstReviewInviteCard } from "@/components/UserComp/Shared/FirstReviewInviteCard";

interface TransferReviewsProps {
  locale?: string;
}

export function TransferReviews({ locale = "en" }: TransferReviewsProps) {
  const { data: reviewsData, isLoading } = useClientTransferReviewsQuery({
    pageSize: 50,
    language: locale,
  });
  const { mutate: markHelpful } = useMarkClientTransferReviewHelpfulMutation();
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>(() => {
    const liked: Record<string, boolean> = {};
    readHelpfulTransferReviewIds().forEach((id) => {
      liked[id] = true;
    });
    return liked;
  });
  const [likeOverrides, setLikeOverrides] = useState<Record<string, number>>({});
  const [pendingReviewId, setPendingReviewId] = useState<string | null>(null);

  const items = reviewsData?.items ?? [];
  const totalCount = reviewsData?.totalCount ?? items.length;

  const handleHelpful = (reviewId: string) => {
    if (likedMap[reviewId] || pendingReviewId) return;
    setPendingReviewId(reviewId);
    markHelpful(reviewId, {
      onSuccess: (response) => {
        markTransferReviewHelpfulInCookie(reviewId);
        setLikedMap((current) => ({ ...current, [reviewId]: true }));
        const serverCount = response?.data;
        if (typeof serverCount === "number") {
          setLikeOverrides((current) => ({ ...current, [reviewId]: serverCount }));
        } else {
          const currentCount =
            items.find((review) => review.id === reviewId)?.helpfulCount ?? 0;
          setLikeOverrides((current) => ({
            ...current,
            [reviewId]: currentCount + 1,
          }));
        }
      },
      onError: (error: unknown) => {
        toast.error(
          extractErrorMessage(error, "Unable to mark this review helpful.")
        );
      },
      onSettled: () => setPendingReviewId(null),
    });
  };

  const hasReviews = isLoading || items.length > 0;

  return (
    <section className="w-full font-poppins pt-6 pb-12 sm:pb-16 md:pb-20 lg:pb-24">
      {!hasReviews ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5">
            <FirstReviewInviteCard />
          </div>
          <div className="lg:col-span-7">
            <TransferReviewsShareOpinion locale={locale} />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT COLUMN: Rating Overview Card + Share Opinion Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col gap-6 justify-between"
          >
            <TransferReviewsRatingOverview items={items} totalCount={totalCount} locale={locale} />
            <TransferReviewsShareOpinion locale={locale} />
          </motion.div>

          {/* RIGHT COLUMN: Reviews & Comments */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col h-full min-h-0"
          >
            <TransferReviewsCommentsList
              items={items}
              isLoading={isLoading}
              locale={locale}
              likedMap={likedMap}
              likeOverrides={likeOverrides}
              pendingReviewId={pendingReviewId}
              onHelpful={handleHelpful}
            />
          </motion.div>
        </div>
      )}
    </section>
  );
}

export default TransferReviews;
