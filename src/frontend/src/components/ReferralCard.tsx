import { cn } from "@/lib/utils";
import { Check, Copy, Gift, Users } from "lucide-react";
import { useState } from "react";

interface ReferralCardProps {
  referralCode: string;
  className?: string;
}

export function ReferralCard({ referralCode, className }: ReferralCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-4",
        "shadow-[0_0_24px_oklch(var(--primary)/0.12)]",
        className,
      )}
      data-ocid="referral.card"
    >
      <div className="absolute -top-6 -right-6 w-28 h-28 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
          <Gift className="w-4 h-4 text-primary" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            Referral Code
          </p>
          <p className="text-[10px] text-muted-foreground">
            Earn ₹50 per friend who joins
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1 bg-muted/60 border border-border/60 rounded-xl px-4 py-2.5 font-mono text-base font-bold text-foreground tracking-widest text-center">
          {referralCode}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          data-ocid="referral.copy_button"
          className={cn(
            "shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200",
            copied
              ? "bg-accent/20 border border-accent/50 text-accent"
              : "bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 active:scale-95",
          )}
          aria-label="Copy referral code"
        >
          {copied ? (
            <Check className="w-4 h-4" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>

      <div className="flex items-center gap-1.5 mt-3">
        <Users className="w-3 h-3 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">
          Share &amp; earn bonus on every signup + first deposit
        </span>
      </div>
    </div>
  );
}
