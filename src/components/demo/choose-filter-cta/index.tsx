"use client";

import { useChooseFilterCTA } from "./choose-filter-cta-hook";
import { ChooseFilterCTAUI } from "./choose-filter-cta-ui";

/**
 * ChooseFilterCTA Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export const ChooseFilterCTA = () => {
  const logic = useChooseFilterCTA();
  return <ChooseFilterCTAUI {...logic} />;
};
