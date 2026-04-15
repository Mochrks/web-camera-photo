import { useEffect, useRef } from "react";

/**
 * Declarative version of setInterval.
 *
 * @param callback Function to call
 * @param delay Delay in milliseconds (null to stop)
 */
export function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay !== null) {
      const id = setInterval(() => savedCallback.current(), delay);
      return () => clearInterval(id);
    }
  }, [delay]);
}
