"use client";

// Triggering re-scan for file rename
import { useUser } from "./user-hook";
import { UserUI } from "./user-ui";

/**
 * User Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
export default function UserComponent() {
  const logic = useUser();
  return <UserUI {...logic} />;
}
