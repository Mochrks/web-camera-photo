import { useState, useCallback } from "react";

/**
 * Hook for cycling through a list of values.
 *
 * @param options Array of values to toggle through
 * @returns [currentValue, toggle]
 */
export const useToggle = <T>(options: T[]): [T, () => void] => {
  const [index, setIndex] = useState(0);

  const toggle = useCallback(() => {
    setIndex((prevIndex) => (prevIndex + 1) % options.length);
  }, [options.length]);

  return [options[index], toggle];
};
