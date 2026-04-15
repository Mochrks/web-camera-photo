/**
 * Alert System Types
 */

export type AlertType = "success" | "error" | "info" | "warning";

export interface AlertState {
  isOpen: boolean;
  type: AlertType;
  title?: string;
  message: string;
}

export interface AlertContextType {
  showAlert: (config: Omit<AlertState, "isOpen">) => void;
  hideAlert: () => void;
}
