"use client";

import React, { useMemo, useState, useEffect } from "react";
import { toast } from "sonner";
import {
  useClientServiceReviewsQuery,
  useCreateClientServiceReviewMutation,
  useMarkClientServiceReviewHelpfulMutation,
} from "@/features/serviceReviews/useClientServiceReviews";
import {
  readHelpfulServiceReviewIds,
  markServiceReviewHelpfulInCookie,
  clearSubmittedServiceReviewsCookie,
} from "@/shared/utils/helpfulReviews";
import { extractErrorMessage } from "@/shared/utils/errorUtils";
import { isValidEmail, isValidPhoneNumber } from "@/shared/utils/phoneUtils";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import type { ServiceReviewItem } from "@/models/serviceReview";
import { uploadServiceReviewImage } from "@/clientApi/serviceReviewApi";
import {
  ServiceReviewRatingSummary,
  ServiceReviewForm,
  ServiceReviewList,
  RatingDistributionItem,
} from "./reviews";
import { FirstReviewInviteCard } from "@/components/UserComp/Shared/FirstReviewInviteCard";

export interface ServiceReviewsProps {
  subServiceId: string;
  locale?: string;
}

export function ServiceReviews({ subServiceId, locale = "en" }: ServiceReviewsProps) {
  const dict = useClientDictionary();
  const t = dict.serviceDetail;

  const { data: reviewsData, isLoading, isError, error: queryError } =
    useClientServiceReviewsQuery(subServiceId);

  const submitReviewMutation = useCreateClientServiceReviewMutation();
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const isSubmitting = submitReviewMutation.isPending || isUploadingImage;

  const { mutate: markHelpful } = useMarkClientServiceReviewHelpfulMutation();

  const items: ServiceReviewItem[] = reviewsData?.items ?? [];
  const totalReviews = reviewsData?.totalCount ?? 0;

  // Form state
  const [userRating, setUserRating] = useState<number>(0);
  const [userName, setUserName] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>("");
  const [userPhone, setUserPhone] = useState<string>("");
  const [userReview, setUserReview] = useState<string>("");
  const [reviewImage, setReviewImage] = useState<File | null>(null);
  const [pendingImageReviewId, setPendingImageReviewId] = useState<string | null>(null);
  const [imageUploadFailed, setImageUploadFailed] = useState(false);

  // Helpful likes and mobile count tracking
  const [likeOverrides, setLikeOverrides] = useState<Record<string, number>>({});
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [alreadySubmitted, setAlreadySubmitted] = useState<boolean>(false);
  const [visibleCountMobile, setVisibleCountMobile] = useState<number>(3);

  useEffect(() => {
    const map: Record<string, boolean> = {};
    readHelpfulServiceReviewIds().forEach((id) => {
      map[id] = true;
    });
    setLikedMap(map);

    // Clear legacy cookie that permanently locked the review form
    clearSubmittedServiceReviewsCookie();
  }, [subServiceId]);

  useEffect(() => {
    if (isError && queryError) {
      toast.error(
        extractErrorMessage(queryError, t.toastLoadError)
      );
    }
  }, [isError, queryError, t.toastLoadError]);

  const averageRating = useMemo(() => {
    if (items.length === 0) return 0;
    const sum = items.reduce((acc, r) => acc + (r.rate || 5), 0);
    return Math.round((sum / items.length) * 10) / 10;
  }, [items]);

  const distribution: RatingDistributionItem[] = useMemo(() => {
    const counts = [0, 0, 0, 0, 0, 0];
    items.forEach((r) => {
      const star = Math.min(Math.max(Math.round(r.rate || 5), 1), 5);
      counts[star]++;
    });

    const denom = totalReviews > 0 ? totalReviews : items.length;

    return [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: counts[star],
      percentage: denom > 0 ? Math.round((counts[star] / denom) * 100) : 0,
    }));
  }, [items, totalReviews]);

  const handleHelpful = (id: string) => {
    if (likedMap[id]) return;

    const target = items.find((r) => r.id === id);
    const currentLikes =
      likeOverrides[id] !== undefined
        ? likeOverrides[id]
        : target?.helpfulCount ?? 0;

    setLikedMap((prev) => ({ ...prev, [id]: true }));
    markServiceReviewHelpfulInCookie(id);
    setLikeOverrides((prev) => ({ ...prev, [id]: currentLikes + 1 }));

    markHelpful(id, {
      onSuccess: (response) => {
        const nextCount = response?.data;
        if (typeof nextCount === "number") {
          setLikeOverrides((prev) => ({ ...prev, [id]: nextCount }));
        }
      },
      onError: (err: unknown) => {
        setLikedMap((prev) => ({ ...prev, [id]: false }));
        setLikeOverrides((prev) => ({ ...prev, [id]: currentLikes }));
        toast.error(extractErrorMessage(err, t.toastHelpfulError));
      },
    });
  };

  const uploadReviewImage = async (reviewId: string, file: File) => {
    setIsUploadingImage(true);
    try {
      await uploadServiceReviewImage(reviewId, file);
      setPendingImageReviewId(null);
      setImageUploadFailed(false);
      setReviewImage(null);
      toast.success(dict.reviewImage.reviewAndImageSubmitted);
    } catch (error: unknown) {
      setImageUploadFailed(true);
      toast.error(
        `${dict.reviewImage.uploadFailed} ${extractErrorMessage(error, "")}`.trim()
      );
    } finally {
      setIsUploadingImage(false);
    }
  };

  const retryImageUpload = async () => {
    if (!pendingImageReviewId || !reviewImage) return;
    await uploadReviewImage(pendingImageReviewId, reviewImage);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pendingImageReviewId) {
      await retryImageUpload();
      return;
    }
    if (!subServiceId || alreadySubmitted) return;

    if (!userRating || userRating < 1) {
      toast.error(t.toastRatingRequired);
      return;
    }
    if (!userName.trim() || userName.trim().length < 2) {
      toast.error(t.toastNameMin);
      return;
    }
    if (!userEmail.trim() || !isValidEmail(userEmail)) {
      toast.error(t.toastEmailInvalid);
      return;
    }
    if (!userPhone.trim() || !isValidPhoneNumber(userPhone)) {
      toast.error(t.toastPhoneInvalid);
      return;
    }
    if (!userReview.trim() || userReview.trim().length < 5) {
      toast.error(t.toastReviewMin);
      return;
    }

    try {
      const response = await submitReviewMutation.mutateAsync({
        subServiceId,
        fullName: userName.trim(),
        email: userEmail.trim(),
        phone: userPhone.trim(),
        rate: userRating,
        comment: userReview.trim(),
      });
      setAlreadySubmitted(true);
      setUserRating(0);
      setUserName("");
      setUserEmail("");
      setUserPhone("");
      setUserReview("");

      if (reviewImage) {
        const reviewId = response.data?.id;
        if (!reviewId) {
          setImageUploadFailed(true);
          toast.error(
            dict.reviewImage.missingReviewId
          );
          return;
        }
        setPendingImageReviewId(reviewId);
        await uploadReviewImage(reviewId, reviewImage);
      } else {
        toast.success(t.toastReviewSuccess);
      }
    } catch (error: unknown) {
      toast.error(extractErrorMessage(error, t.toastReviewError));
    }
  };

  const hasReviews = isLoading || items.length > 0;

  return (
    <section className="w-full font-poppins my-8 sm:my-12 md:my-16">
      {!hasReviews ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5">
            <FirstReviewInviteCard />
          </div>
          <div className="lg:col-span-7">
            <ServiceReviewForm
              alreadySubmitted={alreadySubmitted}
              onResetSubmitted={() => setAlreadySubmitted(false)}
              userRating={userRating}
              userName={userName}
              userEmail={userEmail}
              userPhone={userPhone}
              userReview={userReview}
              isSubmitting={isSubmitting}
              reviewImage={reviewImage}
              onReviewImageChange={setReviewImage}
              imageUploadFailed={imageUploadFailed}
              onRetryImageUpload={
                pendingImageReviewId ? retryImageUpload : undefined
              }
              onRatingChange={setUserRating}
              onNameChange={setUserName}
              onEmailChange={setUserEmail}
              onPhoneChange={setUserPhone}
              onReviewChange={setUserReview}
              onSubmit={handleSubmitReview}
              locale={locale}
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Rating Overview & Review Submission Form */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <ServiceReviewRatingSummary
              averageRating={averageRating}
              totalReviews={totalReviews}
              distribution={distribution}
              locale={locale}
            />

            <ServiceReviewForm
              alreadySubmitted={alreadySubmitted}
              onResetSubmitted={() => setAlreadySubmitted(false)}
              userRating={userRating}
              userName={userName}
              userEmail={userEmail}
              userPhone={userPhone}
              userReview={userReview}
              isSubmitting={isSubmitting}
              reviewImage={reviewImage}
              onReviewImageChange={setReviewImage}
              imageUploadFailed={imageUploadFailed}
              onRetryImageUpload={
                pendingImageReviewId ? retryImageUpload : undefined
              }
              onRatingChange={setUserRating}
              onNameChange={setUserName}
              onEmailChange={setUserEmail}
              onPhoneChange={setUserPhone}
              onReviewChange={setUserReview}
              onSubmit={handleSubmitReview}
              locale={locale}
            />
          </div>

          {/* Right Column: Reviews List */}
          <div className="lg:col-span-7 flex flex-col min-h-0">
            <ServiceReviewList
              items={items}
              totalReviews={totalReviews}
              isLoading={isLoading}
              likedMap={likedMap}
              likeOverrides={likeOverrides}
              visibleCountMobile={visibleCountMobile}
              onHelpful={handleHelpful}
              onLoadMoreMobile={() => setVisibleCountMobile((prev) => prev + 5)}
              locale={locale}
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default ServiceReviews;
