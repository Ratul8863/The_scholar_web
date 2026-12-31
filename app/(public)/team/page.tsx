import type { Metadata } from "next";
import Image from "next/image";
import { teamGroups } from "@/shared/content/team";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { Container } from "@/shared/ui/layout";

export const metadata: Metadata = {
  title: "Our Team",
  description: "The people who lead and support the work of The Scholar.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <header
        data-opening="midnight"
        className="on-inverse bg-surface-midnight text-foreground-inverse"
      >
        <Container className="pt-5 pb-14 md:pt-8 md:pb-20">
          <Breadcrumb inverse items={[{ label: "Home", href: "/" }, { label: "Our Team" }]} />
          <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(2.75rem,1.4rem+6vw,7rem)] leading-[0.98] tracking-[-0.02em]">
            Our Team
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted-inverse md:text-xl">
            The people who lead and support the work of The Scholar.
          </p>
        </Container>
      </header>

      {teamGroups.map((group, index) => (
        <section
          key={group.id}
          aria-labelledby={group.id}
          className={index % 2 === 1 ? "bg-surface-muted" : undefined}
        >
          <Container className="py-16 md:py-24">
            <h2
              id={group.id}
              className="max-w-[16ch] font-display text-[clamp(2.125rem,1.5rem+2.4vw,3.75rem)] leading-[1.06] text-primary"
            >
              {group.title}
            </h2>
            <ul
              className={
                group.id === "executive-leadership"
                  ? "mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5"
                  : "mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
              }
            >
              {group.members.map((member) => (
                <li key={member.name}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-sand">
                    <Image
                      src={member.photo}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes={
                        group.id === "executive-leadership"
                          ? "(min-width: 1024px) 16vw, (min-width: 640px) 40vw, 90vw"
                          : "(min-width: 1024px) 28vw, (min-width: 640px) 40vw, 90vw"
                      }
                      className="object-cover"
                      style={{ objectPosition: member.photoPosition }}
                    />
                  </div>
                  <p className="mt-4 text-xl leading-snug font-semibold text-primary">
                    {member.name}
                  </p>
                  <p className="mt-1 text-[0.9375rem] text-foreground-muted">
                    {member.designation}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}
    </>
  );
}
