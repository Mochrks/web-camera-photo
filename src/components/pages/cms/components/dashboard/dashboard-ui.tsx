"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Loader2, AlertCircle, ArrowUpRight, Sparkles, LayoutGrid } from "lucide-react";
import { DashboardSkeleton } from "./dashboard-skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DataTable } from "@/components/shared/data-table";
import { AnimatedCounter, fadeInUp, staggerContainer } from "@/utils/motion";

interface DashboardUIProps {
  stats: any[];
  recentTransactions: any[];
  allTransactions: any[];
  transactionColumns: any[];
  isSummaryLoading: boolean;
  isTxLoading: boolean;
  isSummaryError: boolean;
  isTxError: boolean;
  TrendingUp: any;
  Clock: any;
  CheckCircle2: any;
  isTransactionDialogOpen: boolean;
  setIsTransactionDialogOpen: (open: boolean) => void;
  dateRange: string;
  setDateRange: (range: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  transactionPage: number;
  setTransactionPage: (page: number) => void;
  transactionLimit: number;
  setTransactionLimit: (limit: number) => void;
  totalTransactionPages: number;
  paginatedTransactions: any[];
  quickAnalytics: {
    conversionRate: string;
    sessionDuration: string;
    bounceRate: string;
  };
  storage: {
    percentage: string;
    formattedUsed: string;
    formattedTotal: string;
  };
}

export const DashboardUI = ({
  stats,
  recentTransactions,
  isSummaryLoading,
  isTxLoading,
  isSummaryError,
  isTxError,
  TrendingUp: TrendingIcon,
  Clock: ClockIcon,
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
  totalTransactionPages,
  paginatedTransactions,
  transactionColumns,
  quickAnalytics,
  storage,
}: DashboardUIProps) => {
  if (isSummaryLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Studio performance
          </h2>
          <p className="text-neutral-500 text-sm mt-1">
            Welcome back! Here&apos;s what&apos;s happening with your studio today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-xl h-10 px-4">
                <ClockIcon className="w-4 h-4 mr-2 text-neutral-500" />
                {dateRange}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="rounded-xl p-2 w-48 shadow-2xl border-neutral-100"
            >
              {["Today", "Last 7 Days", "Last 30 Days", "This Month", "Last Month"].map((range) => (
                <DropdownMenuItem
                  key={range}
                  onClick={() => setDateRange(range)}
                  className="rounded-lg cursor-pointer font-medium py-2.5"
                >
                  {range}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-10 px-4 shadow-lg shadow-indigo-200 dark:shadow-none font-bold">
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            variants={fadeInUp}
            className="border border-neutral-200 dark:border-neutral-800 rounded-xl"
          >
            <Card className="border-none shadow-sm bg-white dark:bg-neutral-900 overflow-hidden group hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`p-3 rounded-2xl ${stat.bg} group-hover:scale-110 transition-transform`}
                  >
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <Badge
                    variant="outline"
                    className="border-emerald-100 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 text-[10px] font-bold"
                  >
                    <TrendingIcon className="w-3 h-3 mr-1" />
                    {stat.change}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider mb-1">
                    {stat.label}
                  </p>
                  <h3 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                    <AnimatedCounter value={stat.value} />
                  </h3>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Sections */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Recent Transactions Table */}
        <Card className="lg:col-span-2 border-none shadow-sm bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-neutral-50 dark:border-neutral-800 px-6 py-5">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <div className="w-1.5 h-5 bg-indigo-600 rounded-full" />
              Recent Transactions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-neutral-50/50 dark:bg-neutral-800/30">
                <TableRow className="border-neutral-50 dark:border-neutral-800">
                  <TableHead className="font-bold text-xs uppercase tracking-wider pl-6 py-4">
                    User
                  </TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider hidden md:table-cell">
                    Package
                  </TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider">
                    Status
                  </TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider text-right pr-6">
                    Amount
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.length > 0 ? (
                  recentTransactions.map((tx, idx) => (
                    <motion.tr
                      key={idx}
                      variants={fadeInUp}
                      initial="initial"
                      animate="animate"
                      transition={{ delay: idx * 0.05 }}
                      className="border-neutral-50 dark:border-neutral-800 hover:bg-neutral-50/30 dark:hover:bg-neutral-800/20 transition-colors border-b last:border-0"
                    >
                      <TableCell className="pl-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-neutral-900 dark:text-white">
                            {tx.user}
                          </span>
                          <span className="text-xs text-neutral-400">{tx.date}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-neutral-600 dark:text-neutral-400">
                        {tx.package}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={`font-semibold text-[10px] uppercase rounded-lg px-2 py-0.5 ${
                            tx.status === "success"
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                              : tx.status === "pending"
                                ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                                : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400"
                          }`}
                        >
                          {tx.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6 font-bold text-neutral-900 dark:text-white">
                        {tx.amount}
                      </TableCell>
                    </motion.tr>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-40 text-center">
                      <div className="flex flex-col items-center justify-center gap-2 text-neutral-400">
                        <div className="w-12 h-12 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 flex items-center justify-center">
                          <ClockIcon className="w-6 h-6 opacity-20" />
                        </div>
                        <p className="text-sm font-bold uppercase tracking-widest opacity-50">
                          No recent transactions
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <div className="p-4 flex items-center justify-center border-t border-neutral-50 dark:border-neutral-800">
              <Button
                variant="link"
                className="text-indigo-600 dark:text-indigo-400 font-bold text-sm"
                onClick={() => setIsTransactionDialogOpen(true)}
              >
                View All Transactions
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions / Activity Feed */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              Quick Analytics
            </h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
                  <ArrowUpRight className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-neutral-900 dark:text-white">
                    Conversion Rate
                  </p>
                  <p className="text-2xl font-black text-indigo-600">
                    <AnimatedCounter value={quickAnalytics.conversionRate} />
                  </p>
                </div>
              </div>
              <div className="h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: quickAnalytics.conversionRate }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-indigo-600 rounded-full"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50">
                  <p className="text-xs text-neutral-400 font-bold uppercase mb-1">
                    Session Duration
                  </p>
                  <p className="text-lg font-bold">
                    <AnimatedCounter value={quickAnalytics.sessionDuration} />
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50">
                  <p className="text-xs text-neutral-400 font-bold uppercase mb-1">Bounce Rate</p>
                  <p className="text-lg font-bold">
                    <AnimatedCounter value={quickAnalytics.bounceRate} />
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <Card className="border-none shadow-xl bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl overflow-hidden p-6 text-white">
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                  <LayoutGrid className="w-6 h-6" />
                </div>
                <Badge className="bg-white/20 backdrop-blur-md border-none text-[10px] font-bold">
                  SYSTEM LIVE
                </Badge>
              </div>
              <h3 className="font-bold text-xl mb-1">Studio Health</h3>
              <p className="text-white/70 text-xs mb-6 font-medium leading-relaxed">
                Real-time monitoring of your booth infrastructure and cloud assets.
              </p>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-white/60">
                    <span>Cloud Storage</span>
                    <span>{storage.percentage} Used</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: storage.percentage }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                      className="h-full bg-white rounded-full shadow-[0_0_8px_white]"
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-white/40 mt-1">
                    <span>{storage.formattedUsed}</span>
                    <span>{storage.formattedTotal}</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Transaction History Dialog */}
      <Dialog open={isTransactionDialogOpen} onOpenChange={setIsTransactionDialogOpen}>
        <DialogContent className="max-w-5xl h-[85vh] flex flex-col p-0 overflow-hidden rounded-[2rem] border-none shadow-2xl">
          <DialogHeader className="px-8 py-8 border-b bg-neutral-50/50 dark:bg-neutral-900/50 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <DialogTitle className="text-3xl font-black flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-600 rounded-2xl">
                    <TrendingIcon className="w-6 h-6 text-white" />
                  </div>
                  Transaction History
                </DialogTitle>
                <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest pl-14">
                  Complete logs of all studio package purchases
                </p>
              </div>
            </div>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto bg-white dark:bg-neutral-900 px-8 py-4 custom-scrollbar">
            <DataTable
              title="Full Transaction Logs"
              columns={transactionColumns}
              data={paginatedTransactions}
              isLoading={isTxLoading}
              onSearch={setSearchTerm}
              searchPlaceholder="Search by transaction ID or user..."
              pagination={{
                currentPage: transactionPage,
                totalPages: totalTransactionPages,
                onPageChange: setTransactionPage,
                pageSize: transactionLimit,
                onPageSizeChange: setTransactionLimit,
                totalLabel: "transactions found",
              }}
              emptyState={{
                title: "No transactions found",
                description:
                  "Try adjusting your search or filters to find what you're looking for.",
              }}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
