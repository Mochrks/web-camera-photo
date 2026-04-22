import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getCookie, removeCookie } from "@/helpers/cookie";

import { AuthState, User } from "@/types/store/auth";

const getUserFromStorage = (): User | null => {
  if (typeof window === "undefined") return null;
  const storedUser = localStorage.getItem("user");
  if (!storedUser) return null;
  try {
    return JSON.parse(storedUser);
  } catch (error) {
    return null;
  }
};

const initialState: AuthState = {
  user: getUserFromStorage(),
  token: typeof window !== "undefined" ? (getCookie("token") ?? null) : null,
  isAuthenticated: typeof window !== "undefined" ? !!getCookie("token") : false,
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
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      removeCookie("token");
      removeCookie("userId");
      if (typeof window !== "undefined") {
        localStorage.removeItem("user");
      }
    },
  },
});

export const { setLoading, setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
