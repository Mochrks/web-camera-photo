import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard.service";

export const useDashboardSummary = (filter: string) => {
  const apiFilterMap: Record<string, string> = {
    today: "today",
    "last 7 days": "last_7_days",
    "last 30 days": "last_30_days",
    "this month": "this_month",
    "last month": "last_month",
  };

  const normalizedFilter = filter.toLowerCase().trim();
  const apiFilter = apiFilterMap[normalizedFilter] || "today";

  return useQuery({
    queryKey: ["dashboard-summary", apiFilter],
    queryFn: () => dashboardService.getSummary(apiFilter),
    staleTime: 0, // Set to 0 to ensure every change hits the network during testing
    gcTime: 5 * 60 * 1000,
  });
};
