"use client";

import React from "react";
import { LayoutGrid, List, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SessionItem } from "@/types/services/session";
import { GallerySkeleton, GalleryEmpty } from "./components/GalleryStates";
import { GalleryFolderGrid } from "./components/GalleryFolderGrid";
import { GalleryFolderList } from "./components/GalleryFolderList";
import { GallerySessionDetail } from "./components/GallerySessionDetail";

interface GalleryUIProps {
  sessions: SessionItem[];
  isLoading: boolean;
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  handleSearch: (value: string) => void;
  selectedSession: SessionItem | null;
  handleOpenSession: (session: SessionItem) => void;
  handleCloseSession: () => void;
}

export const GalleryUI = ({
  sessions,
  isLoading,
  viewMode,
  setViewMode,
  currentPage,
  setCurrentPage,
  totalPages,
  handleSearch,
  selectedSession,
  handleOpenSession,
  handleCloseSession,
}: GalleryUIProps) => {
  const renderContent = () => {
    if (isLoading) return <GallerySkeleton />;
    if (sessions.length === 0) return <GalleryEmpty />;

    return viewMode === "grid" ? (
      <GalleryFolderGrid sessions={sessions} handleOpenSession={handleOpenSession} />
    ) : (
      <GalleryFolderList sessions={sessions} handleOpenSession={handleOpenSession} />
    );
  };

  if (selectedSession) {
    return (
      <GallerySessionDetail session={selectedSession} handleCloseSession={handleCloseSession} />
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header & Controls */}
      <div className="flex flex-col xl:flex-row gap-6 justify-between items-start xl:items-center">
        <div className="relative w-full xl:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
          <Input
            placeholder="Search customer name..."
            className="h-14 pl-12 pr-4 bg-neutral-50 dark:bg-neutral-800 border-none rounded-2xl focus-visible:ring-indigo-500 text-base shadow-sm"
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="flex p-1 bg-neutral-100 dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("grid")}
              className={cn(
                "h-10 px-4 rounded-xl font-bold transition-all gap-2",
                viewMode === "grid"
                  ? "bg-white dark:bg-neutral-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
              )}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Grid</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setViewMode("list")}
              className={cn(
                "h-10 px-4 rounded-xl font-bold transition-all gap-2",
                viewMode === "list"
                  ? "bg-white dark:bg-neutral-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
              )}
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">List</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {renderContent()}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="h-12 w-12 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 shadow-sm disabled:opacity-50"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <div className="flex items-center gap-1.5 px-2">
            {[...new Array(totalPages)].map((_, i) => (
              <button
                key={`page-${i + 1}`}
                type="button"
                onClick={() => setCurrentPage(i + 1)}
                className={cn(
                  "w-12 h-12 rounded-xl text-sm font-black transition-all",
                  currentPage === i + 1
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none scale-110"
                    : "bg-white dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 border border-neutral-100 dark:border-neutral-800 shadow-sm"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="h-12 w-12 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 shadow-sm disabled:opacity-50"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      )}
    </div>
  );
};
