import { ArrowRight, ArrowUp } from "lucide-react";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { messages } from "@/shared/content/messages";
import { discoveryDestinations } from "@/shared/domain/query-slugs";
import { discoveryCategories } from "@/shared/domain/taxonomy";
import { BrandLogo } from "@/shared/ui/brand-logo";
import { OrganizationDetails } from "@/shared/ui/organization-details";

const exploreLinks = [
  { label: "Scholarships", href: "/scholarships" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Events", href: "/events" },
  { label: "Free Learning", href: "/learning" },
  { label: "Resources", href: "/resources" },
  { label: "News", href: "/news" },
  { label: "Search", href: "/search" },
] as const;

const discoverLinks = discoveryCategories
  .filter((category) => category !== "Scholarships")
  .map((category) => ({ label: category, href: discoveryDestinations[category] }));

const organizationLinks = [
  { label: messages.footer.about, href: "/about" },
  { label: "Our Team", href: "/team" },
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
      <h2 className="font-sans text-[0.9375rem] font-semibold text-foreground-inverse">{title}</h2>
      <ul className="mt-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              prefetch={false}
              href={link.href}
              className="inline-flex min-h-10 items-center text-[0.9375rem] text-foreground-muted-inverse underline-offset-4 transition-colors duration-150 hover:text-foreground-inverse hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getUTCFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="on-inverse overflow-x-clip bg-surface-footer text-foreground-inverse">
      <div className="container-content pt-16 md:pt-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-[11ch] font-display text-[clamp(3rem,1.2rem+7.4vw,8.5rem)] leading-[0.95] tracking-[-0.02em] text-balance">
            {messages.brand.tagline}
          </p>
          <div className="max-w-sm lg:pb-3">
            <p className="text-lg leading-relaxed text-foreground-muted-inverse">
              {messages.brand.description}
            </p>
            <Link
              prefetch={false}
              href="/scholarships"
              className="group mt-6 inline-flex min-h-12 items-center gap-2 rounded-sm bg-accent px-6 text-[0.9375rem] font-semibold text-accent-foreground transition-colors duration-150 hover:bg-accent-hover"
            >
              Explore Scholarships
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>
        <div className="mt-14 grid gap-12 border-t border-border-inverse pt-10 md:mt-20 md:pt-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <BrandLogo surface="dark" />
            <OrganizationDetails inverse className="mt-6" />
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
            <FooterLinks title={messages.footer.explore} links={exploreLinks} />
            <FooterLinks title="Discover" links={discoverLinks} />
            <FooterLinks title={messages.footer.organization} links={organizationLinks} />
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-border-inverse py-6 text-sm text-foreground-muted-inverse">
          <p>
            © <CopyrightYear /> {messages.footer.copyright}
          </p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2 font-medium text-foreground-inverse underline-offset-4 hover:underline"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
