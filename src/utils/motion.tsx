import { useState, useEffect } from "react";

/**
 * AnimatedCounter component for "count-up" effects
 */
export const AnimatedCounter = ({
  value,
  duration = 1.5,
}: {
  value: string | number;
  duration?: number;
}) => {
  const [displayValue, setDisplayValue] = useState<string | number>(
    typeof value === "number" ? 0 : "0"
  );

  useEffect(() => {
    let start = 0;
    const isPercent = typeof value === "string" && value.includes("%");
    const isCurrency = typeof value === "string" && value.includes("$");

    // Extract numeric part
    const strValue = String(value).replace(/[^0-9.]/g, "");
    const end = parseFloat(strValue);

    if (isNaN(end)) {
      setDisplayValue(value);
      return;
    }

    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = (currentTime - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function: easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      const currentNumber = start + (end - start) * easeProgress;

      let formatted: string;
      if (end % 1 === 0) {
        formatted = Math.floor(currentNumber).toLocaleString();
      } else {
        formatted = currentNumber.toFixed(1);
      }

      if (isCurrency) formatted = "$" + formatted;
      if (isPercent) formatted = formatted + "%";

      setDisplayValue(formatted);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, duration]);

  return <span>{displayValue}</span>;
};

/**
 * Common Framer Motion Variants
 */
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4, ease: "easeOut" },
};
