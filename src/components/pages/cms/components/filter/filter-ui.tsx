"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Paintbrush, Plus, Loader2 } from "lucide-react";
import { FilterItem } from "@/types/components/filter";
import { Badge } from "@/components/ui/badge";
import { DataTable, DataTableColumn } from "@/components/shared/data-table";
import { filterAdjustments as adjustments } from "./filter-constants";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface FilterUIProps {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  itemsPerPage: number;
  setItemsPerPage: (size: number) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
  newFilter: FilterItem;
  setNewFilter: (filter: FilterItem) => void;
  currentItems: FilterItem[];
  columns: DataTableColumn<FilterItem>[];
  handleAddFilter: () => void;
  isLoading: boolean;
  isSaving: boolean;
  isDeleting: boolean;
  filterToDelete: FilterItem | null;
  setFilterToDelete: (filter: FilterItem | null) => void;
  handleDeleteConfirm: () => void;
}

export function FilterUI({
  currentPage,
  setCurrentPage,
  totalPages,
  itemsPerPage,
  setItemsPerPage,
  searchTerm,
  setSearchTerm,
  isDialogOpen,
  setIsDialogOpen,
  newFilter,
  setNewFilter,
  currentItems,
  columns,
  handleAddFilter,
  isLoading,
  isSaving,
  isDeleting,
  filterToDelete,
  setFilterToDelete,
  handleDeleteConfirm,
}: Readonly<FilterUIProps>) {
  let submitButtonContent: React.ReactNode = "Create Filter Profile";
  if (isSaving) {
    submitButtonContent = (
      <>
        <Loader2 className="w-4 h-4 animate-spin" />
        Saving...
      </>
    );
  } else if (newFilter.id) {
    submitButtonContent = "Update Filter";
  }

  return (
    <div className="space-y-8 pb-10">
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DataTable
          title="Studio Filters"
          description="Customize and manage real-time post-processing effects."
          data={currentItems}
          columns={columns}
          isLoading={isLoading}
          onSearch={setSearchTerm}
          searchPlaceholder="Search filters..."
          actionButton={{
            label: "Create Filter",
            onClick: () => setIsDialogOpen(true),
            icon: <Plus className="w-4 h-4" />,
          }}
          pagination={{
            currentPage,
            totalPages,
            onPageChange: setCurrentPage,
            pageSize: itemsPerPage,
            onPageSizeChange: setItemsPerPage,
            totalLabel: "filters active",
          }}
          emptyState={{
            title: "No Filters Found",
            description: "Try searching for a different name or create a new effect.",
          }}
        />

        <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-none shadow-2xl p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10">
                <Paintbrush className="w-6 h-6 text-indigo-600" />
              </div>
              {newFilter.id ? "Edit Filter Profile" : "New Creative Filter"}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-8 py-6">
            <div className="space-y-3">
              <Label
                htmlFor="name"
                className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
              >
                Filter Identity
              </Label>
              <Input
                id="name"
                placeholder="e.g. Cinematic Dusk"
                value={newFilter.name}
                onChange={(e) => setNewFilter({ ...newFilter, name: e.target.value })}
                className="h-14 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-base font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20"
              />
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
                  Adjustment Parameters
                </Label>
                <Badge
                  variant="secondary"
                  className="bg-indigo-50 text-indigo-600 border-none font-bold"
                >
                  {adjustments.length} controls
                </Badge>
              </div>

              <div className="grid gap-y-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {adjustments.map((adjustment) => (
                  <div key={adjustment.type} className="space-y-3 group">
                    <div className="flex justify-between items-center px-1">
                      <div className="flex items-center gap-2.5 text-xs font-bold text-neutral-700 dark:text-neutral-300">
                        <div className="p-1.5 rounded-lg bg-neutral-50 dark:bg-neutral-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/10 transition-colors">
                          {adjustment.icon}
                        </div>
                        {adjustment.label}
                      </div>
                      <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 rounded-md">
                        {newFilter[adjustment.type as keyof FilterItem]}
                        {adjustment.type === "hue" ? "°" : "%"}
                      </span>
                    </div>
                    <Slider
                      value={[newFilter[adjustment.type as keyof FilterItem] as number]}
                      max={adjustment.type === "hue" ? 360 : 100}
                      step={1}
                      onValueChange={(value) =>
                        setNewFilter({
                          ...newFilter,
                          [adjustment.type]: value[0],
                        })
                      }
                      className="py-2"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Button
            onClick={handleAddFilter}
            disabled={isSaving}
            className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2 font-bold transition-all active:scale-95 disabled:opacity-50"
          >
            {submitButtonContent}
          </Button>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!filterToDelete}
        onOpenChange={(open) => !open && !isDeleting && setFilterToDelete(null)}
      >
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold text-neutral-900 dark:text-white">
              Delete this filter?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500 dark:text-neutral-400">
              This will permanently remove the &quot;{filterToDelete?.name}&quot; effect from all
              stations.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel
              disabled={isDeleting}
              className="rounded-xl border-none bg-neutral-100 font-bold text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 transition-colors"
            >
              Cancel
            </AlertDialogCancel>
            <Button
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
              className="rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition-all active:scale-95 min-w-[120px] gap-2"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Confirm Delete"
              )}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
