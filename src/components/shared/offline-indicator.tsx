"use client";

import { useState, useEffect } from "react";
import { WifiOff, AlertTriangle, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState(false);
  const [isApiOffline, setIsApiOffline] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsOffline(!navigator.onLine);
    }

    const handleOnline = () => {
      setIsOffline(false);
      setIsApiOffline(false); // Reset API offline state when network comes back
    };
    const handleOffline = () => setIsOffline(true);
    const handleApiOffline = () => setIsApiOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("api-offline", handleApiOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("api-offline", handleApiOffline);
    };
  }, []);

  const handleRefresh = () => {
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  const showIndicator = isOffline || isApiOffline;

  return (
    <AnimatePresence>
      {showIndicator && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-0 left-0 right-0 z-[9999] p-4 sm:p-6 pointer-events-none flex justify-center"
        >
          <div className="w-full max-w-lg bg-rose-500 text-white rounded-3xl shadow-2xl p-4 flex items-center gap-4 pointer-events-auto border-4 border-rose-400/20 backdrop-blur-xl">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
              {isOffline ? <WifiOff className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
            </div>
            <div className="flex-1">
              <h3 className="font-black text-sm uppercase tracking-widest mb-0.5">
                {isOffline ? "Connection Lost" : "Server Unreachable"}
              </h3>
              <p className="text-xs text-rose-100 font-medium">
                {isOffline
                  ? "You are currently offline. Please check your internet connection."
                  : "Failed to connect to the server. Please ensure the API service is running."}
              </p>
            </div>
            <Button
              onClick={handleRefresh}
              variant="secondary"
              size="icon"
              className="bg-white/20 hover:bg-white/30 text-white border-none rounded-xl h-10 w-10 shrink-0"
              title="Try Again"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
