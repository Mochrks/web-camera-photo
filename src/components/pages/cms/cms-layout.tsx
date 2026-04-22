"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bell, Search, Sparkles, LogOut, ChevronRight, Menu, UserCircle } from "lucide-react";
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
import { useCMS } from "./cms-hook";

import { getInitials, getDisplayName, getDisplayRole } from "@/helpers/user";

export default function CMSLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { user, isClient, isMobileMenuOpen, setIsMobileMenuOpen, navItems, handleLogout } =
    useCMS();

  const pathname = usePathname();
  const router = useRouter();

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
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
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
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-neutral-500 uppercase tracking-widest">
                System Online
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
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <Input
                placeholder="Search everything..."
                className="pl-10 w-80 bg-neutral-50 dark:bg-neutral-800 border-none rounded-xl focus-visible:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="relative text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-full"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-600 rounded-full border-2 border-white dark:border-neutral-900" />
            </Button>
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
                    onClick={handleLogout}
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
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
