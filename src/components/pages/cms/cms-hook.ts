"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { Home, Sparkles, LayoutGrid, Users, Tag, Settings } from "lucide-react";
import { NavItem } from "@/types/components/cms";
import { useLogout } from "@/hooks/use-query/use-auth";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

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

  const navItems = useMemo<NavItem[]>(
    () => [
      { name: "Dashboard", icon: Home, key: "dashboard" },
      { name: "Filters & Tones", icon: Sparkles, key: "filter" },
      { name: "Photo Frames", icon: LayoutGrid, key: "frame" },
      { name: "User Management", icon: Users, key: "users" },
      { name: "Promotions", icon: Tag, key: "promo" },
      { name: "Profile Settings", icon: Settings, key: "settings" },
    ],
    []
  );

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
