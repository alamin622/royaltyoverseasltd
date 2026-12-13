import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.1em] [&_svg]:shrink-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-orange text-navy-900 shadow-[0_10px_30px_-10px_rgb(243_156_31/0.7)] hover:-translate-y-0.5 hover:bg-[#ffab36] hover:shadow-[0_16px_40px_-12px_rgb(243_156_31/0.85)]",
        whatsapp:
          "bg-wa text-white shadow-[0_10px_30px_-10px_rgb(37_211_102/0.7)] hover:-translate-y-0.5 hover:bg-[#1ebe5a]",
        navy: "bg-navy-800 text-white hover:-translate-y-0.5 hover:bg-navy-700 dark:bg-white dark:text-navy-900 dark:hover:bg-gold-300",
        outline:
          "border border-border bg-surface text-fg hover:-translate-y-0.5 hover:border-orange hover:text-orange",
        ghostLight:
          "border border-white/25 bg-white/5 text-white backdrop-blur hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10",
        ghost: "text-fg hover:bg-surface-2",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-[15px]",
        lg: "h-14 px-8 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";
export { buttonVariants };
