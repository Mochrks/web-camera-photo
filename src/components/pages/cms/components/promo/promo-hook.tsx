import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Promo } from "@/types/components/promo";
import { DataTableColumn } from "@/components/shared/data-table";
import { Ticket, Percent, Image as ImageIcon, Edit2, Trash2 } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export const usePromo = () => {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newPromo, setNewPromo] = useState<Omit<Promo, "id">>({
    name: "",
    code: "",
    discount: 0,
    image: "",
  });

  useEffect(() => {
    const storedPromos = localStorage.getItem("promos");
    if (storedPromos && JSON.parse(storedPromos).length > 0) {
      setPromos(JSON.parse(storedPromos));
    } else {
      // Initial dummy data
      const dummyPromos: Promo[] = [
        {
          id: 1,
          name: "Grand Opening Special",
          code: "WELCOME2026",
          discount: 50,
          image:
            "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop",
        },
        {
          id: 2,
          name: "Summer Vibes 2026",
          code: "SUMMER20",
          discount: 20,
          image:
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
        },
        {
          id: 3,
          name: "Wedding Bundle",
          code: "LOVEFOREVER",
          discount: 15,
          image:
            "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
        },
        {
          id: 4,
          name: "Flash Sale Friday",
          code: "FLASH30",
          discount: 30,
          image:
            "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=800&auto=format&fit=crop",
        },
        {
          id: 5,
          name: "New Year Bash",
          code: "NY2027",
          discount: 25,
          image:
            "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?q=80&w=800&auto=format&fit=crop",
        },
      ];
      setPromos(dummyPromos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("promos", JSON.stringify(promos));
  }, [promos]);

  const filteredPromos = promos.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredPromos.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredPromos.length / itemsPerPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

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

  const columns: DataTableColumn<Promo>[] = [
    {
      header: "Campaign Name",
      accessorKey: "name",
      render: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
            <Ticket className="w-5 h-5 text-indigo-600" />
          </div>
          <span className="font-bold text-neutral-900 dark:text-white">{item.name}</span>
        </div>
      ),
    },
    {
      header: "Voucher Code",
      accessorKey: "code",
      render: (item) => (
        <Badge
          variant="secondary"
          className="bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono font-bold tracking-wider rounded-lg border-neutral-200 dark:border-neutral-700"
        >
          {item.code}
        </Badge>
      ),
    },
    {
      header: "Discount Rate",
      accessorKey: "discount",
      render: (item) => (
        <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
          <Percent className="w-4 h-4" />
          {item.discount}% OFF
        </div>
      ),
    },
    {
      header: "Banner",
      accessorKey: "image",
      hiddenOnMobile: true,
      render: (item) =>
        item.image ? (
          <div className="relative w-16 h-10 rounded-lg overflow-hidden border border-neutral-100 dark:border-neutral-800">
            <Image src={item.image} alt={item.name} fill className="object-cover" />
          </div>
        ) : (
          <div className="w-16 h-10 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
            <ImageIcon className="w-4 h-4 text-neutral-400" />
          </div>
        ),
    },
    {
      header: "Actions",
      render: (item) => (
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="icon"
            title="Edit Promo"
            className="h-9 w-9 rounded-xl transition-all shadow-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                title="Delete Promo"
                className="h-9 w-9 rounded-xl transition-all shadow-sm bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="rounded-3xl">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-xl font-bold">End campaign?</AlertDialogTitle>
                <AlertDialogDescription className="text-neutral-500">
                  This will deactivate the &quot;{item.name}&quot; code immediately.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="gap-2">
                <AlertDialogCancel className="rounded-xl border-none bg-neutral-100 font-bold">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => handleDeletePromo(item.id, item.name)}
                  className="rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold"
                >
                  Confirm Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      ),
    },
  ];

  return {
    promos,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    setItemsPerPage,
    search,
    handleSearch,
    isDialogOpen,
    setIsDialogOpen,
    newPromo,
    setNewPromo,
    currentItems,
    columns,
    isLoading: false,
    handleImageUpload,
    handleAddPromo,
    handleDeletePromo,
  };
};
