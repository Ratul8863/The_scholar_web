import { SubmitButton } from "@/shared/ui/submit-button";
import Link from "next/link";
import { submitNewsletterPreview } from "@/modules/newsletter/presentation/newsletter-action";
import { cn } from "@/shared/ui/lib/cn";

export type NewsletterStatus =
  "invalid" | "invalid-email" | "invalid-consent" | "success" | "error" | "unavailable";

export const newsletterMessages = {
  email: "Enter a valid email address, for example name@example.com.",
  consent: "Confirm that you agree to receive updates before subscribing.",
  success:
    "Demonstration complete. No subscription was created and no email was sent in this preview.",
  error: "Demonstration: the subscription could not be completed. Please try again.",
  unavailable: "Newsletter subscriptions are not available yet.",
} as const;

export function parseNewsletterStatus(value: string | undefined): NewsletterStatus | undefined {
  const statuses: readonly NewsletterStatus[] = [
    "invalid",
    "invalid-email",
    "invalid-consent",
    "success",
    "error",
    "unavailable",
  ];
  return statuses.find((status) => status === value);
}

/** Server-rendered newsletter form. Submission uses a server action and needs no client JavaScript. */
export function NewsletterForm({
  policyVersion,
  status,
}: {
  policyVersion: string;
  status?: NewsletterStatus | undefined;
}) {
  if (status === "success") {
    return (
      <div role="status" className="rounded-lg bg-surface px-6 py-6 text-foreground">
        <p className="font-display text-2xl text-primary">Thank you</p>
        <p className="mt-1 text-sm text-foreground-muted">{newsletterMessages.success}</p>
      </div>
    );
  }

  const emailInvalid = status === "invalid" || status === "invalid-email";
  const consentInvalid = status === "invalid" || status === "invalid-consent";

  return (
    <form action={submitNewsletterPreview}>
      <input type="hidden" name="policyVersion" value={policyVersion} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label
            htmlFor="newsletter-email"
            className="mb-2 block text-[0.9375rem] font-semibold text-primary"
          >
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="name@example.com"
            required
            maxLength={254}
            aria-invalid={emailInvalid ? true : undefined}
            aria-describedby={emailInvalid ? "newsletter-email-error" : undefined}
            className={cn(
              "min-h-12 w-full rounded-sm border bg-surface px-4 text-base text-foreground placeholder:text-foreground-muted",
              emailInvalid ? "border-danger" : "border-border-strong",
            )}
          />
        </div>
        <SubmitButton
          pendingLabel="Subscribing…"
          className="inline-flex min-h-12 items-center justify-center rounded-sm bg-primary px-7 text-[0.9375rem] font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
        >
          Subscribe
        </SubmitButton>
      </div>
      {emailInvalid ? (
        <p id="newsletter-email-error" className="mt-2 text-sm font-medium text-danger">
          {newsletterMessages.email}
        </p>
      ) : null}
      <div className="mt-4 flex items-start gap-3">
        <input
          id="newsletter-consent"
          name="consent"
          type="checkbox"
          required
          aria-invalid={consentInvalid ? true : undefined}
          aria-describedby={consentInvalid ? "newsletter-consent-error" : undefined}
          className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]"
        />
        <label htmlFor="newsletter-consent" className="text-sm leading-relaxed text-foreground">
          I agree to receive updates from The Scholar and have read the{" "}
          <Link
            prefetch={false}
            href="/privacy"
            className="text-primary underline underline-offset-4"
          >
            Privacy Policy
          </Link>
          .
        </label>
      </div>
      {consentInvalid ? (
        <p id="newsletter-consent-error" className="mt-2 text-sm font-medium text-danger">
          {newsletterMessages.consent}
        </p>
      ) : null}
      {status === "error" || status === "unavailable" ? (
        <p role="alert" className="mt-3 text-sm font-medium text-danger">
          {newsletterMessages[status]}
        </p>
      ) : null}
    </form>
  );
}
