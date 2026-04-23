"use client";

import { useFrame } from "./frame-hook";
import { FrameUI } from "./frame-ui";

/**
 * Photo Frames Management Component
 * Logic and UI are separated into dedicated hook and presentation files.
 */
export default function FrameComponent() {
  const logic = useFrame();
  return <FrameUI {...logic} />;
}
