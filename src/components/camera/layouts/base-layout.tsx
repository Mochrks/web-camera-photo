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
  const lastImagesRef = useRef<string>("");

  useEffect(() => {
    const imagesKey = JSON.stringify(images);
    if (canvasRef.current && images.length > 0 && lastImagesRef.current !== imagesKey) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = width;
      canvas.height = height;

      const render = async () => {
        await draw(ctx, canvas);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
        onSave(dataUrl);
        lastImagesRef.current = imagesKey;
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
