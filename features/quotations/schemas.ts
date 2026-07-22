import { z } from "zod";

export const quoteRequestSchema = z.object({
  customerType: z.enum(["individual", "business", "institution", "hotel", "restaurant", "shop", "supermarket", "healthcare", "industrial", "other"]),
  requestedService: z.enum(["installation", "maintenance", "repair", "emergency", "cold_room", "equipment_purchase", "spare_parts", "energy_audit", "contract", "technical_visit", "other"]),
  fullName: z.string().min(2),
  phone: z.string().min(6),
  city: z.string().min(2),
  urgencyLevel: z.enum(["normal", "priority", "emergency"])
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
