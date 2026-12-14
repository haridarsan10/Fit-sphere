
import { z } from "zod";

export const clientSchema = z.object({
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

  date_of_birth: z.string().optional(),

  gender: z
    .enum(["MALE", "FEMALE", "OTHER"])
    .optional()
    .or(z.literal("")),

  emergency_contact: z
    .object({
      name: z.string().trim().min(1, "Contact name is required"),
      relationship: z.string().trim().min(1, "Relationship is required"),
      phone: z.string().trim().min(10, "Enter a valid phone number"),
    })
    .optional()
    .nullable(),
});

export type ClientFormValues = z.infer<typeof clientSchema>;
