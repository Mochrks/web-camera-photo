"use client";

import { useChooseFilterCTA } from "./choose-filter-cta-hook";
import { ChooseFilterCTAUI } from "./choose-filter-cta-ui";

export const ChooseFilterCTA = () => {
  const logic = useChooseFilterCTA();
  return <ChooseFilterCTAUI {...logic} />;
};
