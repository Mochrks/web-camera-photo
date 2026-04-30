import { API } from "@/helpers/api";
import {
  DashboardSummaryResponse,
  TransactionListRequest,
  TransactionListResponse,
} from "@/types/services/dashboard";

export const dashboardService = {
  getSummary: async (filter: string = "today"): Promise<DashboardSummaryResponse> => {
    const response = await API("dashboard.summary", {
      params: { filter },
    });
    return response.data;
  },

  getTransactions: async (payload: TransactionListRequest): Promise<TransactionListResponse> => {
    const response = await API("dashboard.transactions", {
      data: payload,
    });
    return response.data;
  },
};
