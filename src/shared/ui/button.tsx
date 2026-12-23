import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/ui/lib/cn";

export const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border px-5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ease-standard disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover",
        accent:
          "border-accent bg-accent text-accent-foreground hover:border-accent-hover hover:bg-accent-hover",
        outline:
          "border-border-strong bg-surface text-primary hover:border-primary hover:bg-surface-muted",
        ghost: "border-transparent bg-transparent text-primary hover:bg-surface-muted",
        inverse:
          "border-foreground-inverse bg-transparent text-foreground-inverse hover:bg-inverse-hover",
        link: "min-h-0 border-transparent bg-transparent px-0 text-link underline decoration-accent decoration-2 underline-offset-4 hover:decoration-primary",
        danger: "border-danger bg-danger text-danger-foreground hover:opacity-90",
      },
      size: {
        sm: "min-h-11 px-4",
        md: "min-h-11 px-5",
        lg: "min-h-12 px-6 text-base",
        icon: "size-11 min-h-11 px-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...(asChild ? {} : { type: type ?? "button" })}
      {...props}
    />
  );
}
