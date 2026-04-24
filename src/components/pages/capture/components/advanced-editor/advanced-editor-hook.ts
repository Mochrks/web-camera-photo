import { useState, useRef, useCallback } from "react";
import {
  TabType,
  AdjustmentCategory,
  AdvancedEditorProps,
} from "@/types/components/advanced-editor";
import { PRESETS, ADJUSTMENTS } from "./advanced-editor-constants";

export const useAdvancedEditor = ({ image, onSave, onCancel }: AdvancedEditorProps) => {
  const [activeTab, setActiveTab] = useState<TabType>("filter");
  const [activeCategory, setActiveCategory] = useState<AdjustmentCategory>("light");
  const [activeAdjustment, setActiveAdjustment] = useState<string>("exposure");
  const [selectedPreset, setSelectedPreset] = useState<string>("original");

  const [values, setValues] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    Object.values(ADJUSTMENTS)
      .flat()
      .forEach((adj) => {
        initial[adj.id] = adj.defaultValue;
      });
    return initial;
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const getFilterString = useCallback(() => {
    const preset = PRESETS.find((p) => p.id === selectedPreset);
    const presetFilter = preset?.filter || "";

    const b = 100 + values.brightness + values.exposure * 0.5;
    const c = 100 + values.contrast;
    const s = 100 + values.saturation + values.vibrance * 0.5;

    const adjustmentFilter = `
            brightness(${b}%) 
            contrast(${c}%) 
            saturate(${s}%) 
            hue-rotate(${values.tint * 0.5}deg)
            blur(${values.sharpness < 0 ? Math.abs(values.sharpness / 20) : 0}px)
        `;

    return `${presetFilter} ${adjustmentFilter}`;
  }, [values, selectedPreset]);

  const handleSave = async () => {
    if (!canvasRef.current) return;
    setIsProcessing(true);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = image;

    await new Promise((resolve) => (img.onload = resolve));

    canvas.width = img.width;
    canvas.height = img.height;

    ctx.filter = getFilterString();
    ctx.drawImage(img, 0, 0);

    if (values.vignette > 0) {
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.sqrt((canvas.width / 2) ** 2 + (canvas.height / 2) ** 2)
      );
      gradient.addColorStop(0, "rgba(0,0,0,0)");
      gradient.addColorStop(1, `rgba(0,0,0,${values.vignette / 100})`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    onSave(canvas.toDataURL("image/jpeg", 0.95));
    setIsProcessing(false);
  };

  return {
    activeTab,
    setActiveTab,
    activeCategory,
    setActiveCategory,
    activeAdjustment,
    setActiveAdjustment,
    selectedPreset,
    setSelectedPreset,
    values,
    setValues,
    canvasRef,
    isProcessing,
    getFilterString,
    handleSave,
  };
};
