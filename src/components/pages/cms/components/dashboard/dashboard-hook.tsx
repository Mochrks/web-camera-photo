import React, { useState } from "react";
import {
  TrendingUp,
  Clock,
  CheckCircle2,
  Sparkles,
  LayoutGrid,
  Camera,
  Share2,
} from "lucide-react";
import { DataTableColumn } from "@/components/shared/data-table";
import { stats } from "./dashboard-constants";
import { useDashboardSummary, useDashboardTransactions } from "@/hooks/use-query/use-dashboard";

const getStatusStyles = (status: string) => {
  switch (status.toLowerCase()) {
    case "success":
      return "bg-emerald-50 text-emerald-600";
    case "pending":
      return "bg-amber-50 text-amber-600";
    case "failed":
    case "paid":
      return "bg-rose-50 text-rose-600";
    default:
      return "bg-neutral-50 text-neutral-600";
  }
};

export const useDashboard = () => {
  const [isTransactionDialogOpen, setIsTransactionDialogOpen] = useState(false);
  const [dateRange, setDateRange] = useState("This Month");
  const [searchTerm, setSearchTerm] = useState("");
  const [transactionPage, setTransactionPage] = useState(1);
  const [transactionLimit, setTransactionLimit] = useState(10);

  const {
    data: response,
    isLoading: isSummaryLoading,
    isError: isSummaryError,
  } = useDashboardSummary(dateRange);
  const summaryData = response?.data;

  const {
    data: txResponse,
    isLoading: isTxLoading,
    isError: isTxError,
  } = useDashboardTransactions(searchTerm, transactionPage, transactionLimit);
  const allTxData = txResponse?.data;

  const statsData = summaryData
    ? [
        {
          label: "Total Filters",
          value: summaryData.filters.totalFilters.toString(),
          icon: Sparkles,
          color: "text-indigo-600",
          bg: "bg-indigo-50",
          change: `+${summaryData.filters.newFiltersThisWeek} new this week`,
        },
        {
          label: "Active Frames",
          value: summaryData.frames.totalFrames.toString(),
          icon: LayoutGrid,
          color: "text-emerald-600",
          bg: "bg-emerald-50",
          change: `+${summaryData.frames.newFramesThisWeek} new this week`,
        },
        {
          label: "Total Sessions",
          value: summaryData.sessions.totalSessions.toLocaleString(),
          icon: Camera,
          color: "text-amber-600",
          bg: "bg-amber-50",
          change: `+${summaryData.sessions.increase}% increase`,
        },
        {
          label: "User Shares",
          value: summaryData.userShares.totalShares.toLocaleString(),
          icon: Share2,
          color: "text-rose-600",
          bg: "bg-rose-50",
          change: `${summaryData.userShares.vsLastMonth}% vs last month`,
        },
      ]
    : stats.map((s) => ({ ...s, value: "0", change: "No data available" }));

  const transactions = summaryData?.transaction || [];

  const transactionColumns: DataTableColumn<any>[] = [
    {
      header: "ID",
      render: (item) => (
        <span className="font-mono text-[10px] font-bold text-neutral-400">{item.id}</span>
      ),
    },
    {
      header: "Customer",
      render: (item) => (
        <div className="flex flex-col">
          <span className="font-bold text-neutral-900 dark:text-white">{item.user}</span>
        </div>
      ),
    },
    {
      header: "Package",
      render: (item) => (
        <span className="text-sm text-neutral-600 dark:text-neutral-400">{item.package}</span>
      ),
    },
    {
      header: "Time",
      render: (item) => <span className="text-xs text-neutral-500">{item.duration}</span>,
    },
    {
      header: "Amount",
      render: (item) => (
        <span className="font-bold text-neutral-900 dark:text-white">{item.amount}</span>
      ),
    },
    {
      header: "Status",
      render: (item) => (
        <span
          className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${getStatusStyles(
            item.status
          )}`}
        >
          {item.status}
        </span>
      ),
    },
  ];

  return {
    stats: statsData,
    recentTransactions: transactions.slice(0, 5),
    allTransactions: transactions,
    quickAnalytics: summaryData?.quickAnalytics || {
      conversionRate: "0%",
      sessionDuration: "0 m",
      bounceRate: "0%",
    },
    storage: summaryData?.storage || {
      usedBytes: 0,
      totalBytes: 0,
      percentage: "0%",
      formattedUsed: "0 B",
      formattedTotal: "0 B",
    },
    transactionColumns,
    TrendingUp,
    Clock,
    CheckCircle2,
    isSummaryLoading,
    isTxLoading,
    isSummaryError,
    isTxError,
    isTransactionDialogOpen,
    setIsTransactionDialogOpen,
    dateRange,
    setDateRange,
    searchTerm,
    setSearchTerm,
    transactionPage,
    setTransactionPage,
    transactionLimit,
    setTransactionLimit: (limit: number) => {
      setTransactionLimit(limit);
      setTransactionPage(1);
    },
    totalTransactionPages: allTxData?.pagination.totalPages || 0,
    paginatedTransactions: allTxData?.list || [],
  };
};
