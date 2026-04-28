"use client";

import { useState, useMemo, useCallback } from "react";
import { FilterItem } from "@/types/components/filter";
import { DataTableColumn } from "@/components/shared/data-table";
import { Edit2, Trash2, Filter as FilterIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFilters, useSaveFilter, useDeleteFilter } from "@/hooks/use-query";

export const useFilter = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filterToDelete, setFilterToDelete] = useState<FilterItem | null>(null);

  const [newFilter, setNewFilter] = useState<FilterItem>({
    id: 0,
    name: "",
    brightness: 50,
    contrast: 50,
    saturation: 50,
    whites: 50,
    blacks: 50,
    sharpness: 50,
    hue: 0,
  });

  // Fetch Filters using custom hook
  const { data: response, isLoading } = useFilters(searchTerm, currentPage, itemsPerPage);

  const filters = response?.data || [];
  const totalPages = response?.meta?.totalPages || 1;

  // Mutations using custom hooks
  const saveMutation = useSaveFilter();
  const deleteMutation = useDeleteFilter();

  const resetForm = useCallback(() => {
    setNewFilter({
      id: 0,
      name: "",
      brightness: 50,
      contrast: 50,
      saturation: 50,
      whites: 50,
      blacks: 50,
      sharpness: 50,
      hue: 0,
    });
  }, []);

  const handleAddFilter = useCallback(() => {
    if (!newFilter.name.trim()) {
      return;
    }
    saveMutation.mutate(newFilter, {
      onSuccess: () => {
        resetForm();
        setIsDialogOpen(false);
      },
    });
  }, [newFilter, saveMutation, resetForm]);

  const handleEditFilter = useCallback((item: FilterItem) => {
    setNewFilter(item);
    setIsDialogOpen(true);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (filterToDelete) {
      deleteMutation.mutate(filterToDelete.id, {
        onSuccess: () => {
          setFilterToDelete(null);
        },
      });
    }
  }, [deleteMutation, filterToDelete]);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const columns: DataTableColumn<FilterItem>[] = useMemo(
    () => [
      {
        header: "Filter Name",
        render: (item) => (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
              <FilterIcon className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="font-bold text-neutral-900 dark:text-white">{item.name}</span>
          </div>
        ),
      },
      {
        header: "Adjustments (B/C/S)",
        render: (item) => (
          <div className="flex items-center gap-4">
            {[
              { label: "B", value: item.brightness, color: "bg-amber-400" },
              { label: "C", value: item.contrast, color: "bg-blue-400" },
              { label: "S", value: item.saturation, color: "bg-rose-400" },
            ].map((adj) => (
              <div key={adj.label} className="flex items-center gap-1.5">
                <span className="text-[10px] font-black text-neutral-400">{adj.label}</span>
                <div className="w-12 h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className={`h-full ${adj.color}`} style={{ width: `${adj.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        ),
      },
      {
        header: "Actions",
        headerClassName: "text-right",
        cellClassName: "text-right",
        render: (item) => (
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleEditFilter(item)}
              className="h-9 w-9 rounded-xl transition-all shadow-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setFilterToDelete(item)}
              className="h-9 w-9 rounded-xl transition-all shadow-sm bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return {
    filters,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    setItemsPerPage: (size: number) => {
      setItemsPerPage(size);
      setCurrentPage(1);
    },
    searchTerm,
    setSearchTerm: handleSearch,
    isDialogOpen,
    setIsDialogOpen,
    newFilter,
    setNewFilter,
    currentItems: filters,
    columns,
    isLoading,
    handleAddFilter,
    isSaving: saveMutation.isPending,
    isDeleting: deleteMutation.isPending,
    filterToDelete,
    setFilterToDelete,
    handleDeleteConfirm,
  };
};
