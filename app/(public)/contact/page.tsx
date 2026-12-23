import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { submitContactPreview } from "@/modules/catalog/presentation/demonstration-actions";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { Field, Input, Textarea } from "@/shared/ui/form-controls";
import { Container } from "@/shared/ui/layout";
import { firstParam, paramValues, type SearchParams } from "@/shared/ui/query-params";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Send a message to The Scholar.",
  alternates: { canonical: "/contact" },
};

async function ContactContent({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const status = firstParam(params.contact);
  const invalid = new Set(paramValues(params.fields));

  return (
    <Container className="grid gap-10 py-6 md:py-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div>
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        <h1 className="mt-3 font-display text-[clamp(2.75rem,1.7rem+3.5vw,5rem)] leading-none text-primary">
          Contact Us
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground-muted">
          Send a message to The Scholar.
        </p>
        <section aria-labelledby="contact-details" className="mt-10 bg-surface-muted p-6">
          <h2 id="contact-details" className="font-heading text-xl font-bold text-primary">
            Contact information
          </h2>
          <p className="mt-3 text-foreground-muted">
            Official contact details will be published when they are approved.
          </p>
        </section>
      </div>
      <section
        id="contact-form"
        aria-labelledby="contact-form-heading"
        className="scroll-mt-6 border border-border p-5 sm:p-8"
      >
        <h2 id="contact-form-heading" className="font-heading text-2xl font-bold text-primary">
          Send a message
        </h2>
        <p className="mt-2 text-sm text-foreground-muted">
          Demonstration form. Messages are not sent or stored. See the{" "}
          <Link
            prefetch={false}
            href="/privacy"
            className="font-semibold text-primary underline underline-offset-4"
          >
            Privacy Policy
          </Link>
          .
        </p>
        {status === "success" ? (
          <p role="status" className="mt-5 bg-surface-muted px-4 py-3">
            Demonstration only. Your message was not sent or stored.
          </p>
        ) : null}
        {status === "error" ? (
          <p role="alert" className="mt-5 bg-surface-muted px-4 py-3 text-danger">
            Demonstration only. The message could not be submitted.
          </p>
        ) : null}
        {status === "unavailable" ? (
          <p role="status" className="mt-5 bg-surface-muted px-4 py-3">
            The contact demonstration is unavailable.
          </p>
        ) : null}
        {status === "invalid" ? (
          <p role="alert" className="mt-5 text-sm font-medium text-danger">
            Check the fields marked below.
          </p>
        ) : null}
        <form action={submitContactPreview} className="mt-6 space-y-5" noValidate>
          <Field
            id="contact-name"
            label="Name"
            error={invalid.has("name") ? "Enter your name, up to 100 characters." : undefined}
          >
            {(describedBy, isInvalid) => (
              <Input
                id="contact-name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
                aria-describedby={describedBy}
                aria-invalid={isInvalid}
              />
            )}
          </Field>
          <Field
            id="contact-email"
            label="Email"
            error={invalid.has("email") ? "Enter a valid email address." : undefined}
          >
            {(describedBy, isInvalid) => (
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-describedby={describedBy}
                aria-invalid={isInvalid}
              />
            )}
          </Field>
          <Field
            id="contact-subject"
            label="Subject (optional)"
            error={invalid.has("subject") ? "Use no more than 150 characters." : undefined}
          >
            {(describedBy, isInvalid) => (
              <Input
                id="contact-subject"
                name="subject"
                maxLength={150}
                aria-describedby={describedBy}
                aria-invalid={isInvalid}
              />
            )}
          </Field>
          <Field
            id="contact-message"
            label="Message"
            hint="Use between 10 and 5,000 characters."
            error={
              invalid.has("message")
                ? "Enter a message between 10 and 5,000 characters."
                : undefined
            }
          >
            {(describedBy, isInvalid) => (
              <Textarea
                id="contact-message"
                name="message"
                required
                aria-describedby={describedBy}
                aria-invalid={isInvalid}
              />
            )}
          </Field>
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover sm:w-auto"
          >
            Send message
          </button>
        </form>
      </section>
    </Container>
  );
}

export default function ContactPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <Suspense fallback={<Container className="min-h-[32rem] py-12" />}>
      <ContactContent searchParams={searchParams} />
    </Suspense>
  );
}
