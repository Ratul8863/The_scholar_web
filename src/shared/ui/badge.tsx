import { cva, type VariantProps } from "class-variance-authority";
import {
  AlertCircle,
  BadgeCheck,
  Ban,
  CalendarClock,
  CircleCheck,
  CircleHelp,
  Clock,
  Megaphone,
  type LucideIcon,
} from "lucide-react";
import type { HTMLAttributes } from "react";
import { cn } from "@/shared/ui/lib/cn";

export const badgeVariants = cva(
  "inline-flex min-h-6 items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs font-semibold [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        neutral: "border-border bg-neutral-status-surface text-neutral-status",
        navy: "border-primary bg-primary text-primary-foreground",
        category: "border-border bg-surface text-primary",
        gold: "border-accent bg-accent text-accent-foreground",
        success: "border-success/30 bg-success-surface text-success",
        warning: "border-warning/30 bg-warning-surface text-warning",
        danger: "border-danger/30 bg-danger-surface text-danger",
        info: "border-info/20 bg-info-surface text-info",
        outline: "border-border-strong bg-transparent text-foreground",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants> & {
    icon?: LucideIcon | undefined;
  };

export function Badge({ className, tone, icon: Icon, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone }), className)} {...props}>
      {Icon ? <Icon aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export function CategoryBadge({ children }: { children: React.ReactNode }) {
  return <Badge tone="category">{children}</Badge>;
}

const statusConfig = {
  open: { label: "Open", tone: "success", icon: CircleCheck },
  "closing-soon": { label: "Closing soon", tone: "warning", icon: Clock },
  upcoming: { label: "Upcoming", tone: "info", icon: CalendarClock },
  closed: { label: "Closed", tone: "neutral", icon: Ban },
  unknown: { label: "Unknown", tone: "neutral", icon: CircleHelp },
  rolling: { label: "Rolling", tone: "info", icon: CalendarClock },
  cancelled: { label: "Cancelled", tone: "danger", icon: AlertCircle },
  completed: { label: "Completed", tone: "neutral", icon: CircleCheck },
  ongoing: { label: "Ongoing", tone: "success", icon: CircleCheck },
  "registration-open": { label: "Registration open", tone: "success", icon: CircleCheck },
  "registration-closed": { label: "Registration closed", tone: "neutral", icon: Ban },
  verified: { label: "Verified", tone: "success", icon: BadgeCheck },
  sponsored: { label: "Sponsored", tone: "gold", icon: Megaphone },
} as const satisfies Record<
  string,
  { label: string; tone: VariantProps<typeof badgeVariants>["tone"]; icon: LucideIcon }
>;

export type StatusName = keyof typeof statusConfig;

export function StatusBadge({ status, label }: { status: StatusName; label?: string }) {
  const config = statusConfig[status];
  return (
    <Badge tone={config.tone} icon={config.icon}>
      {label ?? config.label}
    </Badge>
  );
}
