"use client";

import React from "react";
import { CameraContext } from "./camera-context";
import { useCameraProviderLogic } from "./camera-provider-hook";

interface CameraProviderProps {
  children: React.ReactNode;
}

/**
 * CameraProvider Component
 * Refactored to separate Logic (Hook) and Context (State).
 */
export const CameraProvider = ({ children }: CameraProviderProps) => {
  const logic = useCameraProviderLogic();

  return <CameraContext.Provider value={logic}>{children}</CameraContext.Provider>;
};

export { useCamera } from "./camera-context";
