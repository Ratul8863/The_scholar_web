import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/shared/ui/lib/cn";

export function SectionLink({
  href,
  children,
  inverse = false,
  className,
}: {
  href: string;
  children: string;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <Link
      prefetch={false}
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold underline-offset-[6px] hover:underline transition-colors duration-150",
        inverse ? "text-foreground-inverse" : "text-primary",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none"
      />
    </Link>
  );
}
