import Link from "next/link";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { Container } from "@/shared/ui/layout";

export function LegalPage({
  title,
  notice,
  sections,
  links,
}: {
  title: string;
  notice: string;
  sections: { id: string; title: string; description: string }[];
  links: { href: string; label: string }[];
}) {
  return (
    <Container width="reading" className="py-6 md:py-12">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: title }]} />
      <article className="mt-4">
        <h1 className="font-display text-[clamp(2.5rem,1.6rem+3vw,4.25rem)] leading-[1.02] text-primary">
          {title}
        </h1>
        <div role="status" className="mt-8 bg-surface-muted p-6">
          <p className="font-heading text-lg font-bold text-primary">{notice}</p>
          <p className="mt-2 text-foreground-muted">
            The headings below outline the reading structure for this page. They are not official
            policy text, and no approved terms apply until the owner publishes approved content.
          </p>
          <p className="mt-2 text-sm text-foreground-muted">Update date: not yet available.</p>
        </div>
        <nav aria-label="Contents" className="mt-10">
          <h2 className="font-heading text-lg font-bold text-primary">Contents</h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-10 items-center text-primary underline underline-offset-4"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-10">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="scroll-mt-6 border-t border-border py-7"
            >
              <h2 id={`${section.id}-heading`} className="font-display text-2xl text-primary">
                {section.title}
              </h2>
              <p className="mt-3 leading-relaxed text-foreground-muted">{section.description}</p>
            </section>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6">
          {links.map((link) => (
            <Link
              key={link.href}
              prefetch={false}
              href={link.href}
              className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </article>
    </Container>
  );
}
