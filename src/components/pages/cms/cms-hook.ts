"use client";

import { useState, useEffect, useCallback } from "react";

import { useLogout } from "@/hooks/use-query/use-auth";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { navItems } from "./cms-constants";

export const useCMS = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [isClient, setIsClient] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const handleResize = () => {
      if (typeof globalThis.window !== "undefined" && globalThis.window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    if (typeof globalThis.window !== "undefined") {
      globalThis.window.addEventListener("resize", handleResize);
      handleResize();
      return () => globalThis.window.removeEventListener("resize", handleResize);
    }
  }, []);

  const { mutate: logout } = useLogout();

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  return {
    user,
    isClient,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    navItems,
    handleLogout,
  };
};
