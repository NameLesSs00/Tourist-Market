import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createAdminInfo,
  deleteAdminInfo,
  getAdminInfoByModule,
  getAdminInfos,
  updateAdminInfo,
} from "@/clientApi/adminInfoApi";
import { extractErrorMessage } from "@/shared/utils/errorUtils";
import type {
  AdminInfoQueryParams,
  AdminInfoUpsertRequest,
  InfoModule,
} from "@/models/adminInfo";

export const ADMIN_INFO_KEY = ["admin", "info"] as const;

export function useAdminInfosQuery(params: AdminInfoQueryParams = {}) {
  return useQuery({
    queryKey: [...ADMIN_INFO_KEY, "list", params],
    queryFn: () => getAdminInfos(params),
  });
}

export function useAdminInfoByModuleQuery(module: InfoModule) {
  return useQuery({
    queryKey: [...ADMIN_INFO_KEY, "by-module", module],
    queryFn: () => getAdminInfoByModule(module),
  });
}

export function useSaveAdminInfoMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id?: number | null;
      payload: AdminInfoUpsertRequest;
    }) => {
      if (id) {
        return updateAdminInfo(id, payload);
      }
      return createAdminInfo(payload);
    },
    onSuccess: (_res, vars) => {
      toast.success("Age setting saved successfully.");
      try { window.localStorage.removeItem(`tm_age_info_${vars.payload.module}`); } catch {}
      qc.invalidateQueries({ queryKey: ADMIN_INFO_KEY });
      qc.invalidateQueries({
        queryKey: ["public", "age-info", "by-module", vars.payload.module],
      });
    },
    onError: (err: unknown) => {
      toast.error(extractErrorMessage(err, "Failed to save age setting."));
    },
  });
}

export function useDeleteAdminInfoMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id }: { id: number; module: InfoModule }) =>
      deleteAdminInfo(id),
    onSuccess: (_res, vars) => {
      toast.success("Age setting deleted.");
      try { window.localStorage.removeItem(`tm_age_info_${vars.module}`); } catch {}
      qc.invalidateQueries({ queryKey: ADMIN_INFO_KEY });
      qc.invalidateQueries({
        queryKey: ["public", "age-info", "by-module", vars.module],
      });
    },
    onError: (err: unknown) => {
      toast.error(extractErrorMessage(err, "Failed to delete age setting."));
    },
  });
}
