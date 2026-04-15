/**
 * Types for Global Utility Hooks
 */

export interface WindowSize {
  width: number | undefined;
  height: number | undefined;
}

export interface ScrollPosition {
  x: number;
  y: number;
}

export type AsyncStatus = "idle" | "pending" | "success" | "error";

export interface AsyncState<T, E = string> {
  status: AsyncStatus;
  data: T | null;
  error: E | null;
}
