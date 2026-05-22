import { useState, useRef, useCallback, useEffect } from "react";
import {
  TabType,
  AdjustmentCategory,
  AdvancedEditorProps,
  FilterPreset,
} from "@/types/components/advanced-editor";
import { PRESETS, ADJUSTMENTS } from "./advanced-editor-constants";
import { sessionService } from "@/services/session.service";

export const useAdvancedEditor = ({ image, onSave, onCancel }: AdvancedEditorProps) => {
  const [activeTab, setActiveTab] = useState<TabType>("filter");
  const [activeCategory, setActiveCategory] = useState<AdjustmentCategory>("light");
  const [activeAdjustment, setActiveAdjustment] = useState<string>("exposure");
  const [selectedPreset, setSelectedPreset] = useState<string>("original");
  const [presets, setPresets] = useState<FilterPreset[]>(PRESETS);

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

  // Fetch filters dynamically from CMS / Database
  useEffect(() => {
    let isMounted = true;
    const fetchFilters = async () => {
      try {
        const res = await sessionService.filters.all();
        if (res && res.success && Array.isArray(res.data) && isMounted) {
          const dbFilters = res.data;
          const mappedPresets = dbFilters.map((f: any) => {
            const presetNameLower = f.name.toLowerCase();
            const standardPreset = PRESETS.find((p) => p.name.toLowerCase() === presetNameLower);

            if (standardPreset) {
              return {
                id: standardPreset.id,
                name: f.name,
                filter: standardPreset.filter,
                dbId: f.id,
              };
            }

            // Fallback formula for custom filters created in CMS
            const b = f.brightness * 2;
            const c = f.contrast * 2;
            const s = f.saturation * 2;
            const h = f.hue;
            const dynamicFilter = `brightness(${b}%) contrast(${c}%) saturate(${s}%) hue-rotate(${h}deg)`;

            return {
              id: `db-${f.id}`,
              name: f.name,
              filter: dynamicFilter,
              dbId: f.id,
            };
          });

          if (mappedPresets.length > 0) {
            setPresets(mappedPresets);
            // Default to first original preset or first available
            const originalPreset = mappedPresets.find((p: any) => p.id === "original");
            if (originalPreset) {
              setSelectedPreset(originalPreset.id);
            } else {
              setSelectedPreset(mappedPresets[0].id);
            }
          }
        }
      } catch (error) {
        console.error("Failed to load filters from CMS DB:", error);
      }
    };

    fetchFilters();
    return () => {
      isMounted = false;
    };
  }, []);

  const getFilterString = useCallback(() => {
    const preset = presets.find((p) => p.id === selectedPreset);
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
  }, [values, selectedPreset, presets]);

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

    const currentPreset = presets.find((p) => p.id === selectedPreset);
    await onSave(canvas.toDataURL("image/jpeg", 0.95), currentPreset?.dbId);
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
    presets,
  };
};
