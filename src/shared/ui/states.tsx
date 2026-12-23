import { AlertTriangle, Inbox, SearchX } from "lucide-react";
import type { ReactNode } from "react";
import { messages } from "@/shared/content/messages";
import { cn } from "@/shared/ui/lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block animate-pulse rounded-sm bg-border motion-reduce:animate-none",
        className,
      )}
    />
  );
}

export function CardSkeleton({ label = messages.common.loading }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="border-t border-border py-6">
      <span className="sr-only">{label}</span>
      <div className="grid gap-5 md:grid-cols-[10rem_1fr]">
        <Skeleton className="aspect-[4/3] w-full" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    </div>
  );
}

type StateProps = {
  title: string;
  description?: ReactNode | undefined;
  action?: ReactNode | undefined;
  icon?: ReactNode | undefined;
  className?: string | undefined;
};

function StatePanel({
  title,
  description,
  action,
  icon,
  className,
  role,
}: StateProps & { role?: "alert" | "status" }) {
  return (
    <div
      role={role}
      className={cn(
        "flex flex-col items-start gap-4 border border-border bg-surface-muted p-6 md:p-8",
        className,
      )}
    >
      {icon ? <span className="text-primary">{icon}</span> : null}
      <div>
        <p className="font-heading text-xl font-bold text-primary">{title}</p>
        {description ? <div className="mt-2 text-foreground-muted">{description}</div> : null}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({
  title = messages.states.emptyTitle,
  description = messages.states.emptyDescription,
  action,
  className,
}: Partial<StateProps>) {
  return (
    <StatePanel
      role="status"
      title={title}
      description={description}
      action={action}
      icon={<SearchX aria-hidden="true" className="size-7" />}
      className={className}
    />
  );
}

export function ErrorState({
  title = messages.states.errorTitle,
  description = messages.states.errorDescription,
  action,
  className,
}: Partial<StateProps>) {
  return (
    <StatePanel
      role="alert"
      title={title}
      description={description}
      action={action}
      icon={<AlertTriangle aria-hidden="true" className="size-7" />}
      className={cn("border-l-danger", className)}
    />
  );
}

export function UnavailableState(props: StateProps) {
  return (
    <StatePanel role="status" icon={<Inbox aria-hidden="true" className="size-7" />} {...props} />
  );
}
