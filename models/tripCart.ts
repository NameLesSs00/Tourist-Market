export interface TripCartAddonItem {
  id: string;
  title: string;
  adultPrice: number;
  childPrice: number;
  infantPrice: number;
}

export interface GroupTripCartItem {
  cartItemId: string;
  kind: "group";
  excursionId: string;
  slug?: string;
  title: string;
  imageUrl?: string;
  duration?: string;
  excursionDate: string; // YYYY-MM-DD
  adultsCount: number;
  childrenCount: number;
  infantsCount: number;
  adultPrice: number;
  childPrice: number;
  infantPrice: number;
  maxParticipants?: number;
}

export interface PrivateTripCartItem {
  cartItemId: string;
  kind: "private";
  excursionId: string;
  slug?: string;
  title: string;
  imageUrl?: string;
  duration?: string;
  excursionDate: string; // YYYY-MM-DD
  adultsCount: number;
  childrenCount: number;
  infantsCount: number;
  vehicleName?: string;
  vehiclePrice: number;
  selectedAttractions: TripCartAddonItem[];
  selectedExtraServices: TripCartAddonItem[];
}

export type TripCartItem = GroupTripCartItem | PrivateTripCartItem;

export type TripCartInput =
  | Omit<GroupTripCartItem, "cartItemId">
  | Omit<PrivateTripCartItem, "cartItemId">;

export function calculateTripCartItemTotalUsd(item: TripCartItem): number {
  if (item.kind === "group") {
    return (
      item.adultsCount * item.adultPrice +
      item.childrenCount * item.childPrice +
      item.infantsCount * item.infantPrice
    );
  }

  const attractionsTotal = item.selectedAttractions.reduce(
    (sum, att) =>
      sum +
      att.adultPrice * item.adultsCount +
      att.childPrice * item.childrenCount +
      att.infantPrice * item.infantsCount,
    0
  );

  const extrasTotal = item.selectedExtraServices.reduce(
    (sum, ext) =>
      sum +
      ext.adultPrice * item.adultsCount +
      ext.childPrice * item.childrenCount +
      ext.infantPrice * item.infantsCount,
    0
  );

  return (item.vehiclePrice || 0) + attractionsTotal + extrasTotal;
}

export interface TripCartStoreState {
  trips: TripCartItem[];
  addTrip: (trip: TripCartInput) => string;
  removeTrip: (cartItemId: string) => void;
  removeTripsByKind: (kind: "group" | "private") => void;
  clearTrips: () => void;
}
