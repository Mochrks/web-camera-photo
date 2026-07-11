"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Loader2,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Camera,
  LayoutTemplate,
  Activity,
  Wifi,
  Image as ImageIcon,
} from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { LoginFormValues } from "./login-schema";
import { APP_FULL_VERSION, APP_AUTHOR, APP_NAME } from "@/utils/version";
import Image from "next/image";
import Link from "next/link";

interface LoginUIProps {
  readonly loginForm: UseFormReturn<LoginFormValues>;
  readonly onSubmitLogin: (values: LoginFormValues) => void;
  readonly isLoading: boolean;
}

export const LoginUI = ({ loginForm, onSubmitLogin, isLoading }: Readonly<LoginUIProps>) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen w-full flex bg-background text-foreground selection:bg-primary/30">
      {/* Left Column: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative z-10 bg-background/80 backdrop-blur-3xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[420px] mx-auto"
        >
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-4xl font-black tracking-tight mb-2">{APP_NAME}</h1>
            <p className="text-muted-foreground font-medium">
              Welcome back! Please enter your details to access the Admin Control Center.
            </p>
          </div>

          <Form {...loginForm}>
            <form onSubmit={loginForm.handleSubmit(onSubmitLogin)} className="space-y-6">
              <FormField
                control={loginForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-foreground text-sm font-bold">Email</FormLabel>
                    <FormControl>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                          placeholder="Enter your email"
                          className="h-14 pl-12 bg-background border-2 border-border text-foreground placeholder:text-muted-foreground rounded-2xl focus-visible:ring-0 focus-visible:border-primary transition-all font-medium"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />
              <FormField
                control={loginForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-foreground text-sm font-bold">Password</FormLabel>
                    <FormControl>
                      <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          className="h-14 pl-12 pr-12 bg-background border-2 border-border text-foreground placeholder:text-muted-foreground rounded-2xl focus-visible:ring-0 focus-visible:border-primary transition-all font-medium"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors outline-none"
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage className="text-destructive text-xs" />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                disabled={isLoading || !loginForm.formState.isValid}
                className="w-full h-14 text-md font-black bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl active:scale-[0.98] hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 mt-4"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Logging in...</span>
                  </div>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </Form>

          {/* Footer */}
          <div className="mt-12 flex flex-col items-center justify-center text-center gap-2">
            <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
              Product of{" "}
              <Link
                href="https://github.com/mochrks"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary transition-colors hover:underline"
              >
                {APP_AUTHOR}
              </Link>
            </p>
            <div className="inline-flex w-fit px-2 py-1 rounded-md bg-muted border border-border">
              <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">
                {APP_FULL_VERSION}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Column: Abstract Graphic Composition */}
      <div className="hidden lg:flex w-1/2 bg-neutral-100 dark:bg-black relative items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://plus.unsplash.com/premium_photo-1732818659880-0ffba5f0a795?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Group of friends having fun"
            fill
            unoptimized
            className="object-cover opacity-60 dark:opacity-30 blur-[2px]"
          />
          <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />
        </div>

        <div className="relative w-full max-w-[700px] aspect-square flex items-center justify-center z-10">
          {/* Background concentric circles */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute w-[70%] h-[70%] rounded-full border border-primary/30 shadow-[0_0_60px_rgba(var(--primary),0.1)]"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="absolute w-[95%] h-[95%] rounded-full border border-primary/20"
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute w-[120%] h-[120%] rounded-full border border-primary/10"
          />

          {/* Widget 1: Studio Mode */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: [0, -15, 0], opacity: 1 }}
            transition={{
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.8, delay: 0.6 },
            }}
            className="absolute top-10 right-10 bg-background/80 backdrop-blur-xl border border-border p-5 rounded-3xl flex flex-col items-center gap-3 w-44 rotate-[8deg] shadow-2xl z-20"
          >
            <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center relative">
              <Camera className="w-7 h-7 text-primary" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full animate-pulse" />
            </div>
            <div className="text-center">
              <div className="text-xs font-black uppercase tracking-wider">Studio Mode</div>
              <div className="text-[10px] text-muted-foreground font-medium mt-1">Camera Ready</div>
            </div>
          </motion.div>

          {/* Widget 2: Templates */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: [0, 15, 0], opacity: 1 }}
            transition={{
              y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 },
              opacity: { duration: 0.8, delay: 0.8 },
            }}
            className="absolute bottom-20 left-4 bg-background/80 backdrop-blur-xl border border-border p-4 rounded-3xl flex items-center gap-4 w-52 -rotate-[5deg] shadow-2xl z-20"
          >
            <div className="w-12 h-12 rounded-2xl bg-secondary/80 flex items-center justify-center">
              <LayoutTemplate className="w-6 h-6 text-foreground" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider">Templates</div>
              <div className="text-[10px] text-muted-foreground font-medium mt-0.5">
                32 Active Layouts
              </div>
            </div>
          </motion.div>

          {/* Widget 3: Stats */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ y: [0, -10, 0], opacity: 1 }}
            transition={{
              y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
              opacity: { duration: 0.8, delay: 1 },
            }}
            className="absolute bottom-1/3 -right-4 bg-background/80 backdrop-blur-xl border border-border p-4 rounded-3xl flex items-center gap-4 w-48 shadow-2xl z-20"
          >
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <div className="text-xs font-black uppercase tracking-wider">Sessions</div>
              <div className="text-sm font-bold text-primary mt-0.5">+124 Today</div>
            </div>
          </motion.div>

          {/* Widget 4: Network */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ y: [0, 10, 0], opacity: 1 }}
            transition={{
              y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
              opacity: { duration: 0.8, delay: 1.2 },
            }}
            className="absolute top-1/4 left-10 bg-background/80 backdrop-blur-xl border border-border p-3 rounded-2xl flex items-center gap-3 w-fit rotate-[3deg] shadow-2xl z-20"
          >
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
              <Wifi className="w-4 h-4 text-green-500" />
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider pr-2">Online</div>
          </motion.div>

          {/* Central Image Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative w-80 aspect-[3/4] bg-background/50 backdrop-blur-sm border border-border/50 rounded-[2.5rem] overflow-hidden shadow-2xl z-10 p-3"
          >
            <div className="relative w-full h-full rounded-[1.8rem] overflow-hidden border border-border/50 bg-muted">
              <Image
                src="https://images.unsplash.com/photo-1701433507837-563082c84e7e?q=80&w=668&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Photobooth Camera"
                fill
                unoptimized
                className="object-cover"
              />
              {/* Internal subtle reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};
