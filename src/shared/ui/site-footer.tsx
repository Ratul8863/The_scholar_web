import Link from "next/link";
import { cacheLife } from "next/cache";
import { messages } from "@/shared/content/messages";
import { BrandLogo } from "@/shared/ui/brand-logo";

const exploreLinks = [
  { label: "Scholarships", href: "/scholarships" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Events", href: "/events" },
  { label: "Free Learning", href: "/learning" },
  { label: "Resources", href: "/resources" },
] as const;

const organizationLinks = [
  { label: messages.footer.about, href: "/about" },
  { label: messages.footer.contact, href: "/contact" },
  { label: messages.footer.privacy, href: "/privacy" },
  { label: messages.footer.terms, href: "/terms" },
] as const;

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="font-heading text-base font-bold text-foreground-inverse">{title}</h2>
      <ul className="mt-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              prefetch={false}
              href={link.href}
              className="inline-flex min-h-10 items-center text-[0.9375rem] text-foreground-muted-inverse transition-colors duration-150 hover:text-foreground-inverse hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Social links and contact details are omitted until approved values are supplied.
 * They become editable settings in a later phase.
 */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getUTCFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="on-inverse bg-surface-footer text-foreground-inverse">
      <div className="container-content grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:gap-x-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,0.65fr)_minmax(0,0.65fr)] lg:gap-12 lg:py-20">
        <div className="col-span-2 max-w-2xl lg:col-span-1 lg:border-r lg:border-border-inverse lg:pr-12">
          <BrandLogo surface="dark" />
          <p className="mt-8 font-display text-[clamp(1.75rem,7vw,2.75rem)] leading-tight font-normal text-foreground-inverse">
            {messages.brand.tagline}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground-muted-inverse md:text-base">
            {messages.brand.description}
          </p>
        </div>
        <FooterLinks title={messages.footer.explore} links={exploreLinks} />
        <FooterLinks title={messages.footer.organization} links={organizationLinks} />
      </div>
      <div className="border-t border-border-inverse">
        <div className="container-content flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-foreground-muted-inverse">
          <p>
            © <CopyrightYear /> {messages.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
