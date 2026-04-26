import { NeonButton } from "@/components/ui/NeonButton";
import { CheckCircle2, Tag, XCircle } from "lucide-react";
import { useState } from "react";

const VALID_CODES: Record<string, { reward: number; description: string }> = {
  ANANTA50: { reward: 50, description: "Welcome bonus — ₹50 added to wallet!" },
  BATTLE100: {
    reward: 100,
    description: "Weekend warrior — ₹100 bonus unlocked!",
  },
  KILL25: { reward: 25, description: "Kill streak bonus — ₹25 credited!" },
  ELITE200: { reward: 200, description: "Elite player bonus — ₹200 added!" },
};

type State = "idle" | "loading" | "success" | "error";

export default function PromoCode() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const [reward, setReward] = useState(0);
  const [usedCodes, setUsedCodes] = useState<Set<string>>(new Set());

  const applyCode = () => {
    if (!code.trim()) return;
    setState("loading");
    const upper = code.trim().toUpperCase();

    setTimeout(() => {
      if (usedCodes.has(upper)) {
        setState("error");
        setMessage("This promo code has already been used.");
        return;
      }
      const found = VALID_CODES[upper];
      if (found) {
        setState("success");
        setReward(found.reward);
        setMessage(found.description);
        setUsedCodes((prev) => new Set([...prev, upper]));
      } else {
        setState("error");
        setMessage("Invalid promo code. Please check and try again.");
      }
    }, 800);
  };

  const reset = () => {
    setState("idle");
    setCode("");
    setMessage("");
    setReward(0);
  };

  return (
    <div
      className="bg-card border border-border/40 rounded-2xl p-5 space-y-4"
      data-ocid="promo_code.card"
    >
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-secondary/20 border border-secondary/30 flex items-center justify-center">
          <Tag className="w-5 h-5 text-secondary" />
        </div>
        <div>
          <p className="font-display font-black text-sm text-foreground">
            Promo Code
          </p>
          <p className="text-[11px] text-muted-foreground">
            Enter code to claim bonus
          </p>
        </div>
      </div>

      {/* Input row */}
      {state !== "success" ? (
        <div className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              if (state === "error") setState("idle");
            }}
            onKeyDown={(e) => e.key === "Enter" && applyCode()}
            placeholder="ENTER CODE"
            maxLength={20}
            className={`flex-1 bg-card border rounded-xl px-4 py-3 text-sm font-mono font-bold tracking-widest text-foreground placeholder:text-muted-foreground placeholder:font-normal placeholder:tracking-normal focus:outline-none transition-colors ${
              state === "error"
                ? "border-destructive/60 focus:border-destructive"
                : "border-border/40 focus:border-primary/60"
            }`}
            data-ocid="promo_code.input"
          />
          <NeonButton
            variant="secondary"
            size="md"
            disabled={!code.trim() || state === "loading"}
            loading={state === "loading"}
            onClick={applyCode}
            data-ocid="promo_code.apply_button"
          >
            Apply
          </NeonButton>
        </div>
      ) : null}

      {/* Feedback */}
      {state === "error" && (
        <div
          className="flex items-start gap-2.5 bg-destructive/10 border border-destructive/30 rounded-xl px-4 py-3"
          data-ocid="promo_code.error_state"
        >
          <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{message}</p>
        </div>
      )}

      {state === "success" && (
        <div
          className="flex flex-col gap-3 bg-accent/10 border border-accent/30 rounded-xl p-4"
          data-ocid="promo_code.success_state"
          style={{ boxShadow: "0 0 16px oklch(0.72 0.22 145 / 0.12)" }}
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-foreground">Code Applied!</p>
              <p className="text-xs text-muted-foreground mt-0.5">{message}</p>
            </div>
          </div>
          <div className="flex items-center justify-between bg-accent/10 rounded-lg px-3 py-2">
            <span className="text-xs text-muted-foreground">Bonus Added</span>
            <span
              className="font-display font-black text-lg text-accent"
              style={{ textShadow: "0 0 12px oklch(0.72 0.22 145 / 0.5)" }}
            >
              +₹{reward}
            </span>
          </div>
          <button
            type="button"
            onClick={reset}
            className="text-xs text-muted-foreground hover:text-foreground text-center underline underline-offset-2 transition-colors"
            data-ocid="promo_code.apply_another_button"
          >
            Apply another code
          </button>
        </div>
      )}
    </div>
  );
}
