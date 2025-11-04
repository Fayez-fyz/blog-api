import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.email("Invalid email format"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirm_password: z.string(),
    role: z.enum(["user", "admin"]).default("user"),
  })
  .refine(data => data.password === data.confirm_password, {
    message: "Passwords don't match",
    path: ["confirm_password"],
  });

export const signInSchema = z.object({
  email: z.email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

// Export inferred types
export type SignUpInput = z.infer<typeof registerSchema>;
export type SignInInput = z.infer<typeof signInSchema>;

// Type guard for req.body
export const isValidBody = (body: unknown): body is Record<string, unknown> => {
  return typeof body === "object" && body !== null;
};
