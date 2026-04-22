"use client";

import { useState, useMemo, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authService } from "@/services/auth.service";
import { User } from "@/types/services/auth";
import { toast } from "sonner";
import { DataTableColumn } from "@/components/shared/data-table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, ShieldCheck, Power, ShieldAlert, Edit2 } from "lucide-react";
import { userSchema, UserFormValues } from "./user-schema";

export const useUser = () => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "ADMIN",
      isActive: true,
    },
  });

  // Fetch Users
  const { data: response, isLoading } = useQuery({
    queryKey: ["users", currentPage, search],
    queryFn: () =>
      authService.listUsers({
        search,
        pagination: { page: currentPage, limit: itemsPerPage },
      }),
  });

  const usersData = response?.data || [];
  const totalPages = response?.pages || 1;

  // Register / Update Mutation
  const saveMutation = useMutation({
    mutationFn: (data: any) => authService.updateUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success(editingUser ? "User updated successfully" : "New user registered");
      setIsDialogOpen(false);
      setEditingUser(null);
      form.reset();
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Operation failed");
    },
  });

  // Toggle status mutations
  const activateMutation = useMutation({
    mutationFn: (id: number) => authService.activateAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Admin activated");
    },
  });

  const deactivateMutation = useMutation({
    mutationFn: (id: number) => authService.deactivateAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Admin deactivated");
    },
  });

  const handleToggleStatus = useCallback(
    (id: number, currentStatus: boolean) => {
      if (currentStatus) {
        deactivateMutation.mutate(id);
      } else {
        activateMutation.mutate(id);
      }
    },
    [activateMutation, deactivateMutation]
  );

  const handleEditClick = useCallback(
    (user: User) => {
      setEditingUser(user);
      form.reset({
        name: user.name,
        email: user.email,
        role: user.role as "ADMIN" | "SUPER_ADMIN",
        password: "",
        isActive: user.isActive,
      });
      setIsDialogOpen(true);
    },
    [form]
  );

  // Define Columns
  const columns: DataTableColumn<User>[] = useMemo(
    () => [
      {
        header: "No",
        render: (_, index) => (
          <span className="text-xs font-medium text-neutral-500">
            {(currentPage - 1) * itemsPerPage + (index ?? 0) + 1}
          </span>
        ),
      },
      {
        header: "Full Name",
        render: (user) => (
          <div className="flex items-center gap-4">
            <Avatar className="h-10 w-10 border-2 border-indigo-50 dark:border-indigo-900/50">
              <AvatarFallback className="bg-indigo-100 text-indigo-600 font-bold uppercase text-[10px]">
                {user.name[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-left">
              <span className="font-bold text-neutral-900 dark:text-white">{user.name}</span>
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-tight">
                ID: #{user.id}
              </span>
            </div>
          </div>
        ),
      },
      {
        header: "Email Contact",
        render: (user) => (
          <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
            <Mail className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
            {user.email}
          </div>
        ),
      },
      {
        header: "Role",
        hiddenOnMobile: true,
        render: (user) => (
          <Badge
            variant="outline"
            className={`gap-1.5 rounded-lg py-1 px-2.5 ${
              user.role === "SUPER_ADMIN"
                ? "border-purple-100 bg-purple-50/50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20"
                : "border-indigo-100 bg-indigo-50/50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20"
            }`}
          >
            <ShieldCheck className="w-3 h-3" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {user.role.replace("_", " ")}
            </span>
          </Badge>
        ),
      },
      {
        header: "Status",
        render: (user) => (
          <div className="flex items-center gap-2">
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                user.isActive ? "bg-emerald-500" : "bg-rose-500"
              }`}
            />
            <span
              className={`text-xs font-bold ${
                user.isActive ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {user.isActive ? "Active" : "Disabled"}
            </span>
          </div>
        ),
      },
      {
        header: "Actions",
        render: (user) => (
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              title="Edit User"
              onClick={() => handleEditClick(user)}
              className="h-9 w-9 rounded-xl transition-all shadow-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              title={user.isActive ? "Deactivate User" : "Activate User"}
              onClick={() => handleToggleStatus(user.id, user.isActive)}
              className={`h-9 w-9 rounded-xl transition-all shadow-sm ${
                user.isActive
                  ? "bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400"
                  : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400"
              }`}
            >
              {user.isActive ? <Power className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
            </Button>
          </div>
        ),
      },
    ],
    [handleToggleStatus, handleEditClick, currentPage, itemsPerPage]
  );

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const onSubmit = (values: UserFormValues) => {
    const payload: any = {
      ...values,
    };

    if (editingUser) {
      payload.id = editingUser.id;
      if (!values.password) delete payload.password;
    } else {
      if (!values.password) {
        toast.error("Password is required for new users");
        return;
      }
    }

    saveMutation.mutate(payload);
  };

  const handleOpenAddDialog = () => {
    setEditingUser(null);
    form.reset({ name: "", email: "", password: "", role: "ADMIN", isActive: true });
    setIsDialogOpen(true);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return {
    users: usersData,
    columns,
    isLoading,
    currentPage,
    setCurrentPage,
    search,
    handleSearch,
    form,
    onSubmit,
    currentItems: usersData,
    pageNumbers,
    handleToggleStatus,
    handleOpenAddDialog,
    editingUser,
    isSubmitting: saveMutation.isPending,
    isDialogOpen,
    setIsDialogOpen,
  };
};
