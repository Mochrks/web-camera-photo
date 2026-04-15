"use client";

import { useCMS } from "./cms-hook";
import { CMSUI } from "./cms-ui";

/**
 * CMS Page Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function CMS() {
  const logic = useCMS();
  return <CMSUI {...logic} />;
}
