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
  adjustments: Record<AdjustmentType, number>;
}

export interface AdjustmentDef {
  type: AdjustmentType;
  icon: React.ReactNode;
  label: string;
}

export interface FilterProps {}
