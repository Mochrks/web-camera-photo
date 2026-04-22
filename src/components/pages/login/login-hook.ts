"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "@/hooks/use-query/use-auth";
import { loginSchema, LoginFormValues } from "./login-schema";

export const useLoginPage = () => {
  const { mutate: login, isPending: isLoginPending } = useLogin();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  function onSubmitLogin(values: LoginFormValues) {
    login(values);
  }

  return {
    loginForm,
    onSubmitLogin,
    isLoading: isLoginPending,
  };
};
