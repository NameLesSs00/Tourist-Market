import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  deleteGenericImage,
  getGenericImagesByType,
  reorderGenericImages,
  updateGenericImage,
  uploadGenericImage,
} from "@/clientApi/genericImageApi";
import { extractErrorMessage } from "@/shared/utils/errorUtils";
import type { ImageType, ReorderGenericImagesRequest } from "@/models/genericImage";

export const GENERIC_IMAGES_KEY = ["admin", "generic-images"] as const;

export function useGenericImagesByTypeQuery(type: ImageType) {
  return useQuery({
    queryKey: [...GENERIC_IMAGES_KEY, "by-type", type],
    queryFn: () => getGenericImagesByType(type),
  });
}

export function useUploadGenericImageMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: uploadGenericImage,
    onSuccess: (_res, vars) => {
      qc.invalidateQueries({
        queryKey: [...GENERIC_IMAGES_KEY, "by-type", vars.type],
      });
    },
    onError: (err: unknown) => {
      toast.error(extractErrorMessage(err, "Failed to upload image."));
    },
  });
}

export function useUpdateGenericImageMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      file,
      type,
      displayOrder,
    }: {
      id: number;
      file: File;
      type: ImageType;
      displayOrder: number;
    }) => updateGenericImage(id, { file, type, displayOrder }),
    onSuccess: (_res, vars) => {
      toast.success("Image updated successfully.");
      qc.invalidateQueries({
        queryKey: [...GENERIC_IMAGES_KEY, "by-type", vars.type],
      });
    },
    onError: (err: unknown) => {
      toast.error(extractErrorMessage(err, "Failed to update image."));
    },
  });
}

export function useDeleteGenericImageMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: number; type: ImageType }) =>
      deleteGenericImage(id),
    onSuccess: (_res, vars) => {
      toast.success("Image deleted successfully.");
      qc.invalidateQueries({
        queryKey: [...GENERIC_IMAGES_KEY, "by-type", vars.type],
      });
    },
    onError: (err: unknown) => {
      toast.error(extractErrorMessage(err, "Failed to delete image."));
    },
  });
}

export function useReorderGenericImagesMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: ReorderGenericImagesRequest) =>
      reorderGenericImages(payload),
    onSuccess: (_res, vars) => {
      toast.success("Slideshow order updated.");
      qc.invalidateQueries({
        queryKey: [...GENERIC_IMAGES_KEY, "by-type", vars.type],
      });
    },
    onError: (err: unknown) => {
      toast.error(extractErrorMessage(err, "Failed to reorder images."));
    },
  });
}
