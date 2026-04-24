"use client";

import React, { useState, useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { Image as ImageIcon, Loader2 } from "lucide-react";
import Image from "next/image";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { UserFormValues } from "../user-schema";
import { User } from "@/types/services/auth";

interface UserFormProps {
  readonly form: UseFormReturn<UserFormValues>;
  readonly onSubmit: (values: UserFormValues) => void;
  readonly isSubmitting: boolean;
  readonly editingUser: User | null;
}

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

export function UserForm({ form, onSubmit, isSubmitting, editingUser }: UserFormProps) {
  let submitButtonContent;
  if (isSubmitting) {
    submitButtonContent = (
      <>
        <Loader2 className="w-4 h-4 animate-spin" />
        Saving...
      </>
    );
  } else if (editingUser) {
    submitButtonContent = "Save Changes";
  } else {
    submitButtonContent = "Create Admin Account";
  }

  return (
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
                  <div className="h-40 border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col items-center justify-center gap-2 group-hover:border-indigo-500 group-hover:bg-indigo-50/30  dark:group-hover:bg-indigo-900/30 transition-all duration-300 overflow-hidden">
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
          className="w-full h-10 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2 font-bold transition-all active:scale-95"
        >
          {submitButtonContent}
        </Button>
      </form>
    </Form>
  );
}
