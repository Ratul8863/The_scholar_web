import { SubmitButton } from "@/shared/ui/submit-button";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { unsubscribeNewsletterPreview } from "@/modules/catalog/presentation/demonstration-actions";
import { Container } from "@/shared/ui/layout";
import { firstParam, type SearchParams } from "@/shared/ui/query-params";

export const metadata: Metadata = {
  title: "Unsubscribe from updates",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

async function UnsubscribeContent({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const token = firstParam(params.token) ?? "";
  const result = firstParam(params.result);

  let message: string | null = null;
  if (result === "done") message = "Demonstration only. No subscription was changed.";
  else if (result === "error") message = "Demonstration only. The request could not be completed.";
  else if (result === "unavailable") message = "The unsubscribe demonstration is unavailable.";
  else if (result === "missing" || (!result && !token)) {
    message = "This unsubscribe link does not include a token. No subscriber information is shown.";
  }

  return (
    <div className="bg-surface-sand">
      <Container className="flex min-h-[34rem] flex-col justify-center py-16 md:py-24">
        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.5rem,1.7rem+3.4vw,4.75rem)] leading-tight text-primary">
            Unsubscribe from updates
          </h1>
          {message ? (
            <p role={result === "done" ? "status" : "alert"} className="mt-5 text-lg">
              {message}
            </p>
          ) : (
            <>
              <p className="mt-5 text-foreground">
                Select the button below if you no longer want to receive newsletter updates.
              </p>
              <p className="mt-2 text-sm text-foreground">
                Demonstration only. This preview does not change subscription data.
              </p>
              <form action={unsubscribeNewsletterPreview} className="mt-7">
                <input type="hidden" name="token" value={token} />
                <SubmitButton
                  pendingLabel="Unsubscribing…"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-primary px-6 text-sm font-semibold text-primary-foreground sm:w-auto"
                >
                  Unsubscribe
                </SubmitButton>
              </form>
            </>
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

export default function NewsletterUnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense fallback={<Container className="min-h-dvh py-14" />}>
      <UnsubscribeContent searchParams={searchParams} />
    </Suspense>
  );
}
