import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export const DashboardSkeleton = () => {
  return (
    <div className="space-y-8 pb-10">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64 rounded-xl" />
          <Skeleton className="h-4 w-48 rounded-lg" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-32 rounded-xl" />
          <Skeleton className="h-10 w-32 rounded-xl" />
        </div>
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card
            key={i}
            className="border border-neutral-100 dark:border-neutral-800 shadow-sm bg-neutral-50/50 dark:bg-neutral-900/50 overflow-hidden"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Skeleton className="h-12 w-12 rounded-2xl bg-neutral-200 dark:bg-neutral-800" />
                <Skeleton className="h-5 w-16 rounded-lg bg-neutral-200 dark:bg-neutral-800" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3 w-20 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                <Skeleton className="h-8 w-32 rounded-lg bg-neutral-200 dark:bg-neutral-800" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Skeleton */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Table Skeleton */}
        <Card className="lg:col-span-2 border border-neutral-100 dark:border-neutral-800 shadow-sm bg-neutral-50/50 dark:bg-neutral-900/50 rounded-3xl overflow-hidden">
          <CardHeader className="px-6 py-5 border-b border-neutral-200/50 dark:border-neutral-800">
            <Skeleton className="h-6 w-48 rounded-lg bg-neutral-200 dark:bg-neutral-800" />
          </CardHeader>
          <CardContent className="p-0">
            <div className="p-6 space-y-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-b border-neutral-100/50 dark:border-neutral-800 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                    <div className="space-y-1.5">
                      <Skeleton className="h-4 w-24 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                      <Skeleton className="h-3 w-16 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                    </div>
                  </div>
                  <Skeleton className="h-5 w-16 rounded-lg bg-neutral-200 dark:bg-neutral-800" />
                  <Skeleton className="h-4 w-12 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sidebar Skeleton */}
        <div className="space-y-6">
          <Card className="border border-neutral-100 dark:border-neutral-800 shadow-sm bg-neutral-50/50 dark:bg-neutral-900/50 rounded-3xl overflow-hidden p-6">
            <Skeleton className="h-6 w-32 rounded-lg mb-6 bg-neutral-200 dark:bg-neutral-800" />
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-2xl bg-neutral-200 dark:bg-neutral-800" />
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-24 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                  <Skeleton className="h-8 w-16 rounded-lg bg-neutral-200 dark:bg-neutral-800" />
                </div>
              </div>
              <Skeleton className="h-2 w-full rounded-full bg-neutral-200 dark:bg-neutral-800" />
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-20 w-full rounded-2xl bg-neutral-200 dark:bg-neutral-800" />
                <Skeleton className="h-20 w-full rounded-2xl bg-neutral-200 dark:bg-neutral-800" />
              </div>
            </div>
          </Card>

          <Card className="border-none shadow-sm bg-indigo-600 rounded-3xl overflow-hidden p-6">
            <div className="flex items-start justify-between mb-6">
              <Skeleton className="h-12 w-12 rounded-2xl bg-white/20" />
              <Skeleton className="h-5 w-20 rounded-lg bg-white/20" />
            </div>
            <Skeleton className="h-6 w-32 rounded-lg bg-white/20 mb-2" />
            <Skeleton className="h-4 w-full rounded-md bg-white/20 mb-6" />
            <div className="space-y-2">
              <div className="flex justify-between">
                <Skeleton className="h-3 w-20 bg-white/20" />
                <Skeleton className="h-3 w-12 bg-white/20" />
              </div>
              <Skeleton className="h-1.5 w-full rounded-full bg-white/20" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
