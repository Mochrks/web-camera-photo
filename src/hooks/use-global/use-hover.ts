import { useState, useEffect, RefObject } from "react";

/**
 * Hook to track whether an element is being hovered.
 *
 * @param elementRef Ref of the element to watch
 * @returns Boolean hover state
 */
export const useHover = (elementRef: RefObject<HTMLElement>): boolean => {
  const [value, setValue] = useState(false);

  const handleMouseOver = () => setValue(true);
  const handleMouseOut = () => setValue(false);

  useEffect(() => {
    const node = elementRef.current;
    if (node) {
      node.addEventListener("mouseover", handleMouseOver);
      node.addEventListener("mouseout", handleMouseOut);

      return () => {
        node.removeEventListener("mouseover", handleMouseOver);
        node.removeEventListener("mouseout", handleMouseOut);
      };
    }
  }, [elementRef]);

  return value;
};
