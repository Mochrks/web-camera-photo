import { useState, useCallback } from "react";

/**
 * Hook for managing an array state with utility methods.
 *
 * @param initialList Initial array
 * @returns [list, { set, push, filter, sort, clear, reset }]
 */
export const useList = <T>(initialList: T[] = []) => {
  const [list, setList] = useState<T[]>(initialList);

  const push = useCallback((item: T) => {
    setList((prev) => [...prev, item]);
  }, []);

  const filter = useCallback((callback: (item: T, index: number, array: T[]) => boolean) => {
    setList((prev) => prev.filter(callback));
  }, []);

  const sort = useCallback((compareFn?: (a: T, b: T) => number) => {
    setList((prev) => [...prev].sort(compareFn));
  }, []);

  const clear = useCallback(() => setList([]), []);
  const reset = useCallback(() => setList(initialList), [initialList]);

  return [
    list,
    {
      set: setList,
      push,
      filter,
      sort,
      clear,
      reset,
    },
  ] as const;
};
