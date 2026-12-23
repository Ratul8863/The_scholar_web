import {
  NewsletterForm,
  type NewsletterStatus,
} from "@/modules/newsletter/presentation/newsletter-form";
import { Container } from "@/shared/ui/layout";

export function NewsletterSection({
  policyVersion,
  status,
}: {
  policyVersion: string;
  status?: NewsletterStatus | undefined;
}) {
  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="relative scroll-mt-6 overflow-hidden bg-surface-muted py-12 md:py-16 lg:py-20"
    >
      <Container className="relative grid overflow-hidden lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="on-inverse bg-surface-inverse px-6 py-9 text-foreground-inverse sm:px-10 lg:px-12 lg:py-14">
          <h2
            id="newsletter-heading"
            className="max-w-[16ch] font-display text-3xl leading-[1.08] font-normal text-foreground-inverse md:text-[2.75rem]"
          >
            Stay updated with new opportunities
          </h2>
          <p className="mt-4 max-w-md text-foreground-muted-inverse md:text-lg">
            Get updates about scholarships, events and learning resources.
          </p>
        </div>
        <div className="flex items-center bg-surface px-6 py-8 sm:px-10 lg:px-12 lg:py-12 [&_form]:my-auto">
          <div className="w-full">
            <NewsletterForm policyVersion={policyVersion} status={status} />
          </div>
        </div>
      </Container>
    </section>
  );
}
