import { SubmitButton } from "@/shared/ui/submit-button";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { submitContactPreview } from "@/modules/catalog/presentation/demonstration-actions";
import { previewImages } from "@/shared/content/preview-images";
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
    <div className="bg-surface-muted">
      <Container className="grid gap-10 py-5 pb-14 md:py-10 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <h1 className="mt-3 font-display text-[clamp(2.75rem,1.7rem+4.2vw,5.5rem)] leading-[0.98] tracking-[-0.02em] text-primary">
            Contact Us
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            Ask about a listing, tell us about something that looks wrong, or suggest a resource we
            should know about.
          </p>
          <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-lg lg:block">
            <Image
              src={previewImages.seminarListening.src}
              alt={previewImages.seminarListening.alt}
              fill
              priority
              fetchPriority="high"
              sizes="560px"
              className="object-cover"
            />
          </div>
          <section aria-labelledby="contact-details" className="mt-8">
            <h2 id="contact-details" className="text-lg font-semibold text-primary">
              Contact information
            </h2>
            <p className="mt-1 max-w-md">
              Official contact details will be published when they are approved. Until then, use
              this form to see how messages will work.
            </p>
          </section>
        </div>
        <section
          id="contact-form"
          aria-labelledby="contact-form-heading"
          className="h-fit scroll-mt-6 rounded-lg bg-surface p-6 sm:p-10 lg:mt-12"
        >
          <h2
            id="contact-form-heading"
            className="font-display text-[1.75rem] leading-tight text-primary md:text-[2.125rem]"
          >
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
            <p role="status" className="mt-5 rounded-sm bg-surface-muted px-4 py-3">
              Demonstration only. Your message was not sent or stored.
            </p>
          ) : null}
          {status === "error" ? (
            <p role="alert" className="mt-5 rounded-sm bg-surface-muted px-4 py-3 text-danger">
              Demonstration only. The message could not be submitted.
            </p>
          ) : null}
          {status === "unavailable" ? (
            <p role="status" className="mt-5 rounded-sm bg-surface-muted px-4 py-3">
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
            <SubmitButton
              pendingLabel="Sending…"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover sm:w-auto"
            >
              Send message
            </SubmitButton>
          </form>
        </section>
      </Container>
    </div>
  );
}

export default function ContactPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <Suspense fallback={<Container className="min-h-dvh py-12" />}>
      <ContactContent searchParams={searchParams} />
    </Suspense>
  );
}
