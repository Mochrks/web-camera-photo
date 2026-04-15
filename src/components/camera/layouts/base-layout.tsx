"use client";

import React, { useEffect, useRef } from "react";

import { BaseLayoutProps, LayoutProps } from "@/types/components/camera";

export const BaseLayout: React.FC<BaseLayoutProps> = ({
  images,
  onSave,
  backgroundColor = "#000",
  width,
  height,
  draw,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current && images.length > 0) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = width;
      canvas.height = height;

      const render = async () => {
        await draw(ctx, canvas);
        onSave(canvas.toDataURL("image/jpeg", 0.95));
      };
      render();
    }
  }, [images, onSave, backgroundColor, width, height, draw]);

  return (
    <canvas
      ref={canvasRef}
      className="max-w-full h-auto rounded-xl shadow-2xl mx-auto"
      style={{ maxHeight: "70vh", objectFit: "contain" }}
    />
  );
};
