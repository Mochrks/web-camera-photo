import { useEffect, useRef, useState } from "react";

/**
 * Hook to throttle a value.
 *
 * @param value The value to throttle
 * @param interval The interval in milliseconds
 * @returns The throttled value
 */
export function useThrottle<T>(value: T, interval?: number): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastUpdated = useRef<number>(Date.now());

  useEffect(() => {
    const now = Date.now();
    const remainTime = (interval || 500) - (now - lastUpdated.current);

    if (remainTime <= 0) {
      setThrottledValue(value);
      lastUpdated.current = now;
    } else {
      const timer = setTimeout(() => {
        setThrottledValue(value);
        lastUpdated.current = Date.now();
      }, remainTime);

      return () => clearTimeout(timer);
    }
  }, [value, interval]);

  return throttledValue;
}
