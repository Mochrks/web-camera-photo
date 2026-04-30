"use client";

import React, { useRef, useEffect } from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GalleryFolderItem, GallerySessionItem } from "@/types/services/session";
import { GallerySkeleton, GalleryEmpty, GalleryDetailSkeleton } from "./components/GalleryStates";
import { GalleryFolderGrid } from "./components/GalleryFolderGrid";
import { GalleryFolderList } from "./components/GalleryFolderList";
import { GallerySessionDetail } from "./components/GallerySessionDetail";

interface GalleryUIProps {
  sessions: GalleryFolderItem[];
  isLoading: boolean;
  isDetailLoading: boolean;
  isFetchingMore: boolean;
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
  handleSearch: (value: string) => void;
  selectedSession: GallerySessionItem[] | null;
  handleOpenSession: (session: GalleryFolderItem) => void;
  handleCloseSession: () => void;
  loadMore: () => void;
  hasMore: boolean;
}

export const GalleryUI = ({
  sessions,
  isLoading,
  isDetailLoading,
  isFetchingMore,
  viewMode,
  setViewMode,
  handleSearch,
  selectedSession,
  handleOpenSession,
  handleCloseSession,
  loadMore,
  hasMore,
}: GalleryUIProps) => {
  const observerTarget = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!observerTarget.current || !hasMore || isLoading || isFetchingMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      {
        threshold: 0,
        rootMargin: "200px",
      }
    );

    observer.observe(observerTarget.current);

    return () => {
      observer.disconnect();
    };
  }, [loadMore, hasMore, isLoading, isFetchingMore]);

  // Handle Detail Loading State
  if (isDetailLoading) {
    return <GalleryDetailSkeleton />;
  }

  // Handle Open Session (Detail View)
  if (selectedSession) {
    return (
      <GallerySessionDetail sessions={selectedSession} handleCloseSession={handleCloseSession} />
    );
  }

  const renderContent = () => {
    if (isLoading && sessions.length === 0) return <GallerySkeleton />;
    if (sessions.length === 0) return <GalleryEmpty />;

    return (
      <div className="space-y-10">
        {viewMode === "grid" ? (
          <GalleryFolderGrid sessions={sessions} handleOpenSession={handleOpenSession} />
        ) : (
          <GalleryFolderList sessions={sessions} handleOpenSession={handleOpenSession} />
        )}

        {/* Infinite Scroll Skeleton Trigger */}
        <div ref={observerTarget} className="pt-4">
          {isFetchingMore && (
            <div className="opacity-50">
              <GallerySkeleton />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black text-neutral-900 dark:text-white uppercase tracking-tight">
            Customer Gallery
          </h2>
          <p className="text-neutral-500 text-sm mt-1 font-medium">
            Browse and manage all customer photo sessions.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-neutral-100/50 dark:bg-neutral-800/50 p-1.5 rounded-2xl border border-neutral-200 dark:border-neutral-800">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("grid")}
            className={cn(
              "rounded-xl h-9 px-4",
              viewMode === "grid"
                ? "bg-white dark:bg-neutral-700 shadow-sm text-indigo-600 dark:text-indigo-400"
                : "text-neutral-500 hover:text-neutral-900"
            )}
          >
            <LayoutGrid className="w-4 h-4 mr-2" />
            <span className="text-xs font-bold uppercase">Grid</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("list")}
            className={cn(
              "rounded-xl h-9 px-4",
              viewMode === "list"
                ? "bg-white dark:bg-neutral-700 shadow-sm text-indigo-600 dark:text-indigo-400"
                : "text-neutral-500 hover:text-neutral-900"
            )}
          >
            <List className="w-4 h-4 mr-2" />
            <span className="text-xs font-bold uppercase">List</span>
          </Button>
        </div>
      </div>

      {/* Search Section */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 group-focus-within:text-indigo-500 transition-colors" />
          <Input
            placeholder="Search customer name or folder..."
            className="pl-12 h-14 bg-white dark:bg-neutral-900 border-neutral-100 dark:border-neutral-800 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-medium"
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="min-h-[400px]">{renderContent()}</div>
    </div>
  );
};
