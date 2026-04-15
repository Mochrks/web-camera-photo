import { useState, useEffect } from "react";
import { FilterItem, AdjustmentType } from "@/types/components/filter";
import toast from "react-hot-toast";

export const useFilter = () => {
  const [filters, setFilters] = useState<FilterItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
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
    if (storedFilters) {
      setFilters(JSON.parse(storedFilters));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("filters", JSON.stringify(filters));
  }, [filters]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filters.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filters.length / itemsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleAddFilter = () => {
    if (!newFilter.name.trim()) {
      toast.error("Filter name cannot be empty", { position: "top-right" });
      return;
    }

    const newFilterWithId = {
      ...newFilter,
      id: Date.now(),
    };

    const updatedFilters = [...filters, newFilterWithId];
    setFilters(updatedFilters);

    toast.success(`Filter "${newFilter.name}" added successfully`, {
      position: "top-right",
    });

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
    const updatedFilters = filters.filter((filter) => filter.id !== id);
    setFilters(updatedFilters);
    toast.success(`Filter "${name}" deleted successfully`, {
      position: "top-right",
    });
  };

  return {
    filters,
    currentPage,
    setCurrentPage,
    isDialogOpen,
    setIsDialogOpen,
    newFilter,
    setNewFilter,
    currentItems,
    pageNumbers,
    handleAddFilter,
    handleDeleteFilter,
  };
};
