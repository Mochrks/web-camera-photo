"use client";

import { useFilterTone } from "./filter-tone-hook";
import { FilterToneUI } from "./filter-tone-ui";

export function FilterTone() {
  const logic = useFilterTone();
  return <FilterToneUI {...logic} />;
}
