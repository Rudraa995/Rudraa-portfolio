import { z } from "zod";

/**
 * Shared between the client form (react-hook-form) and the API route, so the
 * same rules always apply on both sides.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Name is too long."),
  email: z.email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Add a short subject.")
    .max(120, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more (at least 10 characters).")
    .max(2000, "Message is too long."),
  /** Hidden honeypot — real visitors never fill this in. */
  company: z.string().max(0).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
