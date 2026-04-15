"use client";

import { useFilterTone } from "./filter-tone-hook";
import { FilterToneUI } from "./filter-tone-ui";

/**
 * FilterTone Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export function FilterTone() {
  const logic = useFilterTone();
  return <FilterToneUI {...logic} />;
}
