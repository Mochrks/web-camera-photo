import React, { useState, useEffect, useMemo } from "react";
import { FilterItem } from "@/types/components/filter";
import toast from "react-hot-toast";
import { DataTableColumn } from "@/components/shared/data-table";
import { Edit2, Trash2, Filter as FilterIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const useFilter = () => {
  const [filters, setFilters] = useState<FilterItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newFilter, setNewFilter] = useState<FilterItem>({
    id: 0,
    name: "",
    adjustments: {
      brightness: 50,
      contrast: 50,
      saturation: 50,
      whites: 50,
      blacks: 50,
      sharpness: 50,
      hue: 0,
    },
  });

  useEffect(() => {
    const storedFilters = localStorage.getItem("filters");
    if (storedFilters && JSON.parse(storedFilters).length > 0) {
      setFilters(JSON.parse(storedFilters));
    } else {
      // Initial dummy data
      const dummyFilters: FilterItem[] = [
        {
          id: 1,
          name: "Vibrant Summer",
          adjustments: {
            brightness: 65,
            contrast: 60,
            saturation: 75,
            whites: 55,
            blacks: 45,
            sharpness: 60,
            hue: 5,
          },
        },
        {
          id: 2,
          name: "Classic Noir",
          adjustments: {
            brightness: 45,
            contrast: 80,
            saturation: 0,
            whites: 40,
            blacks: 30,
            sharpness: 70,
            hue: 0,
          },
        },
        {
          id: 3,
          name: "Golden Hour",
          adjustments: {
            brightness: 55,
            contrast: 55,
            saturation: 65,
            whites: 60,
            blacks: 50,
            sharpness: 40,
            hue: 15,
          },
        },
        {
          id: 4,
          name: "Moody Blues",
          adjustments: {
            brightness: 40,
            contrast: 65,
            saturation: 30,
            whites: 35,
            blacks: 20,
            sharpness: 55,
            hue: 180,
          },
        },
        {
          id: 5,
          name: "Soft Pastel",
          adjustments: {
            brightness: 70,
            contrast: 40,
            saturation: 45,
            whites: 80,
            blacks: 60,
            sharpness: 20,
            hue: 0,
          },
        },
        {
          id: 6,
          name: "Crisp Modern",
          adjustments: {
            brightness: 55,
            contrast: 65,
            saturation: 55,
            whites: 65,
            blacks: 55,
            sharpness: 90,
            hue: 0,
          },
        },
      ];
      setFilters(dummyFilters);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("filters", JSON.stringify(filters));
  }, [filters]);

  const filteredFilters = useMemo(() => {
    return filters.filter((f) => f.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [filters, searchTerm]);

  const totalPages = Math.ceil(filteredFilters.length / itemsPerPage);
  const currentItems = useMemo(() => {
    return filteredFilters.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  }, [filteredFilters, currentPage, itemsPerPage]);

  const handleAddFilter = () => {
    if (!newFilter.name.trim()) {
      toast.error("Filter name cannot be empty", { position: "top-right" });
      return;
    }

    const newFilterWithId = {
      ...newFilter,
      id: Date.now(),
    };

    setFilters([...filters, newFilterWithId]);
    toast.success(`Filter "${newFilter.name}" added successfully`, { position: "top-right" });
    setNewFilter({
      id: 0,
      name: "",
      adjustments: {
        brightness: 50,
        contrast: 50,
        saturation: 50,
        whites: 50,
        blacks: 50,
        sharpness: 50,
        hue: 0,
      },
    });
    setIsDialogOpen(false);
  };

  const handleDeleteFilter = (id: number, name: string) => {
    setFilters(filters.filter((f) => f.id !== id));
    toast.success(`Filter "${name}" deleted successfully`, { position: "top-right" });
  };

  const columns: DataTableColumn<FilterItem>[] = [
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
            { label: "B", value: item.adjustments.brightness, color: "bg-amber-400" },
            { label: "C", value: item.adjustments.contrast, color: "bg-blue-400" },
            { label: "S", value: item.adjustments.saturation, color: "bg-rose-400" },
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
            className="h-9 w-9 rounded-xl transition-all shadow-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleDeleteFilter(item.id, item.name)}
            className="h-9 w-9 rounded-xl transition-all shadow-sm bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  return {
    filters: filteredFilters,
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
    handleDeleteFilter,
  };
};
