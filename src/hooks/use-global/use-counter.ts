import { useState, useCallback } from "react";

/**
 * Hook for managing a numeric counter.
 *
 * @param initialValue Initial number
 * @param options Min and max bounds
 * @returns [count, { increment, decrement, reset, set }]
 */
export const useCounter = (initialValue = 0, { min, max }: { min?: number; max?: number } = {}) => {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => {
    setCount((prev) => {
      const next = prev + 1;
      if (max !== undefined && next > max) return prev;
      return next;
    });
  }, [max]);

  const decrement = useCallback(() => {
    setCount((prev) => {
      const next = prev - 1;
      if (min !== undefined && next < min) return prev;
      return next;
    });
  }, [min]);

  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  const set = useCallback((value: number) => setCount(value), []);

  return [count, { increment, decrement, reset, set }] as const;
};
