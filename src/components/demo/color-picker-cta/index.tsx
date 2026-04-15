"use client";

import { useColorPickerCTA } from "./color-picker-cta-hook";
import { ColorPickerCTAUI } from "./color-picker-cta-ui";
import { ColorPickerCTAProps } from "@/types/components/color-picker-cta";

/**
 * ColorPickerCTA Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function ColorPickerCTA(props: ColorPickerCTAProps) {
  const logic = useColorPickerCTA(props);
  return <ColorPickerCTAUI {...logic} />;
}
