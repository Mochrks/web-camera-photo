"use client";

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
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Lock, Mail } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { LoginFormValues } from "./login-schema";
import { APP_FULL_VERSION, APP_AUTHOR, APP_NAME } from "@/utils/version";

interface LoginUIProps {
  readonly loginForm: UseFormReturn<LoginFormValues>;
  readonly onSubmitLogin: (values: LoginFormValues) => void;
  readonly isLoading: boolean;
}

export const LoginUI = ({ loginForm, onSubmitLogin, isLoading }: Readonly<LoginUIProps>) => {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-slate-950 px-4">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[480px]"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-indigo-500 to-purple-600 shadow-2xl shadow-indigo-500/40 mb-4"
          >
            <Lock className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">{APP_NAME}</h1>
          <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <span className="text-[10px] uppercase tracking-[0.2em] text-indigo-300 font-bold">
              Admin Control Center
            </span>
          </div>
        </div>

        <Card className="border-white/10 bg-white/[0.02] backdrop-blur-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] rounded-[2.5rem] overflow-hidden border-t-white/20">
          <CardContent className="p-8 sm:p-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onSubmitLogin)} className="space-y-5">
                  <FormField
                    control={loginForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <FormLabel className="text-zinc-400 text-xs font-bold uppercase tracking-wider ml-1">
                          Email Address
                        </FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" />
                            <Input
                              placeholder="admin@studio.com"
                              className="h-12 pl-12 bg-white/[0.05] border-white/10 text-white placeholder:text-zinc-600 rounded-2xl focus-visible:ring-indigo-500/50"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-rose-400 text-xs" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <FormLabel className="text-zinc-400 text-xs font-bold uppercase tracking-wider ml-1">
                          Password
                        </FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" />
                            <Input
                              type="password"
                              placeholder="••••••••"
                              className="h-12 pl-12 bg-white/[0.05] border-white/10 text-white placeholder:text-zinc-600 rounded-2xl focus-visible:ring-indigo-500/50"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-rose-400 text-xs" />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    disabled={isLoading || !loginForm.formState.isValid}
                    className="w-full h-12 text-md font-bold bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Logging in...</span>
                      </div>
                    ) : (
                      "Log In"
                    )}
                  </Button>
                </form>
              </Form>
            </motion.div>
          </CardContent>
        </Card>

        {/* Decorative elements */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <p className="text-zinc-600 text-xs font-bold tracking-widest uppercase">
            Product of <span className="text-indigo-400/80">{APP_AUTHOR}</span>
          </p>
          <div className="px-3 py-1 rounded-md bg-white/[0.02] border border-white/5">
            <span className="text-[9px] text-zinc-500 font-bold">{APP_FULL_VERSION}</span>
          </div>
        </div>
      </motion.div>
    </main>
  );
};
