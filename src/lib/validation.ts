// Shared by the browser form and the API, so both apply the same rules.
import { z } from "zod";
import { BUDGETS, PLATFORMS, PROJECT_TYPES, TIMELINES } from "./options";

const text = (min: number, max: number, label: string) =>
  z.string().trim().min(min, `${label} needs at least ${min} characters`).max(max, `${label} is too long`);

export const inquirySchema = z.object({
  full_name: text(2, 100, "Name"),
  email: z.string().trim().max(200).email("Enter a valid email address"),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number, with country code if outside India"),
  company: z.string().trim().max(120, "Company name is too long").default(""),
  project_type: z.enum(PROJECT_TYPES, { message: "Choose a project type" }),
  platform: z.enum(PLATFORMS, { message: "Choose a platform" }),
  budget: z.enum(BUDGETS, { message: "Choose a budget range" }),
  description: text(20, 4000, "Description"),
  timeline: z.enum(TIMELINES, { message: "Choose a timeline" }),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
