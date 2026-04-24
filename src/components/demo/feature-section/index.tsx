"use client";

import { useFeatureSection } from "./feature-section-hook";
import { FeatureSectionUI } from "./feature-section-ui";

export default function FeatureSection() {
  const logic = useFeatureSection();
  return <FeatureSectionUI {...logic} />;
}
