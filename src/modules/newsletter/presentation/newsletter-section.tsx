import {
  NewsletterForm,
  type NewsletterStatus,
} from "@/modules/newsletter/presentation/newsletter-form";
import { Container, TitleMark } from "@/shared/ui/layout";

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
      className="scroll-mt-6 bg-surface-sand py-16 md:py-24"
    >
      <Container className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <h2
            id="newsletter-heading"
            className="max-w-[14ch] text-[clamp(2.125rem,1.5rem+2.4vw,3.75rem)] leading-[1.06] text-primary"
          >
            Stay updated with new <TitleMark>opportunities</TitleMark>
          </h2>
          <p className="mt-4 max-w-md text-lg text-foreground">
            Updates about scholarships, events and learning resources.
          </p>
        </div>
        <NewsletterForm policyVersion={policyVersion} status={status} />
      </Container>
    </section>
  );
}
