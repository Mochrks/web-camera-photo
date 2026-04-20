"use client";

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
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import {
  Sun,
  Contrast,
  Palette,
  Square,
  Brush,
  CircleDot,
  Paintbrush,
  Plus,
  Trash2,
  Edit2,
  Search,
  Filter as FilterIcon,
} from "lucide-react";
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
import { Toaster } from "react-hot-toast";
import { FilterItem, AdjustmentDef } from "@/types/components/filter";
import { Badge } from "@/components/ui/badge";

interface FilterUIProps {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
  newFilter: FilterItem;
  setNewFilter: (filter: FilterItem) => void;
  currentItems: FilterItem[];
  pageNumbers: number[];
  handleAddFilter: () => void;
  handleDeleteFilter: (id: number, name: string) => void;
}

const adjustments: AdjustmentDef[] = [
  { type: "brightness", icon: <Sun className="w-4 h-4" />, label: "Brightness" },
  { type: "contrast", icon: <Contrast className="w-4 h-4" />, label: "Contrast" },
  { type: "saturation", icon: <Palette className="w-4 h-4" />, label: "Saturation" },
  { type: "whites", icon: <Square className="w-4 h-4 fill-current" />, label: "Whites" },
  { type: "blacks", icon: <Brush className="w-4 h-4 " />, label: "Blacks" },
  { type: "sharpness", icon: <CircleDot className="w-4 h-4" />, label: "Sharpness" },
  { type: "hue", icon: <Paintbrush className="w-4 h-4" />, label: "Hue" },
];

export function FilterUI({
  currentPage,
  setCurrentPage,
  isDialogOpen,
  setIsDialogOpen,
  newFilter,
  setNewFilter,
  currentItems,
  pageNumbers,
  handleAddFilter,
  handleDeleteFilter,
}: FilterUIProps) {
  return (
    <div className="space-y-8 pb-10">
      <Toaster />

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Photo Filters</h2>
          <p className="text-neutral-500 text-sm mt-1">
            Manage your studio&apos;s digital photo effects and adjustments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="Search filters..."
              className="pl-10 h-10 w-64 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 rounded-xl"
            />
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="h-10 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none gap-2">
                <Plus className="w-4 h-4" />
                Add New Filter
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-3xl">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">New Photo Filter</DialogTitle>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-xs font-bold uppercase tracking-wider text-neutral-500"
                  >
                    Filter Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="e.g. Cinematic Warm"
                    value={newFilter.name}
                    onChange={(e) => setNewFilter({ ...newFilter, name: e.target.value })}
                    className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                  />
                </div>

                <div className="space-y-4">
                  <Label className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Adjustments
                  </Label>
                  {adjustments.map((adjustment) => (
                    <div key={adjustment.type} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-medium">
                          <span className="text-indigo-600">{adjustment.icon}</span>
                          {adjustment.label}
                        </div>
                        <span className="text-xs font-bold text-neutral-400">
                          {newFilter.adjustments[adjustment.type]}%
                        </span>
                      </div>
                      <Slider
                        min={0}
                        max={100}
                        step={1}
                        value={[newFilter.adjustments[adjustment.type]]}
                        onValueChange={(value) =>
                          setNewFilter({
                            ...newFilter,
                            adjustments: {
                              ...newFilter.adjustments,
                              [adjustment.type]: value[0],
                            },
                          })
                        }
                        className="py-2"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <Button
                onClick={handleAddFilter}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold mt-4"
              >
                Create Filter
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {currentItems.map((filter, index) => (
          <Card
            key={filter.id}
            className="group border-none shadow-sm bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <CardContent className="p-0">
              <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 p-6 flex flex-col justify-end relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <FilterIcon className="w-24 h-24 text-white" />
                </div>
                <Badge className="w-fit mb-2 bg-white/20 text-white border-none backdrop-blur-md">
                  Active Effect
                </Badge>
                <h3 className="text-xl font-bold text-white relative z-10">{filter.name}</h3>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                  {adjustments.slice(0, 4).map((adjustment) => (
                    <div key={adjustment.type} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                        {adjustment.icon}
                        {adjustment.label}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-neutral-50 dark:bg-neutral-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 transition-all duration-500"
                            style={{ width: `${filter.adjustments[adjustment.type]}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 w-6 text-right">
                          {filter.adjustments[adjustment.type]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-neutral-50 dark:border-neutral-800 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                    Modified: 2 days ago
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 rounded-xl border-neutral-100 dark:border-neutral-800 text-neutral-500 hover:text-indigo-600 hover:border-indigo-100 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 rounded-xl text-neutral-400 hover:bg-rose-50 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="rounded-3xl">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-xl font-bold text-neutral-900">
                            Delete this filter?
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-neutral-500">
                            This will permanently remove the &quot;{filter.name}&quot; effect from
                            all photobooth machines.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter className="gap-2">
                          <AlertDialogCancel className="rounded-xl border-none bg-neutral-100 font-bold">
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDeleteFilter(filter.id, filter.name)}
                            className="rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold"
                          >
                            Confirm Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {pageNumbers.length > 1 && (
        <div className="flex justify-center mt-12 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 w-fit mx-auto p-2 rounded-2xl shadow-sm">
          {pageNumbers.map((number) => (
            <Button
              key={number}
              variant={currentPage === number ? "default" : "ghost"}
              size="sm"
              className={`min-w-[40px] h-10 rounded-xl font-bold transition-all ${
                currentPage === number
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none"
                  : "text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800"
              }`}
              onClick={() => setCurrentPage(number)}
            >
              {number}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
