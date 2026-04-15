import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Frame } from "@/types/components/frame";

export const useFrame = () => {
  const [frames, setFrames] = useState<Frame[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newFrame, setNewFrame] = useState<Omit<Frame, "id" | "imageUrl">>({
    name: "",
    width: 1,
    height: 1,
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [frameToDelete, setFrameToDelete] = useState<Frame | null>(null);

  useEffect(() => {
    const storedFrames = localStorage.getItem("frames");
    if (storedFrames) {
      setFrames(JSON.parse(storedFrames));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("frames", JSON.stringify(frames));
  }, [frames]);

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
  };
};
