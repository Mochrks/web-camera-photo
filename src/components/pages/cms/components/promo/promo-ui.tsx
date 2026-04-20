"use client";

import { Toaster } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Image from "next/image";
import { Promo } from "@/types/components/promo";
import {
  Ticket,
  Plus,
  Search,
  Tag,
  Percent,
  Image as ImageIcon,
  Trash2,
  Edit2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface PromoUIProps {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
  newPromo: Omit<Promo, "id">;
  setNewPromo: (promo: Omit<Promo, "id">) => void;
  currentItems: Promo[];
  pageNumbers: number[];
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleAddPromo: () => void;
  handleDeletePromo: (id: number, name: string) => void;
}

export function PromoUI({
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
}: PromoUIProps) {
  return (
    <div className="space-y-8 pb-10">
      <Toaster />

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Marketing Promos</h2>
          <p className="text-neutral-500 text-sm mt-1">
            Create and manage discount codes and promotional banners.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="Search promos..."
              className="pl-10 h-10 w-64 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 rounded-xl"
            />
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="h-10 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2">
                <Plus className="w-4 h-4" />
                Add New Promo
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-3xl">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">New Campaign</DialogTitle>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                  >
                    Promo Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="e.g. Summer Special 2024"
                    value={newPromo.name}
                    onChange={(e) => setNewPromo({ ...newPromo, name: e.target.value })}
                    className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="code"
                      className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                    >
                      Voucher Code
                    </Label>
                    <Input
                      id="code"
                      placeholder="SUMMER50"
                      value={newPromo.code}
                      onChange={(e) =>
                        setNewPromo({ ...newPromo, code: e.target.value.toUpperCase() })
                      }
                      className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl font-mono font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="discount"
                      className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                    >
                      Discount (%)
                    </Label>
                    <Input
                      id="discount"
                      type="number"
                      placeholder="10"
                      value={newPromo.discount}
                      onChange={(e) =>
                        setNewPromo({ ...newPromo, discount: parseInt(e.target.value) })
                      }
                      className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Campaign Banner
                  </Label>
                  <div className="relative group cursor-pointer">
                    <Input
                      id="image"
                      type="file"
                      onChange={handleImageUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      accept="image/jpeg,image/png,image/jpg"
                    />
                    <div className="h-24 border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col items-center justify-center gap-1 group-hover:border-indigo-500 transition-colors">
                      <ImageIcon className="w-6 h-6 text-neutral-400 group-hover:text-indigo-500 transition-colors" />
                      <span className="text-xs font-medium text-neutral-500">
                        Upload banner image
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                onClick={handleAddPromo}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold mt-4"
              >
                Launch Promo
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Promos Table Card */}
      <Card className="border-none shadow-sm bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-neutral-50/50 dark:bg-neutral-800/30">
              <TableRow className="border-neutral-50 dark:border-neutral-800">
                <TableHead className="font-bold text-xs uppercase tracking-wider pl-8 py-5">
                  Campaign Name
                </TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">
                  Voucher Code
                </TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">
                  Discount Rate
                </TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider hidden md:table-cell">
                  Banner
                </TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider text-right pr-8">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentItems.map((promo) => (
                <TableRow
                  key={promo.id}
                  className="border-neutral-50 dark:border-neutral-800 hover:bg-neutral-50/30 dark:hover:bg-neutral-800/20 transition-colors group"
                >
                  <TableCell className="pl-8 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
                        <Ticket className="w-5 h-5 text-indigo-600" />
                      </div>
                      <span className="font-bold text-neutral-900 dark:text-white">
                        {promo.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className="bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-mono font-bold tracking-wider rounded-lg border-neutral-200 dark:border-neutral-700"
                    >
                      {promo.code}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <Percent className="w-4 h-4" />
                      {promo.discount}% OFF
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {promo.image ? (
                      <div className="relative w-16 h-10 rounded-lg overflow-hidden border border-neutral-100 dark:border-neutral-800">
                        <Image src={promo.image} alt={promo.name} fill className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-16 h-10 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                        <ImageIcon className="w-4 h-4 text-neutral-400" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-xl text-neutral-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9 rounded-xl text-neutral-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="rounded-3xl">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-xl font-bold">
                              End campaign?
                            </AlertDialogTitle>
                            <AlertDialogDescription className="text-neutral-500">
                              This will deactivate the &quot;{promo.name}&quot; code immediately.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter className="gap-2">
                            <AlertDialogCancel className="rounded-xl border-none bg-neutral-100 font-bold">
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeletePromo(promo.id, promo.name)}
                              className="rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold"
                            >
                              Confirm Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination Footer */}
          <div className="px-8 py-5 flex items-center justify-center border-t border-neutral-50 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              {pageNumbers.map((number) => (
                <Button
                  key={number}
                  variant={currentPage === number ? "default" : "outline"}
                  size="icon"
                  className={`h-8 w-8 rounded-lg font-bold text-xs transition-all ${
                    currentPage === number
                      ? "bg-indigo-600 text-white"
                      : "border-neutral-200 dark:border-neutral-800 text-neutral-500"
                  }`}
                  onClick={() => setCurrentPage(number)}
                >
                  {number}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
