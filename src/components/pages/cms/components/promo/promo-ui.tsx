import { DataTable, DataTableColumn } from "@/components/shared/data-table";
import { Promo } from "@/types/components/promo";
import { Plus, ImageIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface PromoUIProps {
  readonly currentPage: number;
  readonly setCurrentPage: (page: number) => void;
  readonly search: string;
  readonly handleSearch: (value: string) => void;
  readonly isDialogOpen: boolean;
  readonly setIsDialogOpen: (open: boolean) => void;
  readonly newPromo: Omit<Promo, "id">;
  readonly setNewPromo: (promo: Omit<Promo, "id">) => void;
  readonly currentItems: Promo[];
  readonly columns: DataTableColumn<Promo>[];
  readonly totalPages: number;
  readonly itemsPerPage: number;
  readonly setItemsPerPage: (size: number) => void;
  readonly isLoading: boolean;
  readonly handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  readonly handleAddPromo: () => void;
  readonly handleDeletePromo: (id: number, name: string) => void;
  readonly promoToDelete: Promo | null;
  readonly setPromoToDelete: (promo: Promo | null) => void;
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
  handleImageUpload,
  handleAddPromo,
  handleDeletePromo,
  promoToDelete,
  setPromoToDelete,
}: PromoUIProps) {
  return (
    <div className="space-y-4">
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
          onClick: () => setIsDialogOpen(true),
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
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">New Campaign</DialogTitle>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-xs font-bold uppercase tracking-wider text-neutral-500"
              >
                Promo Name
              </Label>
              <Input
                id="name"
                placeholder="e.g. Summer Special 2024"
                value={newPromo.name}
                onChange={(e) => setNewPromo({ ...newPromo, name: e.target.value })}
                className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="code"
                  className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                >
                  Voucher Code
                </Label>
                <Input
                  id="code"
                  placeholder="SUMMER50"
                  value={newPromo.code}
                  onChange={(e) => setNewPromo({ ...newPromo, code: e.target.value.toUpperCase() })}
                  className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl font-mono font-bold"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="discount"
                  className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                >
                  Discount (%)
                </Label>
                <Input
                  id="discount"
                  type="number"
                  placeholder="10"
                  value={newPromo.discount}
                  onChange={(e) => setNewPromo({ ...newPromo, discount: parseInt(e.target.value) })}
                  className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Campaign Banner
              </Label>
              <div className="relative group cursor-pointer">
                <Input
                  id="image"
                  type="file"
                  onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  accept="image/jpeg,image/png,image/jpg"
                />
                <div className="h-24 border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col items-center justify-center gap-1 group-hover:border-indigo-500 transition-colors">
                  <ImageIcon className="w-6 h-6 text-neutral-400 group-hover:text-indigo-500 transition-colors" />
                  <span className="text-xs font-medium text-neutral-500">Upload banner image</span>
                </div>
              </div>
            </div>
          </div>
          <Button
            onClick={handleAddPromo}
            className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold mt-4"
          >
            Launch Promo
          </Button>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!promoToDelete} onOpenChange={(open) => !open && setPromoToDelete(null)}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold">End campaign?</AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500">
              This will deactivate the &quot;{promoToDelete?.name}&quot; code immediately.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="rounded-xl border-none bg-neutral-100 font-bold dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (promoToDelete) {
                  handleDeletePromo(promoToDelete.id, promoToDelete.name);
                  setPromoToDelete(null);
                }
              }}
              className="rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold"
            >
              Confirm Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
