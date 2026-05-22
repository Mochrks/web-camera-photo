import { LucideIcon } from "lucide-react";

export interface AdvancedEditorProps {
  image: string;
  onSave: (filteredImageUrl: string, filterId?: number) => void;
  onCancel: () => void;
}

export type TabType = "filter" | "adjust";
export type AdjustmentCategory = "light" | "color" | "detail" | "effects";

export interface FilterPreset {
  id: string;
  name: string;
  filter: string;
  dbId?: number;
}

export interface AdjustmentItem {
  id: string;
  label: string;
  icon: LucideIcon;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}
