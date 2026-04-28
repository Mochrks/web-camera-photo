import { DataTable, DataTableColumn } from "@/components/shared/data-table";
import { Promo, PromoFormValues } from "@/types/components/promo";
import { Plus, ImageIcon, Loader2, Ticket } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import Image from "next/image";

interface PromoUIProps {
  readonly currentPage: number;
  readonly setCurrentPage: (page: number) => void;
  readonly search: string;
  readonly handleSearch: (value: string) => void;
  readonly isDialogOpen: boolean;
  readonly setIsDialogOpen: (open: boolean) => void;
  readonly newPromo: PromoFormValues;
  readonly setNewPromo: (promo: PromoFormValues) => void;
  readonly currentItems: Promo[];
  readonly columns: DataTableColumn<Promo>[];
  readonly totalPages: number;
  readonly itemsPerPage: number;
  readonly setItemsPerPage: (size: number) => void;
  readonly isLoading: boolean;
  readonly isSaving: boolean;
  readonly isDeleting: boolean;
  readonly handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  readonly handleSavePromo: () => void;
  readonly handleDeleteConfirm: () => void;
  readonly promoToDelete: Promo | null;
  readonly setPromoToDelete: (promo: Promo | null) => void;
  readonly previewImage: string | null;
  readonly handleOpenAddDialog: () => void;
}

export function PromoUI({
  currentPage,
  setCurrentPage,
  search,
  handleSearch,
  isDialogOpen,
  setIsDialogOpen,
  newPromo,
  setNewPromo,
  currentItems,
  columns,
  totalPages,
  itemsPerPage,
  setItemsPerPage,
  isLoading,
  isSaving,
  isDeleting,
  handleImageUpload,
  handleSavePromo,
  handleDeleteConfirm,
  promoToDelete,
  setPromoToDelete,
  previewImage,
  handleOpenAddDialog,
}: PromoUIProps) {
  const renderSubmitButtonContent = () => {
    if (isSaving) {
      return (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Launching...
        </>
      );
    }
    return newPromo.id ? "Update Campaign" : "Launch Promo";
  };

  return (
    <div className="space-y-4 pb-10">
      <DataTable
        title="Marketing Promos"
        description="Create and manage discount codes and promotional banners."
        data={currentItems}
        columns={columns}
        isLoading={isLoading}
        onSearch={handleSearch}
        searchPlaceholder="Search promos..."
        actionButton={{
          label: "Add New Promo",
          onClick: handleOpenAddDialog,
          icon: <Plus className="w-4 h-4" />,
        }}
        pagination={{
          currentPage,
          totalPages,
          onPageChange: setCurrentPage,
          pageSize: itemsPerPage,
          onPageSizeChange: setItemsPerPage,
          totalLabel: "promos active",
        }}
        emptyState={{
          title: "No Promos Found",
          description: "Try searching for something else or create a new campaign.",
        }}
      />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px] rounded-[2.5rem] border-none shadow-2xl p-8 dark:bg-neutral-900 overflow-y-auto max-h-[90vh] custom-scrollbar">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight flex items-center gap-3 dark:text-white">
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10">
                <Ticket className="w-6 h-6 text-indigo-600" />
              </div>
              {newPromo.id ? "Edit Campaign" : "New Marketing Promo"}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-6 py-6">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
              >
                Campaign Name
              </Label>
              <Input
                id="name"
                placeholder="e.g. Summer Special 2024"
                value={newPromo.name}
                onChange={(e) => setNewPromo({ ...newPromo, name: e.target.value })}
                className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="description"
                className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
              >
                Description
              </Label>
              <Textarea
                id="description"
                placeholder="Describe this campaign..."
                value={newPromo.description || ""}
                onChange={(e) => setNewPromo({ ...newPromo, description: e.target.value })}
                className="bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 py-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white min-h-[100px] resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="code"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
                >
                  Voucher Code
                </Label>
                <Input
                  id="code"
                  placeholder="SUMMER50"
                  value={newPromo.code}
                  onChange={(e) => setNewPromo({ ...newPromo, code: e.target.value.toUpperCase() })}
                  className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-bold focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="max_usage"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
                >
                  Max Usage
                </Label>
                <Input
                  id="max_usage"
                  type="number"
                  placeholder="100"
                  value={newPromo.max_usage}
                  onChange={(e) =>
                    setNewPromo({ ...newPromo, max_usage: parseInt(e.target.value) })
                  }
                  className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
                  Discount Type
                </Label>
                <Select
                  value={newPromo.discount_type}
                  onValueChange={(value) => setNewPromo({ ...newPromo, discount_type: value })}
                >
                  <SelectTrigger className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 dark:text-white">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-none shadow-xl dark:bg-neutral-800">
                    <SelectItem value="PERCENTAGE">Percentage (%)</SelectItem>
                    <SelectItem value="FIXED">Fixed Amount (IDR)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="discount_value"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
                >
                  Discount Value
                </Label>
                <Input
                  id="discount_value"
                  type="number"
                  placeholder="0"
                  value={newPromo.discount_value}
                  onChange={(e) =>
                    setNewPromo({ ...newPromo, discount_value: parseFloat(e.target.value) })
                  }
                  className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="start_at"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
                >
                  Starts At
                </Label>
                <Input
                  id="start_at"
                  type="datetime-local"
                  value={newPromo.start_at}
                  onChange={(e) => setNewPromo({ ...newPromo, start_at: e.target.value })}
                  className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white [color-scheme:light] dark:[color-scheme:dark]"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="end_at"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
                >
                  Ends At
                </Label>
                <Input
                  id="end_at"
                  type="datetime-local"
                  value={newPromo.end_at}
                  onChange={(e) => setNewPromo({ ...newPromo, end_at: e.target.value })}
                  className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white [color-scheme:light] dark:[color-scheme:dark]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
                Campaign Banner
              </Label>
              <div className="relative group cursor-pointer">
                <Input
                  id="image"
                  type="file"
                  onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  accept="image/jpeg,image/png,image/jpg,image/webp"
                />
                <div className="h-32 border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-[2rem] flex flex-col items-center justify-center gap-2 group-hover:border-indigo-500 transition-all bg-neutral-50/50 dark:bg-neutral-800/30 overflow-hidden relative">
                  {previewImage ? (
                    <>
                      <Image
                        src={previewImage}
                        alt="Preview"
                        fill
                        className="object-cover opacity-40"
                        unoptimized
                      />
                      <div className="relative z-20 flex flex-col items-center gap-1">
                        <ImageIcon className="w-6 h-6 text-indigo-600" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
                          Change Image
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-3 rounded-2xl bg-white dark:bg-neutral-800 shadow-sm group-hover:scale-110 transition-transform">
                        <ImageIcon className="w-6 h-6 text-neutral-400 group-hover:text-indigo-500 transition-colors" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-indigo-500 transition-colors">
                        Upload Banner Image
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <Button
            onClick={handleSavePromo}
            disabled={isSaving}
            className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl shadow-xl shadow-indigo-200 dark:shadow-none gap-2 font-bold transition-all active:scale-95 disabled:opacity-50"
          >
            {renderSubmitButtonContent()}
          </Button>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!promoToDelete}
        onOpenChange={(open) => !open && !isDeleting && setPromoToDelete(null)}
      >
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl dark:bg-neutral-900">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold dark:text-white">
              End campaign?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500 dark:text-neutral-400">
              This will deactivate the &quot;{promoToDelete?.name}&quot; code immediately. This
              action cannot be undone.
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
