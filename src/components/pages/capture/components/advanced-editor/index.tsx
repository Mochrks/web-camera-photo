"use client";

import { useAdvancedEditor } from "./advanced-editor-hook";
import { AdvancedEditorUI } from "./advanced-editor-ui";
import { AdvancedEditorProps } from "@/types/components/advanced-editor";

/**
 * AdvancedEditor Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 * Locally used in Capture Page.
 */
export const AdvancedEditor = (props: AdvancedEditorProps) => {
  const logic = useAdvancedEditor(props);
  return <AdvancedEditorUI {...props} {...logic} />;
};
