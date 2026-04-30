"use client";

import React from "react";
import { Image as ImageIcon, Folder } from "lucide-react";

export const GallerySkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
    {Array.from({ length: 8 }).map((_, i) => (
      <div
        key={`skeleton-${i}`}
        className="h-64 bg-neutral-100 dark:bg-neutral-800 rounded-[2.5rem] animate-pulse flex flex-col p-6 gap-6"
      >
        <div className="w-14 h-14 bg-neutral-200 dark:bg-neutral-700 rounded-2xl" />
        <div className="space-y-3">
          <div className="h-6 w-3/4 bg-neutral-200 dark:bg-neutral-700 rounded-lg" />
          <div className="h-3 w-1/2 bg-neutral-200 dark:bg-neutral-700 rounded-lg" />
        </div>
        <div className="mt-auto h-1 w-full bg-neutral-200 dark:bg-neutral-700 rounded-full" />
      </div>
    ))}
  </div>
);

export const GalleryDetailSkeleton = () => (
  <div className="space-y-10 animate-pulse">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-neutral-200 dark:bg-neutral-800 rounded-xl" />
      <div className="space-y-2">
        <div className="h-8 w-48 bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
        <div className="h-3 w-32 bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
      </div>
    </div>

    <div className="space-y-12">
      {[1, 2].map((group) => (
        <div key={group} className="space-y-6">
          <div className="h-6 w-64 bg-neutral-200 dark:bg-neutral-800 rounded-lg border-l-4 border-neutral-300" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-neutral-200 dark:bg-neutral-800 rounded-3xl"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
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
