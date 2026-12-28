import { z } from "zod";

const line = (max: number) => z.string().trim().max(max);
export const orderSchema = z.object({
  package: z.string().max(80),
  hours: z.coerce.number().int("Use whole hours.").min(1, "Choose at least one hour.").max(80, "For more than 80 hours, write to us.").default(1),
  name: line(120).min(2, "Enter your name."),
  email: z.string().trim().max(200).email("Enter a valid email address."),
  phone: line(30).regex(/^$|^[+\d][\d\s()-]{6,}$/, "Enter a valid phone number, or leave it empty.").default(""),
  note: line(2000).default(""),
  agree: z.literal(true, { error: "Please accept the terms to continue." }),
});
export type OrderInput = z.input<typeof orderSchema>;

export const contactSchema = z.object({
  name: line(120).min(2, "Enter your name."),
  email: z.string().trim().max(200).email("Enter a valid email address."),
  company: line(160).default(""),
  topic: line(120).default(""),
  budget: line(80).default(""),
  message: line(5000).min(10, "Write a sentence or two about what you need."),
  /** A field people never see. Programs that fill everything in give themselves away. */
  website: z.string().max(200).default(""),
});
export type ContactInput = z.input<typeof contactSchema>;

/** The first message for each field. */
export const fieldErrors = (error: z.ZodError) => {
  const out: Record<string, string> = {};
  for (const i of error.issues) out[String(i.path[0])] ??= i.message;
  return out;
};
