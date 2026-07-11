import React, { useState, useMemo } from "react";
import { Promo, PromoFormValues } from "@/types/components/promo";
import { DataTableColumn } from "@/components/shared/data-table";
import { Ticket, Percent, Image as ImageIcon, Edit2, Power } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePromos, useSavePromo, useTogglePromoStatus } from "@/hooks/use-query/use-promos";

export const usePromo = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const initialPromo: PromoFormValues = {
    code: "",
    name: "",
    description: "",
    discount_type: "PERCENTAGE",
    discount_value: 0,
    max_usage: 100,
    start_at: new Date().toISOString().slice(0, 16),
    end_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16),
    is_active: true,
  };

  const [newPromo, setNewPromo] = useState<PromoFormValues>(initialPromo);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const { data: promosData, isLoading } = usePromos(search, currentPage, itemsPerPage);
  const savePromoMutation = useSavePromo();
  const toggleStatusMutation = useTogglePromoStatus();

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleOpenAddDialog = () => {
    setNewPromo(initialPromo);
    setPreviewImage(null);
    setIsDialogOpen(true);
  };

  const handleEdit = React.useCallback((item: Promo) => {
    const { banner_url, used_count, ...promoData } = item;
    setNewPromo({
      ...promoData,
      description: item.description || "",
      discount_value: Number(item.discount_value),
      discount_type: item.discount_type.toUpperCase(),
      start_at: item.start_at.slice(0, 16),
      end_at: item.end_at.slice(0, 16),
    });
    setPreviewImage(item.banner_url || null);
    setIsDialogOpen(true);
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewPromo((prev) => ({ ...prev, banner: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSavePromo = async () => {
    const formData = new FormData();
    if (newPromo.id && newPromo.id !== 0) {
      formData.append("id", newPromo.id.toString());
    }
    formData.append("code", newPromo.code);
    formData.append("name", newPromo.name);
    formData.append("description", newPromo.description || "");
    formData.append("discount_type", newPromo.discount_type);
    formData.append("discount_value", newPromo.discount_value.toString());
    formData.append("max_usage", newPromo.max_usage.toString());
    formData.append("start_at", new Date(newPromo.start_at).toISOString());
    formData.append("end_at", new Date(newPromo.end_at).toISOString());
    formData.append("is_active", newPromo.is_active.toString());
    if (newPromo.banner) {
      formData.append("banner", newPromo.banner);
    }

    await savePromoMutation.mutateAsync(formData);
    setIsDialogOpen(false);
  };

  const handleToggleStatus = React.useCallback(
    async (item: Promo) => {
      await toggleStatusMutation.mutateAsync({ id: item.id, is_active: !item.is_active });
    },
    [toggleStatusMutation]
  );

  const columns: DataTableColumn<Promo>[] = useMemo(
    () => [
      {
        header: "Campaign Name",
        accessorKey: "name",
        render: (item) => (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
              <Ticket className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-neutral-900 dark:text-white">{item.name}</span>
              <span className="text-[10px] text-neutral-400 font-medium uppercase">
                Ends: {new Date(item.end_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        ),
      },
      {
        header: "Voucher Code",
        accessorKey: "code",
        render: (item) => (
          <Badge
            variant="secondary"
            className="bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono font-bold tracking-wider rounded-lg border-neutral-200 dark:border-neutral-700"
          >
            {item.code}
          </Badge>
        ),
      },
      {
        header: "Discount Rate",
        accessorKey: "discount_value",
        render: (item) => (
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
            {item.discount_type.toUpperCase() === "PERCENTAGE" ? (
              <Percent className="w-4 h-4" />
            ) : (
              <span className="text-xs">IDR</span>
            )}
            {item.discount_value} {item.discount_type.toUpperCase() === "PERCENTAGE" ? "" : "OFF"}
          </div>
        ),
      },
      {
        header: "Banner",
        accessorKey: "banner_url",
        hiddenOnMobile: true,
        render: (item) => {
          return item.banner_url ? (
            <div className="relative w-16 h-10 rounded-lg overflow-hidden border border-neutral-100 dark:border-neutral-800 bg-neutral-50">
              <Image
                src={item.banner_url}
                alt={item.name}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ) : (
            <div className="w-16 h-10 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
              <ImageIcon className="w-4 h-4 text-neutral-400" />
            </div>
          );
        },
      },
      {
        header: "Status",
        accessorKey: "is_active",
        render: (item) => (
          <span
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              item.is_active
                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                : "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
            }`}
          >
            {item.is_active ? "Active" : "Inactive"}
          </span>
        ),
      },
      {
        header: "Actions",
        render: (item) => (
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              title="Edit Promo"
              onClick={() => handleEdit(item)}
              className="h-9 w-9 rounded-xl transition-all shadow-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400 border-none"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              title={item.is_active ? "Deactivate Promo" : "Activate Promo"}
              onClick={() => handleToggleStatus(item)}
              className={`h-9 w-9 rounded-xl transition-all shadow-sm border-none ${
                item.is_active
                  ? "bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400"
                  : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400"
              }`}
            >
              <Power className="w-4 h-4" />
            </Button>
          </div>
        ),
      },
    ],
    [handleEdit, handleToggleStatus]
  );

  return {
    currentPage,
    setCurrentPage,
    totalPages: promosData?.pagination?.total_pages || 1,
    itemsPerPage,
    setItemsPerPage: (size: number) => {
      setItemsPerPage(size);
      setCurrentPage(1);
    },
    search,
    handleSearch,
    isDialogOpen,
    setIsDialogOpen,
    newPromo,
    setNewPromo,
    currentItems: promosData?.data || [],
    columns,
    isLoading,
    isSaving: savePromoMutation.isPending,
    isToggling: toggleStatusMutation.isPending,
    handleImageUpload,
    handleSavePromo,
    previewImage,
    handleOpenAddDialog,
  };
};
