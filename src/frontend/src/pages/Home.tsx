import { BannerSlider } from "@/components/BannerSlider";
import { Layout } from "@/components/Layout";
import { TournamentCard } from "@/components/TournamentCard";
import { ShimmerTournamentCard } from "@/components/ui/ShimmerCard";
import { useAuth } from "@/contexts/AuthContext";
import type { Tournament, TournamentStatus } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { ChevronRight, Gift, Plus, Swords, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

// ─── Sample Tournament Data ───────────────────────────────────────────────────

const now = Date.now();
const SAMPLE_TOURNAMENTS: Tournament[] = [
  {
    id: "t1",
    title: "ALPHA ELITE SERIES",
    gameMode: "Squad",
    map: "Bermuda",
    entryFee: 50,
    prizePool: 50000,
    perKillReward: 10,
    totalSlots: 100,
    joinedCount: 87,
    matchStartTime: new Date(now - 1000 * 60 * 12),
    status: "LIVE",
    roomType: "TPP",
  },
  {
    id: "t2",
    title: "BOOYAH SQUAD CUP",
    gameMode: "Squad",
    map: "Purgatory",
    entryFee: 30,
    prizePool: 25000,
    perKillReward: 8,
    totalSlots: 120,
    joinedCount: 64,
    matchStartTime: new Date(now + 1000 * 60 * 95),
    status: "UPCOMING",
    roomType: "FPP",
  },
  {
    id: "t3",
    title: "DUO BATTLE ROYALE",
    gameMode: "Duo",
    map: "Kalahari",
    entryFee: 20,
    prizePool: 10000,
    perKillReward: 5,
    totalSlots: 80,
    joinedCount: 46,
    matchStartTime: new Date(now + 1000 * 60 * 220),
    status: "UPCOMING",
    roomType: "TPP",
  },
  {
    id: "t4",
    title: "SOLO SNIPER SHOWDOWN",
    gameMode: "Solo",
    map: "Alpine",
    entryFee: 15,
    prizePool: 5000,
    perKillReward: 12,
    totalSlots: 48,
    joinedCount: 48,
    matchStartTime: new Date(now - 1000 * 60 * 90),
    status: "COMPLETED",
    roomType: "FPP",
  },
];

// ─── Types ────────────────────────────────────────────────────────────────────

type TabId = TournamentStatus;

const TABS: { id: TabId; label: string }[] = [
  { id: "LIVE", label: "LIVE" },
  { id: "UPCOMING", label: "UPCOMING" },
  { id: "COMPLETED", label: "COMPLETED" },
];

// ─── Quick Stat Box ───────────────────────────────────────────────────────────

function QuickStat({
  icon,
  label,
  value,
  valueClass,
  onClick,
  ocid,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueClass?: string;
  onClick?: () => void;
  ocid: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className="flex-1 flex flex-col items-center gap-1 py-3 px-2 bg-card border border-border/40 rounded-2xl hover:border-primary/30 hover:bg-card/80 transition-all duration-200 active:scale-[0.97]"
    >
      <span className="text-muted-foreground">{icon}</span>
      <span
        className={`font-mono font-black text-base leading-none ${valueClass ?? "text-foreground"}`}
      >
        {value}
      </span>
      <span className="text-[10px] text-muted-foreground font-body text-center leading-tight">
        {label}
      </span>
    </button>
  );
}

// ─── Tournament List ──────────────────────────────────────────────────────────

function TournamentList({
  tournaments,
  isLoading,
  activeTab,
  onJoin,
}: {
  tournaments: Tournament[];
  isLoading: boolean;
  activeTab: TabId;
  onJoin: (t: Tournament) => void;
}) {
  const filtered = tournaments.filter((t) => t.status === activeTab);

  if (isLoading) {
    return (
      <div className="space-y-3" data-ocid="tournament_list.loading_state">
        {(["sk1", "sk2"] as const).map((k) => (
          <ShimmerTournamentCard key={k} />
        ))}
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div
        data-ocid="tournament_list.empty_state"
        className="flex flex-col items-center justify-center py-14 gap-4 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-muted/40 border border-border/40 flex items-center justify-center">
          <Swords className="w-9 h-9 text-muted-foreground" />
        </div>
        <div className="space-y-1.5">
          <p className="text-foreground font-display font-bold text-lg">
            No {activeTab.toLowerCase()} tournaments
          </p>
          <p className="text-muted-foreground text-sm font-body leading-relaxed max-w-[240px]">
            {activeTab === "LIVE"
              ? "No matches are live right now. Check back soon!"
              : activeTab === "UPCOMING"
                ? "New tournaments are added daily. Stay tuned!"
                : "Your completed match history will appear here."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3" data-ocid="tournament_list">
      {filtered.map((t, i) => (
        <TournamentCard
          key={t.id}
          tournament={t}
          index={i + 1}
          onJoin={onJoin}
        />
      ))}
    </div>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────

export default function Home() {
  const { isAuthenticated, walletBalance, login } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>("LIVE");
  const [isLoading, setIsLoading] = useState(true);
  const [tournaments] = useState<Tournament[]>(SAMPLE_TOURNAMENTS);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  const liveCount = tournaments.filter((t) => t.status === "LIVE").length;
  const activeCount = tournaments.filter(
    (t) => t.status !== "COMPLETED",
  ).length;
  const totalEarnings = isAuthenticated ? 12450 : 0;
  const todayRewards = isAuthenticated ? 250 : 0;

  const tabCounts: Record<TabId, number> = {
    LIVE: tournaments.filter((t) => t.status === "LIVE").length,
    UPCOMING: tournaments.filter((t) => t.status === "UPCOMING").length,
    COMPLETED: tournaments.filter((t) => t.status === "COMPLETED").length,
  };

  const handleJoin = (_t: Tournament) => navigate({ to: "/tournaments" });

  return (
    <Layout>
      <div className="pt-4 pb-6 space-y-5" data-ocid="home.page">
        {/* ── Guest CTA (unauthenticated only) ── */}
        {!isAuthenticated && (
          <div className="bg-gradient-to-br from-primary/10 via-card to-secondary/5 border border-primary/20 rounded-2xl p-5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-3">
              <Swords className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-display font-black text-xl text-foreground mb-1">
              ANANTA FF
            </h2>
            <p className="text-muted-foreground text-sm mb-4">
              India's Ultimate Battle Arena
            </p>
            <button
              type="button"
              onClick={login}
              data-ocid="home.login_button"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-display font-black text-sm tracking-wider shadow-[0_0_20px_oklch(var(--primary)/0.4)] hover:brightness-110 hover:shadow-[0_0_28px_oklch(var(--primary)/0.5)] transition-all duration-200"
            >
              Login to Play
            </button>
          </div>
        )}

        {/* ── Banner Slider ── */}
        <BannerSlider />

        {/* ── Quick Stats Strip ── */}
        <div className="flex gap-2.5" data-ocid="home.stats_strip">
          <QuickStat
            ocid="home.stat_earnings"
            icon={<TrendingUp className="w-4 h-4" />}
            label="Total Earnings"
            value={`₹${(totalEarnings / 1000).toFixed(1)}K`}
            valueClass="text-accent"
            onClick={() => navigate({ to: "/wallet" })}
          />
          <QuickStat
            ocid="home.stat_active"
            icon={<Swords className="w-4 h-4" />}
            label="Active Matches"
            value={String(activeCount)}
            valueClass="text-secondary"
            onClick={() => setActiveTab("UPCOMING")}
          />
          <QuickStat
            ocid="home.stat_rewards"
            icon={<Gift className="w-4 h-4" />}
            label="Today Rewards"
            value={`₹${todayRewards}`}
            valueClass="text-accent"
            onClick={() => navigate({ to: "/wallet" })}
          />
        </div>

        {/* ── Add Money CTA (authenticated) ── */}
        {isAuthenticated && (
          <div className="flex items-center justify-between bg-card border border-accent/20 rounded-2xl px-4 py-3">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">
                Wallet Balance
              </p>
              <p className="text-accent font-mono font-black text-xl leading-none">
                ₹
                {walletBalance.toLocaleString("en-IN", {
                  maximumFractionDigits: 0,
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ to: "/wallet" })}
              data-ocid="home.add_money_button"
              className="flex items-center gap-1.5 bg-accent text-accent-foreground px-4 py-2.5 rounded-xl font-display font-bold text-sm shadow-[0_0_14px_oklch(var(--accent)/0.35)] hover:brightness-110 transition-all duration-200 active:scale-[0.97]"
            >
              <Plus className="w-4 h-4" />
              Add Money
            </button>
          </div>
        )}

        {/* ── Tournament Control Panel ── */}
        <section data-ocid="home.tournament_panel">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-black text-base text-foreground tracking-wider uppercase">
              Tournaments
            </h2>
            {liveCount > 0 && (
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-destructive bg-destructive/10 border border-destructive/30 rounded-full px-2.5 py-1">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-destructive" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-destructive" />
                </span>
                {liveCount} LIVE NOW
              </span>
            )}
          </div>

          {/* Tabs */}
          <div
            className="flex gap-1 bg-muted/40 p-1 rounded-xl mb-4 border border-border/30"
            data-ocid="home.tournament_tabs"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const activeColor =
                tab.id === "LIVE"
                  ? "bg-destructive text-destructive-foreground"
                  : tab.id === "UPCOMING"
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-muted text-foreground";
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  data-ocid={`home.tournament_tab.${tab.id.toLowerCase()}`}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg font-display font-bold text-[11px] tracking-wider transition-all duration-200 ${
                    isActive
                      ? `${activeColor} shadow-sm`
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.id === "LIVE" && isActive && (
                    <span className="relative flex h-1.5 w-1.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
                    </span>
                  )}
                  {tab.label}
                  {tabCounts[tab.id] > 0 && (
                    <span className="text-[9px] rounded-full px-1 py-px bg-black/20 font-mono">
                      {tabCounts[tab.id]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* List */}
          <TournamentList
            tournaments={tournaments}
            isLoading={isLoading}
            activeTab={activeTab}
            onJoin={handleJoin}
          />
        </section>

        {/* ── View All CTA ── */}
        {!isLoading && (
          <button
            type="button"
            onClick={() => navigate({ to: "/tournaments" })}
            data-ocid="home.view_all_button"
            className="w-full py-3 rounded-xl border border-primary/30 text-primary font-display font-bold text-sm tracking-wider hover:bg-primary/10 hover:border-primary/60 hover:shadow-[0_0_16px_oklch(var(--primary)/0.2)] transition-all duration-200 flex items-center justify-center gap-2"
          >
            VIEW ALL TOURNAMENTS
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </Layout>
  );
}
