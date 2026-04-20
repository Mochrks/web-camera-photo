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
import { Card, CardContent } from "@/components/ui/card";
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
import { Trash2, Edit2, Plus, Search, Image as ImageIcon, Maximize2 } from "lucide-react";
import Image from "next/image";
import { Frame } from "@/types/components/frame";
import { Badge } from "@/components/ui/badge";

interface FrameUIProps {
  frames: Frame[];
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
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
  isDialogOpen,
  setIsDialogOpen,
  newFrame,
  setNewFrame,
  selectedFile,
  frameToDelete,
  setFrameToDelete,
  handleFileChange,
  handleAddFrame,
  confirmDeleteFrame,
  handleDeleteFrame,
}: FrameUIProps) {
  return (
    <div className="space-y-8 pb-10">
      <Toaster />

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Studio Frames</h2>
          <p className="text-neutral-500 text-sm mt-1">
            Manage your photobooth layouts and decorative overlay frames.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="Search frames..."
              className="pl-10 h-10 w-64 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 rounded-xl"
            />
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="h-10 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2">
                <Plus className="w-4 h-4" />
                Add New Frame
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-3xl">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">New Frame Asset</DialogTitle>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                  >
                    Frame Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="e.g. Vintage Wedding 4x6"
                    value={newFrame.name}
                    onChange={(e) => setNewFrame({ ...newFrame, name: e.target.value })}
                    className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="width"
                      className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                    >
                      Width (px)
                    </Label>
                    <Input
                      id="width"
                      type="number"
                      value={newFrame.width}
                      onChange={(e) =>
                        setNewFrame({ ...newFrame, width: parseInt(e.target.value) })
                      }
                      className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="height"
                      className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                    >
                      Height (px)
                    </Label>
                    <Input
                      id="height"
                      type="number"
                      value={newFrame.height}
                      onChange={(e) =>
                        setNewFrame({ ...newFrame, height: parseInt(e.target.value) })
                      }
                      className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Upload PNG/JPG
                  </Label>
                  <div className="relative group cursor-pointer">
                    <Input
                      id="file"
                      type="file"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      accept="image/jpeg,image/png,image/jpg"
                    />
                    <div className="h-32 border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col items-center justify-center gap-2 group-hover:border-indigo-500 transition-colors">
                      <ImageIcon className="w-8 h-8 text-neutral-400 group-hover:text-indigo-500 transition-colors" />
                      <span className="text-sm font-medium text-neutral-500">
                        {selectedFile ? selectedFile.name : "Choose or drag frame file"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                onClick={handleAddFrame}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold mt-4"
              >
                Upload Frame
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <AlertDialog open={!!frameToDelete} onOpenChange={() => setFrameToDelete(null)}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold">Delete this frame?</AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500">
              This action will remove &quot;{frameToDelete?.name}&quot; from all selection menus.
              This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="rounded-xl border-none bg-neutral-100 font-bold">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteFrame}
              className="rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold"
            >
              Confirm Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {frames.map((frame) => (
          <Card
            key={frame.id}
            className="group border-none shadow-sm bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <CardContent className="p-0">
              <div className="relative aspect-[4/5] bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <Image
                  src={frame.imageUrl}
                  alt={frame.name}
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                  <Button
                    variant="secondary"
                    size="icon"
                    className="h-10 w-10 rounded-xl bg-white/90 dark:bg-neutral-900/90 blur-none shadow-xl"
                  >
                    <Edit2 className="w-4 h-4 text-indigo-600" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={() => confirmDeleteFrame(frame)}
                    className="h-10 w-10 rounded-xl bg-white/90 dark:bg-neutral-900/90 blur-none shadow-xl hover:text-rose-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-80 mb-1">
                    <Maximize2 className="w-3 h-3" />
                    {frame.width}x{frame.height} px
                  </div>
                  <h3 className="text-lg font-bold truncate">{frame.name}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
