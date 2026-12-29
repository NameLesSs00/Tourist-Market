import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import type { TripCartInput, TripCartItem, TripCartStoreState } from "@/models/tripCart";

function createCartItemId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `trip_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export const useTripCartStore = create<TripCartStoreState>()(
  persist(
    (set, get) => ({
      trips: [],

      addTrip: (input: TripCartInput) => {
        const cartItemId = createCartItemId();
        const newItem: TripCartItem = { ...input, cartItemId } as TripCartItem;

        set((state) => ({
          trips: [...state.trips, newItem],
        }));

        toast.success(`Added "${input.title}" to your trips cart.`);
        return cartItemId;
      },

      removeTrip: (cartItemId: string) => {
        const target = get().trips.find((t) => t.cartItemId === cartItemId);
        set((state) => ({
          trips: state.trips.filter((t) => t.cartItemId !== cartItemId),
        }));
        if (target) {
          toast.info(`Removed "${target.title}" from your trips cart.`);
        }
      },

      removeTripsByKind: (kind: "group" | "private") => {
        set((state) => ({
          trips: state.trips.filter((t) => t.kind !== kind),
        }));
      },

      clearTrips: () => {
        set({ trips: [] });
      },
    }),
    {
      name: "tourist_market_trip_cart",
    }
  )
);
