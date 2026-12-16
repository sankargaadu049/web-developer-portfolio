import { z } from "zod";

// Shared by the contact form (browser) and the server function.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message")
    .max(2000, "Message must be under 2000 characters"),
  // Hidden field people leave empty; bots tend to fill it.
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
