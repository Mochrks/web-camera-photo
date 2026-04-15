"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, XCircle, X } from "lucide-react";

/**
 * Alert Types and Context Definition
 */

import { AlertState, AlertContextType } from "@/types/context/alert";

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlert must be used within an AlertProvider");
  }
  return context;
};

/**
 * Alert Provider Component
 */
export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alert, setAlert] = useState<AlertState>({
    isOpen: false,
    type: "info",
    message: "",
  });

  const showAlert = useCallback((config: Omit<AlertState, "isOpen">) => {
    setAlert({ ...config, isOpen: true });
  }, []);

  const hideAlert = useCallback(() => {
    setAlert((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <AlertContext.Provider value={{ showAlert, hideAlert }}>
      {children}

      <AnimatePresence>
        {alert.isOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2 rounded-full ${
                      alert.type === "success"
                        ? "bg-emerald-100 text-emerald-600"
                        : alert.type === "error"
                          ? "bg-rose-100 text-rose-600"
                          : alert.type === "warning"
                            ? "bg-amber-100 text-amber-600"
                            : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {alert.type === "success" && <CheckCircle2 className="w-6 h-6" />}
                    {alert.type === "error" && <XCircle className="w-6 h-6" />}
                    {alert.type === "warning" && <AlertCircle className="w-6 h-6" />}
                    {alert.type === "info" && <Info className="w-6 h-6" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    {alert.title && (
                      <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">
                        {alert.title}
                      </h3>
                    )}
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
                      {alert.message}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={hideAlert}
                    className="w-full py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-xl font-bold hover:opacity-90 transition-opacity"
                  >
                    Got it
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AlertContext.Provider>
  );
};
