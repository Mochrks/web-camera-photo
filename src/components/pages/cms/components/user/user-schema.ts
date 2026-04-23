import * as z from "zod";

export const userSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().optional().or(z.literal("")),
  role: z.enum(["ADMIN", "SUPER_ADMIN"]),
  isActive: z.boolean().default(true),
  photo: z.any().optional(),
});

export type UserFormValues = z.infer<typeof userSchema>;
