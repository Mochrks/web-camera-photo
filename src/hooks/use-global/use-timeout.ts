import { useEffect, useRef } from "react";

/**
 * Declarative version of setTimeout.
 *
 * @param callback Function to call
 * @param delay Delay in milliseconds (null to stop)
 */
export function useTimeout(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay !== null) {
      const id = setTimeout(() => savedCallback.current(), delay);
      return () => clearTimeout(id);
    }
  }, [delay]);
}
