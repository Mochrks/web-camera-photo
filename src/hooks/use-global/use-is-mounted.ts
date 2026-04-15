import { useCallback, useEffect, useRef } from "react";

/**
 * Hook to check if the component is currently mounted.
 * Useful for avoiding state updates on unmounted components after async operations.
 *
 * @returns A function that returns true if the component is mounted
 */
export const useIsMounted = () => {
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  return useCallback(() => isMounted.current, []);
};
