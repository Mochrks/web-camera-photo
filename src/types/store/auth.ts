export interface User {
  id: string | number;
  name: string;
  email: string;
  role: string;
  isActive?: boolean;
  createdDate?: string;
  lastLoginAt?: string | null;
  avatar_url?: string | null;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
