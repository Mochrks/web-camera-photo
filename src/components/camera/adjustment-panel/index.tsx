"use client";

import { useAdjustmentPanel } from "./adjustment-panel-hook";
import { AdjustmentPanelUI } from "./adjustment-panel-ui";

/**
 * AdjustmentPanel Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export function AdjustmentPanel() {
  const logic = useAdjustmentPanel();
  return <AdjustmentPanelUI {...logic} />;
}
