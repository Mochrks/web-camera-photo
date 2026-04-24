"use client";

import { usePromoCarousel } from "./promo-carousel-hook";
import { PromoCarouselUI } from "./promo-carousel-ui";

export default function PromoCarousel() {
  const logic = usePromoCarousel();
  return <PromoCarouselUI {...logic} />;
}
