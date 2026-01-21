import { z } from "zod";

export const contactSchema = z.object({
    name: z
        .string()
        .min(1, "Name is required")
        .max(100, "Name must be 100 characters or less"),
    phone: z
        .string()
        .min(1, "Phone is required")
        .max(20, "Phone must be 20 characters or less")
        .regex(/^[+]?[\d\s\-()]+$/, "Please enter a valid phone number"),
    email: z
        .string()
        .email("Please enter a valid email")
        .max(255, "Email must be 255 characters or less")
        .optional()
        .or(z.literal("")),
});

export type ContactFormData = z.infer<typeof contactSchema>;
