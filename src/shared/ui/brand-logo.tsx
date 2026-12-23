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
 * The header plate fills the navigation height. The logo artwork is unchanged.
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
        placement === "header" && "h-9 w-auto md:h-11",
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
          placement === "header" ? "h-full px-4 sm:px-6" : "rounded-sm px-4 py-3",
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
