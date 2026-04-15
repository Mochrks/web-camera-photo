import { useState, useEffect, useRef } from "react";
import { FilterData, Artwork } from "@/types/components/filter-tone";

const DEFAULT_IMAGE =
  "https://photoshopdesire.com/wp-content/uploads/2018/10/Before-How-to-Get-Dark-and-Moody-Tones-Color-Effect-in-Photoshop.jpg";

export const useFilterTone = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [works, setWorks] = useState<Artwork[]>([]);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedFilters = localStorage.getItem("filters");
    if (storedFilters) {
      try {
        const parsedFilters: FilterData[] = JSON.parse(storedFilters);
        const artworkFilters: Artwork[] = parsedFilters.map((filter) => ({
          nameFilter: filter.name,
          images: DEFAULT_IMAGE,
        }));
        setWorks(artworkFilters);
      } catch (error) {
        console.error("Error parsing filters from localStorage", error);
        setWorks([]);
      }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return {
    isOpen,
    setIsOpen,
    works,
    filterRef,
  };
};
