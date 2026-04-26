import { NeonButton } from "@/components/ui/NeonButton";
import { Calendar, Flame, Gift } from "lucide-react";
import { useEffect, useState } from "react";

const DAILY_REWARDS = [5, 10, 15, 20, 25, 35, 50];

function getDayLabel(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return d.toLocaleDateString("en-IN", { weekday: "short" }).slice(0, 2);
}

export default function DailyReward() {
  const [streak, setStreak] = useState(4);
  const [claimed, setClaimed] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!claimed) return;
    const reset = Date.now() + 86400000;
    const interval = setInterval(() => {
      const remaining = Math.max(0, reset - Date.now());
      setCooldown(Math.floor(remaining / 1000));
      if (remaining === 0) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [claimed]);

  const formatCooldown = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleClaim = () => {
    setClaimed(true);
    setStreak((prev) => Math.min(prev + 1, 7));
    setCooldown(86400);
  };

  const todayReward = DAILY_REWARDS[Math.min(streak, DAILY_REWARDS.length - 1)];

  return (
    <div
      className="bg-card border border-border/40 rounded-2xl p-5 space-y-4"
      style={{ boxShadow: "0 0 24px oklch(0.72 0.22 145 / 0.08)" }}
      data-ocid="daily_reward.card"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center">
            <Gift className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="font-display font-black text-sm text-foreground">
              Daily Login Reward
            </p>
            <p className="text-[11px] text-muted-foreground">
              Login every day to earn more
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-destructive/15 border border-destructive/30 rounded-lg px-2.5 py-1.5">
          <Flame className="w-3.5 h-3.5 text-destructive" />
          <span className="font-display font-bold text-xs text-destructive">
            {streak}
          </span>
        </div>
      </div>

      {/* Today's reward */}
      <div className="bg-accent/10 border border-accent/25 rounded-xl p-3 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
            Today's Reward
          </p>
          <p
            className="font-display font-black text-2xl text-accent mt-0.5"
            style={{ textShadow: "0 0 16px oklch(0.72 0.22 145 / 0.5)" }}
          >
            ₹{todayReward}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Day {streak + 1} of 7</p>
          <p className="text-xs text-accent font-semibold">
            +₹{todayReward} Bonus
          </p>
        </div>
      </div>

      {/* 7-day streak calendar */}
      <div data-ocid="daily_reward.streak_calendar">
        <div className="flex items-center gap-1.5 mb-2">
          <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Streak Calendar
          </p>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {DAILY_REWARDS.map((reward, idx) => {
            const isCompleted = idx < streak;
            const isToday = idx === streak;
            const isFuture = idx > streak;
            const dayOffset = streak - idx;
            const dayKey = `reward-day-${idx}`;
            return (
              <div
                key={dayKey}
                className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all ${
                  isToday
                    ? "bg-accent/20 border border-accent/50"
                    : isCompleted
                      ? "bg-muted/60 border border-border/30"
                      : "bg-muted/20 border border-border/20"
                }`}
                data-ocid={`daily_reward.day.${idx + 1}`}
              >
                <span className="text-[9px] font-bold uppercase text-muted-foreground">
                  {isToday
                    ? "Now"
                    : isCompleted
                      ? getDayLabel(dayOffset)
                      : `D${idx + 1}`}
                </span>
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    isCompleted
                      ? "bg-accent"
                      : isToday
                        ? "bg-accent/30 border border-accent/60"
                        : "bg-muted/40"
                  }`}
                >
                  {isCompleted ? (
                    <span className="text-[8px] text-accent-foreground font-bold">
                      ✓
                    </span>
                  ) : (
                    <span
                      className={`text-[8px] font-bold ${isToday ? "text-accent" : "text-muted-foreground"} ${isFuture ? "opacity-40" : ""}`}
                    >
                      {idx + 1}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[9px] font-bold ${isCompleted || isToday ? "text-accent" : "text-muted-foreground opacity-40"}`}
                >
                  ₹{reward}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Claim button */}
      {claimed ? (
        <div
          className="bg-muted/30 border border-border/30 rounded-xl p-3 text-center"
          data-ocid="daily_reward.cooldown"
        >
          <p className="text-xs text-muted-foreground mb-1 font-semibold">
            Next reward in
          </p>
          <p className="font-mono font-bold text-lg text-foreground">
            {formatCooldown(cooldown)}
          </p>
        </div>
      ) : (
        <NeonButton
          variant="accent"
          size="lg"
          fullWidth
          onClick={handleClaim}
          data-ocid="daily_reward.claim_button"
          className="bg-accent text-accent-foreground hover:brightness-110"
        >
          <Gift className="w-5 h-5" />
          Claim ₹{todayReward}
        </NeonButton>
      )}
    </div>
  );
}
