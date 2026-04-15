import { useState, useEffect } from "react";

/**
 * Hook to listen for media query matches.
 *
 * @param query CSS media query (e.g., '(max-width: 768px)')
 * @returns Boolean match state
 */
export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }

    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener);
  }, [matches, query]);

  return matches;
};
