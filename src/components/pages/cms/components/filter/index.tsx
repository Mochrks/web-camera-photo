"use client";

import { useFilter } from "./filter-hook";
import { FilterUI } from "./filter-ui";

/**
 * Filter Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function FilterComponent() {
  const logic = useFilter();
  return <FilterUI {...logic} />;
}
