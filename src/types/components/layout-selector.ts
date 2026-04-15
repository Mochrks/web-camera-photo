import { LucideIcon } from "lucide-react";

export interface LayoutSelectorProps {
  onSelect: (layoutId: number, requiredPhotos: number) => void;
}

export interface LayoutItem {
  id: number;
  name: string;
  count: number;
  tag: string;
  icon: LucideIcon;
  desc: string;
}
