"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Plus, Image as ImageIcon, Loader2 } from "lucide-react";
import Image from "next/image";
import { Frame } from "@/types/components/frame";
import { DataTable, DataTableColumn } from "@/components/shared/data-table";
import { UseFormReturn } from "react-hook-form";
import { FrameFormValues } from "./frame-schema";
import { useState, useEffect } from "react";

function FilePreview({ file }: { readonly file: File }) {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  if (!preview) return null;
  return <Image src={preview} alt="Preview" fill className="object-contain p-2" unoptimized />;
}

interface FrameUIProps {
  readonly frames: Frame[];
  readonly frameColumns: DataTableColumn<Frame>[];
  readonly isDialogOpen: boolean;
  readonly setIsDialogOpen: (open: boolean) => void;
  readonly searchTerm: string;
  readonly setSearchTerm: (term: string) => void;
  readonly currentPage: number;
  readonly setCurrentPage: (page: number) => void;
  readonly totalPages: number;
  readonly itemsPerPage: number;
  readonly setItemsPerPage: (size: number) => void;
  readonly frameToDelete: Frame | null;
  readonly setFrameToDelete: (frame: Frame | null) => void;
  readonly form: UseFormReturn<FrameFormValues>;
  readonly onSubmit: (values: FrameFormValues) => void;
  readonly handleDeleteFrame: () => void;
  readonly isLoading: boolean;
  readonly isSaving: boolean;
  readonly isDeleting: boolean;
  readonly editingFrame: Frame | null;
  readonly handleAddClick: () => void;
}

export function FrameUI({
  frames,
  frameColumns,
  isDialogOpen,
  setIsDialogOpen,
  setSearchTerm,
  currentPage,
  setCurrentPage,
  totalPages,
  itemsPerPage,
  setItemsPerPage,
  frameToDelete,
  setFrameToDelete,
  form,
  onSubmit,
  handleDeleteFrame,
  isLoading,
  isSaving,
  isDeleting,
  editingFrame,
  handleAddClick,
}: Readonly<FrameUIProps>) {
  let submitButtonContent: React.ReactNode = "Create Frame Asset";
  if (isSaving) {
    submitButtonContent = (
      <>
        <Loader2 className="w-4 h-4 animate-spin" />
        Saving...
      </>
    );
  } else if (editingFrame) {
    submitButtonContent = "Update Frame Asset";
  }

  return (
    <div className="space-y-8 pb-10">
      <DataTable
        title="Admin Photo Frames"
        description="Manage administrative photo frames and designs for the photobooth."
        data={frames}
        columns={frameColumns}
        isLoading={isLoading}
        onSearch={setSearchTerm}
        searchPlaceholder="Search frames by name..."
        actionButton={{
          label: "Add New Frame",
          onClick: handleAddClick,
          icon: <Plus className="w-4 h-4" />,
        }}
        pagination={{
          currentPage,
          totalPages,
          onPageChange: setCurrentPage,
          pageSize: itemsPerPage,
          onPageSizeChange: setItemsPerPage,
          totalLabel: "frames found",
        }}
        emptyState={{
          title: "No Frames Found",
          description: "Try adjusting your search or add a new frame design.",
        }}
      />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl border-none shadow-2xl p-8 dark:bg-neutral-900">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-neutral-900 dark:text-white">
              {editingFrame ? "Edit Frame Design" : "New Frame Design"}
            </DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Frame Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Wedding Classic Gold"
                        className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl px-4 font-medium focus:ring-2 focus:ring-indigo-500/20 transition-all dark:text-white"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-[10px]" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="width"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                        Width (px)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="1200"
                          className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl px-4 font-medium dark:text-white"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                        Height (px)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="1800"
                          className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl px-4 font-medium dark:text-white"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="image"
                render={({ field: { value, onChange, ...fieldProps } }) => {
                  let imagePreviewContent: React.ReactNode = (
                    <>
                      <div className="p-3 rounded-full bg-neutral-50 dark:bg-neutral-800 group-hover:bg-white dark:group-hover:bg-neutral-700 transition-colors">
                        <ImageIcon className="w-6 h-6 text-neutral-400 group-hover:text-indigo-500" />
                      </div>
                      <span className="text-xs font-bold text-neutral-500 group-hover:text-indigo-600">
                        Upload transparent PNG
                      </span>
                    </>
                  );

                  if (value) {
                    imagePreviewContent = <FilePreview file={value as File} />;
                  } else if (editingFrame) {
                    imagePreviewContent = (
                      <div className="relative w-full h-full">
                        <Image
                          src={editingFrame.imageUrl}
                          alt="Current"
                          fill
                          className="object-contain p-2"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-white text-xs font-bold">Change Image</span>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                        Frame Asset
                      </FormLabel>
                      <FormControl>
                        <div className="relative group cursor-pointer">
                          <Input
                            type="file"
                            accept="image/png"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) onChange(file);
                            }}
                            {...fieldProps}
                          />
                          <div className="h-40 border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col items-center justify-center gap-2 group-hover:border-indigo-500 group-hover:bg-indigo-50/30 dark:group-hover:bg-indigo-900/30 transition-all duration-300 overflow-hidden">
                            {imagePreviewContent}
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  );
                }}
              />

              <Button
                type="submit"
                disabled={isSaving}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2 font-bold transition-all active:scale-95 disabled:opacity-70"
              >
                {submitButtonContent}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!frameToDelete}
        onOpenChange={(open) => !open && !isDeleting && setFrameToDelete(null)}
      >
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold text-neutral-900 dark:text-white">
              Delete this frame?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500 dark:text-neutral-400">
              This action cannot be undone. This will permanently delete the frame{" "}
              <span className="font-bold text-neutral-900 dark:text-white mx-1">
                &quot;{frameToDelete?.name}&quot;
              </span>{" "}
              and remove it from our servers.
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
              onClick={handleDeleteFrame}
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
