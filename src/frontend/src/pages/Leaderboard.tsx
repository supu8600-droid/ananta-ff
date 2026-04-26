import { Layout } from "@/components/Layout";
import { ShimmerCard } from "@/components/ui/ShimmerCard";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import type { LeaderboardEntry, LeaderboardType } from "@/types";
import { Crown, Flame, Medal, TrendingDown, TrendingUp } from "lucide-react";
import { useState } from "react";

// ── Mock data ──────────────────────────────────────────────────────────────────
const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    userId: "u1",
    username: "ZEUS_FF",
    earnings: 48200,
    kills: 1847,
    wins: 23,
  },
  {
    rank: 2,
    userId: "u2",
    username: "SHADOW_X",
    earnings: 36750,
    kills: 1521,
    wins: 18,
  },
  {
    rank: 3,
    userId: "u3",
    username: "NIGHTCRAWLER",
    earnings: 29100,
    kills: 1398,
    wins: 14,
  },
  {
    rank: 4,
    userId: "user-001",
    username: "ANANTA_PRO",
    earnings: 12450,
    kills: 3247,
    wins: 9,
  },
  {
    rank: 5,
    userId: "u5",
    username: "PHANTOM_KD",
    earnings: 11800,
    kills: 987,
    wins: 8,
  },
  {
    rank: 6,
    userId: "u6",
    username: "ULTRA_BEAST",
    earnings: 10500,
    kills: 934,
    wins: 7,
  },
  {
    rank: 7,
    userId: "u7",
    username: "VORTEX_99",
    earnings: 9200,
    kills: 867,
    wins: 6,
  },
  {
    rank: 8,
    userId: "u8",
    username: "DARKFIRE_G",
    earnings: 8600,
    kills: 812,
    wins: 6,
  },
  {
    rank: 9,
    userId: "u9",
    username: "LEGEND_GK",
    earnings: 7800,
    kills: 756,
    wins: 5,
  },
  {
    rank: 10,
    userId: "u10",
    username: "STORM_RUSH",
    earnings: 6900,
    kills: 723,
    wins: 4,
  },
];

// Stable trending flags (avoids random re-render issues)
const TRENDING_FLAGS = [
  true,
  false,
  true,
  true,
  false,
  true,
  false,
  true,
  false,
  true,
];

function getSorted(type: LeaderboardType): LeaderboardEntry[] {
  return [...MOCK_LEADERBOARD]
    .sort((a, b) => {
      if (type === "EARNINGS") return b.earnings - a.earnings;
      if (type === "KILLS") return b.kills - a.kills;
      return b.wins - a.wins;
    })
    .map((e, i) => ({ ...e, rank: i + 1 }));
}

function formatStat(entry: LeaderboardEntry, type: LeaderboardType): string {
  if (type === "EARNINGS") return `₹${entry.earnings.toLocaleString()}`;
  if (type === "KILLS") return `${entry.kills.toLocaleString()} kills`;
  return `${entry.wins} wins`;
}

// ── Podium card ────────────────────────────────────────────────────────────────
// Podium colors use raw oklch() values to stay within design-token system
// Gold: oklch(0.82 0.18 80)  Silver: oklch(0.72 0.05 220)  Bronze: oklch(0.70 0.14 50)
const PODIUM_STYLES = {
  1: {
    gradientStyle: {
      background:
        "linear-gradient(to bottom, oklch(0.82 0.18 80 / 0.18), oklch(0.82 0.18 80 / 0.06))",
      borderColor: "oklch(0.82 0.18 80 / 0.45)",
    },
    glow: "shadow-[0_0_18px_oklch(0.82_0.18_80/0.3)]",
    crownStyle: { color: "oklch(0.82 0.18 80)" } as React.CSSProperties,
    statStyle: { color: "oklch(0.88 0.14 80)" } as React.CSSProperties,
  },
  2: {
    gradientStyle: {
      background:
        "linear-gradient(to bottom, oklch(0.72 0.05 220 / 0.14), oklch(0.72 0.05 220 / 0.04))",
      borderColor: "oklch(0.72 0.05 220 / 0.35)",
    },
    glow: "shadow-[0_0_10px_oklch(0.72_0.05_220/0.15)]",
    crownStyle: { color: "oklch(0.72 0.05 220)" } as React.CSSProperties,
    statStyle: { color: "oklch(0.78 0.04 220)" } as React.CSSProperties,
  },
  3: {
    gradientStyle: {
      background:
        "linear-gradient(to bottom, oklch(0.70 0.14 50 / 0.14), oklch(0.70 0.14 50 / 0.04))",
      borderColor: "oklch(0.70 0.14 50 / 0.35)",
    },
    glow: "shadow-[0_0_12px_oklch(0.70_0.14_50/0.2)]",
    crownStyle: { color: "oklch(0.75 0.14 50)" } as React.CSSProperties,
    statStyle: { color: "oklch(0.80 0.12 50)" } as React.CSSProperties,
  },
} as const;

function PodiumCard({
  entry,
  pos,
  type,
}: {
  entry: LeaderboardEntry;
  pos: 1 | 2 | 3;
  type: LeaderboardType;
}) {
  const s = PODIUM_STYLES[pos];
  return (
    <div
      data-ocid={`leaderboard.podium.${pos}`}
      className={cn(
        "relative flex-1 rounded-xl border bg-card overflow-hidden",
        "flex flex-col items-center gap-1.5 p-3 transition-all duration-200",
        s.glow,
        pos === 1 && "scale-105 z-10",
      )}
      style={{
        background: s.gradientStyle.background,
        borderColor: s.gradientStyle.borderColor,
      }}
    >
      <Crown className="w-4 h-4" style={s.crownStyle} />
      <div
        className="w-11 h-11 rounded-full flex items-center justify-center font-display font-extrabold text-base border-2"
        style={{ borderColor: s.gradientStyle.borderColor }}
      >
        {entry.username[0]}
      </div>
      <p className="text-[10px] font-display font-bold text-foreground text-center truncate w-full">
        {entry.username.slice(0, 11)}
      </p>
      <p
        className="text-[10px] font-mono font-bold text-center"
        style={s.statStyle}
      >
        {formatStat(entry, type)}
      </p>
      <div className="absolute top-1 right-1.5 text-[9px] font-bold text-muted-foreground">
        #{pos}
      </div>
    </div>
  );
}

// ── Rank Row ───────────────────────────────────────────────────────────────────
function RankRow({
  entry,
  type,
  isCurrentUser,
  trendUp,
  idx,
}: {
  entry: LeaderboardEntry;
  type: LeaderboardType;
  isCurrentUser: boolean;
  trendUp: boolean;
  idx: number;
}) {
  return (
    <div
      data-ocid={`leaderboard.item.${idx}`}
      className={cn(
        "flex items-center gap-3 px-3 py-3 rounded-xl border transition-all duration-200",
        isCurrentUser
          ? "bg-primary/10 border-primary/40 shadow-[0_0_14px_oklch(var(--primary)/0.15)]"
          : "bg-card border-border/40 hover:border-border/60",
      )}
    >
      <div
        className={cn(
          "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-sm font-display font-bold",
          "bg-muted/60 text-muted-foreground",
        )}
      >
        {entry.rank}
      </div>
      <div
        className={cn(
          "w-9 h-9 rounded-full shrink-0 flex items-center justify-center font-display font-bold text-sm border",
          isCurrentUser
            ? "bg-primary/20 border-primary/50 text-primary"
            : "bg-muted/40 border-border/40 text-foreground",
        )}
      >
        {entry.username[0]}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm font-display font-bold truncate",
            isCurrentUser ? "text-primary" : "text-foreground",
          )}
        >
          {entry.username}
          {isCurrentUser && (
            <span className="ml-1.5 text-[9px] font-mono text-primary/70 uppercase tracking-wider">
              (You)
            </span>
          )}
        </p>
      </div>
      <div className="text-right shrink-0 flex flex-col items-end gap-0.5">
        <p
          className={cn(
            "text-sm font-mono font-bold",
            type === "EARNINGS" ? "text-accent" : "text-foreground",
          )}
        >
          {type === "EARNINGS"
            ? `₹${entry.earnings.toLocaleString()}`
            : type === "KILLS"
              ? entry.kills.toLocaleString()
              : entry.wins}
        </p>
        {trendUp ? (
          <TrendingUp className="w-3 h-3 text-accent" />
        ) : (
          <TrendingDown className="w-3 h-3 text-destructive" />
        )}
      </div>
    </div>
  );
}

// ── Shimmer ────────────────────────────────────────────────────────────────────
function LeaderboardShimmer() {
  const ids = ["ls1", "ls2", "ls3", "ls4", "ls5"];
  return (
    <div className="space-y-2" data-ocid="leaderboard.loading_state">
      {ids.map((id) => (
        <ShimmerCard key={id} showAvatar lines={1} />
      ))}
    </div>
  );
}

// ── Tabs config ────────────────────────────────────────────────────────────────
const TABS: { id: LeaderboardType; label: string; icon: React.ReactNode }[] = [
  {
    id: "EARNINGS",
    label: "Earnings",
    icon: <Flame className="w-3.5 h-3.5" />,
  },
  { id: "KILLS", label: "Kills", icon: <Medal className="w-3.5 h-3.5" /> },
  { id: "WINS", label: "Wins", icon: <Crown className="w-3.5 h-3.5" /> },
];

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function LeaderboardPage() {
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState<LeaderboardType>("EARNINGS");
  const [loading] = useState(false);

  const entries = getSorted(activeTab);
  const top3 = entries.slice(0, 3) as [
    LeaderboardEntry,
    LeaderboardEntry,
    LeaderboardEntry,
  ];
  const rest = entries.slice(3);
  const currentUserId = profile?.id ?? "";
  const currentUserEntry = entries.find((e) => e.userId === currentUserId);

  return (
    <Layout contentClassName="pt-4 pb-6">
      <div className="mb-4 px-1" data-ocid="leaderboard.page">
        <h1 className="text-2xl font-display font-extrabold text-foreground">
          Leaderboard
        </h1>
        <p className="text-sm text-muted-foreground">Top players this season</p>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1.5 bg-muted/40 border border-border/40 rounded-xl p-1 mb-5"
        data-ocid="leaderboard.tab"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            data-ocid={`leaderboard.tab.${tab.id.toLowerCase()}`}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-display font-semibold transition-all duration-200",
              activeTab === tab.id
                ? "bg-primary text-primary-foreground shadow-[0_0_12px_oklch(var(--primary)/0.3)]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <LeaderboardShimmer />
      ) : (
        <>
          {/* Podium: 2nd | 1st | 3rd */}
          <div className="flex items-end gap-2 mb-5">
            <PodiumCard entry={top3[1]} pos={2} type={activeTab} />
            <PodiumCard entry={top3[0]} pos={1} type={activeTab} />
            <PodiumCard entry={top3[2]} pos={3} type={activeTab} />
          </div>

          {/* Current user rank banner (if not in top 3) */}
          {currentUserEntry && currentUserEntry.rank > 3 && (
            <div
              className="flex items-center gap-3 bg-primary/8 border border-primary/25 rounded-xl px-3 py-2.5 mb-4"
              data-ocid="leaderboard.my_rank"
            >
              <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                Your Rank
              </span>
              <span className="text-primary font-display font-extrabold text-xl">
                #{currentUserEntry.rank}
              </span>
              <span className="flex-1 text-sm font-display font-bold text-foreground truncate">
                {currentUserEntry.username}
              </span>
              <span
                className={cn(
                  "text-sm font-mono font-bold shrink-0",
                  activeTab === "EARNINGS" ? "text-accent" : "text-foreground",
                )}
              >
                {formatStat(currentUserEntry, activeTab)}
              </span>
            </div>
          )}

          {/* Ranked list */}
          <div className="space-y-2">
            {rest.map((entry, i) => (
              <RankRow
                key={entry.userId}
                entry={entry}
                type={activeTab}
                isCurrentUser={entry.userId === currentUserId}
                trendUp={TRENDING_FLAGS[i % TRENDING_FLAGS.length]}
                idx={i + 4}
              />
            ))}
          </div>
        </>
      )}
    </Layout>
  );
}
