import Link from "next/link";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { Container } from "@/shared/ui/layout";

/** Reading layout for policies. The notice stays until the owner approves the text. */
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
    <article>
      <header className="on-inverse bg-surface-inverse text-foreground-inverse">
        <Container className="py-5 pb-12 md:py-8 md:pb-16">
          <Breadcrumb inverse items={[{ label: "Home", href: "/" }, { label: title }]} />
          <h1 className="mt-3 font-display text-[clamp(2.75rem,1.7rem+4.2vw,5.5rem)] leading-[0.98] tracking-[-0.02em]">
            {title}
          </h1>
          <div role="status" className="mt-6 max-w-2xl text-lg leading-relaxed">
            <p>{notice}</p>
            <p className="mt-2 text-base text-foreground-muted-inverse">
              The text below is a draft that describes how this preview behaves. It is not an
              official policy. Update date: not yet available.
            </p>
          </div>
        </Container>
      </header>
      <Container className="grid gap-10 py-12 md:py-20 lg:grid-cols-[17rem_minmax(0,42rem)] lg:gap-24">
        <nav aria-label="Contents" className="h-fit lg:sticky lg:top-8">
          <h2 className="text-lg font-semibold text-primary">Contents</h2>
          <ol className="mt-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-10 items-center text-[0.9375rem] text-foreground underline-offset-4 hover:underline"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          <div className="space-y-11">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="scroll-mt-8"
              >
                <h2
                  id={`${section.id}-heading`}
                  className="font-display text-[1.75rem] leading-tight text-primary md:text-[2rem]"
                >
                  {section.title}
                </h2>
                <p className="mt-3 text-[1.0625rem] leading-[1.7]">{section.description}</p>
              </section>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-2">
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
        </div>
      </Container>
    </article>
  );
}
