"use client";

import React, { useEffect, useRef } from "react";

import { BaseLayoutProps } from "@/types/components/camera";

export const BaseLayout: React.FC<BaseLayoutProps> = ({
  images,
  onSave,
  backgroundColor = "#000",
  width,
  height,
  draw,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prevImagesRef = useRef<string[] | null>(null);

  useEffect(() => {
    const hasImagesChanged = images !== prevImagesRef.current;

    if (canvasRef.current && images.length > 0 && hasImagesChanged) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = width;
      canvas.height = height;

      const render = async () => {
        try {
          await draw(ctx, canvas);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
          onSave(dataUrl);
          prevImagesRef.current = images;
        } catch (error) {
          console.error("Error generating layout:", error);
        }
      };

      render();
    }
  }, [images, onSave, width, height, draw]);

  return (
    <canvas
      ref={canvasRef}
      className="max-w-full h-auto rounded-xl shadow-2xl mx-auto"
      style={{ maxHeight: "70vh", objectFit: "contain" }}
    />
  );
};
