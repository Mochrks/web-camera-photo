"use client";

import { useCTASection } from "./cta-section-hook";
import { CTASectionUI } from "./cta-section-ui";
import { CTASectionProps } from "@/types/components/cta-section";

/**
 * CTASection Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function CTASection(props: CTASectionProps) {
  const logic = useCTASection(props);
  return <CTASectionUI {...props} {...logic} />;
}
