import { z } from "zod";

export const CheckoutSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters"),
  companyName: z.string(),
  streetAddress: z.string().trim().min(5, "Enter your street address"),
  apartment: z.string(),
  city: z.string().trim().min(2, "Enter your town or city"),
  phone: z
    .string()
    .regex(/^01[0125]\d{8}$/, "Enter a valid Egyptian phone number"),
  email: z.email("Enter a valid email address"),
  paymentMethod: z.enum(["cod", "bank"]),
});

export type CheckoutForm = z.infer<typeof CheckoutSchema>;
