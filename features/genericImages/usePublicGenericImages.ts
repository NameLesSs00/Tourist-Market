import { useQuery } from "@tanstack/react-query";
import { getGenericImagesByType } from "@/clientApi/genericImageApi";
import type { ImageType } from "@/models/genericImage";

export function usePublicGenericImagesByType(type: ImageType) {
  return useQuery({
    queryKey: ["public", "generic-images", "by-type", type],
    queryFn: () => getGenericImagesByType(type),
    staleTime: 5 * 60 * 1000,
    select: (items) =>
      [...items].sort((a, b) => a.displayOrder - b.displayOrder || a.id - b.id),
  });
}
