"use client";

import { useDashboard } from "./dashboard-hook";
import { DashboardUI } from "./dashboard-ui";

/**
 * Dashboard Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function DashboardComponent() {
  const logic = useDashboard();
  return <DashboardUI {...logic} />;
}
