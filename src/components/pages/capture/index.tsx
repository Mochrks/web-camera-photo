"use client";

import { useCapture } from "./capture-hook";
import { CaptureUI } from "./capture-ui";

/**
 * PhotoBooth Page Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function PhotoBooth() {
  const logic = useCapture();
  return <CaptureUI {...logic} />;
}
