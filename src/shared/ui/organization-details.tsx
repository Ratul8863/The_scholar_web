import { organization } from "@/shared/content/organization";
import { cn } from "@/shared/ui/lib/cn";
import { SocialIcon } from "@/shared/ui/social-icon";

export function OrganizationDetails({
  inverse = false,
  className,
}: {
  inverse?: boolean;
  className?: string;
}) {
  const linkClass = inverse
    ? "text-foreground-muted-inverse hover:text-accent"
    : "text-primary hover:text-accent";

  return (
    <div className={cn("text-[0.9375rem]", className)}>
      <p>
        <a
          href={`mailto:${organization.email}`}
          className={cn(
            "inline-flex min-h-10 items-center font-medium underline-offset-4 hover:underline",
            linkClass,
          )}
        >
          {organization.email}
        </a>
      </p>
      <ul className="mt-2 flex flex-wrap gap-1">
        {organization.social.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.label} (opens in a new tab)`}
              className={cn("inline-flex size-11 items-center justify-center", linkClass)}
            >
              <SocialIcon name={item.label} />
            </a>
          </li>
        ))}
      </ul>
      <p
        className={cn("mt-2", inverse ? "text-foreground-muted-inverse" : "text-foreground-muted")}
      >
        ESTD {organization.established}
      </p>
    </div>
  );
}
