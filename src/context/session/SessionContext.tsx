"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "sonner";

interface SessionContextType {
  isActive: boolean;
  sessionId: string | null;
  packageName: string | null;
  customerName: string | null;
  timeLeft: number;
  startSession: (id: string, pkg: string, name: string, durationInSeconds: number) => void;
  endSession: () => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  // Helper to get initial state from localStorage
  const getInitialState = () => {
    if (typeof window === "undefined") return null;
    const saved = localStorage.getItem("photobooth_session");
    if (!saved) return null;
    try {
      const parsed = JSON.parse(saved);
      if (parsed.isActive && parsed.timeLeft > 0) return parsed;
    } catch (e) {
      console.error("Failed to parse session", e);
    }
    return null;
  };

  const initialState = getInitialState();

  const [isActive, setIsActive] = useState<boolean>(initialState?.isActive ?? false);
  const [sessionId, setSessionId] = useState<string | null>(initialState?.sessionId ?? null);
  const [packageName, setPackageName] = useState<string | null>(initialState?.packageName ?? null);
  const [customerName, setCustomerName] = useState<string | null>(
    initialState?.customerName ?? null
  );
  const [timeLeft, setTimeLeft] = useState<number>(initialState?.timeLeft ?? 0);

  const router = useRouter();
  const pathname = usePathname();

  // Clear session if user navigates back to home or package selection
  // This ensures a fresh start for new users
  useEffect(() => {
    if ((pathname === "/" || pathname === "/package") && isActive) {
      setIsActive(false);
      setSessionId(null);
      setPackageName(null);
      setCustomerName(null);
      setTimeLeft(0);
      localStorage.removeItem("photobooth_session");
    }
  }, [pathname, isActive]);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (isActive) {
      localStorage.setItem(
        "photobooth_session",
        JSON.stringify({
          isActive,
          sessionId,
          packageName,
          customerName,
          timeLeft,
        })
      );
    } else {
      localStorage.removeItem("photobooth_session");
    }
  }, [isActive, sessionId, packageName, customerName, timeLeft]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft <= 0) {
      setIsActive(false);
      setSessionId(null);
      setPackageName(null);
      setCustomerName(null);

      // Show expiration toast
      toast.warning("Session Expired", {
        description: "Session anda telah habis. Silakan pilih paket kembali.",
      });

      if (pathname === "/capture") {
        router.push("/package");
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, pathname, router]);

  const startSession = (id: string, pkg: string, name: string, durationInSeconds: number) => {
    setSessionId(id);
    setPackageName(pkg);
    setCustomerName(name);
    setTimeLeft(durationInSeconds);
    setIsActive(true);
    router.push("/capture");
  };

  const endSession = () => {
    setIsActive(false);
    setSessionId(null);
    setPackageName(null);
    setCustomerName(null);
    setTimeLeft(0);
    localStorage.removeItem("photobooth_session");
    router.push("/package");
  };

  return (
    <SessionContext.Provider
      value={{
        isActive,
        sessionId,
        packageName,
        customerName,
        timeLeft,
        startSession,
        endSession,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export const useSession = () => {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
};
