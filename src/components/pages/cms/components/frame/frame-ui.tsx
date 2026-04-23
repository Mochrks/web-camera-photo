"use client";

import { Toaster } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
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
import { Plus, Image as ImageIcon } from "lucide-react";
import { Frame } from "@/types/components/frame";
import { DataTable, DataTableColumn } from "@/components/shared/data-table";

interface FrameUIProps {
  frames: Frame[];
  frameColumns: DataTableColumn<Frame>[];
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  itemsPerPage: number;
  setItemsPerPage: (size: number) => void;
  newFrame: Omit<Frame, "id" | "imageUrl">;
  setNewFrame: (frame: Omit<Frame, "id" | "imageUrl">) => void;
  selectedFile: File | null;
  frameToDelete: Frame | null;
  setFrameToDelete: (frame: Frame | null) => void;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleAddFrame: () => void;
  confirmDeleteFrame: (frame: Frame) => void;
  handleDeleteFrame: () => void;
}

export function FrameUI({
  frames,
  frameColumns,
  isDialogOpen,
  setIsDialogOpen,
  searchTerm,
  setSearchTerm,
  currentPage,
  setCurrentPage,
  totalPages,
  itemsPerPage,
  setItemsPerPage,
  newFrame,
  setNewFrame,
  selectedFile,
  frameToDelete,
  setFrameToDelete,
  handleFileChange,
  handleAddFrame,
  confirmDeleteFrame,
  handleDeleteFrame,
}: Readonly<FrameUIProps>) {
  return (
    <div className="space-y-8 pb-10">
      <AlertDialog open={!!frameToDelete} onOpenChange={() => setFrameToDelete(null)}>
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold text-neutral-900">
              Delete this frame?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500">
              This action cannot be undone. This will permanently delete the frame
              <span className="font-bold text-neutral-900 mx-1">
                &quot;{frameToDelete?.name}&quot;
              </span>
              and remove it from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="rounded-xl border-none bg-neutral-100 font-bold text-neutral-600 hover:bg-neutral-200 transition-colors">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteFrame}
              className="rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold shadow-lg shadow-rose-100 transition-all active:scale-95"
            >
              Confirm Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <DataTable
        title="Admin Photo Frames"
        description="Manage administrative photo frames and designs for the photobooth."
        data={frames}
        columns={frameColumns}
        isLoading={false}
        onSearch={setSearchTerm}
        searchPlaceholder="Search frames by name..."
        actionButton={{
          label: "Add New Frame",
          onClick: () => setIsDialogOpen(true),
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
        <DialogContent className="sm:max-w-[425px] rounded-3xl border-none shadow-2xl p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-neutral-900">
              New Frame Design
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-xs font-bold uppercase tracking-wider text-neutral-400"
              >
                Frame Name
              </Label>
              <Input
                id="name"
                placeholder="e.g. Wedding Classic Gold"
                value={newFrame.name}
                onChange={(e) => setNewFrame({ ...newFrame, name: e.target.value })}
                className="h-12 bg-neutral-50 border-none rounded-xl px-4 font-medium focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="width"
                  className="text-xs font-bold uppercase tracking-wider text-neutral-400"
                >
                  Width (px)
                </Label>
                <Input
                  id="width"
                  type="number"
                  placeholder="1200"
                  value={newFrame.width}
                  onChange={(e) =>
                    setNewFrame({ ...newFrame, width: parseInt(e.target.value) || 0 })
                  }
                  className="h-12 bg-neutral-50 border-none rounded-xl px-4 font-medium"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="height"
                  className="text-xs font-bold uppercase tracking-wider text-neutral-400"
                >
                  Height (px)
                </Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="1800"
                  value={newFrame.height}
                  onChange={(e) =>
                    setNewFrame({ ...newFrame, height: parseInt(e.target.value) || 0 })
                  }
                  className="h-12 bg-neutral-50 border-none rounded-xl px-4 font-medium"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Frame Asset
              </Label>
              <div className="relative group cursor-pointer">
                <Input
                  id="image"
                  type="file"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  accept="image/png"
                />
                <div className="h-32 border-2 border-dashed border-neutral-200 rounded-2xl flex flex-col items-center justify-center gap-2 group-hover:border-indigo-500 group-hover:bg-indigo-50/30 transition-all duration-300">
                  <div className="p-3 rounded-full bg-neutral-50 group-hover:bg-white transition-colors">
                    <ImageIcon className="w-6 h-6 text-neutral-400 group-hover:text-indigo-500" />
                  </div>
                  <span className="text-xs font-bold text-neutral-500 group-hover:text-indigo-600">
                    {selectedFile ? selectedFile.name : "Upload transparent PNG"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <Button
            onClick={handleAddFrame}
            className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-base shadow-lg shadow-indigo-100 transition-all active:scale-95 mt-2"
          >
            Create Frame Asset
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
