import { AdjustmentItem } from "@/types/components/adjustment-panel";
import { Sun, Contrast, Palette, Square, CircleDot, Paintbrush, Brush } from "lucide-react";

export const adjustments: AdjustmentItem[] = [
  { type: "brightness", icon: <Sun className="w-4 h-4" />, label: "Brightness" },
  { type: "contrast", icon: <Contrast className="w-4 h-4" />, label: "Contrast" },
  { type: "saturation", icon: <Palette className="w-4 h-4" />, label: "Saturation" },
  { type: "whites", icon: <Square className="w-4 h-4 fill-current" />, label: "Whites" },
  { type: "blacks", icon: <Brush className="w-4 h-4 " />, label: "Blacks" },
  { type: "sharpness", icon: <CircleDot className="w-4 h-4" />, label: "Sharpness" },
  { type: "hue", icon: <Paintbrush className="w-4 h-4" />, label: "Hue" },
];
