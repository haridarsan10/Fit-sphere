
import { z } from "zod";

export const trainerSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(50, "First name cannot exceed 50 characters"),

  last_name: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(50, "Last name cannot exceed 50 characters"),

  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),

  phone: z
    .string()
    .trim()
    .min(10, "Phone number must contain at least 10 digits")
    .max(15, "Phone number cannot exceed 15 characters"),

  specializations: z
    .array(z.string().trim().min(1))
    .min(1, "Add at least one specialization"),

  experience_years: z
    .number()
    .min(0, "Experience cannot be negative")
    .max(60, "Enter a valid experience"),

  bio: z
    .string()
    .max(500, "Bio cannot exceed 500 characters")
    .optional()
    .or(z.literal("")),
});

export type TrainerFormValues = z.infer<typeof trainerSchema>;
