import { z } from "zod"
import {
  billingAddressSchema,
  shippingAddressSchema,
} from "@/features/settings/schemas/address.schema"

export const userAddressSchema = z.object({
  country: z.string().min(1, "Please select a country / region").default("IN"),
  state: z.string().trim().max(60).optional().or(z.literal("")),
  city: z.string().trim().max(60).optional().or(z.literal("")),
  address1: z.string().trim().max(120).optional().or(z.literal("")),
  address2: z.string().trim().max(120).optional().or(z.literal("")),
  postcode: z.string().trim().max(20).optional().or(z.literal("")),
})

export const userSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters"),

  displayName: z
    .string()
    .trim()
    .max(60, "Display name must be under 60 characters")
    .optional()
    .or(z.literal("")),

  email: z
    .string()
    .email("Invalid email address"),

  phone: z
    .string()
    .trim()
    .max(25, "Phone number must be under 25 characters")
    .optional()
    .or(z.literal("")),

  avatar: z.string().optional().or(z.literal("")),

  age: z
    .coerce
    .number({ invalid_type_error: "Age is required" })
    .min(18, "Minimum age is 18")
    .optional(),

  role: z.enum(["admin", "vendor", "customer"], {
    errorMap: () => ({ message: "Please select a valid role" }),
  }),

  bio: z.string().optional(),

  isActive: z.boolean().default(true),

  address: userAddressSchema.optional(),
  billing: billingAddressSchema.optional(),
  shipping: shippingAddressSchema.optional(),
})

export type UserFormValues = z.infer<typeof userSchema>
export type UserAddressValues = z.infer<typeof userAddressSchema>
