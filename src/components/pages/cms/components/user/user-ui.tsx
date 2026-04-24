import { UserFormValues } from "./user-schema";
import { UserForm } from "./components/user-form";

import { DataTable, DataTableColumn } from "@/components/shared/data-table";
import { User } from "@/types/services/auth";
import { UserPlus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { UseFormReturn } from "react-hook-form";

interface UserUIProps {
  readonly isLoading: boolean;
  readonly isSubmitting: boolean;
  readonly isDialogOpen: boolean;
  readonly setIsDialogOpen: (open: boolean) => void;
  readonly currentPage: number;
  readonly setCurrentPage: (page: number) => void;
  readonly search: string;
  readonly handleSearch: (value: string) => void;
  readonly form: UseFormReturn<UserFormValues>;
  readonly onSubmit: (values: UserFormValues) => void;
  readonly currentItems: User[];
  readonly columns: DataTableColumn<User>[];
  readonly totalPages: number;
  readonly itemsPerPage: number;
  readonly setItemsPerPage: (size: number) => void;
  readonly handleOpenAddDialog: () => void;
  readonly handleToggleStatus: (id: number, currentStatus: boolean) => void;
  readonly editingUser: User | null;
}

export function UserUI({
  isLoading,
  isSubmitting,
  isDialogOpen,
  setIsDialogOpen,
  currentPage,
  setCurrentPage,
  search,
  handleSearch,
  form,
  onSubmit,
  currentItems,
  columns,
  totalPages,
  itemsPerPage,
  setItemsPerPage,
  handleOpenAddDialog,
  editingUser,
}: UserUIProps) {
  return (
    <div className="space-y-4">
      <DataTable
        title="Admin Users"
        description="Manage administrative access and permissions for your team."
        data={currentItems}
        columns={columns}
        isLoading={isLoading}
        onSearch={handleSearch}
        searchPlaceholder="Search by name or email..."
        actionButton={{
          label: "Add New User",
          onClick: handleOpenAddDialog,
          icon: <UserPlus className="w-4 h-4" />,
        }}
        pagination={{
          currentPage,
          totalPages,
          onPageChange: setCurrentPage,
          totalLabel: "users found",
          pageSize: itemsPerPage,
          onPageSizeChange: setItemsPerPage,
        }}
        emptyState={{
          title: "No Users Found",
          description: "We couldn't find any administrative records matching your search.",
        }}
      />
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl dark:bg-neutral-900">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold dark:text-white">
              {editingUser ? "Edit Admin Account" : "New Admin Access"}
            </DialogTitle>
          </DialogHeader>

          <UserForm
            form={form}
            onSubmit={onSubmit}
            isSubmitting={isSubmitting}
            editingUser={editingUser}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
