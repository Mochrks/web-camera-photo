export interface DashboardSummary {
  filters: {
    totalFilters: number;
    newFiltersThisWeek: number;
  };
  frames: {
    totalFrames: number;
    newFramesThisWeek: number;
  };
  sessions: {
    totalSessions: number;
    increase: number;
  };
  userShares: {
    totalShares: number;
    vsLastMonth: number;
  };
  quickAnalytics: {
    conversionRate: string;
    sessionDuration: string;
    bounceRate: string;
  };
  storage: {
    usedBytes: number;
    totalBytes: number;
    percentage: string;
    formattedUsed: string;
    formattedTotal: string;
  };
  transaction: Transaction[];
}

export interface Transaction {
  id: number;
  user: string;
  duration: string;
  package: string;
  status: string;
  amount: string;
}

export interface DashboardSummaryResponse {
  status: string;
  message: string;
  data: DashboardSummary;
}
