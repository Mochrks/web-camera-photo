"use client";

import { useColorPicker } from "./color-picker-hook";
import { ColorPickerUI } from "./color-picker-ui";
import { ColorPickerProps } from "@/types/components/color-picker";

export default function ColorPicker(props: Readonly<ColorPickerProps>) {
  const logic = useColorPicker(props);
  return <ColorPickerUI {...props} {...logic} />;
}
