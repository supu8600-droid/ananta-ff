import { cn } from "@/lib/utils";
import type { TournamentStatus, TransactionStatus } from "@/types";

type BadgeVariant =
  | "live"
  | "upcoming"
  | "completed"
  | "pending"
  | "success"
  | "failed"
  | "warning";

interface StatusBadgeProps {
  variant: BadgeVariant;
  label?: string;
  className?: string;
  pulseDot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  live: "bg-destructive/20 text-destructive border border-destructive/50",
  upcoming: "bg-secondary/20 text-secondary border border-secondary/40",
  completed: "bg-muted text-muted-foreground border border-border/40",
  pending: "bg-primary/20 text-primary border border-primary/40",
  success: "bg-accent/20 text-accent border border-accent/40",
  failed: "bg-destructive/20 text-destructive border border-destructive/40",
  warning: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40",
};

const defaultLabels: Record<BadgeVariant, string> = {
  live: "LIVE",
  upcoming: "UPCOMING",
  completed: "COMPLETED",
  pending: "PENDING",
  success: "SUCCESS",
  failed: "FAILED",
  warning: "WARNING",
};

export function StatusBadge({
  variant,
  label,
  className,
  pulseDot = false,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold tracking-wider uppercase",
        variantClasses[variant],
        className,
      )}
    >
      {(pulseDot || variant === "live") && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
        </span>
      )}
      {label ?? defaultLabels[variant]}
    </span>
  );
}

export function tournamentStatusToVariant(
  status: TournamentStatus,
): BadgeVariant {
  if (status === "LIVE") return "live";
  if (status === "UPCOMING") return "upcoming";
  return "completed";
}

export function txStatusToVariant(status: TransactionStatus): BadgeVariant {
  if (status === "COMPLETED") return "success";
  if (status === "FAILED") return "failed";
  return "pending";
}
