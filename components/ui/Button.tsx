import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn/ui-style Button, restyled to DESIGN.md §8.
 * Pill, 48px tall (≥44px per SKILL.md). One `primary` per section.
 */
const buttonVariants = cva(
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 font-body text-base font-semibold transition-[background-color,color,box-shadow,transform] duration-200 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-accent text-accent-on shadow-soft hover:bg-accent-hover hover:shadow-lift",
        secondary: "text-fg shadow-[inset_0_0_0_1.5px_currentColor] hover:bg-fg hover:text-bg",
        highlight: "bg-highlight text-highlight-on hover:brightness-105 shadow-soft",
        ghost: "px-2 text-fg underline-offset-[6px] decoration-[1.5px] hover:underline",
      },
      size: {
        md: "",
        lg: "min-h-14 px-8 text-[1.0625rem]",
        icon: "size-12 px-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";

/** Arrow with a kolam dot that slides on hover (DESIGN.md §5 hover detail) */
export function ArrowDot() {
  return (
    <span aria-hidden="true" className="relative inline-flex h-4 w-5 items-center">
      <span className="absolute left-0 size-1.5 rounded-full bg-current transition-transform duration-300 ease-out-soft group-hover/btn:translate-x-3" />
      <svg viewBox="0 0 20 16" className="h-4 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l5 5-5 5M17 8H8" />
      </svg>
    </span>
  );
}

export { buttonVariants };
