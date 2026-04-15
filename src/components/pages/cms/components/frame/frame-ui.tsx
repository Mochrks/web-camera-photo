"use client";

import React from "react";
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
import { Card, CardContent, CardFooter } from "@/components/ui/card";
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
import { Trash2, Edit, Plus } from "lucide-react";
import Image from "next/image";
import { Frame } from "@/types/components/frame";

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
    <div className="space-y-6">
      <Toaster />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button className="mb-4">
            <Plus className="mr-2 h-4 w-4" /> Add New Frame
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Frame</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={newFrame.name}
                onChange={(e) => setNewFrame({ ...newFrame, name: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="width" className="text-right">
                Width
              </Label>
              <Input
                id="width"
                type="number"
                value={newFrame.width}
                onChange={(e) => setNewFrame({ ...newFrame, width: parseInt(e.target.value) })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="height" className="text-right">
                Height
              </Label>
              <Input
                id="height"
                type="number"
                value={newFrame.height}
                onChange={(e) => setNewFrame({ ...newFrame, height: parseInt(e.target.value) })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="file" className="text-right">
                Frame Image
              </Label>
              <Input
                id="file"
                type="file"
                onChange={handleFileChange}
                className="col-span-3"
                accept="image/jpeg,image/png,image/jpg"
              />
              {selectedFile && (
                <div className="col-span-4 text-sm text-gray-500 mt-2">
                  Selected file: {selectedFile.name}
                </div>
              )}
            </div>
          </div>
          <Button onClick={handleAddFrame}>Add Frame</Button>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!frameToDelete} onOpenChange={() => setFrameToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Frame</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the frame {frameToDelete?.name}? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button variant="outline" onClick={() => setFrameToDelete(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteFrame}>
              Delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {frames.map((frame) => (
          <Card key={frame.id} className="overflow-hidden">
            <CardContent className="p-0 ">
              <div className="relative aspect-square">
                <Image src={frame.imageUrl} alt={frame.name} fill className="object-cover" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center p-4">
              <div>
                <h3 className="font-semibold">{frame.name}</h3>
                <p className="text-sm text-gray-500">
                  {frame.width}x{frame.height}
                </p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="icon">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="destructive" size="icon" onClick={() => confirmDeleteFrame(frame)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
