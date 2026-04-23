"use client";

import { useAdjustmentPanel } from "./adjustment-panel-hook";
import { AdjustmentPanelUI } from "./adjustment-panel-ui";

export function AdjustmentPanel() {
  const logic = useAdjustmentPanel();
  return <AdjustmentPanelUI {...logic} />;
}
