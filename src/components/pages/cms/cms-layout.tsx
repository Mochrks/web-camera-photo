"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Bell, BellOff, Sparkles, LogOut, ChevronRight, Menu, UserCircle } from "lucide-react";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { APP_NAME, APP_FULL_VERSION } from "@/utils/version";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { useCMS } from "./cms-hook";

import { getInitials, getDisplayName, getDisplayRole } from "@/helpers/user";
import { cn } from "@/lib/utils";

export default function CMSLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const {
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
    unreadCount,
    markAllAsRead,
    isSystemOnline,
  } = useCMS();

  const pathname = usePathname();
  const router = useRouter();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  if (!isClient) return null;

  const displayName = getDisplayName(user);
  const displayRole = getDisplayRole(user);

  const currentPath = pathname.split("/").pop() || "dashboard";

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 transition-transform duration-300 lg:relative lg:translate-x-0 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col h-full">
          <div className="p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Sparkles className="text-white w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400">
                {APP_NAME}
              </h1>
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const isActive =
                  pathname === `/cms/${item.key}` ||
                  (item.key === "dashboard" && pathname === "/cms");
                return (
                  <Link
                    key={item.key}
                    href={`/cms/${item.key}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <motion.div
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group cursor-pointer ${
                        isActive
                          ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 font-medium"
                          : "text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 dark:text-neutral-400"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5" />
                        <span>{item.name}</span>
                      </div>
                      {isActive && (
                        <motion.div
                          layoutId="activeDot"
                          className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
                        />
                      )}
                    </motion.div>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-8 border-t border-neutral-100 dark:border-neutral-800 space-y-4">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50">
              <div
                className={cn(
                  "w-2 h-2 rounded-full animate-pulse",
                  isSystemOnline ? "bg-green-500" : "bg-rose-500"
                )}
              />
              <span className="text-xs font-medium text-neutral-500 uppercase tracking-widest">
                System {isSystemOnline ? "Online" : "Offline"}
              </span>
            </div>

            <div className="px-4 text-[10px] text-neutral-400 font-bold uppercase tracking-widest text-center">
              Version {APP_FULL_VERSION}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-8 z-30 sticky top-0">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <DropdownMenu onOpenChange={(open) => open && markAllAsRead()}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-full transition-all active:scale-95"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-neutral-900 animate-in zoom-in">
                      {unreadCount}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-80 sm:w-96 p-0 overflow-hidden rounded-[2rem] border-none shadow-2xl"
              >
                <DropdownMenuLabel className="p-6 bg-neutral-50/50 dark:bg-neutral-900/50 backdrop-blur-xl border-b border-neutral-100 dark:border-neutral-800">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <h3 className="text-xl font-black flex items-center gap-2">
                        <span>Activity</span>
                        {unreadCount > 0 && (
                          <span className="px-2 py-0.5 bg-indigo-600 text-[10px] text-white rounded-full">
                            {unreadCount} New
                          </span>
                        )}
                      </h3>
                      <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest pl-1">
                        Recent transaction alerts
                      </p>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                  {activities.length === 0 ? (
                    <div className="py-12 flex flex-col items-center justify-center text-center px-6">
                      <div className="w-16 h-16 bg-neutral-50 dark:bg-neutral-800 rounded-full flex items-center justify-center mb-4">
                        <BellOff className="w-8 h-8 text-neutral-300 dark:text-neutral-600" />
                      </div>
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-1">
                        No new activity
                      </h4>
                      <p className="text-xs text-neutral-400 max-w-[200px] leading-relaxed">
                        When transactions occur, they will appear here in real-time.
                      </p>
                    </div>
                  ) : (
                    activities.map((notif) => {
                      return (
                        <DropdownMenuItem
                          key={notif.id}
                          className={cn(
                            "p-4 flex gap-4 cursor-pointer focus:bg-neutral-50 dark:focus:bg-neutral-800/50 transition-colors border-b border-neutral-50 dark:border-neutral-800/50 last:border-none relative",
                            !notif.isRead && "bg-indigo-50/30 dark:bg-indigo-500/5"
                          )}
                        >
                          {!notif.isRead && (
                            <span className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-full" />
                          )}
                          <div
                            className={cn(
                              "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0",
                              notif.status === "success"
                                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                                : "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
                            )}
                          >
                            {notif.status === "success" ? (
                              <Sparkles className="w-5 h-5" />
                            ) : (
                              <Bell className="w-5 h-5" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <p className="text-sm font-bold text-neutral-900 dark:text-white truncate">
                                {notif.title}
                              </p>
                              <span className="text-[10px] font-medium text-neutral-400 whitespace-nowrap">
                                {notif.time}
                              </span>
                            </div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mb-1">
                              {notif.desc}
                            </p>
                            <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                              Amount: Rp {Number(notif.packagePrice).toLocaleString("id-ID")}
                            </p>
                          </div>
                        </DropdownMenuItem>
                      );
                    })
                  )}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="h-8 w-px bg-neutral-200 dark:bg-neutral-800 mx-2 hidden sm:block" />
            <div className="hidden lg:flex flex-col text-right mr-2">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                Current Date
              </p>
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {new Date().toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="h-8 w-px bg-neutral-200 dark:bg-neutral-800 hidden sm:block" />
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium dark:text-white">{displayName}</p>
                <p className="text-xs text-neutral-500 capitalize">{displayRole.toLowerCase()}</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="h-10 w-10 border-2 border-indigo-100 dark:border-indigo-900 cursor-pointer hover:opacity-80 transition-opacity">
                    <AvatarImage
                      src={user?.avatar_url ?? ""}
                      alt={user?.name ?? "User"}
                      className="object-cover"
                    />
                    <AvatarFallback className="font-bold bg-indigo-50 text-indigo-600">
                      {getInitials(user)}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 mt-2 rounded-xl">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="gap-2 cursor-pointer py-2"
                    onClick={() => router.push("/cms/settings")}
                  >
                    <UserCircle className="w-4 h-4 text-indigo-600" />
                    <span>Profile Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="gap-2 cursor-pointer py-2 text-red-500 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-500/10"
                    onClick={() => setShowLogoutConfirm(true)}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-neutral-500 mb-1">
                <span>CMS</span>
                <ChevronRight className="w-4 h-4" />
                <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                  {navItems.find((i) => i.key === currentPath)?.name}
                </span>
              </div>
              <h2 className="text-3xl font-bold dark:text-white tracking-tight">
                {navItems.find((i) => i.key === currentPath)?.name}
              </h2>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm overflow-hidden">
            <div className="p-1 sm:p-6">{children}</div>
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <button
          type="button"
          aria-label="Close mobile menu"
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden border-none p-0 outline-none"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Logout Confirmation Modal */}
      <AlertDialog open={showLogoutConfirm} onOpenChange={setShowLogoutConfirm}>
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl dark:bg-neutral-900">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold dark:text-white">
              Confirm Logout
            </AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500 dark:text-neutral-400">
              Are you sure you want to sign out? You will be logged out of your current session and
              need to enter your password again.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <Button
              onClick={() => setShowLogoutConfirm(false)}
              className="rounded-xl border-none bg-neutral-100 font-bold text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 transition-colors"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowLogoutConfirm(false);
                handleLogout();
              }}
              className="rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold transition-all active:scale-95"
            >
              Confirm Logout
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Idle Timeout Modal */}
      <AlertDialog open={showIdleModal}>
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl dark:bg-neutral-900">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold dark:text-white">
              Session Expiring
            </AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500 dark:text-neutral-400">
              You have been inactive for 10 minutes. Your session will automatically log out in{" "}
              <span className="font-bold text-rose-500">{idleCountdown}</span> seconds if there is
              no activity.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <Button
              onClick={handleLogout}
              className="rounded-xl border-none bg-neutral-100 font-bold text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 transition-colors"
            >
              Logout
            </Button>
            <Button
              onClick={handleStayLoggedIn}
              className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all active:scale-95"
            >
              Stay Logged In
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
