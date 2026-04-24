"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { APP_FULL_VERSION } from "@/utils/version";
import { getInitials } from "@/helpers/user";
import { User } from "@/types/store/auth";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { UseFormReturn } from "react-hook-form";
import { SettingsFormValues } from "./settings-schema";

interface SettingsUIProps {
  user: User | null;
  form: UseFormReturn<SettingsFormValues>;
  handleProfileUpdate: (values: SettingsFormValues) => void;
  isUpdatingProfile: boolean;
  fullNameId: string;
  emailId: string;
  currentPasswordId: string;
  newPasswordId: string;
  confirmPasswordId: string;
  showCurrentPassword: boolean;
  setShowCurrentPassword: (show: boolean) => void;
  showNewPassword: boolean;
  setShowNewPassword: (show: boolean) => void;
  showConfirmPassword: boolean;
  setShowConfirmPassword: (show: boolean) => void;
  displayName: string;
  displayRole: string;
}

export const SettingsUI = ({
  user,
  form,
  handleProfileUpdate,
  isUpdatingProfile,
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
}: SettingsUIProps) => {
  return (
    <div className="p-4 sm:p-2">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleProfileUpdate)}
          className="grid gap-8 lg:grid-cols-3"
        >
          {/* Left: Profile Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <h4 className="text-lg font-bold flex items-center gap-2">
                <div className="w-1.5 h-5 bg-indigo-600 rounded-full" />
                Account Information
              </h4>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                        Full Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          id={fullNameId}
                          className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          id={emailId}
                          className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-bold flex items-center gap-2">
                <div className="w-1.5 h-5 bg-rose-500 rounded-full" />
                Security & Password
              </h4>
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="currentPassword"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                        Current Password
                      </FormLabel>
                      <div className="relative">
                        <FormControl>
                          <Input
                            id={currentPasswordId}
                            type={showCurrentPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl pr-12"
                            {...field}
                          />
                        </FormControl>
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-indigo-600 transition-colors"
                        >
                          {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                      <FormMessage className="text-[10px]" />
                    </FormItem>
                  )}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="newPassword"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                          New Password
                        </FormLabel>
                        <div className="relative">
                          <FormControl>
                            <Input
                              id={newPasswordId}
                              type={showNewPassword ? "text" : "password"}
                              placeholder="Min 8 characters"
                              className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl pr-12"
                              {...field}
                            />
                          </FormControl>
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-indigo-600 transition-colors"
                          >
                            {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                        <FormMessage className="text-[10px]" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                          Confirm New Password
                        </FormLabel>
                        <div className="relative">
                          <FormControl>
                            <Input
                              id={confirmPasswordId}
                              type={showConfirmPassword ? "text" : "password"}
                              placeholder="Repeat password"
                              className="h-12 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl pr-12"
                              {...field}
                            />
                          </FormControl>
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-indigo-600 transition-colors"
                          >
                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                        <FormMessage className="text-[10px]" />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                disabled={isUpdatingProfile || !form.formState.isValid}
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-12 px-8 font-bold  disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isUpdatingProfile ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Updating Profile...
                  </>
                ) : (
                  "Save Profile Changes"
                )}
              </Button>
            </div>
          </div>

          {/* Right: Studio Settings */}
          <div className="space-y-8">
            <div className="p-6 bg-neutral-50 dark:bg-neutral-800/50 rounded-3xl border border-neutral-100 dark:border-neutral-800">
              <h4 className="text-sm font-bold mb-4 uppercase tracking-widest text-neutral-400">
                Profile Initial
              </h4>
              <div className="flex flex-col items-center gap-4">
                <Avatar className="h-24 w-24 border-4 border-white dark:border-neutral-900 shadow-xl">
                  <AvatarImage
                    src={user?.avatar_url ?? ""}
                    alt={user?.name ?? "User"}
                    className="object-cover"
                  />
                  <AvatarFallback className="text-2xl font-bold bg-indigo-600 text-white">
                    {getInitials(user)}
                  </AvatarFallback>
                </Avatar>
                <p className="text-[10px] text-center text-neutral-400 font-bold uppercase tracking-widest">
                  {displayName} - {displayRole}
                </p>
              </div>
            </div>

            <div className="p-6 bg-indigo-50 dark:bg-indigo-950/30 rounded-3xl border border-indigo-100 dark:border-indigo-900/50">
              <h4 className="text-sm font-bold mb-2 text-indigo-900 dark:text-indigo-200">
                System Information
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-indigo-600/60 font-medium">Environment</span>
                  <span className="font-bold text-indigo-900 dark:text-indigo-300 uppercase">
                    Production
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-indigo-600/60 font-medium">Version</span>
                  <span className="font-bold text-indigo-900 dark:text-indigo-300">
                    {APP_FULL_VERSION}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-indigo-600/60 font-medium">Registered Account</span>
                  <span className="font-bold text-indigo-900 dark:text-indigo-300">
                    {user?.createdDate ? new Date(user.createdDate).toLocaleDateString() : "-"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
};
