"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ProductDetailsGallery } from "./ProductDetailsGallery";
import { ProductDetailsBookingCard } from "./ProductDetailsBookingCard";
import { ProductDetailsNeedHelp } from "./ProductDetailsNeedHelp";
import { ProductDetailsDescription } from "./ProductDetailsDescription";
import { ProductDetailsReviews } from "./ProductDetailsReviews";
import { ProductDetailsRelated } from "./ProductDetailsRelated";
import { EntityFaqSection } from "@/components/UserComp/Shared/EntityFaqSection";
import { ProductDetailsSkeleton } from "./ProductDetailsSkeleton";
import {
  useClientProductDetailQuery,
  useClientProductSubcategoryQuery,
} from "@/features/products/useClientProducts";
import { getBackendImageUrl } from "@/shared/utils/imageUrl";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { hotelDeliveryIdFromSlug } from "@/shared/utils/contentUrl";
import { useScrollToBookingSection } from "@/features/shared/useScrollToHash";

interface ProductDetailsSectionProps {
  slug?: string;
  locale?: string;
}

export function ProductDetailsSection({
  slug = "1",
  locale = "en",
}: ProductDetailsSectionProps) {
  const isRTL = locale === "ar";
  const dict = useClientDictionary();
  const t = dict.hotelDeliveriesPage.details;

  // The canonical route is "{id}-{name}"; legacy bare IDs and "{name}-{id}"
  // links are also accepted until the server redirects them to the canonical URL.
  const numericId = useMemo(() => {
    return hotelDeliveryIdFromSlug(slug) ?? 1;
  }, [slug]);

  const { data: product, isLoading: isProductLoading } =
    useClientProductDetailQuery(numericId, locale);

  const { data: subcategory } = useClientProductSubcategoryQuery(
    product?.subCategoryId,
    locale
  );

  const productImages = product?.images;
  const galleryImages = useMemo(() => {
    if (productImages && productImages.length > 0) {
      const urls = productImages
        .slice()
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .map((img) => getBackendImageUrl(img.imageUrl))
        .filter((url): url is string => Boolean(url));
      return urls.length > 0 ? urls : undefined;
    }
    return undefined;
  }, [productImages]);

  // Show dedicated skeleton while product data is being fetched
  useScrollToBookingSection(!isProductLoading && Boolean(product));

  if (isProductLoading) {
    return <ProductDetailsSkeleton locale={locale} />;
  }

  // Product not found state after loading finishes
  if (!product) {
    return (
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="w-full min-h-[60vh] flex flex-col items-center justify-center px-4 py-24 font-poppins text-center"
        style={{ background: "#FFF8ED" }}
      >
        <div className="max-w-md w-full bg-white rounded-2xl border border-[#888888]/30 p-8 shadow-sm space-y-4">
          <h2 className="text-2xl font-bold text-[#0E4A68]">
            {t.notFoundTitle}
          </h2>
          <p className="text-sm text-[#64748B]">
            {t.notFoundText}
          </p>
          <Link
            href={`/${locale}/hotel-deliveries`}
            className="inline-block mt-4 px-6 py-2.5 bg-[#0E4A68] text-white rounded-lg font-semibold hover:bg-[#0A3850] transition-colors"
          >
            {t.backToList}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="w-full min-h-screen pt-28 sm:pt-32 pb-16 sm:pb-24 font-poppins"
      style={{ background: "#FFF8ED" }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 flex flex-col gap-10 sm:gap-12">
        {/* ─── Top Section: Gallery & Description (Left) + Booking & Need Help (Right) ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column (lg: 8 cols) */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-8 flex flex-col gap-8"
          >
            {/* Gallery */}
            <ProductDetailsGallery
              images={galleryImages}
              locale={locale}
              title={product?.title}
            />

            {/* Product Description & Dynamic Specifications */}
            <ProductDetailsDescription
              title={product?.title}
              subtitle={product?.subTitle}
              keys={product?.keys}
              locale={locale}
              copyLinkLabel={t.copyLink}
              linkCopiedMessage={t.linkCopied}
              linkCopyFailedMessage={t.linkCopyFailed}
            />
          </motion.div>

          {/* Right Column (lg: 4 cols): Sticky Sidebar */}
          <motion.div
            id="booking-section"
            data-booking-section="true"
            initial={{ opacity: 0, x: isRTL ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28 scroll-mt-28"
          >
            {/* Booking Card */}
            <ProductDetailsBookingCard
              productId={numericId}
              itemTitle={product?.title}
              category={subcategory?.name || t.fallbackCategory}
              unitPrice={product?.price}
              unitName={product?.priceFor}
              imageUrl={galleryImages?.[0]}
              locale={locale}
            />
          </motion.div>
        </div>

        {/* ─── Need Help Section ─── */}
        <div className="mt-8 sm:mt-10">
          <ProductDetailsNeedHelp locale={locale} />
        </div>

        {/* ─── Middle Section: Reviews & Comments ─── */}
        <ProductDetailsReviews productId={numericId} locale={locale} />

        {/* ─── Product FAQs ─── */}
        <EntityFaqSection
          entityType="Product"
          entityId={String(numericId)}
          locale={locale}
          className="mt-8 sm:mt-10"
        />

        {/* ─── Bottom Section: Related Products ─── */}
        <ProductDetailsRelated
          currentProductId={numericId}
          subCategoryId={product?.subCategoryId}
          locale={locale}
        />
      </div>

      {/* ─── Floating Cart Button ─── */}
    </div>
  );
}

export default ProductDetailsSection;
