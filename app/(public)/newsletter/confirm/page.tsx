import { SubmitButton } from "@/shared/ui/submit-button";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { confirmNewsletterPreview } from "@/modules/catalog/presentation/demonstration-actions";
import { Container } from "@/shared/ui/layout";
import { firstParam, type SearchParams } from "@/shared/ui/query-params";

export const metadata: Metadata = {
  title: "Confirm your subscription",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

const messages: Record<string, string> = {
  confirmed: "Demonstration only. No subscription was confirmed.",
  expired: "This confirmation link has expired.",
  used: "This confirmation link has already been used.",
  invalid: "This confirmation link is invalid.",
  missing: "This confirmation link is invalid because it does not include a token.",
  unavailable: "The confirmation demonstration is unavailable.",
};

async function ConfirmContent({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const token = firstParam(params.token) ?? "";
  const result = firstParam(params.result);
  const initialState = !result
    ? token === "sample-expired"
      ? "expired"
      : token === "sample-used"
        ? "used"
        : token === "sample-invalid"
          ? "invalid"
          : token
            ? "available"
            : "missing"
    : result;

  return (
    <div className="bg-surface-sand">
      <Container className="flex min-h-[34rem] flex-col justify-center py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.5rem,1.7rem+3.4vw,4.75rem)] leading-tight text-primary">
            Confirm your subscription
          </h1>
          {initialState === "available" ? (
            <>
              <p className="mt-5 text-foreground">
                Select the button below to confirm. Opening this page does not confirm a
                subscription.
              </p>
              <p className="mt-2 text-sm text-foreground">
                Demonstration only. This preview does not change subscription data.
              </p>
              <form action={confirmNewsletterPreview} className="mt-7">
                <input type="hidden" name="token" value={token} />
                <SubmitButton
                  pendingLabel="Confirming…"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-primary px-6 text-sm font-semibold text-primary-foreground sm:w-auto"
                >
                  Confirm subscription
                </SubmitButton>
              </form>
            </>
          ) : (
            <p
              role={initialState === "confirmed" ? "status" : "alert"}
              className="mt-5 text-lg text-foreground"
            >
              {messages[initialState] ?? messages.invalid}
            </p>
          )}
          <Link
            prefetch={false}
            href="/"
            className="mt-8 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
          >
            Go to homepage
          </Link>
        </div>
      </Container>
    </div>
  );
}

export default function NewsletterConfirmPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense fallback={<Container className="min-h-dvh py-14" />}>
      <ConfirmContent searchParams={searchParams} />
    </Suspense>
  );
}
