"use client";

import { useLayoutSelector } from "./layout-selector-hook";
import { LayoutSelectorUI } from "./layout-selector-ui";
import { LayoutSelectorProps } from "@/types/components/layout-selector";

/**
 * LayoutSelector Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 * Locally used in Capture Page.
 */
export const LayoutSelector = (props: LayoutSelectorProps) => {
  const logic = useLayoutSelector();
  return <LayoutSelectorUI {...props} {...logic} />;
};
