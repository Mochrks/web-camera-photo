import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Loader2, AlertCircle, MoreHorizontal, ArrowUpRight, Sparkles } from "lucide-react";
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

interface DashboardUIProps {
  stats: any[];
  recentTransactions: any[];
  isLoading: boolean;
  isError: boolean;
  TrendingUp: any;
  Clock: any;
  CheckCircle2: any;
}

export const DashboardUI = ({
  stats,
  recentTransactions,
  isLoading,
  isError,
  TrendingUp: TrendingIcon,
  Clock: ClockIcon,
  CheckCircle2: CheckIcon,
}: DashboardUIProps) => {
  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center text-neutral-500">
        <Loader2 className="w-8 h-8 animate-spin mr-2" />
        <span>Loading dashboard stats...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-64 items-center justify-center text-red-500">
        <AlertCircle className="w-8 h-8 mr-2" />
        <span>Error loading dashboard metrics</span>
      </div>
    );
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
          <Button variant="outline" size="sm" className="rounded-xl h-10 px-4">
            <ClockIcon className="w-4 h-4 mr-2 text-neutral-500" />
            Last 30 Days
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-10 px-4 shadow-lg shadow-indigo-200 dark:shadow-none">
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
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
                    {stat.value}
                  </h3>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content Sections */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Recent Transactions Table */}
        <Card className="lg:col-span-2 border-none shadow-sm bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-neutral-50 dark:border-neutral-800 px-6 py-5">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <div className="w-1.5 h-5 bg-indigo-600 rounded-full" />
              Recent Transactions
            </CardTitle>
            <Button variant="ghost" size="icon" className="rounded-full">
              <MoreHorizontal className="w-5 h-5 text-neutral-400" />
            </Button>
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
                {recentTransactions.map((tx, idx) => (
                  <TableRow
                    key={idx}
                    className="border-neutral-50 dark:border-neutral-800 hover:bg-neutral-50/30 dark:hover:bg-neutral-800/20 transition-colors"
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
                          tx.status === "Success"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : tx.status === "Pending"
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="p-4 flex items-center justify-center border-t border-neutral-50 dark:border-neutral-800">
              <Button
                variant="link"
                className="text-indigo-600 dark:text-indigo-400 font-bold text-sm"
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
                  <p className="text-2xl font-black text-indigo-600">68%</p>
                </div>
              </div>
              <div className="h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <div className="w-[68%] h-full bg-indigo-600 rounded-full" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50">
                  <p className="text-xs text-neutral-400 font-bold uppercase mb-1">
                    Session Duration
                  </p>
                  <p className="text-lg font-bold">4m 32s</p>
                </div>
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50">
                  <p className="text-xs text-neutral-400 font-bold uppercase mb-1">Bounce Rate</p>
                  <p className="text-lg font-bold">12.4%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="border-none shadow-sm bg-indigo-600 dark:bg-indigo-700 rounded-3xl overflow-hidden p-6 text-white text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingIcon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-2">Ready for update?</h3>
            <p className="text-white/80 text-sm mb-6">
              Explore the new features in version 2.0 with enhanced analytics.
            </p>
            <Button className="w-full bg-white text-indigo-600 hover:bg-white/90 rounded-xl font-bold py-6">
              Upgrade Now
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
