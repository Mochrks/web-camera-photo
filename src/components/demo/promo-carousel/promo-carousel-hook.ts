import { useState, useEffect } from "react";
import { Promo } from "@/types/components/promo";
import { PromoCarouselHookResult } from "@/types/components/promo-carousel";

export const usePromoCarousel = (): PromoCarouselHookResult => {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const storedPromos = localStorage.getItem("promos");
    if (storedPromos) {
      try {
        const parsedPromos: Promo[] = JSON.parse(storedPromos);
        setPromos(parsedPromos);
      } catch (error) {
        console.error("Error parsing promos from localStorage", error);
        setPromos([]);
      }
    }
  }, []);

  const nextSlide = () => {
    if (promos.length > 0) {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % promos.length);
    }
  };

  const prevSlide = () => {
    if (promos.length > 0) {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + promos.length) % promos.length);
    }
  };

  return {
    promos,
    currentIndex,
    nextSlide,
    prevSlide,
  };
};
