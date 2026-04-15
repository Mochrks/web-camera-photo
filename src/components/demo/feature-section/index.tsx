"use client";

import { useFeatureSection } from "./feature-section-hook";
import { FeatureSectionUI } from "./feature-section-ui";

/**
 * FeatureSection Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function FeatureSection() {
  const logic = useFeatureSection();
  return <FeatureSectionUI {...logic} />;
}
