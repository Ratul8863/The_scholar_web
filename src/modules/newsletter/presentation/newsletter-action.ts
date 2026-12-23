"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { mockContentEnabled } from "@/server/mock-content";

const newsletterSchema = z.object({
  email: z.string().trim().min(1).max(254).email(),
  consent: z.literal("on"),
  policyVersion: z.string().min(1),
});

/** Demonstration address that shows the failure state in the preview. */
const failureDemonstrationAddress = "failure@example.com";

/**
 * Demonstration newsletter submission for the mock frontend.
 * It validates the email and consent required by API10 and does not create a
 * subscription or send email. Production submission will call API10.
 *
 * The result is returned through the `newsletter` query parameter so the form
 * works without client-side JavaScript. The submitted email is not placed in the URL.
 */
export async function submitNewsletterPreview(formData: FormData): Promise<never> {
  let status: string;
  if (!(await mockContentEnabled())) {
    status = "unavailable";
  } else {
    const email = String(formData.get("email") ?? "");
    const result = newsletterSchema.safeParse({
      email,
      consent: formData.get("consent") ?? "",
      policyVersion: String(formData.get("policyVersion") ?? ""),
    });
    if (!result.success) {
      const fields = z.flattenError(result.error).fieldErrors;
      const emailInvalid = Boolean(fields.email?.length);
      const consentInvalid = Boolean(fields.consent?.length);
      status =
        emailInvalid && consentInvalid
          ? "invalid"
          : emailInvalid
            ? "invalid-email"
            : "invalid-consent";
    } else if (result.data.email.toLowerCase() === failureDemonstrationAddress) {
      status = "error";
    } else {
      status = "success";
    }
  }
  redirect(`/?newsletter=${status}#newsletter`);
}
