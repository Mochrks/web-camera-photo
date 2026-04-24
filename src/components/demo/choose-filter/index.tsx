"use client";

import { useChooseFilter } from "./choose-filter-hook";
import { ChooseFilterUI } from "./choose-filter-ui";

export const ChooseFilter = () => {
  const logic = useChooseFilter();
  return <ChooseFilterUI {...logic} />;
};
