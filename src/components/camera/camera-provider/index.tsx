"use client";

import React from "react";
import { CameraContext } from "./camera-context";
import { useCameraProviderLogic } from "./camera-provider-hook";

interface CameraProviderProps {
  readonly children: React.ReactNode;
}

export const CameraProvider = ({ children }: CameraProviderProps) => {
  const logic = useCameraProviderLogic();

  return <CameraContext.Provider value={logic}>{children}</CameraContext.Provider>;
};

export { useCamera } from "./camera-context";
