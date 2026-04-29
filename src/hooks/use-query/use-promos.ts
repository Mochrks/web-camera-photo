import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { promoService } from "@/services/payment.service";
import { toast } from "sonner";

/**
 * Hook for fetching promos with pagination and search
 */
export const usePromos = (search: string, page: number, limit: number) => {
  return useQuery({
    queryKey: ["promos", search, page, limit],
    queryFn: () => promoService.list({ search, pagination: { page, limit } }),
    placeholderData: (previousData) => previousData,
    staleTime: 5000,
  });
};

/**
 * Hook for getting promo detail by id
 */
export const usePromoDetail = (id: number | null) => {
  return useQuery({
    queryKey: ["promo", id],
    queryFn: () => promoService.get(id!),
    enabled: !!id,
  });
};

/**
 * Hook for saving (create/update) a promo
 */
export const useSavePromo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => promoService.upsert(formData),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["promos"] });
      const id = variables.get("id");
      const isEditing = !!id && id !== "0";
      const defaultMessage = isEditing
        ? "Promotion updated successfully"
        : "Promotion created successfully";
      toast.success(defaultMessage);
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to save promotion");
    },
  });
};

/**
 * Hook for deleting a promo
 */
export const useDeletePromo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => promoService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["promos"] });
      toast.success("Promotion deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete promotion");
    },
  });
};

/**
 * Hook for activating/inactivating a promo
 */
export const useTogglePromoStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, is_active }: { id: number; is_active: boolean }) =>
      is_active ? promoService.activate(id) : promoService.inactivate(id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["promos"] });
      const actionMessage = variables.is_active ? "activated" : "deactivated";
      toast.success(`Promotion ${actionMessage} successfully`);
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to change promotion status");
    },
  });
};
