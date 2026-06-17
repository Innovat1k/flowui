import { z } from "zod";

// Zod schemas for multi-step signup form: step1 (email) and step2 (plan/features)

export const step1Schema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

export const step2Schema = z.object({
  plan: z.enum(["basic", "pro", "enterprise"]),
  features: z.array(z.string()).min(1, "Select at least one feature"),
  companyName: z.string().optional(),
});
