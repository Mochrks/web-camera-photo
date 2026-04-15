"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { TrendingUp, Loader2, AlertCircle, Heart } from "lucide-react";

interface DashboardUIProps {
  stats: any[] | undefined;
  isLoading: boolean;
  isError: boolean;
  error: any;
  iconMap: Record<string, any>;
  TrendingUp: any;
}

export const DashboardUI = ({
  stats,
  isLoading,
  isError,
  error,
  iconMap,
  TrendingUp: TrendingIcon,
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
        <span>Error: {error?.message || "Failed to load dashboard"}</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats?.map((stat: any, index: number) => {
          const style = iconMap[stat.title] || {
            icon: TrendingIcon,
            color: "text-gray-600",
            bg: "bg-gray-50",
          };
          const Icon = style.icon;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${style.bg}`}>
                      <Icon className={`w-6 h-6 ${style.color}`} />
                    </div>
                    <div className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                      <TrendingIcon className="w-3 h-3" />
                      {stat.trend}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500 font-medium mb-1">{stat.title}</p>
                    <h3 className="text-2xl font-bold text-neutral-900 font-urbanist">
                      {stat.value}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-none shadow-sm h-80 flex flex-col items-center justify-center text-neutral-400 bg-neutral-50/50 border-2 border-dashed border-neutral-200">
          <TrendingIcon className="w-12 h-12 mb-4 opacity-20" />
          <p>Growth Analytics Chart (Placeholder)</p>
        </Card>
        <Card className="border-none shadow-sm h-80 flex flex-col items-center justify-center text-neutral-400 bg-neutral-50/50 border-2 border-dashed border-neutral-200">
          <Heart className="w-12 h-12 mb-4 opacity-20" />
          <p>Popular Filters View (Placeholder)</p>
        </Card>
      </div>
    </div>
  );
};
