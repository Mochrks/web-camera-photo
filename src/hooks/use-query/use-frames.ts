import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { frameService } from "@/services/session.service";
import { toast } from "sonner";

/**
 * Hook for fetching frames with pagination and search
 */
export const useFrames = (search: string, page: number, limit: number) => {
  return useQuery({
    queryKey: ["frames", search, page, limit],
    queryFn: () => frameService.list({ search, pagination: { page, limit } }),
    placeholderData: (previousData) => previousData,
    staleTime: 5000,
  });
};

/**
 * Hook for saving (create/update) a frame
 */
export const useSaveFrame = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: FormData) => frameService.create(payload),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["frames"] });
      const isEditing = variables.has("id") && variables.get("id") !== "0";
      const defaultMessage = isEditing
        ? "Frame updated successfully"
        : "Frame created successfully";
      toast.success(defaultMessage);
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to save frame");
    },
  });
};

/**
 * Hook for deleting a frame
 */
export const useDeleteFrame = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => frameService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["frames"] });
      toast.success("Frame deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete frame");
    },
  });
};
