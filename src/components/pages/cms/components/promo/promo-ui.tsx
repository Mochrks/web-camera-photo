"use client";

import React from "react";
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

interface PromoUIProps {
  promos: Promo[];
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
}: PromoUIProps) {
  return (
    <div className="space-y-6">
      <Toaster />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button className="mb-4">Add New Promo</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Promo</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={newPromo.name}
                onChange={(e) => setNewPromo({ ...newPromo, name: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="code" className="text-right">
                Code
              </Label>
              <Input
                id="code"
                value={newPromo.code}
                onChange={(e) => setNewPromo({ ...newPromo, code: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="discount" className="text-right">
                Discount %
              </Label>
              <Input
                id="discount"
                type="number"
                value={newPromo.discount}
                onChange={(e) => setNewPromo({ ...newPromo, discount: parseInt(e.target.value) })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="image" className="text-right">
                Image
              </Label>
              <Input
                id="image"
                type="file"
                accept="image/jpeg,image/png,image/jpg"
                onChange={handleImageUpload}
                className="col-span-3"
              />
            </div>
          </div>
          <Button onClick={handleAddPromo}>Add Promo</Button>
        </DialogContent>
      </Dialog>

      <Table className="border-2 rounded-xl mt-5">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Code</TableHead>
            <TableHead>Discount</TableHead>
            <TableHead>Image</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentItems.map((promo) => (
            <TableRow key={promo.id}>
              <TableCell>{promo.name}</TableCell>
              <TableCell>{promo.code}</TableCell>
              <TableCell>{promo.discount}%</TableCell>
              <TableCell>
                {promo.image && <Image src={promo.image} alt={promo.name} width={50} height={50} />}
              </TableCell>
              <TableCell>
                <Button variant="outline" size="sm" className="mr-2">
                  Edit
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm">
                      Delete
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Promo</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to delete the promo {promo.name}? This action cannot
                        be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDeletePromo(promo.id, promo.name)}>
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-end mt-4 bg-gray-200 p-4 rounded-xl">
        {pageNumbers.map((number) => (
          <Button
            key={number}
            variant={currentPage === number ? "default" : "outline"}
            size="sm"
            className="mx-1"
            onClick={() => setCurrentPage(number)}
          >
            {number}
          </Button>
        ))}
      </div>
    </div>
  );
}
