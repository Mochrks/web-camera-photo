"use client";

import { useState, useEffect, useCallback } from "react";

import { useLogout } from "@/hooks/use-query/use-auth";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { navItems } from "./cms-constants";
import { useIdleTimer } from "react-idle-timer";
import { useSocket } from "@/context/socket/SocketContext";

export const useCMS = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [isClient, setIsClient] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activities, setActivities] = useState<any[]>([]);
  const { socket } = useSocket();

  // Helper for relative time
  const formatTime = (dateString: string | null) => {
    if (!dateString) return "Just now";
    try {
      const now = new Date();
      const past = new Date(dateString);
      const diffInMs = now.getTime() - past.getTime();
      const diffInSecs = Math.floor(diffInMs / 1000);
      const diffInMins = Math.floor(diffInSecs / 60);

      if (diffInSecs < 60) return "Just now";
      if (diffInMins < 60) return `${diffInMins} mins ago`;
      const diffInHours = Math.floor(diffInMins / 60);
      if (diffInHours < 24) return `${diffInHours} hours ago`;
      return past.toLocaleDateString();
    } catch {
      return "Recently";
    }
  };

  useEffect(() => {
    if (!socket) return;

    const mapActivity = (data: any, isNew: boolean = false) => {
      const isPaid = data?.payment === "SUCCESS" || data?.payment === "PAID";
      return {
        id: data?.id || data?.sessionCode || Date.now() + Math.random(),
        title: isPaid ? "Payment Successful" : "Transaction Failed",
        desc: isPaid
          ? `${data?.customerName || "Customer"} purchased '${data?.packageName || "Package"}'`
          : `${data?.customerName || "Customer"}'s payment was declined`,
        packagePrice: data?.packagePrice || "0",
        paymentStatus: data?.payment || (isPaid ? "PAID" : "FAILED"),
        time: formatTime(data?.paidAt),
        status: isPaid ? "success" : "error",
        isRead: !isNew, // If it's a new real-time notif, mark as unread
      };
    };

    const handleNewActivity = (data: any) => {
      setActivities((prev) => [mapActivity(data, true), ...prev].slice(0, 10));
    };

    const handlePaymentHistory = (dataList: any) => {
      console.log("📜 Payment History Received:", dataList);
      if (Array.isArray(dataList)) {
        const history = dataList.map((item) => mapActivity(item, false));
        setActivities(history.slice(0, 10));
      }
    };

    // Request history on mount
    socket.emit("get_payment_history");

    // Also request if socket reconnects
    const onConnect = () => {
      socket.emit("get_payment_history");
    };

    socket.on("connect", onConnect);
    socket.on("payment_success", handleNewActivity);
    socket.on("payment_history", handlePaymentHistory);

    return () => {
      socket.off("connect", onConnect);
      socket.off("payment_success", handleNewActivity);
      socket.off("payment_history", handlePaymentHistory);
    };
  }, [socket]);

  const markAllAsRead = useCallback(() => {
    setActivities((prev) => prev.map((act) => ({ ...act, isRead: true })));
  }, []);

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

  const [isSystemOnline, setIsSystemOnline] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSystemOnline(navigator.onLine);
    }

    const handleOnline = () => setIsSystemOnline(true);
    const handleOffline = () => setIsSystemOnline(false);
    const handleApiOnline = () => setIsSystemOnline(true);
    const handleApiOffline = () => setIsSystemOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("api-online", handleApiOnline);
    window.addEventListener("api-offline", handleApiOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("api-online", handleApiOnline);
      window.removeEventListener("api-offline", handleApiOffline);
    };
  }, []);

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
    activities,
    markAllAsRead,
    unreadCount: activities.filter((a) => !a.isRead).length,
    isSystemOnline,
  };
};
