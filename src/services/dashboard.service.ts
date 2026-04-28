import { API } from "@/helpers/api";
import { DashboardSummaryResponse } from "@/types/services/dashboard";

export const dashboardService = {
  getSummary: async (filter: string = "today"): Promise<DashboardSummaryResponse> => {
    const response = await API("dashboard.summary", {
      params: { filter },
    });
    return response.data;
  },
};
