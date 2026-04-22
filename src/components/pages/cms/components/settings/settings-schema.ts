import * as z from "zod";

export const settingsSchema = z
  .object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email({ message: "Invalid email address" }),
    currentPassword: z.string().optional().or(z.literal("")),
    newPassword: z.string().optional().or(z.literal("")),
    confirmPassword: z.string().optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const hasPasswordInput =
      (data.currentPassword && data.currentPassword.length > 0) ||
      (data.newPassword && data.newPassword.length > 0) ||
      (data.confirmPassword && data.confirmPassword.length > 0);

    if (hasPasswordInput) {
      if (!data.currentPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Current password is required to make security changes",
          path: ["currentPassword"],
        });
      }

      if (!data.newPassword || data.newPassword.length < 8) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "New password must be at least 8 characters",
          path: ["newPassword"],
        });
      }

      if (data.newPassword !== data.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Passwords do not match",
          path: ["confirmPassword"],
        });
      }
    }
  });

export type SettingsFormValues = z.infer<typeof settingsSchema>;
