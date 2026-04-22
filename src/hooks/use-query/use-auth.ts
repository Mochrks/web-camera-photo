import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";
import { LoginRequest, LoginResponse } from "@/types/services/auth";
import { setCookie } from "@/helpers/cookie";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setCredentials, logout as logoutAction } from "@/store/slices/authSlice";
import { AxiosError } from "axios";

/**
 * Hook for authentication operations
 */
export const useLogin = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: (payload: LoginRequest) => authService.login(payload),
    onSuccess: (response: LoginResponse) => {
      // The user provided structure: { success: true, message: "...", data: { token: "...", user: { ... } } }
      const { token, user } = response?.data;

      // Store in Redux
      dispatch(setCredentials({ token, user }));

      // Store in cookies for middleware
      setCookie("token", token);
      if (user.id) {
        setCookie("userId", user.id.toString());
      }

      toast.success("Login successful! Welcome back.");

      // Redirect to CMS dashboard
      router.push("/cms");
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const serverMessage = error?.response?.data?.message;
      const axiosMessage = error?.message;

      toast.error(serverMessage || axiosMessage || "Login failed. Please check your credentials.");
    },
  });
};

export const useLogout = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      dispatch(logoutAction());
      localStorage.clear();
      toast.success("Logged out successfully.");
      router.push("/login");
    },
    onSettled: () => {
      // Always cleanup even if request fails
      dispatch(logoutAction());
      router.push("/login");
    },
  });
};
