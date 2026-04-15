"use client";

import { usePromoCarousel } from "./promo-carousel-hook";
import { PromoCarouselUI } from "./promo-carousel-ui";

/**
 * PromoCarousel Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function PromoCarousel() {
  const logic = usePromoCarousel();
  return <PromoCarouselUI {...logic} />;
}
