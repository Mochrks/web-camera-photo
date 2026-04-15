"use client";

import { useHome } from "./home-hook";
import { HomeUI } from "./home-ui";

/**
 * Home Page Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function Home() {
  const logic = useHome();
  return <HomeUI {...logic} />;
}
