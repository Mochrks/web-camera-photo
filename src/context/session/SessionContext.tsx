"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

interface SessionContextType {
  isActive: boolean;
  packageName: string | null;
  customerName: string | null;
  timeLeft: number;
  startSession: (pkg: string, name: string, durationInSeconds: number) => void;
  endSession: () => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [isActive, setIsActive] = useState(false);
  const [packageName, setPackageName] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft <= 0) {
      setIsActive(false);
      setPackageName(null);
      setCustomerName(null);
      // Auto redirect if on capture page
      if (pathname === "/capture") {
        router.push("/package");
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, pathname, router]);

  const startSession = (pkg: string, name: string, durationInSeconds: number) => {
    setPackageName(pkg);
    setCustomerName(name);
    setTimeLeft(durationInSeconds);
    setIsActive(true);
    router.push("/capture");
  };

  const endSession = () => {
    setIsActive(false);
    setPackageName(null);
    setCustomerName(null);
    setTimeLeft(0);
    router.push("/package");
  };

  return (
    <SessionContext.Provider
      value={{ isActive, packageName, customerName, timeLeft, startSession, endSession }}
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
