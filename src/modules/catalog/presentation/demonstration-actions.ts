"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { mockContentEnabled } from "@/server/mock-content";

function safeSlug(value: FormDataEntryValue | null) {
  const slug = String(value ?? "");
  return /^[a-z0-9-]+$/.test(slug) ? slug : "";
}

function safePath(base: string, slug: string) {
  return slug ? `${base}/${slug}` : base;
}

/** Simulated event registration. No registration is submitted or stored. */
export async function registerForEventPreview(formData: FormData): Promise<never> {
  const slug = safeSlug(formData.get("slug"));
  const path = safePath("/events", slug);
  if (!(await mockContentEnabled())) redirect(`${path}?registration=unavailable#registration`);
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const valid =
    z.string().min(1).max(100).safeParse(name).success &&
    z.string().email().max(254).safeParse(email).success;
  if (!valid) redirect(`${path}?registration=invalid#registration`);
  if (email.toLowerCase() === "failure@example.com")
    redirect(`${path}?registration=error#registration`);
  redirect(`${path}?registration=success#registration`);
}

/** Simulated coupon unlock. No coupon is redeemed and no protected file is authorized. */
export async function unlockEbookPreview(formData: FormData): Promise<never> {
  const slug = safeSlug(formData.get("slug"));
  const path = safePath("/learning", slug);
  if (!(await mockContentEnabled())) redirect(`${path}?unlock=unavailable#access`);
  const code = String(formData.get("coupon") ?? "")
    .trim()
    .toUpperCase();
  const states: Record<string, string> = {
    "SAMPLE-UNLOCK": "unlocked",
    "SAMPLE-EXPIRED": "expired",
    "SAMPLE-INACTIVE": "inactive",
    "SAMPLE-EXHAUSTED": "exhausted",
    "SAMPLE-OTHER-BOOK": "wrong-book",
  };
  if (!code) redirect(`${path}?unlock=empty#access`);
  redirect(`${path}?unlock=${states[code] ?? "invalid"}#access`);
}

export async function downloadPreview(formData: FormData): Promise<never> {
  const slug = safeSlug(formData.get("slug"));
  const path = safePath("/learning", slug);
  const unlocked = String(formData.get("unlocked") ?? "") === "yes";
  redirect(`${path}?${unlocked ? "unlock=unlocked&" : ""}download=demonstration#access`);
}

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().max(150),
  message: z.string().trim().min(10).max(5000),
});

/** Simulated contact submission. No message is sent or stored. */
export async function submitContactPreview(formData: FormData): Promise<never> {
  if (!(await mockContentEnabled())) redirect("/contact?contact=unavailable#contact-form");
  const parsed = contactSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  });
  if (!parsed.success) {
    const fields = z.flattenError(parsed.error).fieldErrors;
    const invalid = ["name", "email", "subject", "message"].filter(
      (field) => fields[field as keyof typeof fields]?.length,
    );
    redirect(`/contact?contact=invalid&fields=${invalid.join(",")}#contact-form`);
  }
  if (parsed.data.email.toLowerCase() === "failure@example.com") {
    redirect("/contact?contact=error#contact-form");
  }
  redirect("/contact?contact=success#contact-form");
}

/** Simulated newsletter confirmation. Opening the page does not confirm anything. */
export async function confirmNewsletterPreview(formData: FormData): Promise<never> {
  const token = String(formData.get("token") ?? "");
  if (!(await mockContentEnabled())) redirect("/newsletter/confirm?result=unavailable");
  const results: Record<string, string> = {
    "sample-confirm": "confirmed",
    "sample-expired": "expired",
    "sample-used": "used",
    "sample-invalid": "invalid",
  };
  const result = token ? (results[token] ?? "invalid") : "missing";
  redirect(`/newsletter/confirm?result=${result}`);
}

export async function unsubscribeNewsletterPreview(formData: FormData): Promise<never> {
  const token = String(formData.get("token") ?? "");
  if (!(await mockContentEnabled())) redirect("/newsletter/unsubscribe?result=unavailable");
  if (!token) redirect("/newsletter/unsubscribe?result=missing");
  if (token === "sample-invalid") redirect("/newsletter/unsubscribe?result=error");
  redirect("/newsletter/unsubscribe?result=done");
}
