import { apiClient } from "./apiConfig";
import type {
  CreateGroupBookingRequest,
  CreateGroupBookingResponse,
  GroupBookingItem,
  GroupBookingQueryParams,
  GroupBookingStatusUpdateRequest,
  PagedGroupBookingsResult,
} from "@/models/groupBooking";

export async function createGroupBooking(
  body: CreateGroupBookingRequest
): Promise<CreateGroupBookingResponse> {
  const { data } = await apiClient.post<
    CreateGroupBookingResponse | { data: CreateGroupBookingResponse }
  >(
    "/bookings/excursions/group",
    body
  );
  return "data" in data ? data.data : data;
}

export async function getGroupBookings(
  params: GroupBookingQueryParams = {}
): Promise<PagedGroupBookingsResult> {
  const { data } = await apiClient.get<PagedGroupBookingsResult>(
    "/bookings/excursions/group",
    { params }
  );
  return data;
}

export async function getGroupBookingById(id: string): Promise<GroupBookingItem> {
  const { data } = await apiClient.get<GroupBookingItem>(
    `/bookings/excursions/group/${id}`
  );
  return data;
}

export async function updateGroupBookingStatus(
  id: string,
  body: GroupBookingStatusUpdateRequest
): Promise<void> {
  await apiClient.patch(`/bookings/excursions/group/${id}/status`, body);
}
