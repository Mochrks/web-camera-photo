"use client";

import { usePromo } from "./promo-hook";
import { PromoUI } from "./promo-ui";

/**
 * Promo Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function PromoComponent() {
  const logic = usePromo();
  return <PromoUI {...logic} />;
}
