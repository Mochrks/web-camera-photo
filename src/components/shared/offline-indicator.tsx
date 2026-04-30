"use client";

import { useState, useEffect } from "react";
import { WifiOff, AlertTriangle, RefreshCw, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState(false);
  const [isApiOffline, setIsApiOffline] = useState(false);
  const [isBackOnline, setIsBackOnline] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsOffline(!navigator.onLine);
    }

    const handleOnline = () => {
      if (isOffline) {
        setIsOffline(false);
        setIsBackOnline(true);
        setTimeout(() => setIsBackOnline(false), 3000);
      }
    };

    const handleOffline = () => {
      setIsOffline(true);
      setIsBackOnline(false);
    };

    const handleApiOffline = () => {
      setIsApiOffline(true);
      setIsBackOnline(false);
    };

    const handleApiOnline = () => {
      if (isApiOffline) {
        setIsApiOffline(false);
        setIsBackOnline(true);
        setTimeout(() => setIsBackOnline(false), 3000);
      }
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("api-offline", handleApiOffline);
    window.addEventListener("api-online", handleApiOnline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("api-offline", handleApiOffline);
      window.removeEventListener("api-online", handleApiOnline);
    };
  }, [isOffline, isApiOffline]);

  const handleRefresh = () => {
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  const showIndicator = isOffline || isApiOffline || isBackOnline;

  return (
    <AnimatePresence>
      {showIndicator && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-0 left-0 right-0 z-[9999] p-4 sm:p-6 pointer-events-none flex justify-center"
        >
          <div
            className={`w-full max-w-lg ${
              isBackOnline
                ? "bg-emerald-500 border-emerald-400/20"
                : "bg-rose-500 border-rose-400/20"
            } text-white rounded-3xl shadow-2xl p-4 flex items-center gap-4 pointer-events-auto border-4 backdrop-blur-xl transition-colors duration-500`}
          >
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
              {isBackOnline ? (
                <motion.div
                  initial={{ scale: 0.5, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", damping: 12 }}
                >
                  <CheckCircle2 className="w-6 h-6" />
                </motion.div>
              ) : isOffline ? (
                <WifiOff className="w-6 h-6" />
              ) : (
                <AlertTriangle className="w-6 h-6" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-black text-sm uppercase tracking-widest mb-0.5">
                {isBackOnline
                  ? "Connection Restored"
                  : isOffline
                    ? "Connection Lost"
                    : "Server Unreachable"}
              </h3>
              <p
                className={`text-xs ${isBackOnline ? "text-emerald-50" : "text-rose-100"} font-medium`}
              >
                {isBackOnline
                  ? "We're back! The server is responding normally."
                  : isOffline
                    ? "You are currently offline. Please check your internet connection."
                    : "Failed to connect to the server. Please ensure the API service is running."}
              </p>
            </div>
            {!isBackOnline && (
              <Button
                onClick={handleRefresh}
                variant="secondary"
                size="icon"
                className="bg-white/20 hover:bg-white/30 text-white border-none rounded-xl h-10 w-10 shrink-0"
                title="Try Again"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
