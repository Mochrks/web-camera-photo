import React, { useState } from "react";
import { TrendingUp, Clock, CheckCircle2 } from "lucide-react";
import { DataTableColumn } from "@/components/shared/data-table";
import { stats, recentTransactions, allTransactions } from "./dashboard-constants";

const getStatusStyles = (status: string) => {
  switch (status) {
    case "Success":
      return "bg-emerald-50 text-emerald-600";
    case "Pending":
      return "bg-amber-50 text-amber-600";
    case "Failed":
      return "bg-rose-50 text-rose-600";
    default:
      return "bg-neutral-50 text-neutral-600";
  }
};

export const useDashboard = () => {
  const [isTransactionDialogOpen, setIsTransactionDialogOpen] = useState(false);
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const [searchTerm, setSearchTerm] = useState("");
  const [transactionPage, setTransactionPage] = useState(1);
  const [transactionLimit, setTransactionLimit] = useState(10);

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
          <span className="text-[10px] text-neutral-400">{item.email}</span>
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
      header: "Date",
      render: (item) => <span className="text-xs text-neutral-500">{item.date}</span>,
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
    stats,
    recentTransactions,
    allTransactions,
    transactionColumns,
    TrendingUp,
    Clock,
    CheckCircle2,
    isLoading: false,
    isError: false,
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
    totalTransactionPages: Math.ceil(allTransactions.length / transactionLimit),
    paginatedTransactions: allTransactions.slice(
      (transactionPage - 1) * transactionLimit,
      transactionPage * transactionLimit
    ),
  };
};
