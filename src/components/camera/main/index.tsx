"use client";

import { useCameraLogic } from "./camera-hook";
import { CameraUI } from "./camera-ui";
import { CameraProps } from "@/types/components/camera";

const Camera = (props: CameraProps) => {
  const logic = useCameraLogic(props);
  return <CameraUI {...props} {...logic} />;
};

export default Camera;
