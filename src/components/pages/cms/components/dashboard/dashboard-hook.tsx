import React, { useState, useMemo } from "react";
import {
  Camera,
  Image as ImageIcon,
  TrendingUp,
  Clock,
  CheckCircle2,
  Sparkles,
  LayoutGrid,
  Share2,
} from "lucide-react";
import { DataTableColumn } from "@/components/shared/data-table";

export const useDashboard = () => {
  const [isTransactionDialogOpen, setIsTransactionDialogOpen] = useState(false);
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const [searchTerm, setSearchTerm] = useState("");
  const [transactionPage, setTransactionPage] = useState(1);
  const [transactionLimit, setTransactionLimit] = useState(10);

  // Mock data for initial development
  const stats = [
    {
      label: "Total Filters",
      value: "24",
      icon: Sparkles,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      change: "+2 new this week",
    },
    {
      label: "Active Frames",
      value: "12",
      icon: LayoutGrid,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      change: "All systems online",
    },
    {
      label: "Total Sessions",
      value: "1,284",
      icon: Camera,
      color: "text-amber-600",
      bg: "bg-amber-50",
      change: "+12.5% increase",
    },
    {
      label: "User Shares",
      value: "5,492",
      icon: Share2,
      color: "text-rose-600",
      bg: "bg-rose-50",
      change: "+18.2% vs last month",
    },
  ];

  const recentTransactions = [
    {
      id: "TRX-001",
      user: "Alex Johnson",
      email: "alex@example.com",
      amount: "$25.00",
      status: "Success",
      date: "2 mins ago",
      package: "Classic Pack",
    },
    {
      id: "TRX-002",
      user: "Sarah Miller",
      email: "sarah.m@example.com",
      amount: "$45.00",
      status: "Success",
      date: "15 mins ago",
      package: "Premium Bundle",
    },
    {
      id: "TRX-003",
      user: "Michael Chen",
      email: "m.chen@example.com",
      amount: "$25.00",
      status: "Pending",
      date: "45 mins ago",
      package: "Classic Pack",
    },
    {
      id: "TRX-004",
      user: "Emma Wilson",
      email: "emma.w@example.com",
      amount: "$60.00",
      status: "Success",
      date: "1 hour ago",
      package: "VVIP Experience",
    },
    {
      id: "TRX-005",
      user: "David Brown",
      email: "d.brown@example.com",
      amount: "$25.00",
      status: "Failed",
      date: "3 hours ago",
      package: "Classic Pack",
    },
  ];

  // Full transaction list for the popup
  const allTransactions = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: `TRX-${(i + 1).toString().padStart(3, "0")}`,
      user: [
        "Alex Johnson",
        "Sarah Miller",
        "Michael Chen",
        "Emma Wilson",
        "David Brown",
        "Jessica Lee",
        "Robert Smith",
        "Maria Garcia",
      ][i % 8],
      email: `user${i}@example.com`,
      amount: `$${(Math.random() * 100 + 20).toFixed(2)}`,
      status: i % 5 === 0 ? "Failed" : i % 7 === 0 ? "Pending" : "Success",
      date: new Date(Date.now() - i * 3600000 * 24).toLocaleDateString(),
      package: ["Classic Pack", "Premium Bundle", "VVIP Experience", "Holiday Special"][i % 4],
    }));
  }, []);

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
          className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${
            item.status === "Success"
              ? "bg-emerald-50 text-emerald-600"
              : item.status === "Pending"
                ? "bg-amber-50 text-amber-600"
                : "bg-rose-50 text-rose-600"
          }`}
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
    setTransactionLimit,
    totalTransactionPages: Math.ceil(allTransactions.length / transactionLimit),
    paginatedTransactions: allTransactions.slice(
      (transactionPage - 1) * transactionLimit,
      transactionPage * transactionLimit
    ),
  };
};
