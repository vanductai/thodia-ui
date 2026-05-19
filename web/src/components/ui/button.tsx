import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-accent text-surface hover:opacity-90",
      secondary: "bg-surface text-text-main border border-border-strong hover:bg-bg",
      ghost: "bg-transparent text-text-main hover:bg-bg",
      danger: "bg-surface text-danger border border-danger hover:bg-danger hover:text-surface",
    };

    const sizes = {
      sm: "h-8 px-3 text-[13px]",
      md: "h-9 px-4 text-[14px]",
      lg: "h-11 px-6 text-[15px]",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
