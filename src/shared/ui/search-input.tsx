import { Search } from "lucide-react";
import type { InputHTMLAttributes } from "react";
import { messages } from "@/shared/content/messages";
import { clsx as cn } from "clsx";

type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  id: string;
  label?: string;
  hideLabel?: boolean;
};

export function SearchInput({
  id,
  label = messages.navigation.searchLabel,
  hideLabel = true,
  className,
  placeholder = messages.navigation.searchPlaceholder,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "mb-2 block text-sm font-semibold"}>
        {label}
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 left-3 size-4 text-foreground-muted"
      />
      <input
        id={id}
        type="search"
        name={props.name ?? "q"}
        placeholder={placeholder}
        minLength={2}
        maxLength={100}
        className="min-h-11 w-full rounded-sm border border-border-strong bg-surface pr-3 pl-10 text-base text-foreground placeholder:text-foreground-muted hover:border-primary focus-visible:border-primary"
        {...props}
      />
    </div>
  );
}

export function SearchForm({
  id,
  action = "/search",
  className,
  buttonLabel = messages.navigation.search,
  placeholder,
  joined = false,
}: {
  id: string;
  action?: string;
  className?: string;
  buttonLabel?: string;
  placeholder?: string;
  joined?: boolean;
}) {
  return (
    <form
      role="search"
      action={action}
      method="get"
      className={cn(
        "flex flex-col sm:flex-row",
        joined
          ? "border border-border-strong bg-surface p-1.5 shadow-md focus-within:border-primary"
          : "gap-2",
        className,
      )}
    >
      <SearchInput
        id={id}
        className={cn(
          "min-w-0 flex-1",
          joined && "[&_input]:border-transparent [&_input]:hover:border-transparent",
        )}
        {...(placeholder ? { placeholder } : {})}
      />
      <button
        type="submit"
        className="mt-1.5 inline-flex min-h-11 items-center justify-center rounded-sm border border-accent bg-accent px-4 text-sm font-semibold text-accent-foreground transition-colors duration-150 hover:bg-accent-hover sm:mt-0 sm:px-6"
      >
        {buttonLabel}
      </button>
    </form>
  );
}
