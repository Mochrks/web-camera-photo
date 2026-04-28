import { useState, useEffect } from "react";
import { Promo } from "@/types/components/promo";
import { PromoCarouselHookResult } from "@/types/components/promo-carousel";
import { usePromos } from "@/hooks/use-query/use-promos";

export const usePromoCarousel = (): PromoCarouselHookResult => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { data: promosData } = usePromos("", 1, 10);

  const promos = promosData?.data || [];

  useEffect(() => {
    if (promos.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % promos.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [promos.length]);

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
