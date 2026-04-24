"use client";

import { useSettings } from "./settings-hook";
import { SettingsUI } from "./settings-ui";

export default function Settings() {
  const logic = useSettings();
  return <SettingsUI {...logic} />;
}
