import type { HTMLAttributes, ReactNode } from "react";
import { messages } from "@/shared/content/messages";
import { cn } from "@/shared/ui/lib/cn";

export function Container({
  className,
  width = "content",
  ...props
}: HTMLAttributes<HTMLDivElement> & { width?: "content" | "reading" }) {
  return (
    <div
      className={cn(width === "reading" ? "container-reading" : "container-content", className)}
      {...props}
    />
  );
}

export function Section({
  className,
  tone = "white",
  children,
  ...props
}: HTMLAttributes<HTMLElement> & { tone?: "white" | "muted" | "navy" | "midnight" }) {
  return (
    <section
      className={cn(
        "py-16 md:py-24",
        tone === "muted" && "bg-surface-muted",
        tone === "navy" && "on-inverse bg-surface-inverse text-foreground-inverse",
        tone === "midnight" && "on-inverse bg-surface-midnight text-foreground-inverse",
        tone === "white" && "bg-background",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only z-[100] rounded-sm bg-accent px-4 py-3 font-semibold text-accent-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {messages.navigation.skipToContent}
    </a>
  );
}

/** Gold mark on the main word of a homepage section title. */
export function TitleMark({ children }: { children: ReactNode }) {
  return <span className="bg-accent px-[0.12em] text-primary">{children}</span>;
}

type SectionHeadingProps = {
  title: ReactNode;
  description?: ReactNode | undefined;
  action?: ReactNode | undefined;
  as?: "h1" | "h2" | "h3";
  inverse?: boolean;
  id?: string | undefined;
  className?: string | undefined;
  contentClassName?: string | undefined;
  align?: "start" | "center";
  /** Homepage section titles are a step larger than titles on inner pages. */
  size?: "default" | "large";
};

export function SectionHeading({
  title,
  description,
  action,
  as: Heading = "h2",
  inverse = false,
  id,
  className,
  contentClassName,
  align = "start",
  size = "default",
}: SectionHeadingProps) {
  return (
    <div
      data-reveal="text"
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div
        className={cn(
          size === "large" ? "max-w-4xl" : "max-w-3xl",
          align === "center" && "mx-auto",
          contentClassName,
        )}
      >
        <Heading
          id={id}
          className={cn(
            "font-display font-normal tracking-[-0.01em]",
            size === "large"
              ? "text-[clamp(2.75rem,1.35rem+3.8vw,5rem)] leading-[1]"
              : Heading === "h1"
                ? "text-[clamp(2.25rem,1.5rem+2.6vw,3.75rem)] leading-[1.06]"
                : "text-[clamp(2.125rem,1.5rem+2.4vw,3.75rem)] leading-[1.06]",
            inverse ? "text-foreground-inverse" : "text-primary",
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p
            className={cn(
              "mt-4 max-w-xl text-base md:text-lg",
              inverse ? "text-foreground-muted-inverse" : "text-foreground-muted",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
