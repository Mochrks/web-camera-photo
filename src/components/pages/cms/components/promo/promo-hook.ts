import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Promo } from "@/types/components/promo";

export const usePromo = () => {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newPromo, setNewPromo] = useState<Omit<Promo, "id">>({
    name: "",
    code: "",
    discount: 0,
    image: "",
  });

  useEffect(() => {
    const storedPromos = localStorage.getItem("promos");
    if (storedPromos) {
      setPromos(JSON.parse(storedPromos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("promos", JSON.stringify(promos));
  }, [promos]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = promos.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(promos.length / itemsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPromo((prev) => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPromo = () => {
    if (
      !newPromo.name.trim() ||
      !newPromo.code.trim() ||
      newPromo.discount <= 0 ||
      !newPromo.image
    ) {
      toast.error("Please fill all fields and upload an image", { position: "top-right" });
      return;
    }

    const newPromoWithId = {
      ...newPromo,
      id: Date.now(),
    };

    setPromos([...promos, newPromoWithId]);
    toast.success(`Promo "${newPromo.name}" added successfully`, { position: "top-right" });

    setNewPromo({ name: "", code: "", discount: 0, image: "" });
    setIsDialogOpen(false);
  };

  const handleDeletePromo = (id: number, name: string) => {
    setPromos(promos.filter((p) => p.id !== id));
    toast.success(`Promo "${name}" deleted successfully`, { position: "top-right" });
  };

  return {
    promos,
    currentPage,
    setCurrentPage,
    isDialogOpen,
    setIsDialogOpen,
    newPromo,
    setNewPromo,
    currentItems,
    pageNumbers,
    handleImageUpload,
    handleAddPromo,
    handleDeletePromo,
  };
};
