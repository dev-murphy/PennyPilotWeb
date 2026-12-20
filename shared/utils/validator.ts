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
  password: z.string().min(8, { message: "Password must be greater than 8 characters long"}),
  firstName: z.string().min(3),
  lastName: z.string().min(3),
  confirmPassword: z.string().min(8, { message: "Password must be greater than 8 characters long"}),
}).superRefine(({ confirmPassword, password }, ctx) => {
  if (confirmPassword !== password) {
    ctx.addIssue({
      code: "custom",
      message: "The password must match",
      path: ["confirmPassword"]
    })
  }
});

export type LoginFormData = z.infer<typeof loginFormSchema>;
export type LoginFormErrors = Partial<Record<keyof LoginFormData, string>>;

export type RegisterFormData = z.infer<typeof registerFormSchema>;
export type RegisterFormErrors = Partial<Record<keyof RegisterFormData, string>>;