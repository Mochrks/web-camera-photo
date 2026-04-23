"use client";

import * as React from "react";
import Image from "next/image";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Blend } from "lucide-react";
import { cn } from "@/lib/utils";
import { Artwork } from "@/types/components/filter-tone";

interface FilterToneUIProps {
  isOpen: boolean;
  readonly setIsOpen: (open: boolean) => void;
  readonly works: Artwork[];
  readonly filterRef: React.RefObject<HTMLDivElement>;
}

export function FilterToneUI({ isOpen, setIsOpen, works, filterRef }: Readonly<FilterToneUIProps>) {
  return (
    <div className="relative" ref={filterRef}>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gray-800 text-white hover:bg-gray-700 hover:text-white z-50"
        aria-label="Toggle filter tone"
      >
        <Blend className="h-4 w-4" />
      </Button>
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-in-out",
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        )}
      >
        <ScrollArea className="w-full h-28 md:h-[120px] whitespace-nowrap p-2 bg-gray-600 bg-opacity-90 backdrop-blur-sm">
          <div className="flex w-max space-x-4 p-4">
            {works.map((artwork) => (
              <figure key={artwork.nameFilter} className="shrink-0 w-20 flex flex-col items-center">
                <div className="overflow-hidden rounded-md flex justify-center">
                  <Image
                    src={artwork.images}
                    alt={`Photo by ${artwork.nameFilter}`}
                    className="aspect-[3/4] h-fit w-fit object-cover rounded-md"
                    width={40}
                    height={50}
                    sizes="(min-width: 768px) 36px, 40px"
                  />
                </div>
                <figcaption
                  className="pt-2 text-[8px] md:text-xs text-white text-center 
                                whitespace-normal break-words w-full"
                >
                  {artwork.nameFilter}
                </figcaption>
              </figure>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </div>
  );
}
