"use client";

import { DataTable, DataTableColumn } from "@/components/shared/data-table";
import { User } from "@/types/services/auth";
import { UserPlus, Loader2, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { UseFormReturn } from "react-hook-form";
import { UserFormValues } from "./user-schema";
import { useState, useEffect } from "react";

function FilePreview({ file }: { readonly file: File }) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  if (!preview) return null;
  return <Image src={preview} alt="Preview" fill className="object-cover" unoptimized />;
}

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
  let submitButtonContent;
  if (isSubmitting) {
    submitButtonContent = <Loader2 className="w-5 h-5 animate-spin" />;
  } else {
    submitButtonContent = editingUser ? "Save Changes" : "Create Admin Account";
  }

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

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
              <FormField
                control={form.control}
                name="photo"
                render={({ field: { value, onChange, ...fieldProps } }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Profile Photo
                    </FormLabel>
                    <FormControl>
                      <div className="relative group cursor-pointer">
                        <Input
                          type="file"
                          accept="image/*"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            onChange(file);
                          }}
                          {...fieldProps}
                        />
                        <div className="h-40 border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col items-center justify-center gap-2 group-hover:border-indigo-500 group-hover:bg-indigo-50/30 transition-all duration-300 overflow-hidden">
                          {value ? (
                            <FilePreview file={value as File} />
                          ) : (
                            <>
                              <div className="p-3 rounded-full bg-neutral-50 dark:bg-neutral-800 group-hover:bg-white dark:group-hover:bg-neutral-700 transition-colors">
                                <ImageIcon className="w-6 h-6 text-neutral-400 group-hover:text-indigo-500" />
                              </div>
                              <span className="text-xs font-bold text-neutral-500 group-hover:text-indigo-600">
                                Upload avatar photo
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage className="text-[10px]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. John Doe"
                        className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl dark:text-white"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-[10px]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Email Address
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl dark:text-white"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-[10px]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      {editingUser ? "New Password (Optional)" : "Initial Password"}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl dark:text-white"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-[10px]" />
                  </FormItem>
                )}
              />

              <div className="flex items-center justify-between gap-4">
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem className="space-y-2 flex-1">
                      <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        Role Assignment
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl dark:text-white">
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="ADMIN">Admin Staff</SelectItem>
                          <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="isActive"
                  render={({ field }) => (
                    <FormItem className="space-y-2 flex flex-col items-center justify-end">
                      <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                        Status
                      </FormLabel>
                      <div className="flex items-center gap-2 h-12">
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <span
                          className={`text-[10px] font-bold uppercase ${field.value ? "text-emerald-500" : "text-rose-500"}`}
                        >
                          {field.value ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2 font-bold transition-all active:scale-95"
              >
                {submitButtonContent}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
