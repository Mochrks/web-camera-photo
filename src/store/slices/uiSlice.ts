import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { UIState } from "@/types/store/ui";

const initialState: UIState = {
  theme: "light",
  sidebarOpen: true,
  globalLoading: false,
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.globalLoading = action.payload;
    },
  },
});

export const { toggleTheme, setSidebarOpen, setGlobalLoading } = uiSlice.actions;

export default uiSlice.reducer;
