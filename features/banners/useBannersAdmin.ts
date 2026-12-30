"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import {
  activateBanner,
  createBanner,
  deactivateBanner,
  deleteBanner,
  deleteBannerImage,
  getBannerAllLanguages,
  getBannerById,
  getBanners,
  reorderBanner,
  reorderBannerImage,
  updateBanner,
  uploadBannerImages,
} from "@/clientApi/bannerApi";
import { extractErrorMessage } from "@/features/auth/useAuth";
import { LANGS, type LocalizedText } from "@/models/localization";
import type {
  BannerCreateRequest,
  BannerQueryParams,
  BannerUpdateRequest,
} from "@/models/banner";
import { PUBLIC_BANNERS_KEY } from "./usePublicBanners";

export const ADMIN_BANNERS_KEY = ["admin-banners"] as const;

export function fillMissingBannerLanguages(text: LocalizedText): LocalizedText {
  const fallback = text.en?.trim() || "";
  const result: LocalizedText = { ...text };
  for (const lang of LANGS) {
    if (!result[lang] || !result[lang].trim()) {
      result[lang] = fallback;
    }
  }
  return result;
}

export function useAdminBannersQuery(params: BannerQueryParams = {}) {
  return useQuery({
    queryKey: [...ADMIN_BANNERS_KEY, "list", params],
    queryFn: () => getBanners(params),
    placeholderData: keepPreviousData,
  });
}

export function useBannerAllLanguagesQuery(id: number | null) {
  return useQuery({
    queryKey: [...ADMIN_BANNERS_KEY, "translations", id],
    queryFn: () => (id !== null ? getBannerAllLanguages(id) : null),
    enabled: id !== null,
  });
}

export function useAdminBannerDetailQuery(id: number | null) {
  return useQuery({
    queryKey: [...ADMIN_BANNERS_KEY, "detail", id],
    queryFn: () => (id !== null ? getBannerById(id, "en") : null),
    enabled: id !== null,
  });
}

export function useCreateBannerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: BannerCreateRequest) =>
      createBanner({
        name: fillMissingBannerLanguages(body.name),
        description: fillMissingBannerLanguages(body.description),
        duration: body.duration,
        displayOrder: body.displayOrder,
      }),
    onSuccess: () => {
      toast.success("Banner created successfully.");
      queryClient.invalidateQueries({ queryKey: ADMIN_BANNERS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_BANNERS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to create banner.");
    },
  });
}

export function useUpdateBannerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: { id: number; body: BannerUpdateRequest }) =>
      updateBanner(id, {
        name: fillMissingBannerLanguages(body.name),
        description: fillMissingBannerLanguages(body.description),
        duration: body.duration,
      }),
    onSuccess: () => {
      toast.success("Banner updated successfully.");
      queryClient.invalidateQueries({ queryKey: ADMIN_BANNERS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_BANNERS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to update banner.");
    },
  });
}

export function useDeleteBannerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteBanner(id),
    onSuccess: () => {
      toast.success("Banner deleted successfully.");
      queryClient.invalidateQueries({ queryKey: ADMIN_BANNERS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_BANNERS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to delete banner.");
    },
  });
}

export function useToggleBannerActiveMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      isActive ? activateBanner(id) : deactivateBanner(id),
    onSuccess: (_, vars) => {
      toast.success(vars.isActive ? "Banner activated." : "Banner deactivated.");
      queryClient.invalidateQueries({ queryKey: ADMIN_BANNERS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_BANNERS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to update banner status.");
    },
  });
}

export function useReorderBannerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, newDisplayOrder }: { id: number; newDisplayOrder: number }) =>
      reorderBanner(id, newDisplayOrder),
    onSuccess: () => {
      toast.success("Banner order updated.");
      queryClient.invalidateQueries({ queryKey: ADMIN_BANNERS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_BANNERS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to reorder banner.");
    },
  });
}

export function useUploadBannerImagesMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, files }: { id: number; files: File[] }) =>
      uploadBannerImages(id, files),
    onSuccess: () => {
      toast.success("Banner images uploaded.");
      queryClient.invalidateQueries({ queryKey: ADMIN_BANNERS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_BANNERS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to upload images.");
    },
  });
}

export function useDeleteBannerImageMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ bannerId, imageId }: { bannerId: number; imageId: number }) =>
      deleteBannerImage(bannerId, imageId),
    onSuccess: () => {
      toast.success("Image deleted.");
      queryClient.invalidateQueries({ queryKey: ADMIN_BANNERS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_BANNERS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to delete image.");
    },
  });
}

export function useReorderBannerImageMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      bannerId,
      imageId,
      newDisplayOrder,
    }: {
      bannerId: number;
      imageId: number;
      newDisplayOrder: number;
    }) => reorderBannerImage(bannerId, imageId, newDisplayOrder),
    onSuccess: () => {
      toast.success("Image order updated.");
      queryClient.invalidateQueries({ queryKey: ADMIN_BANNERS_KEY });
      queryClient.invalidateQueries({ queryKey: PUBLIC_BANNERS_KEY });
    },
    onError: (err) => {
      toast.error(extractErrorMessage(err) || "Failed to reorder image.");
    },
  });
}
