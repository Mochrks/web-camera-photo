import { API } from "@/helpers/api";
import { LoginRequest, LoginResponse } from "@/types/services/auth";

/**
 * Authentication Service
 */
export const authService = {
  login: async (payload: LoginRequest): Promise<LoginResponse> => {
    const response = await API("auth.login", {
      data: payload,
    });
    return response.data;
  },

  logout: async (): Promise<any> => {
    const response = await API("auth.logout");
    return response.data;
  },
};
