import { Promo } from "./promo";

export interface PromoCarouselProps {}

export interface PromoCarouselHookResult {
  promos: Promo[];
  currentIndex: number;
  nextSlide: () => void;
  prevSlide: () => void;
}
