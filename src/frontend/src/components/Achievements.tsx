import { cn } from "@/lib/utils";
import { Lock, Trophy } from "lucide-react";
import { useState } from "react";

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress?: number;
  maxProgress?: number;
  category: "Combat" | "Tournament" | "Wallet" | "Social" | "Streak";
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
}

const BADGES: Badge[] = [
  {
    id: "b1",
    name: "First Blood",
    description: "Get your first kill",
    icon: "🎯",
    unlocked: true,
    category: "Combat",
    rarity: "Common",
  },
  {
    id: "b2",
    name: "Kill Machine",
    description: "Accumulate 100 kills",
    icon: "💀",
    unlocked: true,
    category: "Combat",
    rarity: "Rare",
    progress: 100,
    maxProgress: 100,
  },
  {
    id: "b3",
    name: "Headshot King",
    description: "Land 50 headshots",
    icon: "🎯",
    unlocked: false,
    category: "Combat",
    rarity: "Epic",
    progress: 32,
    maxProgress: 50,
  },
  {
    id: "b4",
    name: "Champion",
    description: "Win your first tournament",
    icon: "🏆",
    unlocked: true,
    category: "Tournament",
    rarity: "Rare",
  },
  {
    id: "b5",
    name: "Elite Winner",
    description: "Win 10 tournaments",
    icon: "👑",
    unlocked: false,
    category: "Tournament",
    rarity: "Legendary",
    progress: 3,
    maxProgress: 10,
  },
  {
    id: "b6",
    name: "Squad Leader",
    description: "Win a squad tournament as team captain",
    icon: "⚡",
    unlocked: true,
    category: "Tournament",
    rarity: "Epic",
  },
  {
    id: "b7",
    name: "Money Maker",
    description: "Earn ₹1,000 total",
    icon: "💰",
    unlocked: true,
    category: "Wallet",
    rarity: "Common",
  },
  {
    id: "b8",
    name: "Big Earner",
    description: "Earn ₹10,000 total",
    icon: "💎",
    unlocked: false,
    category: "Wallet",
    rarity: "Legendary",
    progress: 4250,
    maxProgress: 10000,
  },
  {
    id: "b9",
    name: "Social Butterfly",
    description: "Refer 5 friends",
    icon: "🦋",
    unlocked: false,
    category: "Social",
    rarity: "Rare",
    progress: 2,
    maxProgress: 5,
  },
  {
    id: "b10",
    name: "Recruiter",
    description: "Refer 10 friends",
    icon: "🤝",
    unlocked: false,
    category: "Social",
    rarity: "Epic",
    progress: 2,
    maxProgress: 10,
  },
  {
    id: "b11",
    name: "Hot Streak",
    description: "Login 7 days in a row",
    icon: "🔥",
    unlocked: true,
    category: "Streak",
    rarity: "Common",
  },
  {
    id: "b12",
    name: "Dedicated",
    description: "Login 30 days in a row",
    icon: "📅",
    unlocked: false,
    category: "Streak",
    rarity: "Epic",
    progress: 4,
    maxProgress: 30,
  },
];

const rarityColors: Record<Badge["rarity"], string> = {
  Common: "border-border/50 bg-muted/30",
  Rare: "border-secondary/40 bg-secondary/10",
  Epic: "border-primary/50 bg-primary/10",
  Legendary: "border-accent/60 bg-accent/15",
};

const rarityGlow: Record<Badge["rarity"], string> = {
  Common: "",
  Rare: "0 0 12px oklch(0.58 0.28 200 / 0.2)",
  Epic: "0 0 14px oklch(0.58 0.32 300 / 0.25)",
  Legendary: "0 0 18px oklch(0.72 0.22 145 / 0.3)",
};

const rarityTextColors: Record<Badge["rarity"], string> = {
  Common: "text-muted-foreground",
  Rare: "text-secondary",
  Epic: "text-primary",
  Legendary: "text-accent",
};

type CategoryFilter = "All" | Badge["category"];
const CATEGORIES: CategoryFilter[] = [
  "All",
  "Combat",
  "Tournament",
  "Wallet",
  "Social",
  "Streak",
];

interface AchievementsProps {
  compact?: boolean;
}

export default function Achievements({ compact = false }: AchievementsProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filtered = BADGES.filter(
    (b) => activeCategory === "All" || b.category === activeCategory,
  );
  const unlockedCount = BADGES.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-4" data-ocid="achievements.section">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center">
            <Trophy className="w-4 h-4 text-accent" />
          </div>
          {!compact && (
            <div>
              <p className="font-display font-black text-sm text-foreground">
                Achievements
              </p>
              <p className="text-[11px] text-muted-foreground">
                {unlockedCount}/{BADGES.length} unlocked
              </p>
            </div>
          )}
          {compact && (
            <p className="font-display font-black text-sm text-foreground">
              Achievements
            </p>
          )}
        </div>
        {!compact && (
          <div className="bg-accent/15 border border-accent/30 rounded-lg px-2.5 py-1">
            <span className="font-display font-bold text-xs text-accent">
              {unlockedCount}/{BADGES.length}
            </span>
          </div>
        )}
      </div>

      {/* Category filter */}
      <div
        className="flex gap-1.5 overflow-x-auto scrollbar-none"
        data-ocid="achievements.filter.tab"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            data-ocid={`achievements.filter.${cat.toLowerCase()}`}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Badge grid */}
      <div
        className={`grid gap-3 ${compact ? "grid-cols-3" : "grid-cols-2"}`}
        data-ocid="achievements.badges.list"
      >
        {filtered.map((badge, i) => (
          <div
            key={badge.id}
            data-ocid={`achievements.badge.${i + 1}`}
            className={cn(
              "relative flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all duration-200",
              badge.unlocked
                ? cn(
                    rarityColors[badge.rarity],
                    "hover:brightness-110 cursor-default",
                  )
                : "border-border/20 bg-muted/15 opacity-60",
            )}
            style={{
              boxShadow: badge.unlocked ? rarityGlow[badge.rarity] : "none",
            }}
          >
            {/* Lock overlay */}
            {!badge.unlocked && (
              <div className="absolute top-2 right-2">
                <Lock className="w-3 h-3 text-muted-foreground" />
              </div>
            )}

            {/* Icon */}
            <div
              className={cn(
                "text-2xl w-12 h-12 rounded-xl flex items-center justify-center",
                badge.unlocked ? "bg-card/60" : "bg-muted/30 grayscale",
              )}
            >
              {badge.icon}
            </div>

            {/* Name + rarity */}
            <div className="text-center min-w-0 w-full">
              <p
                className={`text-xs font-bold text-foreground truncate ${!badge.unlocked ? "opacity-60" : ""}`}
              >
                {badge.name}
              </p>
              <p
                className={`text-[10px] font-semibold mt-0.5 ${rarityTextColors[badge.rarity]} ${!badge.unlocked ? "opacity-50" : ""}`}
              >
                {badge.rarity}
              </p>
              {!compact && (
                <p className="text-[9px] text-muted-foreground mt-0.5 line-clamp-2 leading-tight">
                  {badge.description}
                </p>
              )}
            </div>

            {/* Progress bar for locked badges with progress */}
            {!badge.unlocked &&
              badge.progress !== undefined &&
              badge.maxProgress !== undefined && (
                <div
                  className="w-full"
                  data-ocid={`achievements.progress.${i + 1}`}
                >
                  <div className="flex justify-between mb-1">
                    <span className="text-[9px] text-muted-foreground">
                      Progress
                    </span>
                    <span className="text-[9px] text-muted-foreground">
                      {badge.progress >= 1000
                        ? `₹${badge.progress.toLocaleString()}`
                        : badge.progress}
                      /
                      {badge.maxProgress >= 1000
                        ? `₹${badge.maxProgress.toLocaleString()}`
                        : badge.maxProgress}
                    </span>
                  </div>
                  <div className="h-1 bg-muted/40 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, (badge.progress / badge.maxProgress) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              )}
          </div>
        ))}
      </div>
    </div>
  );
}
