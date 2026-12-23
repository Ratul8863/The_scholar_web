import Image from "next/image";
import Link from "next/link";
import { messages } from "@/shared/content/messages";
import { clsx as cn } from "clsx";

const LOGO_WIDTH = 474;
const LOGO_HEIGHT = 235;

/**
 * Displays the original logo without recoloring it.
 * On navy surfaces the logo sits on a white plate because its navy artwork
 * is not visible against the navy background.
 * The header plate fills the navigation height, carries a gold base line and
 * has an angled right edge, following the homepage mockup. The logo artwork is unchanged.
 */
export function BrandLogo({
  surface = "light",
  linked = true,
  className,
  priority = false,
  placement = "inline",
}: {
  surface?: "light" | "dark";
  linked?: boolean;
  className?: string;
  priority?: boolean;
  placement?: "inline" | "header" | "drawer";
}) {
  const image = (
    <Image
      src="/brand/the-scholar-logo.svg"
      alt={linked ? "" : messages.brand.name}
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority={priority}
      unoptimized
      className={cn(
        placement === "header" && "h-8 w-auto sm:h-9 md:h-10",
        placement === "drawer" && "h-8 w-auto md:h-11",
        placement === "inline" && "h-10 w-auto md:h-11",
        className,
      )}
    />
  );

  const content =
    surface === "dark" ? (
      <span
        className={cn(
          "inline-flex items-center bg-surface",
          placement === "header"
            ? "header-logo-plate h-full pr-7 pl-3 sm:pr-9 sm:pl-5"
            : "px-3 py-2",
        )}
      >
        {image}
      </span>
    ) : (
      image
    );

  if (!linked) return content;

  return (
    <Link
      href="/"
      aria-label={messages.brand.homeLabel}
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center",
        placement === "header" && "self-stretch items-stretch",
      )}
    >
      {content}
    </Link>
  );
}
