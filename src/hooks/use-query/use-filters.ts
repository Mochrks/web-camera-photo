import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { filterService } from "@/services/session.service";
import { FilterItem } from "@/types/components/filter";
import { toast } from "sonner";

/**
 * Hook for fetching filters with pagination and search
 */
export const useFilters = (search: string, page: number, limit: number) => {
  return useQuery({
    queryKey: ["filters", search, page, limit],
    queryFn: () => filterService.list({ search, pagination: { page, limit } }),
    placeholderData: (previousData) => previousData,
    staleTime: 5000,
  });
};

/**
 * Hook for saving (create/update) a filter
 */
export const useSaveFilter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (filter: FilterItem) => filterService.create(filter),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["filters"] });
      const isEditing = !!variables.id;
      const defaultMessage = isEditing
        ? "Filter updated successfully"
        : "Filter created successfully";
      toast.success(defaultMessage);
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to save filter");
    },
  });
};

/**
 * Hook for deleting a filter
 */
export const useDeleteFilter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => filterService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["filters"] });
      toast.success("Filter deleted successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete filter");
    },
  });
};
