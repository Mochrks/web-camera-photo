"use client";

import { useColorPicker } from "./color-picker-hook";
import { ColorPickerUI } from "./color-picker-ui";
import { ColorPickerProps } from "@/types/components/color-picker";

/**
 * ColorPicker Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function ColorPicker(props: ColorPickerProps) {
  const logic = useColorPicker(props);
  return <ColorPickerUI {...props} {...logic} />;
}
