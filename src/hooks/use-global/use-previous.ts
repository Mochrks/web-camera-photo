import { useRef, useEffect } from "react";

/**
 * Hook to get the previous value of a prop or state.
 *
 * @param value The value to track
 * @returns The value from the previous render
 */
export const usePrevious = <T>(value: T): T | undefined => {
  const ref = useRef<T>();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
};
