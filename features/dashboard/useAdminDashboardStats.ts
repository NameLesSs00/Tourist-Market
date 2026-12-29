"use client";

import { useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useGroupBookingsQuery } from "@/features/groupBookings/useGroupBookingAdmin";
import { usePrivateBookingsQuery } from "@/features/privateBookings/usePrivateBookingAdmin";
import { useProductBookingsQuery } from "@/features/productBookings/useProductBookingAdmin";
import { useServicesBookingsQuery } from "@/features/servicesBookings/useServicesBookingAdmin";
import { useTransferBookingsQuery } from "@/features/transferBookings/useTransferBookingAdmin";
import { useGroupExcursionsQuery } from "@/features/groupExcursions/useGroupExcursionAdmin";
import { usePrivateExcursionsQuery } from "@/features/privateExcursions/usePrivateExcursionAdmin";
import { useProductsQuery } from "@/features/products/useProductAdmin";
import { useAdminBlogsQuery } from "@/features/blogs/useBlogAdmin";
import { GroupBookingStatus } from "@/models/groupBooking";
import { PrivateBookingStatus } from "@/models/privateBooking";
import { BookingStatus } from "@/models/productBooking";
import { ServicesBookingStatus, ServicesBookingType } from "@/models/servicesBooking";
import { TransferBookingStatus } from "@/models/transferBooking";

export type NormalizedBookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export interface VerticalStat {
  id: string;
  label: string;
  href: string;
  total: number;
  pending: number;
  color: string;
}

export interface RecentBookingEntry {
  id: string;
  vertical: string;
  verticalBadgeClass: string;
  customerName: string;
  subtitle: string;
  createdAt: string;
  status: NormalizedBookingStatus;
  href: string;
}

function mapNumericStatus(status: number): NormalizedBookingStatus {
  switch (status) {
    case 2:
      return "Confirmed";
    case 3:
      return "Completed";
    case 4:
      return "Cancelled";
    default:
      return "Pending";
  }
}

const SERVICE_TYPE_LABELS: Record<ServicesBookingType, string> = {
  [ServicesBookingType.RealEstate]: "Real Estate",
  [ServicesBookingType.TouristService]: "Tourist Service",
  [ServicesBookingType.CarRental]: "Car Rental",
  [ServicesBookingType.VipHurghada]: "VIP Airport",
};

export function useAdminDashboardStats() {
  const queryClient = useQueryClient();

  // Booking totals & recent items
  const groupQ = useGroupBookingsQuery({ pageNumber: 1, pageSize: 5 });
  const privateQ = usePrivateBookingsQuery({ pageNumber: 1, pageSize: 5 });
  const productQ = useProductBookingsQuery({ pageNumber: 1, pageSize: 5 });
  const transferQ = useTransferBookingsQuery();

  const realEstateQ = useServicesBookingsQuery(ServicesBookingType.RealEstate, { pageNumber: 1, pageSize: 3 });
  const touristQ = useServicesBookingsQuery(ServicesBookingType.TouristService, { pageNumber: 1, pageSize: 3 });
  const carRentalQ = useServicesBookingsQuery(ServicesBookingType.CarRental, { pageNumber: 1, pageSize: 3 });
  const vipAirportQ = useServicesBookingsQuery(ServicesBookingType.VipHurghada, { pageNumber: 1, pageSize: 3 });

  // Pending counts
  const groupPendingQ = useGroupBookingsQuery({ status: GroupBookingStatus.Pending, pageNumber: 1, pageSize: 1 });
  const privatePendingQ = usePrivateBookingsQuery({ status: PrivateBookingStatus.Pending, pageNumber: 1, pageSize: 1 });
  const productPendingQ = useProductBookingsQuery({ status: BookingStatus.Pending, pageNumber: 1, pageSize: 1 });
  const realEstatePendingQ = useServicesBookingsQuery(ServicesBookingType.RealEstate, { status: ServicesBookingStatus.Pending, pageNumber: 1, pageSize: 1 });
  const touristPendingQ = useServicesBookingsQuery(ServicesBookingType.TouristService, { status: ServicesBookingStatus.Pending, pageNumber: 1, pageSize: 1 });
  const carRentalPendingQ = useServicesBookingsQuery(ServicesBookingType.CarRental, { status: ServicesBookingStatus.Pending, pageNumber: 1, pageSize: 1 });
  const vipPendingQ = useServicesBookingsQuery(ServicesBookingType.VipHurghada, { status: ServicesBookingStatus.Pending, pageNumber: 1, pageSize: 1 });

  // Catalog totals
  const groupExcursionsQ = useGroupExcursionsQuery({ page: 1, pageSize: 1 });
  const privateExcursionsQ = usePrivateExcursionsQuery({ page: 1, pageSize: 1 });
  const productsCatalogQ = useProductsQuery({ pageNumber: 1, pageSize: 1 });
  const blogsCatalogQ = useAdminBlogsQuery({ pageNumber: 1, pageSize: 1 });

  const isLoading =
    groupQ.isLoading ||
    privateQ.isLoading ||
    productQ.isLoading ||
    transferQ.isLoading ||
    realEstateQ.isLoading ||
    touristQ.isLoading ||
    carRentalQ.isLoading ||
    vipAirportQ.isLoading;

  const isFetching =
    groupQ.isFetching ||
    privateQ.isFetching ||
    productQ.isFetching ||
    transferQ.isFetching ||
    realEstateQ.isFetching ||
    touristQ.isFetching ||
    carRentalQ.isFetching ||
    vipAirportQ.isFetching;

  const refetchAll = () => {
    queryClient.invalidateQueries({ queryKey: ["admin"] });
  };

  const transferItems = useMemo(() => transferQ.data ?? [], [transferQ.data]);
  const transferPendingCount = useMemo(
    () => transferItems.filter((t) => t.status === TransferBookingStatus.Pending).length,
    [transferItems]
  );

  const servicesTotal =
    (realEstateQ.data?.totalCount ?? 0) +
    (touristQ.data?.totalCount ?? 0) +
    (carRentalQ.data?.totalCount ?? 0) +
    (vipAirportQ.data?.totalCount ?? 0);

  const servicesPending =
    (realEstatePendingQ.data?.totalCount ?? 0) +
    (touristPendingQ.data?.totalCount ?? 0) +
    (carRentalPendingQ.data?.totalCount ?? 0) +
    (vipPendingQ.data?.totalCount ?? 0);

  const verticals: VerticalStat[] = useMemo(
    () => [
      {
        id: "group",
        label: "Group Excursions",
        href: "/admin/dashboard/bookings?tab=group",
        total: groupQ.data?.totalCount ?? 0,
        pending: groupPendingQ.data?.totalCount ?? 0,
        color: "#0E4A68",
      },
      {
        id: "private",
        label: "Private Excursions",
        href: "/admin/dashboard/bookings?tab=private",
        total: privateQ.data?.totalCount ?? 0,
        pending: privatePendingQ.data?.totalCount ?? 0,
        color: "#D48C28",
      },
      {
        id: "transfer",
        label: "Transfers",
        href: "/admin/dashboard/bookings?tab=transfers",
        total: transferItems.length,
        pending: transferPendingCount,
        color: "#1B6B93",
      },
      {
        id: "products",
        label: "Hotel Deliveries",
        href: "/admin/dashboard/bookings?tab=products",
        total: productQ.data?.totalCount ?? 0,
        pending: productPendingQ.data?.totalCount ?? 0,
        color: "#2E8B57",
      },
      {
        id: "services",
        label: "Site Services",
        href: "/admin/dashboard/bookings?tab=services",
        total: servicesTotal,
        pending: servicesPending,
        color: "#7C5CBF",
      },
    ],
    [
      groupQ.data?.totalCount,
      groupPendingQ.data?.totalCount,
      privateQ.data?.totalCount,
      privatePendingQ.data?.totalCount,
      transferItems.length,
      transferPendingCount,
      productQ.data?.totalCount,
      productPendingQ.data?.totalCount,
      servicesTotal,
      servicesPending,
    ]
  );

  const totals = useMemo(() => {
    const totalBookings = verticals.reduce((acc, v) => acc + v.total, 0);
    const totalPending = verticals.reduce((acc, v) => acc + v.pending, 0);
    const groupExcursionsCount = groupExcursionsQ.data?.totalCount ?? 0;
    const privateExcursionsCount = privateExcursionsQ.data?.data?.totalCount ?? 0;
    const productsCount = productsCatalogQ.data?.data?.totalCount ?? 0;
    const blogsCount = blogsCatalogQ.data?.totalCount ?? 0;

    return {
      totalBookings,
      totalPending,
      groupExcursionsCount,
      privateExcursionsCount,
      excursionsCount: groupExcursionsCount + privateExcursionsCount,
      productsCount,
      blogsCount,
      storeAndContentCount: productsCount + blogsCount,
    };
  }, [
    verticals,
    groupExcursionsQ.data?.totalCount,
    privateExcursionsQ.data?.data?.totalCount,
    productsCatalogQ.data?.data?.totalCount,
    blogsCatalogQ.data?.totalCount,
  ]);

  const recentBookings: RecentBookingEntry[] = useMemo(() => {
    const entries: RecentBookingEntry[] = [];

    for (const b of groupQ.data?.items ?? []) {
      entries.push({
        id: `grp-${b.id}`,
        vertical: "Group Excursion",
        verticalBadgeClass: "bg-[#0E4A6814] text-[#0E4A68]",
        customerName: b.customerName || "Guest",
        subtitle: b.bookingReference || b.hotelName || "Group Tour",
        createdAt: b.createdAt,
        status: mapNumericStatus(b.bookingStatus),
        href: "/admin/dashboard/bookings?tab=group",
      });
    }

    for (const b of privateQ.data?.items ?? []) {
      entries.push({
        id: `prv-${b.id}`,
        vertical: "Private Excursion",
        verticalBadgeClass: "bg-[#D48C281A] text-[#B37015]",
        customerName: b.customerName || "Guest",
        subtitle: b.bookingReference || b.hotelName || "Private Tour",
        createdAt: b.createdAt,
        status: mapNumericStatus(b.bookingStatus),
        href: "/admin/dashboard/bookings?tab=private",
      });
    }

    for (const b of transferItems.slice(0, 5)) {
      entries.push({
        id: `trn-${b.id}`,
        vertical: "Transfer",
        verticalBadgeClass: "bg-[#1B6B9318] text-[#1B6B93]",
        customerName: b.customerName || "Guest",
        subtitle: b.tripDate ? `Trip: ${b.tripDate}` : b.email || "Transfer",
        createdAt: b.createdAt,
        status: mapNumericStatus(b.status),
        href: "/admin/dashboard/bookings?tab=transfers",
      });
    }

    for (const b of productQ.data?.items ?? []) {
      entries.push({
        id: `prd-${b.bookingId}`,
        vertical: "Product Delivery",
        verticalBadgeClass: "bg-emerald-50 text-emerald-700",
        customerName: b.customerName || "Guest",
        subtitle: b.bookingReference || b.hotelName || "Hotel Delivery",
        createdAt: b.bookingDate,
        status: mapNumericStatus(b.status),
        href: "/admin/dashboard/bookings?tab=products",
      });
    }

    const serviceBatches = [
      ...(realEstateQ.data?.items ?? []),
      ...(touristQ.data?.items ?? []),
      ...(carRentalQ.data?.items ?? []),
      ...(vipAirportQ.data?.items ?? []),
    ];

    for (const b of serviceBatches) {
      entries.push({
        id: `srv-${b.id}`,
        vertical: SERVICE_TYPE_LABELS[b.bookingType] || "Site Service",
        verticalBadgeClass: "bg-violet-50 text-violet-700",
        customerName: b.name || "Guest",
        subtitle: b.subServiceTitle || b.hotel || "Service Request",
        createdAt: b.createdAt,
        status: mapNumericStatus(b.status),
        href: "/admin/dashboard/bookings?tab=services",
      });
    }

    return entries
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 8);
  }, [
    groupQ.data?.items,
    privateQ.data?.items,
    transferItems,
    productQ.data?.items,
    realEstateQ.data?.items,
    touristQ.data?.items,
    carRentalQ.data?.items,
    vipAirportQ.data?.items,
  ]);

  return {
    isLoading,
    isFetching,
    refetchAll,
    totals,
    verticals,
    recentBookings,
  };
}
