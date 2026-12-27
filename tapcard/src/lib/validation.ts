import { z } from "zod";

const optionalText = z
  .string()
  .trim()
  .max(500)
  .optional()
  .transform((value) => (value ? value : undefined));

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  password: z.string().min(8).max(72),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(120),
  password: z.string().min(1).max(72),
});

export const leadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z
    .string()
    .trim()
    .email()
    .max(120)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  phone: optionalText,
  company: optionalText,
  note: z.string().trim().max(1000).optional(),
  website: z.string().optional(),
});

export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: optionalText,
  company: optionalText,
  message: z.string().trim().max(2000).optional(),
  website: z.string().optional(),
});

export const cardEditorSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(48)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens."),
  fullName: z.string().trim().min(2).max(80),
  nameLao: optionalText,
  jobTitle: optionalText,
  company: optionalText,
  city: optionalText,
  bio: z.string().trim().max(1000).optional(),
  email: z
    .string()
    .trim()
    .email()
    .max(120)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  phone: optionalText,
  whatsapp: optionalText,
  website: optionalText,
  address: optionalText,
  layout: z.enum(["centered", "left", "banner"]),
  brandColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  inkColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  surfaceColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
});

export const designRequestSchema = z.object({
  notes: z.string().trim().min(8).max(2000),
  cardId: z.string().optional(),
});

export function honeypotFilled(value: FormDataEntryValue | null): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

export function digitsOnly(value: string | null | undefined): string {
  return (value ?? "").replace(/\D/g, "");
}
