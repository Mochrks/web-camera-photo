"use client";

import React from "react";
import { useCameraView } from "./camera-view-hook";
import { CameraViewUI } from "./camera-view-ui";
import { CameraViewProps, defaultErrorMessages } from "@/types/components/camera";

export const CameraView = React.forwardRef<unknown, CameraViewProps>(
  ({ errorMessages = defaultErrorMessages, ...props }, ref) => {
    const logic = useCameraView(props, ref);
    return <CameraViewUI {...logic} errorMessages={errorMessages} />;
  }
);

CameraView.displayName = "CameraView";
