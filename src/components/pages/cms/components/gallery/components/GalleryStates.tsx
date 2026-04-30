"use client";

import React from "react";
import { Image as ImageIcon } from "lucide-react";

export const GallerySkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
    {Array.from({ length: 8 }).map((_, i) => (
      <div
        key={`skeleton-${i}`}
        className="h-48 bg-neutral-100 dark:bg-neutral-800 rounded-[2.5rem] animate-pulse"
      />
    ))}
  </div>
);

export const GalleryEmpty = () => (
  <div className="py-20 flex flex-col items-center justify-center text-center">
    <div className="w-24 h-24 bg-neutral-50 dark:bg-neutral-800 rounded-full flex items-center justify-center mb-6">
      <ImageIcon className="w-12 h-12 text-neutral-300 dark:text-neutral-600" />
    </div>
    <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 uppercase tracking-tight">
      No Folders Found
    </h3>
    <p className="text-neutral-400 max-w-[300px]">
      We couldn&apos;t find any customer photo sessions matching your search.
    </p>
  </div>
);
