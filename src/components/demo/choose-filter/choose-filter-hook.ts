import React from "react";
import { FilterData, Artwork } from "@/types/components/choose-filter";

const DEFAULT_IMAGE =
  "https://photoshopdesire.com/wp-content/uploads/2018/10/Before-How-to-Get-Dark-and-Moody-Tones-Color-Effect-in-Photoshop.jpg";

export const useChooseFilter = () => {
  const [works, setWorks] = React.useState<Artwork[]>([]);

  React.useEffect(() => {
    const storedFilters = localStorage.getItem("filters");
    if (storedFilters) {
      try {
        const parsedFilters: FilterData[] = JSON.parse(storedFilters);
        const artworkFilters: Artwork[] = parsedFilters.map((filter) => ({
          id: filter.id,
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

  const handleFilterClick = (id: number) => {
    const storedFilters = localStorage.getItem("filters");
    if (storedFilters) {
      try {
        const parsedFilters: FilterData[] = JSON.parse(storedFilters);
        const selectedFilter = parsedFilters.find((filter) => filter.id === id);
        if (selectedFilter) {
          localStorage.setItem("selectedFilter", JSON.stringify(selectedFilter));
        }
      } catch (error) {
        console.error("Error setting selected filter", error);
      }
    }
  };

  return {
    works,
    handleFilterClick,
  };
};
