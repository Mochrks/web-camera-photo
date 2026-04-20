import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";

/**
 * Hook to fetch dashboard statistics
 */
export const useDashboardStats = () => {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => dashboardService.getStats(),
    // Keep staleTime to prevent unnecessary refetches
    staleTime: 5 * 60 * 1000,
  });
};
