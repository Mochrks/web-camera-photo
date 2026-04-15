import { useEffect } from "react";

/**
 * Hook that runs a callback when the component mounts.
 *
 * @param callback Function to run on mount
 */
export const useMount = (callback: () => void) => {
  useEffect(() => {
    callback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
