"use client";

import { useEffect, useMemo, useState } from "react";
import { useTripCartStore } from "./tripCartStore";
import {
  calculateTripCartItemTotalUsd,
  type GroupTripCartItem,
  type PrivateTripCartItem,
} from "@/models/tripCart";

export function useTripCart() {
  const [isHydrated, setIsHydrated] = useState(false);

  const rawTrips = useTripCartStore((s) => s.trips);
  const addTrip = useTripCartStore((s) => s.addTrip);
  const removeTrip = useTripCartStore((s) => s.removeTrip);
  const removeTripsByKind = useTripCartStore((s) => s.removeTripsByKind);
  const clearTrips = useTripCartStore((s) => s.clearTrips);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const trips = isHydrated ? rawTrips : [];

  const groupTrips = useMemo(
    () => trips.filter((t): t is GroupTripCartItem => t.kind === "group"),
    [trips]
  );

  const privateTrips = useMemo(
    () => trips.filter((t): t is PrivateTripCartItem => t.kind === "private"),
    [trips]
  );

  const subtotalUsd = useMemo(
    () => trips.reduce((sum, t) => sum + calculateTripCartItemTotalUsd(t), 0),
    [trips]
  );

  return {
    isHydrated,
    trips,
    groupTrips,
    privateTrips,
    tripCount: trips.length,
    subtotalUsd,
    addTrip,
    removeTrip,
    removeTripsByKind,
    clearTrips,
  };
}
