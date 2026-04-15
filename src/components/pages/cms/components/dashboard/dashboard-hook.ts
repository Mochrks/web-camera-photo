import { useDashboardStats } from "@/hooks/use-queries/use-dashboard-stats";
import { Sparkles, LayoutGrid, Camera, Share2, TrendingUp } from "lucide-react";

export const useDashboard = () => {
  const { data: stats, isLoading, isError, error } = useDashboardStats();

  const iconMap: Record<string, any> = {
    "Total Filters": { icon: Sparkles, color: "text-indigo-600", bg: "bg-indigo-50" },
    "Active Frames": { icon: LayoutGrid, color: "text-emerald-600", bg: "bg-emerald-50" },
    "Total Sessions": { icon: Camera, color: "text-amber-600", bg: "bg-amber-50" },
    "User Shares": { icon: Share2, color: "text-rose-600", bg: "bg-rose-50" },
  };

  return {
    stats,
    isLoading,
    isError,
    error,
    iconMap,
    TrendingUp,
  };
};
