import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.email({
    message: "Please enter a valid email address.",
  }),
  password: z
    .string()
    .min(8, { message: "Password must be greater than 8 characters" })
    .max(128, { message: "Password must be less than 128 character" }),
});

export const registerFormSchema = z.object({
  email: z.email({
    message: "Please enter a valid email adddress",
  }),
  password: z.string(),
  firstName: z.string().min(3),
  lastName: z.string().min(3),
});

export const bodySchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export type LoginFormData = z.infer<typeof loginFormSchema>;
export type LoginFormErrors = Partial<Record<keyof LoginFormData, string>>;
