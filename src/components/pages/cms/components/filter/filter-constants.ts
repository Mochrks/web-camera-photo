import React from "react";
import { Sun, Contrast, Palette, Square, Brush, CircleDot } from "lucide-react";
import { FilterItem, AdjustmentDef } from "@/types/components/filter";

export const dummyFilters: FilterItem[] = [
  {
    id: 1,
    name: "Vibrant Summer",
    adjustments: {
      brightness: 65,
      contrast: 60,
      saturation: 75,
      whites: 55,
      blacks: 45,
      sharpness: 60,
      hue: 5,
    },
  },
  {
    id: 2,
    name: "Classic Noir",
    adjustments: {
      brightness: 45,
      contrast: 80,
      saturation: 0,
      whites: 40,
      blacks: 30,
      sharpness: 70,
      hue: 0,
    },
  },
  {
    id: 3,
    name: "Golden Hour",
    adjustments: {
      brightness: 55,
      contrast: 55,
      saturation: 65,
      whites: 60,
      blacks: 50,
      sharpness: 40,
      hue: 15,
    },
  },
  {
    id: 4,
    name: "Moody Blues",
    adjustments: {
      brightness: 40,
      contrast: 65,
      saturation: 30,
      whites: 35,
      blacks: 20,
      sharpness: 55,
      hue: 180,
    },
  },
  {
    id: 5,
    name: "Soft Pastel",
    adjustments: {
      brightness: 70,
      contrast: 40,
      saturation: 45,
      whites: 80,
      blacks: 60,
      sharpness: 20,
      hue: 0,
    },
  },
  {
    id: 6,
    name: "Crisp Modern",
    adjustments: {
      brightness: 55,
      contrast: 65,
      saturation: 55,
      whites: 65,
      blacks: 55,
      sharpness: 90,
      hue: 0,
    },
  },
];

export const filterAdjustments: AdjustmentDef[] = [
  {
    type: "brightness",
    icon: React.createElement(Sun, { className: "w-4 h-4" }),
    label: "Brightness",
  },
  {
    type: "contrast",
    icon: React.createElement(Contrast, { className: "w-4 h-4" }),
    label: "Contrast",
  },
  {
    type: "saturation",
    icon: React.createElement(Palette, { className: "w-4 h-4" }),
    label: "Saturation",
  },
  {
    type: "whites",
    icon: React.createElement(Square, { className: "w-4 h-4 text-white" }),
    label: "Whites",
  },
  {
    type: "blacks",
    icon: React.createElement(Square, { className: "w-4 h-4 text-black" }),
    label: "Blacks",
  },
  {
    type: "sharpness",
    icon: React.createElement(Brush, { className: "w-4 h-4" }),
    label: "Sharpness",
  },
  {
    type: "hue",
    icon: React.createElement(CircleDot, { className: "w-4 h-4" }),
    label: "Hue Rotation",
  },
];
