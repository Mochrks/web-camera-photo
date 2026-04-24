import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";
import { toast } from "sonner";

/**
 * Hook for fetching users with pagination and search
 */
export const useUsers = (search: string, page: number, limit: number) => {
  return useQuery({
    queryKey: ["users", search, page, limit],
    queryFn: () => authService.listUsers({ search, pagination: { page, limit } }),
    placeholderData: (previousData) => previousData, // Maintain data while fetching new page/search
    staleTime: 5000,
  });
};

/**
 * Hook for creating or updating a user
 */
export const useSaveUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: any) => authService.updateUser(payload),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      const isEditing = variables instanceof FormData ? variables.has("id") : !!variables.id;
      const defaultMessage = isEditing
        ? "User updated successfully"
        : "New user registered successfully";
      toast.success(defaultMessage);
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to save user information");
    },
  });
};

/**
 * Hook for activating a user
 */
export const useActivateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => authService.activateAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("User access has been activated");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to activate user");
    },
  });
};

/**
 * Hook for deactivating a user
 */
export const useDeactivateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => authService.deactivateAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("User access has been deactivated");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to deactivate user");
    },
  });
};
