export interface LoginRequest {
  email: string;
  password?: string;
}

export interface RegisterRequest {
  email: string;
  name: string;
  password?: string;
  role: "SUPER_ADMIN" | "ADMIN";
}

export interface ChangePasswordRequest {
  currentPassword?: string;
  newPassword?: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  role: "SUPER_ADMIN" | "ADMIN";
  isActive: boolean;
  createdDate: string;
  lastLoginAt: string | null;
  avatar_url?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export interface GenericResponse {
  success: boolean;
  message: string;
}

export interface UserListResponse {
  success: boolean;
  data: User[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
