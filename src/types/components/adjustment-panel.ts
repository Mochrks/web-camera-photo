import React from "react";

export type AdjustmentType =
  | "brightness"
  | "contrast"
  | "saturation"
  | "whites"
  | "blacks"
  | "sharpness"
  | "hue";

export interface AdjustmentItem {
  type: AdjustmentType;
  icon: React.ReactNode;
  label: string;
}
