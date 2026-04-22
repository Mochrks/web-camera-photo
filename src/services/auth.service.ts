import { API } from "@/helpers/api";
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ChangePasswordRequest,
  GenericResponse,
  User,
} from "@/types/services/auth";

/**
 * Authentication & User Service
 */
export const authService = {
  login: async (payload: LoginRequest): Promise<LoginResponse> => {
    const response = await API("auth.login", {
      data: payload,
    });
    return response.data;
  },

  register: async (payload: RegisterRequest): Promise<User> => {
    const response = await API("auth.register", {
      data: payload,
    });
    return response.data?.data || response.data;
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await API("auth.me");
    return response.data?.data || response.data;
  },

  changePassword: async (payload: ChangePasswordRequest): Promise<GenericResponse> => {
    const response = await API("auth.changePassword", {
      data: payload,
    });
    return response.data;
  },

  logout: async (): Promise<any> => {
    const response = await API("auth.logout");
    return response.data;
  },

  updateProfile: async (payload: any): Promise<GenericResponse> => {
    const response = await API("auth.updateProfile", {
      data: payload,
    });
    return response.data;
  },

  // Admin Management
  listUsers: async (payload: {
    search: string;
    pagination: { page: number; limit: number };
  }): Promise<{ data: User[]; total: number; pages: number }> => {
    const response = await API("users.list", {
      data: payload,
    });
    return response.data;
  },

  activateAdmin: async (id: number): Promise<GenericResponse> => {
    const response = await API("users.activate", {
      query: { id },
    });
    return response.data;
  },

  deactivateAdmin: async (id: number): Promise<GenericResponse> => {
    const response = await API("users.deactivate", {
      query: { id },
    });
    return response.data;
  },

  updateUser: async (payload: any): Promise<GenericResponse> => {
    const response = await API("auth.register", {
      data: payload,
    });
    return response.data;
  },
};
