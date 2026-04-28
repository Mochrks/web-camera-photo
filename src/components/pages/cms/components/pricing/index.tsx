"use client";

import { usePricing } from "./pricing-hook";
import { PricingUI } from "./pricing-ui";

/**
 * Pricing Management Component
 * Logic and UI are separated into dedicated hook and presentation files.
 */
export default function PricingComponent() {
  const logic = usePricing();
  return <PricingUI {...logic} />;
}
