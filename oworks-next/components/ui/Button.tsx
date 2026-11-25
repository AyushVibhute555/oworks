import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", href, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-sm text-[16px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 min-h-[44px] min-w-[44px] px-6";
    
    const variants = {
      primary: "bg-ink text-surface hover:bg-ink/90",
      secondary: "bg-transparent text-ink hover:text-ink/80 underline-offset-4 hover:underline px-0",
    };

    if (href) {
      return (
        <Link 
          href={href} 
          className={cn(baseStyles, variants[variant], className)}
        >
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
