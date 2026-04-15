import { useEffect, useLayoutEffect } from "react";

/**
 * A hook that resolves to `useLayoutEffect` on the client and `useEffect` on the server.
 * This avoids the warning when using `useLayoutEffect` in SSR environments like Next.js.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
