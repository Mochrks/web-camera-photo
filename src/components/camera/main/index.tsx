"use client";

import { useCameraLogic } from "./camera-hook";
import { CameraUI } from "./camera-ui";
import { CameraProps } from "@/types/components/camera";

/**
 * Camera Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
const Camera = (props: CameraProps) => {
  const logic = useCameraLogic(props);
  return <CameraUI {...props} {...logic} />;
};

export default Camera;
