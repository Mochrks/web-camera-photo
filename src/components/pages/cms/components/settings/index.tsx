"use client";

import { useSettings } from "./settings-hook";
import { SettingsUI } from "./settings-ui";

export default function Settings() {
  const { user, form, handleProfileUpdate, isUpdatingProfile } = useSettings();

  return (
    <SettingsUI
      user={user}
      form={form}
      handleProfileUpdate={handleProfileUpdate}
      isUpdatingProfile={isUpdatingProfile}
    />
  );
}
