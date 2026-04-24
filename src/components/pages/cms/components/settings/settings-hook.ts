"use client";

import { useEffect, useCallback, useId, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authService } from "@/services/auth.service";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { getDisplayName, getDisplayRole } from "@/helpers/user";
import { settingsSchema, SettingsFormValues } from "./settings-schema";

export const useSettings = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  // Sync profile form with user data
  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name || "",
        email: user.email || "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    }
  }, [user, form]);

  const updateProfileMutation = useMutation({
    mutationFn: (data: any) => authService.updateProfile(data),
    onSuccess: (data) => {
      toast.success(data.message || "Profile updated successfully");
      form.setValue("currentPassword", "");
      form.setValue("newPassword", "");
      form.setValue("confirmPassword", "");
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error(error?.response?.data?.message || "Failed to update profile");
    },
  });

  const handleProfileUpdate = useCallback(
    (values: SettingsFormValues) => {
      const payload: any = {
        name: values.name,
        email: values.email,
      };

      if (values.currentPassword && values.newPassword) {
        payload.currentPassword = values.currentPassword;
        payload.newPassword = values.newPassword;
      }

      updateProfileMutation.mutate(payload);
    },
    [updateProfileMutation]
  );

  const fullNameId = useId();
  const emailId = useId();
  const currentPasswordId = useId();
  const newPasswordId = useId();
  const confirmPasswordId = useId();

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const displayName = getDisplayName(user);
  const displayRole = getDisplayRole(user);

  return {
    user,
    form,
    handleProfileUpdate,
    isUpdatingProfile: updateProfileMutation.isPending,
    fullNameId,
    emailId,
    currentPasswordId,
    newPasswordId,
    confirmPasswordId,
    showCurrentPassword,
    setShowCurrentPassword,
    showNewPassword,
    setShowNewPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    displayName,
    displayRole,
  };
};
