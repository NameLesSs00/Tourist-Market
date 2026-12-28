import apiClient from "./apiConfig";
import type {
  CreateProductBookingRequest,
  PagedProductBookingsResult,
  ProductBookingItem,
  ProductBookingQueryParams,
  BookingStatus,
} from "@/models/productBooking";

export async function getProductBookings(
  params: ProductBookingQueryParams = {}
): Promise<PagedProductBookingsResult> {
  const queryParams: Record<string, string | number> = {};

  if (params.search?.trim()) queryParams.Search = params.search.trim();
  if (params.email?.trim()) queryParams.Email = params.email.trim();
  if (params.phoneNumber?.trim()) queryParams.PhoneNumber = params.phoneNumber.trim();
  if (params.status !== undefined && params.status !== null) {
    queryParams.Status = Number(params.status);
  }
  if (params.fromDate?.trim()) queryParams.FromDate = params.fromDate.trim();
  if (params.toDate?.trim()) queryParams.ToDate = params.toDate.trim();
  if (params.currency?.trim()) queryParams.Currency = params.currency.trim();
  if (params.sortBy?.trim()) queryParams.SortBy = params.sortBy.trim();
  queryParams.PageNumber = params.pageNumber ?? 1;
  queryParams.PageSize = params.pageSize ?? 10;

  const { data } = await apiClient.get<
    PagedProductBookingsResult | { data: PagedProductBookingsResult }
  >(
    "/product-bookings",
    { params: queryParams }
  );

  const result = "data" in data ? data.data : data;
  if (!Array.isArray(result.items)) {
    throw new Error("Invalid product bookings response.");
  }
  return result;
}

export async function getProductBookingById(
  id: string,
  currency?: string
): Promise<ProductBookingItem> {
  const params: Record<string, string> = {};
  if (currency?.trim()) params.currency = currency.trim();

  const { data } = await apiClient.get<
    ProductBookingItem | { data: ProductBookingItem }
  >(
    `/product-bookings/${id}`,
    { params }
  );

  const booking = "data" in data ? data.data : data;
  if (typeof booking.bookingId !== "string") {
    throw new Error("Invalid product booking response.");
  }
  return booking;
}

export async function createProductBooking(
  payload: CreateProductBookingRequest
): Promise<ProductBookingItem> {
  const { data } = await apiClient.post<
    ProductBookingItem | { data: ProductBookingItem }
  >(
    "/product-bookings",
    payload
  );
  const booking = "data" in data ? data.data : data;
  if (typeof booking.bookingId !== "string") {
    throw new Error("Invalid product booking response.");
  }
  return booking;
}

export async function updateProductBookingStatus(
  id: string,
  status: BookingStatus
): Promise<void> {
  await apiClient.patch(`/product-bookings/${id}/status`, { status });
}

export async function cancelProductBooking(
  id: string
): Promise<{ message: string }> {
  const { data } = await apiClient.post<{ message: string }>(
    `/product-bookings/${id}/cancel`,
    {}
  );
  return data;
}
