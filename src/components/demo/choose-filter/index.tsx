"use client";

import { useChooseFilter } from "./choose-filter-hook";
import { ChooseFilterUI } from "./choose-filter-ui";

/**
 * ChooseFilter Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export const ChooseFilter = () => {
  const logic = useChooseFilter();
  return <ChooseFilterUI {...logic} />;
};
