"use client";

import { Provider } from "react-redux";
import { store } from "./index";

/**
 * A client component that provides the Redux store to its children.
 * Next.js App Router requires the Redux Provider to be in a client component.
 */
export default function StoreProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Provider store={store}>{children}</Provider>;
}
