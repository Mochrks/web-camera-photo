"use client";

import { useCTASection } from "./cta-section-hook";
import { CTASectionUI } from "./cta-section-ui";
import { CTASectionProps } from "@/types/components/cta-section";

export default function CTASection(props: Readonly<CTASectionProps>) {
  const logic = useCTASection(props);
  return <CTASectionUI {...props} {...logic} />;
}
