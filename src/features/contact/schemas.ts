import z from "zod";

export const ContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters long")
    .max(20, "Name is too long"),
  email: z.email("Invalid email address"),
  message: z
    .string()
    .trim()
    .min(10, "The Message cannot be less than 10 characters")
    .max(500, "The Message is too long"),
});
export type ContactForm = z.infer<typeof ContactSchema>;
