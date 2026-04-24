export type AdjustmentType =
  | "brightness"
  | "contrast"
  | "saturation"
  | "whites"
  | "blacks"
  | "sharpness"
  | "hue";

export interface FilterItem {
  id: number;
  name: string;
  brightness: number;
  contrast: number;
  saturation: number;
  whites: number;
  blacks: number;
  sharpness: number;
  hue: number;
  display_order?: number;
}

export interface AdjustmentDef {
  type: AdjustmentType;
  icon: React.ReactNode;
  label: string;
}

export interface FilterProps {}
