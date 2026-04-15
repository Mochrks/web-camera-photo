import { useState, useCallback } from "react";

/**
 * Hook for managing a boolean state.
 *
 * @param initialState Initial boolean value
 * @returns [value, { toggle, setTrue, setFalse }]
 */
export const useBoolean = (initialState = false) => {
  const [value, setValue] = useState(initialState);

  const toggle = useCallback(() => setValue((v) => !v), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);

  return [value, { toggle, setTrue, setFalse }] as const;
};
