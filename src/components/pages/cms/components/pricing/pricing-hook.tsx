import { useState, useMemo, useCallback } from "react";
import { DataTableColumn } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit2, Power, ShieldAlert } from "lucide-react";

export interface PricingPackage {
  id: number;
  name: string;
  price: number;
  accessLevel: "Premium" | "Pro" | "Ultra";
  status: "Active" | "Inactive";
}

const DUMMY_DATA: PricingPackage[] = [
  {
    id: 1,
    name: "Starter Premium",
    price: 15000,
    accessLevel: "Pro",
    status: "Active",
  },
  {
    id: 2,
    name: "Professional Standard",
    price: 20000,
    accessLevel: "Premium",
    status: "Active",
  },
  {
    id: 3,
    name: "Ultra Moments",
    price: 35000,
    accessLevel: "Ultra",
    status: "Inactive",
  },
];

export const usePricing = () => {
  const [data] = useState<PricingPackage[]>(DUMMY_DATA);
  const [isLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleOpenAddDialog = () => {
    setIsDialogOpen(true);
  };

  const handleToggleStatus = useCallback((id: number, currentStatus: "Active" | "Inactive") => {
    // Dummy logic for toggle status
    const newStatus = currentStatus === "Active" ? "Inactive" : "Active";
    console.log(`Toggle status for package ${id} to ${newStatus}`);
  }, []);

  const formatRupiah = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const columns: DataTableColumn<PricingPackage>[] = useMemo(
    () => [
      {
        header: "No",
        accessorKey: "id",
        render: (_: PricingPackage, index?: number) => {
          return <span>{(currentPage - 1) * itemsPerPage + (index || 0) + 1}</span>;
        },
      },
      {
        header: "Package Name",
        accessorKey: "name",
      },
      {
        header: "Pricing (Harga)",
        accessorKey: "price",
        render: (item) => <span className="font-medium">{formatRupiah(item.price)}</span>,
      },
      {
        header: "Akses Package",
        accessorKey: "accessLevel",
        render: (item) => {
          const variants = {
            Pro: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
            Premium: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
            Ultra: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
          };
          return (
            <Badge variant="outline" className={`border-none ${variants[item.accessLevel]}`}>
              {item.accessLevel}
            </Badge>
          );
        },
      },
      {
        header: "Status",
        accessorKey: "status",
        render: (item) => (
          <div className="flex items-center gap-2">
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                item.status === "Active" ? "bg-emerald-500" : "bg-rose-500"
              }`}
            />
            <span
              className={`text-xs font-bold ${
                item.status === "Active" ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {item.status}
            </span>
          </div>
        ),
      },
      {
        header: "Actions",
        accessorKey: "id",
        render: (item) => (
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              title="Edit Package"
              className="h-9 w-9 rounded-xl transition-all shadow-sm bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              title={item.status === "Active" ? "Deactivate Package" : "Activate Package"}
              onClick={() => handleToggleStatus(item.id, item.status)}
              className={`h-9 w-9 rounded-xl transition-all shadow-sm ${
                item.status === "Active"
                  ? "bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400"
                  : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400"
              }`}
            >
              {item.status === "Active" ? (
                <Power className="w-4 h-4" />
              ) : (
                <ShieldAlert className="w-4 h-4" />
              )}
            </Button>
          </div>
        ),
      },
    ],
    [currentPage, itemsPerPage, handleToggleStatus]
  );

  const filteredData = useMemo(() => {
    return data.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));
  }, [data, search]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentItems = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return {
    isLoading,
    isDialogOpen,
    setIsDialogOpen,
    currentPage,
    setCurrentPage,
    handleSearch,
    currentItems,
    columns,
    totalPages,
    itemsPerPage,
    setItemsPerPage: (size: number) => {
      setItemsPerPage(size);
      setCurrentPage(1);
    },
    handleOpenAddDialog,
  };
};
