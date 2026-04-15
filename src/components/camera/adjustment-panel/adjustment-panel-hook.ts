import { useState, useRef, useEffect } from "react";
import { AdjustmentType } from "@/types/components/adjustment-panel";

export const useAdjustmentPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeAdjustment, setActiveAdjustment] = useState<AdjustmentType | null>(null);
  const [values, setValues] = useState<Record<AdjustmentType, number>>({
    brightness: 0,
    contrast: 0,
    saturation: 0,
    whites: 0,
    blacks: 0,
    sharpness: 0,
    hue: 0,
  });
  const panelRef = useRef<HTMLDivElement>(null);

  const handleSliderChange = (type: AdjustmentType, value: number[]) => {
    setValues((prev) => ({ ...prev, [type]: value[0] }));
  };

  const toggleAdjustment = (type: AdjustmentType) => {
    setActiveAdjustment((prev) => (prev === type ? null : type));
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setActiveAdjustment(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return {
    isOpen,
    setIsOpen,
    activeAdjustment,
    setActiveAdjustment,
    values,
    setValues,
    panelRef,
    handleSliderChange,
    toggleAdjustment,
  };
};
