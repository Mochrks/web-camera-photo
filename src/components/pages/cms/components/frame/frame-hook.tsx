"use client";

import React, { useState, useMemo, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Frame } from "@/types/components/frame";
import { DataTableColumn } from "@/components/shared/data-table";
import { Trash2, Edit2, Maximize2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { frameSchema, FrameFormValues } from "./frame-schema";
import { useFrames, useSaveFrame, useDeleteFrame } from "@/hooks/use-query";

export const useFrame = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [frameToDelete, setFrameToDelete] = useState<Frame | null>(null);
  const [editingFrame, setEditingFrame] = useState<Frame | null>(null);

  const form = useForm<FrameFormValues>({
    resolver: zodResolver(frameSchema),
    defaultValues: {
      name: "",
      width: 1200,
      height: 1800,
    },
  });

  // Fetch Frames using custom hook
  const { data: response, isLoading } = useFrames(searchTerm, currentPage, itemsPerPage);

  const frames = response?.data || [];
  const totalPages = response?.meta?.totalPages || 1;

  // Mutations using custom hooks
  const saveMutation = useSaveFrame();
  const deleteMutation = useDeleteFrame();

  const frameColumns: DataTableColumn<Frame>[] = useMemo(
    () => [
      {
        header: "Preview",
        render: (item) => (
          <div className="relative w-12 h-16 bg-neutral-100 dark:bg-neutral-800 rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-700">
            <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
          </div>
        ),
      },
      {
        header: "Frame Name",
        render: (item) => (
          <div className="flex flex-col">
            <span className="font-bold text-neutral-900 dark:text-white">{item.name}</span>
            <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-medium">
              ID: {item.id}
            </span>
          </div>
        ),
      },
      {
        header: "Dimensions",
        render: (item) => (
          <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
            <Maximize2 className="w-3 h-3" />
            {item.width} x {item.height} px
          </div>
        ),
      },
      {
        header: "Actions",
        headerClassName: "text-right",
        cellClassName: "text-right",
        render: (item) => (
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleEditClick(item)}
              className="h-9 w-9 rounded-xl transition-all shadow-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setFrameToDelete(item)}
              className="h-9 w-9 rounded-xl transition-all shadow-sm bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400  "
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const handleEditClick = useCallback(
    (frame: Frame) => {
      setEditingFrame(frame);
      form.reset({
        name: frame.name,
        width: frame.width,
        height: frame.height,
      });
      setIsDialogOpen(true);
    },
    [form]
  );

  const handleAddClick = useCallback(() => {
    setEditingFrame(null);
    form.reset({
      name: "",
      width: 1200,
      height: 1800,
    });
    setIsDialogOpen(true);
  }, [form]);

  const onSubmit = (values: FrameFormValues) => {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("width", values.width.toString());
    formData.append("height", values.height.toString());
    formData.append("display_order", "1");

    if (editingFrame) {
      formData.append("id", editingFrame.id.toString());
    }

    if (values.image) {
      formData.append("image", values.image);
    } else if (!editingFrame) {
      toast.error("Please upload an image for new frame");
      return;
    }

    saveMutation.mutate(formData, {
      onSuccess: () => {
        setIsDialogOpen(false);
        setEditingFrame(null);
        form.reset();
      },
    });
  };

  const handleDeleteFrame = useCallback(() => {
    if (!frameToDelete) return;
    deleteMutation.mutate(frameToDelete.id, {
      onSuccess: () => {
        setFrameToDelete(null);
      },
    });
  }, [deleteMutation, frameToDelete]);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  return {
    frames,
    frameColumns,
    isDialogOpen,
    setIsDialogOpen,
    searchTerm,
    setSearchTerm: handleSearch,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage: (size: number) => {
      setItemsPerPage(size);
      setCurrentPage(1);
    },
    totalPages,
    frameToDelete,
    setFrameToDelete,
    onSubmit,
    form,
    handleDeleteFrame,
    isLoading,
    isSaving: saveMutation.isPending,
    isDeleting: deleteMutation.isPending,
    editingFrame,
    handleAddClick,
  };
};
