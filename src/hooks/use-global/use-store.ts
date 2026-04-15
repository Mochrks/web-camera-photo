import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "@/store";

/**
 * Custom hooks for interacting with the Redux store with full TypeScript support.
 *
 * useAppDispatch: Use this instead of the standard useDispatch.
 * useAppSelector: Use this instead of the standard useSelector.
 */
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
