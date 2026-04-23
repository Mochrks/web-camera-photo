import React, { useState, useEffect, useMemo } from "react";
import toast from "react-hot-toast";
import { Frame } from "@/types/components/frame";
import { DataTableColumn } from "@/components/shared/data-table";
import { Trash2, Edit2, Maximize2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export const useFrame = () => {
  const [frames, setFrames] = useState<Frame[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [newFrame, setNewFrame] = useState<Omit<Frame, "id" | "imageUrl">>({
    name: "",
    width: 1,
    height: 1,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [frameToDelete, setFrameToDelete] = useState<Frame | null>(null);

  useEffect(() => {
    const storedFrames = localStorage.getItem("frames");
    if (storedFrames && JSON.parse(storedFrames).length > 0) {
      setFrames(JSON.parse(storedFrames));
    } else {
      // Initial dummy data
      const dummyFrames: Frame[] = [
        {
          id: 1,
          name: "Minimalist White",
          width: 1200,
          height: 1800,
          imageUrl:
            "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop",
        },
        {
          id: 2,
          name: "Vintage Floral",
          width: 1200,
          height: 1800,
          imageUrl:
            "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop",
        },
        {
          id: 3,
          name: "Modern Geometric",
          width: 1200,
          height: 1800,
          imageUrl:
            "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop",
        },
        {
          id: 4,
          name: "Neon Nights",
          width: 1200,
          height: 1800,
          imageUrl:
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
        },
        {
          id: 5,
          name: "Classic Wedding",
          width: 1200,
          height: 1800,
          imageUrl:
            "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
        },
        {
          id: 6,
          name: "Retro Polaroid",
          width: 1200,
          height: 1800,
          imageUrl:
            "https://images.unsplash.com/photo-1520390138845-fd2d229dd553?q=80&w=800&auto=format&fit=crop",
        },
      ];
      setFrames(dummyFrames);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("frames", JSON.stringify(frames));
  }, [frames]);

  const filteredFrames = useMemo(() => {
    return frames.filter((frame) => frame.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [frames, searchTerm]);

  const frameColumns: DataTableColumn<Frame>[] = [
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
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
      if (!allowedTypes.includes(file.type)) {
        toast.error("Only JPEG, JPG, and PNG files are allowed", { position: "top-right" });
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size should be less than 5MB", { position: "top-right" });
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleAddFrame = () => {
    if (!newFrame.name.trim()) {
      toast.error("Frame name cannot be empty", { position: "top-right" });
      return;
    }
    if (newFrame.width <= 0 || newFrame.height <= 0) {
      toast.error("Width and height must be greater than 0", { position: "top-right" });
      return;
    }
    if (!selectedFile) {
      toast.error("Please upload an image", { position: "top-right" });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const newFrameWithId: Frame = {
        id: Date.now(),
        ...newFrame,
        imageUrl: reader.result as string,
      };
      setFrames([...frames, newFrameWithId]);
      toast.success(`Frame "${newFrame.name}" added successfully`, { position: "top-right" });
      setNewFrame({ name: "", width: 1, height: 1 });
      setSelectedFile(null);
      setIsDialogOpen(false);
    };
    reader.readAsDataURL(selectedFile);
  };

  const confirmDeleteFrame = (frame: Frame) => {
    setFrameToDelete(frame);
  };

  const handleDeleteFrame = () => {
    if (!frameToDelete) return;
    const updatedFrames = frames.filter((f) => f.id !== frameToDelete.id);
    setFrames(updatedFrames);
    toast.success(`Frame "${frameToDelete.name}" deleted successfully`, { position: "top-right" });
    setFrameToDelete(null);
  };

  return {
    frames: filteredFrames.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage),
    allFrames: frames,
    frameColumns,
    isDialogOpen,
    setIsDialogOpen,
    searchTerm,
    setSearchTerm,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    totalPages: Math.ceil(filteredFrames.length / itemsPerPage),
    newFrame,
    setNewFrame,
    selectedFile,
    frameToDelete,
    setFrameToDelete,
    handleFileChange,
    handleAddFrame,
    confirmDeleteFrame,
    handleDeleteFrame,
  };
};
