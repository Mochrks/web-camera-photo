"use client";

import { useLoginPage } from "./login-hook";
import { LoginUI } from "./login-ui";

/**
 * Login Page Component
 * Separates Logic (Hook) and UI (Presentation).
 */
export default function LoginPageContent() {
  const logic = useLoginPage();
  return <LoginUI {...logic} />;
}
