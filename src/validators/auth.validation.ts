import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirm_password: z.string().min(1, "Please confirm your password"),
    role: z.string().optional().default("user"),
  })
  .refine(data => data.password === data.confirm_password, {
    message: "Passwords do not match",
  });

export const signInSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type SignUpInput = z.infer<typeof registerSchema>;
export type SignInInput = z.infer<typeof signInSchema>;

// Type guard to check if body matches expected schema
export const isValidBody = (body: unknown): body is Record<string, unknown> => {
  return typeof body === "object" && body !== null;
};
