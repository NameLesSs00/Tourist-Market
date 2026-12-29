"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiCompass, FiShoppingBag } from "react-icons/fi";
import { useCart } from "@/features/cart/useCart";
import { useTripCart } from "@/features/cart/useTripCart";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";
import { ProductsCartSection } from "./ProductsCartSection";
import { TripsCartSection } from "./TripsCartSection";

interface CartHubSectionProps {
  locale?: string;
}

type CartTab = "trips" | "products";

export function CartHubSection({ locale = "en" }: CartHubSectionProps) {
  const searchParams = useSearchParams();
  const dict = useClientDictionary();
  const tc = dict.cartPage.trips;
  const { isHydrated: productsHydrated, totalCount: productCount } = useCart();
  const { isHydrated: tripsHydrated, tripCount } = useTripCart();

  const requestedTab = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<CartTab>(
    requestedTab === "products" ? "products" : "trips"
  );
  const [hasAutoPicked, setHasAutoPicked] = useState(
    requestedTab === "trips" || requestedTab === "products"
  );

  // Auto-select the tab that has items on first load if no ?tab= query was given
  useEffect(() => {
    if (hasAutoPicked || !productsHydrated || !tripsHydrated) return;
    if (tripCount > 0 && productCount === 0) {
      setActiveTab("trips");
    } else if (productCount > 0 && tripCount === 0) {
      setActiveTab("products");
    }
    setHasAutoPicked(true);
  }, [hasAutoPicked, productsHydrated, tripsHydrated, tripCount, productCount]);

  return (
    <div className="min-h-screen bg-[#FFF8ED] font-poppins">
      {/* Unified Cart Switcher Bar */}
      <div className="border-b border-[#08395214] bg-[#FFF4E5]">
        <div className="mx-auto max-w-[1380px] px-3 sm:px-8 lg:px-12 pt-4 sm:pt-6 pb-3.5 sm:pb-4">
          <div className="grid w-full grid-cols-2 gap-1.5 rounded-2xl border border-[#08395218] bg-white p-1 shadow-2xs sm:inline-flex sm:w-auto sm:gap-2 sm:p-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("trips")}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-2 sm:px-4 py-2.5 text-[11px] sm:text-sm font-semibold transition cursor-pointer min-w-0 ${
                activeTab === "trips"
                  ? "bg-[#0E4A68] text-white shadow-xs"
                  : "text-[#083952] hover:bg-[#0E4A680A]"
              }`}
            >
              <FiCompass className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="truncate">{tc.tabTrips}</span>
              {tripsHydrated && tripCount > 0 && (
                <span
                  className={`rounded-full px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] font-bold leading-none shrink-0 ${
                    activeTab === "trips"
                      ? "bg-[#D48C28] text-white"
                      : "bg-[#D48C2820] text-[#B37015]"
                  }`}
                >
                  {tripCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-2 sm:px-4 py-2.5 text-[11px] sm:text-sm font-semibold transition cursor-pointer min-w-0 ${
                activeTab === "products"
                  ? "bg-[#0E4A68] text-white shadow-xs"
                  : "text-[#083952] hover:bg-[#0E4A680A]"
              }`}
            >
              <FiShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="truncate">{tc.tabProducts}</span>
              {productsHydrated && productCount > 0 && (
                <span
                  className={`rounded-full px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] font-bold leading-none shrink-0 ${
                    activeTab === "products"
                      ? "bg-[#D48C28] text-white"
                      : "bg-[#D48C2820] text-[#B37015]"
                  }`}
                >
                  {productCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Active Cart Section */}
      {activeTab === "trips" ? (
        <TripsCartSection locale={locale} />
      ) : (
        <ProductsCartSection locale={locale} />
      )}
    </div>
  );
}

export default CartHubSection;
