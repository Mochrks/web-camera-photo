import { useState, useEffect } from "react";
import { ScrollPosition } from "@/types/hooks/global";

/**
 * Hook to track window scroll position.
 *
 * @returns { x, y }
 */
export const useScroll = (): ScrollPosition => {
  const [scroll, setScroll] = useState<ScrollPosition>({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScroll({
        x: window.scrollX,
        y: window.scrollY,
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scroll;
};
