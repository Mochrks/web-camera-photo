import React from "react";
import { TableRow, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

interface DataTableSkeletonProps {
  columnCount: number;
  rowCount?: number;
}

export function DataTableSkeleton({ columnCount, rowCount = 5 }: DataTableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rowCount }).map((_, rowIndex) => (
        <TableRow key={`skeleton-row-${rowIndex}`}>
          {Array.from({ length: columnCount }).map((_, colIndex) => (
            <TableCell
              key={`skeleton-col-${rowIndex}-${colIndex}`}
              className={`py-4 ${colIndex === 0 ? "pl-8" : ""} ${
                colIndex === columnCount - 1 ? "pr-8 text-right" : ""
              }`}
            >
              <div className="flex items-center space-x-4">
                {colIndex === 0 ? (
                  // First column: typically has an icon/avatar + text
                  <div className="flex items-center space-x-3 w-full">
                    <Skeleton className="h-10 w-10 rounded-full flex-shrink-0 bg-neutral-200 dark:bg-neutral-800" />
                    <div className="space-y-2 w-full">
                      <Skeleton className="h-4 w-[150px] bg-neutral-200 dark:bg-neutral-800" />
                      <Skeleton className="h-3 w-[100px] bg-neutral-100 dark:bg-neutral-800/50" />
                    </div>
                  </div>
                ) : colIndex === columnCount - 1 ? (
                  // Last column: typically actions (buttons)
                  <div className="flex justify-end w-full">
                    <Skeleton className="h-8 w-8 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                  </div>
                ) : (
                  // Middle columns: typical text fields
                  <Skeleton
                    className={`h-4 bg-neutral-200 dark:bg-neutral-800 ${
                      colIndex % 2 === 0 ? "w-[120px]" : "w-[80px]"
                    }`}
                  />
                )}
              </div>
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}
