"use client";

import { useFrame } from "./frame-hook";
import { FrameUI } from "./frame-ui";

/**
 * Frame Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function FrameComponent() {
  const logic = useFrame();
  return <FrameUI {...logic} />;
}
