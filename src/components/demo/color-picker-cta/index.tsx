"use client";

import { useColorPickerCTA } from "./color-picker-cta-hook";
import { ColorPickerCTAUI } from "./color-picker-cta-ui";
import { ColorPickerCTAProps } from "@/types/components/color-picker-cta";

export default function ColorPickerCTA(props: Readonly<ColorPickerCTAProps>) {
  const logic = useColorPickerCTA(props);
  return <ColorPickerCTAUI {...logic} />;
}
