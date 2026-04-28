import { useState, useMemo, useCallback } from "react";
import { DataTableColumn } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, Package } from "lucide-react";
import { PricingPackage } from "@/types/components/package";
import { usePackages, useSavePackage, useDeletePackage } from "@/hooks/use-query/use-packages";

export const usePricing = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [packageToDelete, setPackageToDelete] = useState<PricingPackage | null>(null);

  const initialPackage: PricingPackage = {
    id: 0,
    code: "",
    name: "",
    description: "",
    price: 0,
    is_active: true,
  };

  const [newPackage, setNewPackage] = useState<PricingPackage>(initialPackage);

  const { data: packagesData, isLoading } = usePackages(search, currentPage, itemsPerPage);
  const savePackageMutation = useSavePackage();
  const deletePackageMutation = useDeletePackage();

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleOpenAddDialog = () => {
    setNewPackage(initialPackage);
    setIsDialogOpen(true);
  };

  const handleEdit = (item: PricingPackage) => {
    setNewPackage(item);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (item: PricingPackage) => {
    setPackageToDelete(item);
  };

  const handleDeleteConfirm = async () => {
    if (packageToDelete) {
      await deletePackageMutation.mutateAsync(packageToDelete.id);
      setPackageToDelete(null);
    }
  };

  const handleSavePackage = async () => {
    await savePackageMutation.mutateAsync(newPackage);
    setIsDialogOpen(false);
  };

  const formatRupiah = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const columns: DataTableColumn<PricingPackage>[] = useMemo(
    () => [
      {
        header: "No",
        accessorKey: "id",
        render: (_: PricingPackage, index?: number) => {
          return <span>{(currentPage - 1) * itemsPerPage + (index || 0) + 1}</span>;
        },
      },
      {
        header: "Package Name",
        accessorKey: "name",
        render: (item) => (
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-neutral-900 dark:text-white">{item.name}</p>
              <p className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider">
                {item.code}
              </p>
            </div>
          </div>
        ),
      },
      {
        header: "Pricing (Harga)",
        accessorKey: "price",
        render: (item) => (
          <span className="font-bold text-indigo-600">{formatRupiah(item.price)}</span>
        ),
      },
      {
        header: "Description",
        accessorKey: "description",
        render: (item) => (
          <span className="text-xs text-neutral-500 max-w-[200px] truncate block">
            {item.description || "-"}
          </span>
        ),
      },
      {
        header: "Actions",
        accessorKey: "id",
        render: (item) => (
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              title="Edit Package"
              onClick={() => handleEdit(item)}
              className="h-9 w-9 rounded-xl transition-all shadow-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400 border-none"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              title="Delete Package"
              onClick={() => handleDeleteClick(item)}
              className="h-9 w-9 rounded-xl transition-all shadow-sm bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400 border-none"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ),
      },
    ],
    [currentPage, itemsPerPage]
  );

  return {
    isLoading,
    isSaving: savePackageMutation.isPending,
    isDeleting: deletePackageMutation.isPending,
    isDialogOpen,
    setIsDialogOpen,
    currentPage,
    setCurrentPage,
    handleSearch,
    currentItems: packagesData?.data || [],
    columns,
    totalPages: packagesData?.meta?.totalPages || 1,
    itemsPerPage,
    setItemsPerPage: (size: number) => {
      setItemsPerPage(size);
      setCurrentPage(1);
    },
    handleOpenAddDialog,
    newPackage,
    setNewPackage,
    handleSavePackage,
    packageToDelete,
    setPackageToDelete,
    handleDeleteConfirm,
  };
};
