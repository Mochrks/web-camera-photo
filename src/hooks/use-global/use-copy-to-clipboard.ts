import { useState, useCallback } from "react";

/**
 * Hook to copy text to the clipboard.
 *
 * @returns [copiedValue, copy]
 */
export function useCopyToClipboard(): [string | null, (text: string) => Promise<boolean>] {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const copy = useCallback(async (text: string) => {
    if (!navigator?.clipboard) {
      console.warn("Clipboard not supported");
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopiedValue(text);
      return true;
    } catch (error) {
      console.warn("Copy failed", error);
      setCopiedValue(null);
      return false;
    }
  }, []);

  return [copiedValue, copy];
}
