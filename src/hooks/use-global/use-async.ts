import { useState, useCallback, useEffect } from "react";
import { AsyncState } from "@/types/hooks/global";

/**
 * Hook for managing asynchronous operations.
 *
 * @param asyncFunction Function that returns a Promise
 * @param immediate Whether to execute the function immediately
 * @returns State and execute function
 */
export const useAsync = <T, E = string>(asyncFunction: () => Promise<T>, immediate = true) => {
  const [state, setState] = useState<AsyncState<T, E>>({
    status: "idle",
    data: null,
    error: null,
  });

  const execute = useCallback(async () => {
    setState({ status: "pending", data: null, error: null });

    return asyncFunction()
      .then((response: T) => {
        setState({ status: "success", data: response, error: null });
        return response;
      })
      .catch((error: E) => {
        setState({ status: "error", data: null, error });
        throw error;
      });
  }, [asyncFunction]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return { execute, ...state };
};
