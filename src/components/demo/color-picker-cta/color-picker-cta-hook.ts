import { useState } from "react";
import { ColorPickerCTAProps } from "@/types/components/color-picker-cta";

export const useColorPickerCTA = ({ onColorChange }: Readonly<ColorPickerCTAProps>) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempColor, setTempColor] = useState("#000000");

  const handleColorChange = (color: string) => {
    setTempColor(color);
  };

  const applyColorChange = () => {
    onColorChange(tempColor);
    setIsOpen(false);
  };

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return {
    isOpen,
    tempColor,
    handleColorChange,
    applyColorChange,
    toggleOpen,
  };
};
