import { DataTable, DataTableColumn } from "@/components/shared/data-table";
import { Plus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PricingPackage } from "./pricing-hook";

interface PricingUIProps {
  readonly isLoading: boolean;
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
}

export function PricingUI({
  isLoading,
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
}: PricingUIProps) {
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
        <DialogContent className="sm:max-w-[425px] rounded-3xl dark:bg-neutral-900">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold dark:text-white">Add New Package</DialogTitle>
          </DialogHeader>
          <div className="p-4 flex items-center justify-center text-neutral-500">
            {/* Dummy form space */}
            <p>Form to add new package will go here.</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
