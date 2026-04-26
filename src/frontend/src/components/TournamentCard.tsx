import {
  StatusBadge,
  tournamentStatusToVariant,
} from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";
import type { Tournament } from "@/types";
import {
  Crosshair,
  MapPin,
  Shield,
  Swords,
  Timer,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

interface TournamentCardProps {
  tournament: Tournament;
  index: number;
  onJoin?: (tournament: Tournament) => void;
}

function useCountdown(targetDate: Date): string {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const update = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft("Started");
        return;
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      if (h > 0) setTimeLeft(`${h}H ${m}M`);
      else if (m > 0) setTimeLeft(`${m}M ${s}S`);
      else setTimeLeft(`${s}S`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

function SlotProgressBar({ joined, total }: { joined: number; total: number }) {
  const pct = Math.min((joined / total) * 100, 100);
  const remaining = total - joined;
  const isAlmostFull = pct >= 80;

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs text-muted-foreground font-body flex items-center gap-1">
          <Users className="w-3 h-3" />
          Slots
        </span>
        <span
          className={cn(
            "text-xs font-mono font-bold",
            isAlmostFull ? "text-destructive" : "text-muted-foreground",
          )}
        >
          {remaining} left
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-muted/60 overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            isAlmostFull
              ? "bg-gradient-to-r from-destructive to-orange-500"
              : "bg-gradient-to-r from-secondary to-primary",
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
        <span>{joined} joined</span>
        <span>{total} total</span>
      </div>
    </div>
  );
}

const MODE_ICONS: Record<string, React.ReactNode> = {
  Squad: <Shield className="w-3 h-3" />,
  Duo: <Swords className="w-3 h-3" />,
  Solo: <Crosshair className="w-3 h-3" />,
};

export function TournamentCard({
  tournament,
  index,
  onJoin,
}: TournamentCardProps) {
  const countdown = useCountdown(tournament.matchStartTime);
  const badgeVariant = tournamentStatusToVariant(tournament.status);
  const isLive = tournament.status === "LIVE";
  const isCompleted = tournament.status === "COMPLETED";

  return (
    <div
      data-ocid={`tournament_card.item.${index}`}
      className={cn(
        "relative rounded-2xl overflow-hidden border transition-all duration-300",
        "bg-card hover:scale-[1.01] active:scale-[0.99]",
        isLive
          ? "border-destructive/40 shadow-[0_0_20px_oklch(var(--destructive)/0.15)]"
          : "border-border/40 hover:border-primary/30 hover:shadow-[0_0_20px_oklch(var(--primary)/0.1)]",
      )}
    >
      {/* Top neon line for LIVE cards */}
      {isLive && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-destructive to-transparent" />
      )}

      <div className="p-4 space-y-3">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <StatusBadge variant={badgeVariant} />
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-secondary/15 text-secondary border border-secondary/30">
                {MODE_ICONS[tournament.gameMode]}
                {tournament.gameMode.toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-muted text-muted-foreground border border-border/40">
                {tournament.roomType}
              </span>
            </div>
            <h3 className="font-display font-black text-base text-foreground leading-tight truncate">
              {tournament.title}
            </h3>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-muted-foreground shrink-0" />
              <span className="text-xs text-muted-foreground truncate">
                {tournament.map}
              </span>
            </div>
          </div>

          {/* Countdown */}
          {!isCompleted && (
            <div className="shrink-0 text-right">
              <div className="flex items-center gap-1 justify-end text-muted-foreground mb-0.5">
                <Timer className="w-3 h-3" />
                <span className="text-[10px]">
                  {isLive ? "Ends in" : "Starts in"}
                </span>
              </div>
              <span
                className={cn(
                  "font-mono font-black text-sm",
                  isLive ? "text-destructive" : "text-secondary",
                )}
              >
                {countdown}
              </span>
            </div>
          )}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-2">
          <StatBox
            icon={<Trophy className="w-3.5 h-3.5" />}
            label="Prize Pool"
            value={`₹${(tournament.prizePool / 1000).toFixed(0)}K`}
            valueClass="text-accent"
          />
          <StatBox
            icon={<Zap className="w-3.5 h-3.5" />}
            label="Entry Fee"
            value={
              tournament.entryFee === 0 ? "FREE" : `₹${tournament.entryFee}`
            }
            valueClass={
              tournament.entryFee === 0 ? "text-accent" : "text-destructive"
            }
          />
          <StatBox
            icon={<Crosshair className="w-3.5 h-3.5" />}
            label="Per Kill"
            value={`₹${tournament.perKillReward}`}
            valueClass="text-secondary"
          />
        </div>

        {/* Slot progress */}
        <SlotProgressBar
          joined={tournament.joinedCount}
          total={tournament.totalSlots}
        />

        {/* Join button */}
        {!isCompleted && (
          <button
            type="button"
            onClick={() => onJoin?.(tournament)}
            data-ocid={`tournament_card.join_button.${index}`}
            disabled={tournament.joinedCount >= tournament.totalSlots}
            className={cn(
              "w-full py-3 rounded-xl font-display font-black text-sm tracking-widest",
              "transition-all duration-200 active:scale-[0.98]",
              "disabled:opacity-40 disabled:cursor-not-allowed",
              isLive
                ? "bg-gradient-to-r from-destructive to-red-700 text-destructive-foreground shadow-[0_0_16px_oklch(var(--destructive)/0.4)] hover:shadow-[0_0_24px_oklch(var(--destructive)/0.6)]"
                : "bg-gradient-to-r from-primary to-violet-700 text-primary-foreground shadow-[0_0_16px_oklch(var(--primary)/0.4)] hover:shadow-[0_0_24px_oklch(var(--primary)/0.6)]",
            )}
          >
            {tournament.joinedCount >= tournament.totalSlots
              ? "FULL"
              : isLive
                ? "⚡ JOIN LIVE"
                : "JOIN TOURNAMENT"}
          </button>
        )}

        {isCompleted && (
          <div className="w-full py-2.5 rounded-xl bg-muted/40 border border-border/40 text-center">
            <span className="text-muted-foreground font-display font-semibold text-xs tracking-wider">
              TOURNAMENT ENDED
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function StatBox({
  icon,
  label,
  value,
  valueClass,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="bg-muted/40 border border-border/30 rounded-xl p-2.5 text-center">
      <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
        {icon}
        <span className="text-[9px] font-body uppercase tracking-wide">
          {label}
        </span>
      </div>
      <span
        className={cn("font-mono font-black text-sm leading-none", valueClass)}
      >
        {value}
      </span>
    </div>
  );
}
