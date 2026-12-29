"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "@/features/cart/useCart";
import { useTripCart } from "@/features/cart/useTripCart";
import { useClientDictionary } from "@/shared/providers/ClientDictionaryContext";

interface HeaderCartButtonProps {
  locale: string;
}

export function HeaderCartButton({ locale }: HeaderCartButtonProps) {
  const { isHydrated, totalCount: productCount } = useCart();
  const { isHydrated: tripsHydrated, tripCount } = useTripCart();
  const dict = useClientDictionary();
  const count = (isHydrated ? productCount : 0) + (tripsHydrated ? tripCount : 0);
  const ariaLabel = dict.hotelDeliveriesPage.cart.ariaCartCount.replace(
    "{count}",
    String(count)
  );

  return (
    <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.94 }}>
      <Link
        href={`/${locale}/cart`}
        aria-label={ariaLabel}
        className="relative flex h-9 w-9 items-center justify-center rounded-xl text-[#083952] transition-colors hover:bg-[#FFFFFF33] focus:outline-none focus:ring-4 focus:ring-[#083952]/15 sm:h-10 sm:w-10"
      >
        <FiShoppingCart aria-hidden="true" className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
        {count > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D48C28] px-1 text-[10px] font-bold text-white ring-2 ring-[#F4DAB6]">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </Link>
    </motion.div>
  );
}

export default HeaderCartButton;
