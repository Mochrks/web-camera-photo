"use client";

import { useState, useEffect, useCallback } from "react";

import { useLogout } from "@/hooks/use-query/use-auth";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { navItems } from "./cms-constants";
import { useIdleTimer } from "react-idle-timer";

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

  const [showIdleModal, setShowIdleModal] = useState(false);
  const [idleCountdown, setIdleCountdown] = useState(5);
  const IDLE_TIMEOUT = 10 * 60 * 1000; // 10 minutes
  const COUNTDOWN_TIME = 5; // 5 seconds

  const onIdle = useCallback(() => {
    setShowIdleModal(true);
    setIdleCountdown(COUNTDOWN_TIME);
  }, [COUNTDOWN_TIME]);

  const { activate } = useIdleTimer({
    onIdle,
    timeout: IDLE_TIMEOUT,
    throttle: 500,
  });

  useEffect(() => {
    let countdownTimer: ReturnType<typeof setInterval>;
    if (showIdleModal && idleCountdown > 0) {
      countdownTimer = setInterval(() => {
        setIdleCountdown((prev) => prev - 1);
      }, 1000);
    } else if (showIdleModal && idleCountdown === 0) {
      handleLogout();
    }

    return () => clearInterval(countdownTimer);
  }, [showIdleModal, idleCountdown, handleLogout]);

  const handleStayLoggedIn = useCallback(() => {
    setShowIdleModal(false);
    setIdleCountdown(COUNTDOWN_TIME);
    activate();
  }, [activate, COUNTDOWN_TIME]);

  return {
    user,
    isClient,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    navItems,
    handleLogout,
    showIdleModal,
    idleCountdown,
    handleStayLoggedIn,
  };
};
