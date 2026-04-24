import React from "react";
import { Sun, Contrast, Palette, Square, Brush, CircleDot } from "lucide-react";
import { AdjustmentDef } from "@/types/components/filter";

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
