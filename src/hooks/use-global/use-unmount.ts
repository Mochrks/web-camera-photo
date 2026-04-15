import { useEffect, useRef } from "react";

/**
 * Hook that runs a callback when the component unmounts.
 *
 * @param callback Function to run on unmount
 */
export const useUnmount = (callback: () => void) => {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    return () => {
      callbackRef.current();
    };
  }, []);
};
