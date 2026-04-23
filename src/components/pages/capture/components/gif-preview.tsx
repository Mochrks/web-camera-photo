"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface GifPreviewProps {
  images: string[];
  interval?: number;
}

export const GifPreview = ({ images, interval = 500 }: GifPreviewProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images, interval]);

  if (images.length === 0) return null;

  return (
    <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl">
      <Image
        src={images[currentIndex]}
        alt={`Capture ${currentIndex + 1}`}
        fill
        unoptimized
        className="object-cover"
      />
      <div className="absolute top-4 left-4 bg-indigo-600/80 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase">
        GIF PREVIEW
      </div>
    </div>
  );
};
