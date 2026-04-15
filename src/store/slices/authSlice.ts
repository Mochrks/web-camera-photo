import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getCookie, removeCookie } from "@/helpers/cookie";

import { AuthState, User } from "@/types/store/auth";

const initialState: AuthState = {
  user: null,
  token: typeof window !== "undefined" ? (getCookie("token") ?? null) : null,
  isAuthenticated: false,
  isLoading: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setCredentials: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      removeCookie("token");
      removeCookie("userId");
    },
  },
});

export const { setLoading, setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
