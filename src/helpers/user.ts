import { User } from "@/types/store/auth";

/**
 * Get initials from user data
 */
export const getInitials = (user: User | null): string => {
  if (!user) return "AD";
  if (user.name) {
    return user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }
  return "AD";
};

/**
 * Get display name with fallback
 */
export const getDisplayName = (user: User | null): string => {
  return user?.name || "Admin User";
};

/**
 * Get display role with fallback and formatting
 */
export const getDisplayRole = (user: User | null): string => {
  return user?.role?.replace("_", " ") || "Administrator";
};
