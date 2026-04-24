"use client";

import React, { ReactNode, useId, useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Search, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import { useDebounce } from "@/hooks/use-global";

export interface DataTableColumn<T> {
  readonly header: string;
  readonly accessorKey?: keyof T | string;
  readonly headerClassName?: string;
  readonly cellClassName?: string;
  readonly render?: (item: T, index?: number) => ReactNode;
  readonly hiddenOnMobile?: boolean;
}

interface DataTableProps<T> {
  readonly title: string;
  readonly description?: string;
  readonly data: T[];
  readonly columns: DataTableColumn<T>[];
  readonly isLoading?: boolean;
  readonly searchPlaceholder?: string;
  readonly initialSearchValue?: string;
  readonly onSearch?: (value: string) => void;
  readonly pagination?: {
    readonly currentPage: number;
    readonly totalPages: number;
    readonly onPageChange: (page: number) => void;
    readonly totalLabel?: string;
    readonly pageSize?: number;
    readonly onPageSizeChange?: (size: number) => void;
  };
  readonly actionButton?: {
    readonly label: string;
    readonly onClick: () => void;
    readonly icon?: ReactNode;
  };
  readonly emptyState?: {
    readonly title?: string;
    readonly description?: string;
    readonly image?: string;
  };
}

export function DataTable<T extends { id: string | number }>({
  title,
  description,
  data,
  columns,
  isLoading = false,
  searchPlaceholder = "Search...",
  initialSearchValue = "",
  onSearch,
  pagination,
  actionButton,
  emptyState,
}: Readonly<DataTableProps<T>>) {
  const searchInputId = useId();
  const [localSearch, setLocalSearch] = useState(initialSearchValue);
  const debouncedSearch = useDebounce(localSearch, 500);

  useEffect(() => {
    // Only trigger search if at least 3 chars or empty
    const finalSearch =
      debouncedSearch.length >= 3 || debouncedSearch === "" ? debouncedSearch : "";

    // We only call onSearch if it has changed from the external state's perspective
    // Note: initialSearchValue helps sync if needed
    onSearch?.(finalSearch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const renderTableContent = () => {
    if (isLoading) {
      return (
        <TableRow>
          <TableCell colSpan={columns.length} className="h-64 text-center text-neutral-400">
            <div className="flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
              <span className="text-sm font-medium">Loading Data...</span>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    if (data.length === 0) {
      return (
        <TableRow>
          <TableCell
            colSpan={columns.length}
            className="h-[520px] text-center border-none relative overflow-hidden"
          >
            {/* Background Decorative Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[120px]" />
            <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-indigo-400 rounded-full animate-ping" />
            <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-purple-400 rounded-full animate-bounce delay-700" />

            <div className="relative flex flex-col items-center justify-center p-8 space-y-8">
              <div className="relative group">
                {/* Advanced Isometric SVG Illustration */}
                <div className="relative w-64 h-64 transition-transform duration-700 group-hover:scale-105 ease-out flex items-center justify-center">
                  <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full drop-shadow-[0_20px_50px_rgba(99,102,241,0.3)]"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Shadow Layer */}
                    <ellipse cx="100" cy="160" rx="60" ry="15" fill="black" fillOpacity="0.05" />

                    {/* Isometric Blocks Stack */}
                    <g className="animate-[float_6s_infinite_ease-in-out]">
                      {/* Bottom Block */}
                      <path
                        d="M100 145L160 115L100 85L40 115L100 145Z"
                        fill="url(#grad1)"
                        fillOpacity="0.6"
                      />
                      <path
                        d="M160 115V125L100 155L40 125V115L100 145L160 115Z"
                        fill="url(#grad2)"
                      />

                      {/* Middle Block (Glassmorphic) */}
                      <g className="animate-[float_6s_infinite_ease-in-out_1s]">
                        <path
                          d="M100 115L160 85L100 55L40 85L100 115Z"
                          fill="white"
                          fillOpacity="0.1"
                          stroke="white"
                          strokeOpacity="0.3"
                        />
                        <path
                          d="M160 85V95L100 125L40 95V85L100 115L160 85Z"
                          fill="white"
                          fillOpacity="0.05"
                          stroke="white"
                          strokeOpacity="0.2"
                        />
                      </g>

                      {/* Top Block (Glowing) */}
                      <g className="animate-[float_6s_infinite_ease-in-out_2s]">
                        <path d="M100 85L160 55L100 25L40 55L100 85Z" fill="url(#grad3)" />
                        <path d="M160 55V65L100 95L40 65V55L100 85L160 55Z" fill="url(#grad4)" />

                        {/* Search Icon on top block */}
                        <circle
                          cx="100"
                          cy="55"
                          r="15"
                          fill="white"
                          fillOpacity="0.2"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <line
                          x1="110"
                          y1="65"
                          x2="120"
                          y2="75"
                          stroke="white"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </g>
                    </g>

                    <defs>
                      <linearGradient
                        id="grad1"
                        x1="40"
                        y1="85"
                        x2="160"
                        y2="145"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#6366F1" />
                        <stop offset="1" stopColor="#818CF8" />
                      </linearGradient>
                      <linearGradient
                        id="grad2"
                        x1="40"
                        y1="115"
                        x2="160"
                        y2="155"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#4F46E5" />
                        <stop offset="1" stopColor="#3730A3" />
                      </linearGradient>
                      <linearGradient
                        id="grad3"
                        x1="40"
                        y1="25"
                        x2="160"
                        y2="85"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#818CF8" />
                        <stop offset="1" stopColor="#C084FC" />
                      </linearGradient>
                      <linearGradient
                        id="grad4"
                        x1="40"
                        y1="55"
                        x2="160"
                        y2="95"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#6366F1" />
                        <stop offset="1" stopColor="#A855F7" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              <div className="space-y-3 max-w-sm mx-auto">
                <h3 className="text-3xl font-black text-neutral-800 dark:text-neutral-200 tracking-tight leading-none">
                  {emptyState?.title || "No data records found"}
                </h3>
                <p className="text-neutral-500 text-base leading-relaxed font-medium">
                  {emptyState?.description ||
                    "We couldn't find any data matching your current filters. Try adding a new record to get started."}
                </p>
              </div>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return data.map((item, index) => (
      <TableRow
        key={item.id}
        className="border-neutral-50 dark:border-neutral-800 hover:bg-neutral-50/30 dark:hover:bg-neutral-800/20 transition-colors group"
      >
        {columns.map((column, colIdx) => (
          <TableCell
            key={`${String(column.accessorKey)}-${item.id}`}
            className={`py-4 ${colIdx === 0 ? "pl-8" : ""} ${
              colIdx === columns.length - 1 ? "pr-8 text-right" : ""
            } ${column.hiddenOnMobile ? "hidden md:table-cell" : ""} ${column.cellClassName || ""}`}
          >
            {column.render
              ? column.render(item, index)
              : String(column.accessorKey ? (item[column.accessorKey as keyof T] as any) : "")}
          </TableCell>
        ))}
      </TableRow>
    ));
  };

  return (
    <div className="space-y-3">
      {/* Header Section */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{title}</h2>
          {description && <p className="text-neutral-500 text-sm mt-1">{description}</p>}
        </div>

        <div className="flex items-center gap-3">
          {onSearch && (
            <div className="relative hidden sm:block">
              <Label htmlFor={searchInputId} className="sr-only">
                {searchPlaceholder}
              </Label>
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"
                aria-hidden="true"
              />
              <Input
                id={searchInputId}
                placeholder={searchPlaceholder}
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="pl-10 h-10 w-64 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 rounded-xl"
              />
            </div>
          )}

          {actionButton && (
            <Button
              type="button"
              onClick={actionButton.onClick}
              className="h-10 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2 font-bold transition-all active:scale-95"
            >
              {actionButton.icon || <Plus className="w-4 h-4" />}
              {actionButton.label}
            </Button>
          )}
        </div>
      </header>

      {/* Table Card */}
      <Card className="border-none shadow-sm bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-neutral-50/50 dark:bg-neutral-800/30">
              <TableRow className="border-neutral-50 dark:border-neutral-800">
                {columns.map((column, idx) => (
                  <TableHead
                    key={`${String(column.accessorKey)}-${idx}`}
                    className={`font-bold text-xs uppercase tracking-wider py-5 ${
                      idx === 0 ? "pl-8" : ""
                    } ${idx === columns.length - 1 ? "pr-8 text-right" : ""} ${
                      column.hiddenOnMobile ? "hidden md:table-cell" : ""
                    } ${column.headerClassName || ""}`}
                  >
                    {column.header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>{renderTableContent()}</TableBody>
          </Table>

          {/* Pagination Footer */}
          {pagination && (
            <footer className="px-8 py-5 flex items-center justify-between border-t border-neutral-50 dark:border-neutral-800 bg-neutral-50/30 dark:bg-neutral-800/10">
              <div className="flex items-center gap-6">
                {pagination.onPageSizeChange && (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                      Limit
                    </span>
                    <Select
                      value={String(pagination.pageSize || 10)}
                      onValueChange={(val) => pagination.onPageSizeChange?.(Number(val))}
                    >
                      <SelectTrigger className="h-8 w-[70px] rounded-lg border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-bold">
                        <SelectValue placeholder="10" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-neutral-100 dark:border-neutral-800 shadow-xl">
                        {[5, 10, 25, 50, 100].map((size) => (
                          <SelectItem
                            key={size}
                            value={String(size)}
                            className="text-xs font-medium"
                          >
                            {size}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <p className="text-xs text-neutral-400 font-medium">
                  {isLoading ? (
                    "Calculating records..."
                  ) : (
                    <>
                      Showing{" "}
                      <strong className="font-bold text-neutral-700 dark:text-neutral-300">
                        {data.length}
                      </strong>{" "}
                      {pagination.totalLabel || "records"}
                    </>
                  )}
                </p>
              </div>

              <nav className="flex items-center gap-1.5" aria-label="Pagination">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-lg border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 transition-all mr-1"
                  onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
                  disabled={pagination.currentPage <= 1}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                {(() => {
                  const current = pagination.currentPage;
                  const total = pagination.totalPages || 1;
                  const range: (number | string)[] = [];

                  if (total <= 7) {
                    for (let i = 1; i <= total; i++) range.push(i);
                  } else {
                    range.push(1);
                    if (current > 4) range.push("...");

                    const start = Math.max(2, current - 2);
                    const end = Math.min(total - 1, current + 2);

                    for (let i = start; i <= end; i++) {
                      if (!range.includes(i)) range.push(i);
                    }

                    if (current < total - 3) range.push("...");
                    if (!range.includes(total)) range.push(total);
                  }

                  return range.map((item, idx) => {
                    if (item === "...") {
                      return (
                        <span
                          key={`ellipsis-${idx}`}
                          className="px-1 text-neutral-400 font-bold text-[10px]"
                        >
                          ...
                        </span>
                      );
                    }

                    const pageNum = item as number;
                    const isActive = current === pageNum;

                    return (
                      <Button
                        key={pageNum}
                        type="button"
                        variant={isActive ? "default" : "outline"}
                        size="icon"
                        className={`h-8 w-8 rounded-lg font-bold text-xs transition-all ${
                          isActive
                            ? "bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white "
                            : "border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        }`}
                        onClick={() => pagination.onPageChange(pageNum)}
                        aria-label={`Go to page ${pageNum}`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {pageNum}
                      </Button>
                    );
                  });
                })()}

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-lg border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 transition-all ml-1"
                  onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
                  disabled={pagination.currentPage >= (pagination.totalPages || 1)}
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </nav>
            </footer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
