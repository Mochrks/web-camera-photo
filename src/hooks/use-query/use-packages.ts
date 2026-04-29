import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { packageService } from "@/services/payment.service";
import { PricingPackage } from "@/types/components/package";
import { toast } from "sonner";

/**
 * Hook for fetching packages with pagination and search
 */
export const usePackages = (search: string, page: number, limit: number) => {
  return useQuery({
    queryKey: ["packages", search, page, limit],
    queryFn: () => packageService.list({ search, pagination: { page, limit } }),
    placeholderData: (previousData) => previousData,
    staleTime: 5000,
  });
};

/**
 * Hook for getting package detail by id
 */
export const usePackageDetail = (id: number | null) => {
  return useQuery({
    queryKey: ["package", id],
    queryFn: () => packageService.get(id!),
    enabled: !!id,
  });
};

/**
 * Hook for saving (create/update) a package
 */
export const useSavePackage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (pkg: Partial<PricingPackage>) => packageService.upsert(pkg),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["packages"] });
      const isEditing = !!variables.id;
      const defaultMessage = isEditing
        ? "Package updated successfully"
        : "Package created successfully";
      toast.success(defaultMessage);
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to save package");
    },
  });
};

/**
 * Hook for deleting a package
 */
export const useDeletePackage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => packageService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["packages"] });
      toast.success("Package deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete package");
    },
  });
};

/**
 * Hook for activating/inactivating a package
 */
export const useTogglePackageStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, is_active }: { id: number; is_active: boolean }) =>
      is_active ? packageService.activate(id) : packageService.inactivate(id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["packages"] });
      const actionMessage = variables.is_active ? "activated" : "deactivated";
      toast.success(`Package ${actionMessage} successfully`);
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to change package status");
    },
  });
};
