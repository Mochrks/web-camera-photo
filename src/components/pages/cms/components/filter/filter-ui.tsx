"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Sun, Contrast, Palette, Square, Brush, CircleDot, Paintbrush, Plus } from "lucide-react";
import { Toaster } from "react-hot-toast";
import { FilterItem, AdjustmentDef } from "@/types/components/filter";
import { Badge } from "@/components/ui/badge";
import { DataTable, DataTableColumn } from "@/components/shared/data-table";

interface FilterUIProps {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  itemsPerPage: number;
  setItemsPerPage: (size: number) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
  newFilter: FilterItem;
  setNewFilter: (filter: FilterItem) => void;
  currentItems: FilterItem[];
  columns: DataTableColumn<FilterItem>[];
  handleAddFilter: () => void;
  handleDeleteFilter: (id: number, name: string) => void;
}

const adjustments: AdjustmentDef[] = [
  { type: "brightness", icon: <Sun className="w-4 h-4" />, label: "Brightness" },
  { type: "contrast", icon: <Contrast className="w-4 h-4" />, label: "Contrast" },
  { type: "saturation", icon: <Palette className="w-4 h-4" />, label: "Saturation" },
  { type: "whites", icon: <Square className="w-4 h-4 text-white" />, label: "Whites" },
  { type: "blacks", icon: <Square className="w-4 h-4 text-black" />, label: "Blacks" },
  { type: "sharpness", icon: <Brush className="w-4 h-4" />, label: "Sharpness" },
  { type: "hue", icon: <CircleDot className="w-4 h-4" />, label: "Hue Rotation" },
];

export function FilterUI({
  currentPage,
  setCurrentPage,
  totalPages,
  itemsPerPage,
  setItemsPerPage,
  searchTerm,
  setSearchTerm,
  isDialogOpen,
  setIsDialogOpen,
  newFilter,
  setNewFilter,
  currentItems,
  columns,
  handleAddFilter,
}: FilterUIProps) {
  return (
    <div className="space-y-8 pb-10">
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DataTable
          title="Studio Filters"
          description="Customize and manage real-time post-processing effects."
          data={currentItems}
          columns={columns}
          isLoading={false}
          onSearch={setSearchTerm}
          searchPlaceholder="Search filters..."
          actionButton={{
            label: "Create Filter",
            onClick: () => setIsDialogOpen(true),
            icon: <Plus className="w-4 h-4" />,
          }}
          pagination={{
            currentPage,
            totalPages,
            onPageChange: setCurrentPage,
            pageSize: itemsPerPage,
            onPageSizeChange: setItemsPerPage,
            totalLabel: "filters active",
          }}
          emptyState={{
            title: "No Filters Found",
            description: "Try searching for a different name or create a new effect.",
          }}
        />

        <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-none shadow-2xl p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black tracking-tight flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10">
                <Paintbrush className="w-6 h-6 text-indigo-600" />
              </div>
              New Creative Filter
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-8 py-6">
            <div className="space-y-3">
              <Label
                htmlFor="name"
                className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400"
              >
                Filter Identity
              </Label>
              <Input
                id="name"
                placeholder="e.g. Cinematic Dusk"
                value={newFilter.name}
                onChange={(e) => setNewFilter({ ...newFilter, name: e.target.value })}
                className="h-14 bg-neutral-50 dark:bg-neutral-800/50 border-none rounded-2xl px-5 text-base font-medium focus-visible:ring-2 focus-visible:ring-indigo-500/20"
              />
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
                  Adjustment Parameters
                </Label>
                <Badge
                  variant="secondary"
                  className="bg-indigo-50 text-indigo-600 border-none font-bold"
                >
                  {adjustments.length} controls
                </Badge>
              </div>

              <div className="grid gap-y-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {adjustments.map((adjustment) => (
                  <div key={adjustment.type} className="space-y-3 group">
                    <div className="flex justify-between items-center px-1">
                      <div className="flex items-center gap-2.5 text-xs font-bold text-neutral-700 dark:text-neutral-300">
                        <div className="p-1.5 rounded-lg bg-neutral-50 dark:bg-neutral-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/10 transition-colors">
                          {adjustment.icon}
                        </div>
                        {adjustment.label}
                      </div>
                      <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 rounded-md">
                        {newFilter.adjustments[adjustment.type]}
                        {adjustment.type === "hue" ? "°" : "%"}
                      </span>
                    </div>
                    <Slider
                      value={[newFilter.adjustments[adjustment.type]]}
                      max={adjustment.type === "hue" ? 360 : 100}
                      step={1}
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
          </div>

          <Button
            onClick={handleAddFilter}
            className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-base shadow-xl shadow-indigo-100 dark:shadow-none transition-all active:scale-[0.98] mt-2"
          >
            Create Filter Profile
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
