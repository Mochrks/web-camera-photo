import { DataTable, DataTableColumn } from "@/components/shared/data-table";
import { Plus, Package, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PricingPackage } from "@/types/components/package";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface PricingUIProps {
  readonly isLoading: boolean;
  readonly isSaving: boolean;
  readonly isDeleting: boolean;
  readonly isDialogOpen: boolean;
  readonly setIsDialogOpen: (open: boolean) => void;
  readonly currentPage: number;
  readonly setCurrentPage: (page: number) => void;
  readonly handleSearch: (value: string) => void;
  readonly currentItems: PricingPackage[];
  readonly columns: DataTableColumn<PricingPackage>[];
  readonly totalPages: number;
  readonly itemsPerPage: number;
  readonly setItemsPerPage: (size: number) => void;
  readonly handleOpenAddDialog: () => void;
  readonly newPackage: PricingPackage;
  readonly setNewPackage: (pkg: PricingPackage) => void;
  readonly handleSavePackage: () => void;
  readonly packageToDelete: PricingPackage | null;
  readonly setPackageToDelete: (pkg: PricingPackage | null) => void;
  readonly handleDeleteConfirm: () => void;
}

export function PricingUI({
  isLoading,
  isSaving,
  isDeleting,
  isDialogOpen,
  setIsDialogOpen,
  currentPage,
  setCurrentPage,
  handleSearch,
  currentItems,
  columns,
  totalPages,
  itemsPerPage,
  setItemsPerPage,
  handleOpenAddDialog,
  newPackage,
  setNewPackage,
  handleSavePackage,
  packageToDelete,
  setPackageToDelete,
  handleDeleteConfirm,
}: PricingUIProps) {
  const renderSubmitButtonContent = () => {
    if (isSaving) {
      return (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Saving...
        </>
      );
    }
    return newPackage.id ? "Update Package" : "Create Package";
  };
  return (
    <div className="space-y-4">
      <DataTable
        title="Pricing Packages"
        description="Manage your subscription packages, pricing, and access levels."
        data={currentItems}
        columns={columns}
        isLoading={isLoading}
        onSearch={handleSearch}
        searchPlaceholder="Search packages..."
        actionButton={{
          label: "Add New Package",
          onClick: handleOpenAddDialog,
          icon: <Plus className="w-4 h-4" />,
        }}
        pagination={{
          currentPage,
          totalPages,
          onPageChange: setCurrentPage,
          totalLabel: "packages found",
          pageSize: itemsPerPage,
          onPageSizeChange: setItemsPerPage,
        }}
        emptyState={{
          title: "No Packages Found",
          description: "We couldn't find any pricing packages matching your search.",
        }}
      />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-none shadow-2xl p-8 dark:bg-neutral-900">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight flex items-center gap-3 dark:text-white">
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10">
                <Package className="w-6 h-6 text-indigo-600" />
              </div>
              {newPackage.id ? "Edit Package" : "New Pricing Package"}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-6 py-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="code"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
                >
                  Package Code
                </Label>
                <Input
                  id="code"
                  placeholder="e.g. PKG-PRO"
                  value={newPackage.code}
                  onChange={(e) => setNewPackage({ ...newPackage, code: e.target.value })}
                  className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="price"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
                >
                  Price (IDR)
                </Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="0"
                  value={newPackage.price}
                  onChange={(e) => setNewPackage({ ...newPackage, price: Number(e.target.value) })}
                  className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
              >
                Package Name
              </Label>
              <Input
                id="name"
                placeholder="e.g. Professional Plan"
                value={newPackage.name}
                onChange={(e) => setNewPackage({ ...newPackage, name: e.target.value })}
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
              <Input
                id="description"
                placeholder="Brief description of the package"
                value={newPackage.description}
                onChange={(e) => setNewPackage({ ...newPackage, description: e.target.value })}
                className="h-12 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:text-white"
              />
            </div>
          </div>

          <Button
            onClick={handleSavePackage}
            disabled={isSaving}
            className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2 font-bold transition-all active:scale-95 disabled:opacity-50"
          >
            {renderSubmitButtonContent()}
          </Button>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!packageToDelete}
        onOpenChange={(open) => !open && !isDeleting && setPackageToDelete(null)}
      >
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl dark:bg-neutral-900">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold text-neutral-900 dark:text-white">
              Delete this package?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500 dark:text-neutral-400">
              This will permanently remove the &quot;{packageToDelete?.name}&quot; package from the
              system. This action cannot be undone.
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
