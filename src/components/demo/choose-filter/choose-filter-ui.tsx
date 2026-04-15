"use client";

import React from "react";
import Image from "next/image";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Artwork } from "@/types/components/choose-filter";

interface ChooseFilterUIProps {
  works: Artwork[];
  handleFilterClick: (id: number) => void;
}

export const ChooseFilterUI = ({ works, handleFilterClick }: ChooseFilterUIProps) => {
  return (
    <div>
      <div className="flex flex-col w-full z-50">
        <h5 className="text-center text-black text-md font-bold">Filters</h5>
        <ScrollArea className="w-full h-40 md:h-[300px] whitespace-nowrap mt-1">
          <div className="flex flex-col w-max bg-gray-600">
            {works.map((artwork) => (
              <figure
                key={artwork.id}
                className="shrink-0 w-20 flex flex-col items-center py-2"
                onClick={() => handleFilterClick(artwork.id)}
              >
                <div className="overflow-hidden rounded-md flex justify-center cursor-pointer p-1 border-0 hover:bg-white">
                  <Image
                    src={artwork.images}
                    alt={`Photo by ${artwork.nameFilter}`}
                    className="aspect-[3/4] h-fit w-fit object-cover rounded-md"
                    width={40}
                    height={50}
                    sizes="(min-width: 768px) 36px, 40px"
                  />
                </div>
                <figcaption className="pt-2 text-[8px] md:text-xs text-white text-center whitespace-normal break-words w-full">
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
};
