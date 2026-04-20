import { API } from "@/helpers/api";

/**
 * Dashboard Service
 */
export const dashboardService = {
  getStats: async () => {
    const response = await API("dashboard.stats");
    return response.data;
  },
};
