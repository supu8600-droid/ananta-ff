import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

type NeonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "destructive"
  | "ghost"
  | "outline";
type NeonSize = "sm" | "md" | "lg" | "xl";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NeonVariant;
  size?: NeonSize;
  fullWidth?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
}

const variantClasses: Record<NeonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:shadow-neon-glow hover:brightness-110 active:scale-[0.98]",
  secondary:
    "bg-secondary text-secondary-foreground hover:shadow-neon-glow-secondary hover:brightness-110 active:scale-[0.98]",
  accent:
    "bg-accent text-accent-foreground hover:shadow-neon-glow-accent hover:brightness-110 active:scale-[0.98]",
  destructive:
    "bg-destructive text-destructive-foreground hover:brightness-110 active:scale-[0.98]",
  ghost: "bg-transparent text-foreground hover:bg-muted/60 active:scale-[0.98]",
  outline:
    "bg-transparent border border-primary/60 text-primary hover:bg-primary/10 hover:shadow-neon-glow active:scale-[0.98]",
};

const sizeClasses: Record<NeonSize, string> = {
  sm: "px-4 py-2 text-xs rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3.5 text-base rounded-xl",
  xl: "px-8 py-4 text-lg rounded-2xl",
};

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      loading = false,
      icon,
      children,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-display font-semibold",
          "transition-all duration-200 cursor-pointer select-none",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none",
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && "w-full",
          className,
        )}
        {...props}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          icon
        )}
        {children}
      </button>
    );
  },
);
NeonButton.displayName = "NeonButton";
