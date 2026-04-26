import { JoinFlow } from "@/components/JoinFlow";
import { Layout } from "@/components/Layout";
import { MatchResult } from "@/components/MatchResult";
import { RoomDetails } from "@/components/RoomDetails";
import { NeonButton } from "@/components/ui/NeonButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { JoinedMatch, Tournament, TournamentStatus } from "@/types";
import { Clock, Flame, Swords, Trophy } from "lucide-react";
import { useState } from "react";

const ALL_TOURNAMENTS: Tournament[] = [
  {
    id: "t1",
    title: "ALPHA ELITE SERIES",
    gameMode: "Squad",
    map: "Bermuda",
    entryFee: 50,
    prizePool: 50000,
    perKillReward: 10,
    totalSlots: 100,
    joinedCount: 78,
    matchStartTime: new Date(Date.now() + 2 * 3600000),
    status: "LIVE",
    roomType: "TPP",
    bannerUrl: "/assets/generated/hero-banner.dim_800x400.jpg",
  },
  {
    id: "t2",
    title: "MIDNIGHT CLASH",
    gameMode: "Duo",
    map: "Purgatory",
    entryFee: 30,
    prizePool: 20000,
    perKillReward: 8,
    totalSlots: 100,
    joinedCount: 56,
    matchStartTime: new Date(Date.now() + 5 * 3600000),
    status: "UPCOMING",
    roomType: "FPP",
  },
  {
    id: "t3",
    title: "DRAGON SQUAD OPEN",
    gameMode: "Squad",
    map: "Kalahari",
    entryFee: 100,
    prizePool: 100000,
    perKillReward: 20,
    totalSlots: 100,
    joinedCount: 42,
    matchStartTime: new Date(Date.now() + 8 * 3600000),
    status: "UPCOMING",
    roomType: "TPP",
  },
  {
    id: "t4",
    title: "SNIPER KINGS CUP",
    gameMode: "Solo",
    map: "Bermuda",
    entryFee: 25,
    prizePool: 8000,
    perKillReward: 5,
    totalSlots: 100,
    joinedCount: 89,
    matchStartTime: new Date(Date.now() + 12 * 3600000),
    status: "UPCOMING",
    roomType: "FPP",
  },
  {
    id: "t5",
    title: "SOLO SUPREMACY",
    gameMode: "Solo",
    map: "Kalahari",
    entryFee: 20,
    prizePool: 10000,
    perKillReward: 5,
    totalSlots: 100,
    joinedCount: 100,
    matchStartTime: new Date(Date.now() - 2 * 3600000),
    status: "COMPLETED",
    roomType: "TPP",
  },
  {
    id: "t6",
    title: "WEEKEND WARRIORS",
    gameMode: "Squad",
    map: "Bermuda",
    entryFee: 40,
    prizePool: 25000,
    perKillReward: 8,
    totalSlots: 100,
    joinedCount: 100,
    matchStartTime: new Date(Date.now() - 5 * 3600000),
    status: "COMPLETED",
    roomType: "TPP",
  },
];

const MY_MATCHES: JoinedMatch[] = [
  {
    tournamentId: "t5",
    tournamentTitle: "SOLO SUPREMACY",
    status: "COMPLETED",
    seatNumber: 17,
    entryFee: 20,
    kills: 7,
    placement: 2,
    winnings: 520,
  },
  {
    tournamentId: "t1",
    tournamentTitle: "ALPHA ELITE SERIES",
    status: "LIVE",
    seatNumber: 42,
    entryFee: 50,
  },
];

type MainTab = "TOURNAMENTS" | "MY_MATCHES";
type FilterTab = TournamentStatus | "ALL";

const FILTER_TABS: { label: string; value: FilterTab }[] = [
  { label: "All", value: "ALL" },
  { label: "Live", value: "LIVE" },
  { label: "Upcoming", value: "UPCOMING" },
  { label: "Completed", value: "COMPLETED" },
];

function TournamentCard({
  tournament,
  onJoin,
  onViewRoom,
  onSubmitResult,
}: {
  tournament: Tournament;
  onJoin: (t: Tournament) => void;
  onViewRoom: (t: Tournament) => void;
  onSubmitResult: (t: Tournament) => void;
}) {
  const fillPct = Math.round(
    (tournament.joinedCount / tournament.totalSlots) * 100,
  );
  const isJoined = MY_MATCHES.some((m) => m.tournamentId === tournament.id);

  return (
    <div
      className="bg-card border border-border/40 rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:shadow-lg"
      style={{
        boxShadow:
          tournament.status === "LIVE"
            ? "0 0 0 1px oklch(var(--destructive)/0.3), 0 4px 20px oklch(var(--destructive)/0.1)"
            : undefined,
      }}
    >
      {tournament.bannerUrl ? (
        <div className="relative h-32">
          <img
            src={tournament.bannerUrl}
            alt={tournament.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
          <div className="absolute top-2 left-3 flex items-center gap-2">
            <StatusBadge
              variant={
                tournament.status === "LIVE"
                  ? "live"
                  : tournament.status === "UPCOMING"
                    ? "upcoming"
                    : "completed"
              }
            />
            {isJoined && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-accent/20 text-accent border border-accent/40 uppercase tracking-wider">
                Joined
              </span>
            )}
          </div>
          <div className="absolute bottom-2 right-3 text-[10px] text-muted-foreground font-mono">
            {tournament.gameMode} • {tournament.map} • {tournament.roomType}
          </div>
        </div>
      ) : (
        <div className="relative h-16 bg-gradient-to-br from-primary/20 via-card to-secondary/10 flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <StatusBadge
              variant={
                tournament.status === "LIVE"
                  ? "live"
                  : tournament.status === "UPCOMING"
                    ? "upcoming"
                    : "completed"
              }
            />
            {isJoined && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-accent/20 text-accent border border-accent/40 uppercase tracking-wider">
                Joined
              </span>
            )}
          </div>
          <div className="text-[10px] text-muted-foreground">
            {tournament.gameMode} • {tournament.map} • {tournament.roomType}
          </div>
        </div>
      )}

      <div className="p-4">
        <h3 className="font-display font-black text-base text-foreground tracking-wider mb-3 truncate">
          {tournament.title}
        </h3>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
              Prize Pool
            </p>
            <p className="text-sm font-mono font-bold text-foreground">
              ₹
              {tournament.prizePool >= 1000
                ? `${(tournament.prizePool / 1000).toFixed(0)}K`
                : tournament.prizePool}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
              Entry
            </p>
            <p className="text-sm font-mono font-bold text-foreground">
              ₹{tournament.entryFee}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
              Per Kill
            </p>
            <p className="text-sm font-mono font-bold text-accent">
              ₹{tournament.perKillReward}
            </p>
          </div>
        </div>

        <div className="mb-3">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1">
            <span>
              {tournament.joinedCount}/{tournament.totalSlots} slots
            </span>
            <span>{fillPct}% filled</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${fillPct}%`,
                background:
                  fillPct >= 90
                    ? "oklch(var(--destructive))"
                    : "linear-gradient(to right, oklch(var(--primary)), oklch(var(--secondary)))",
              }}
            />
          </div>
        </div>

        <div className="flex gap-2">
          {tournament.status === "COMPLETED" && isJoined ? (
            <NeonButton
              variant="accent"
              fullWidth
              size="sm"
              onClick={() => onSubmitResult(tournament)}
              data-ocid={`tournaments.submit_result_button.${tournament.id}`}
            >
              Submit Result
            </NeonButton>
          ) : tournament.status === "LIVE" && isJoined ? (
            <>
              <NeonButton
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={() => onViewRoom(tournament)}
                data-ocid={`tournaments.room_button.${tournament.id}`}
              >
                Room Details
              </NeonButton>
              <NeonButton
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => onSubmitResult(tournament)}
                data-ocid={`tournaments.result_button.${tournament.id}`}
              >
                Results
              </NeonButton>
            </>
          ) : tournament.status === "COMPLETED" ? (
            <NeonButton
              variant="ghost"
              fullWidth
              size="sm"
              data-ocid={`tournaments.view_button.${tournament.id}`}
            >
              View Results
            </NeonButton>
          ) : (
            <NeonButton
              variant="primary"
              fullWidth
              size="sm"
              disabled={tournament.joinedCount >= tournament.totalSlots}
              onClick={() => onJoin(tournament)}
              data-ocid={`tournaments.join_button.${tournament.id}`}
            >
              {tournament.joinedCount >= tournament.totalSlots
                ? "Full"
                : tournament.status === "LIVE"
                  ? "Join Now →"
                  : "Register"}
            </NeonButton>
          )}
        </div>
      </div>
    </div>
  );
}

function MyMatchCard({ match }: { match: JoinedMatch }) {
  return (
    <div className="bg-card border border-border/40 rounded-2xl p-4 flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
        <Swords className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold text-sm text-foreground truncate">
          {match.tournamentTitle}
        </p>
        <p className="text-[11px] text-muted-foreground mt-0.5">
          Seat #{match.seatNumber} • Entry ₹{match.entryFee}
        </p>
        {match.kills !== undefined && (
          <p className="text-[11px] mt-0.5">
            <span className="text-accent font-mono font-semibold">
              {match.kills} kills
            </span>
            <span className="text-muted-foreground mx-1">•</span>
            <span className="text-muted-foreground">
              Rank #{match.placement}
            </span>
          </p>
        )}
      </div>
      <div className="shrink-0 text-right">
        <StatusBadge
          variant={
            match.status === "LIVE"
              ? "live"
              : match.status === "UPCOMING"
                ? "upcoming"
                : "completed"
          }
        />
        {match.winnings !== undefined && (
          <p className="text-sm font-mono font-bold text-accent mt-1">
            +₹{match.winnings}
          </p>
        )}
      </div>
    </div>
  );
}

export default function TournamentsPage() {
  const [mainTab, setMainTab] = useState<MainTab>("TOURNAMENTS");
  const [filterTab, setFilterTab] = useState<FilterTab>("ALL");
  const [joinTarget, setJoinTarget] = useState<Tournament | null>(null);
  const [roomTarget, setRoomTarget] = useState<Tournament | null>(null);
  const [resultTarget, setResultTarget] = useState<Tournament | null>(null);

  const filtered =
    filterTab === "ALL"
      ? ALL_TOURNAMENTS
      : ALL_TOURNAMENTS.filter((t) => t.status === filterTab);

  return (
    <Layout>
      <div className="py-4 space-y-4">
        {/* Header */}
        <h1 className="font-display font-black text-xl uppercase tracking-wider text-foreground flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          Tournaments
        </h1>

        {/* Main Tabs */}
        <div
          className="flex gap-1 p-1 bg-muted/40 rounded-xl border border-border/30"
          data-ocid="tournaments.main_tabs"
        >
          {(
            [
              ["TOURNAMENTS", "Tournaments"],
              ["MY_MATCHES", "My Matches"],
            ] as [MainTab, string][]
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setMainTab(val)}
              className={`flex-1 py-2 rounded-lg text-sm font-display font-semibold transition-all duration-200 ${
                mainTab === val
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`tournaments.main_tab.${val.toLowerCase()}`}
            >
              {label}
              {val === "MY_MATCHES" && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-accent/20 text-accent text-[10px]">
                  {MY_MATCHES.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {mainTab === "TOURNAMENTS" ? (
          <>
            {/* Filter Tabs */}
            <div
              className="flex gap-2 overflow-x-auto pb-1 scrollbar-none"
              data-ocid="tournaments.filter_tabs"
            >
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilterTab(tab.value)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-sm font-display font-semibold transition-all duration-200 ${
                    filterTab === tab.value
                      ? "bg-primary text-primary-foreground shadow-neon-glow"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground border border-border/40"
                  }`}
                  data-ocid={`tournaments.filter_tab.${tab.value.toLowerCase()}`}
                >
                  {tab.value === "LIVE" && (
                    <Flame className="w-3 h-3 inline mr-1 text-destructive" />
                  )}
                  {tab.value === "UPCOMING" && (
                    <Clock className="w-3 h-3 inline mr-1" />
                  )}
                  {tab.label}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div
                className="text-center py-12"
                data-ocid="tournaments.empty_state"
              >
                <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-foreground font-display font-semibold mb-1">
                  No Tournaments Found
                </p>
                <p className="text-muted-foreground text-sm">
                  Check back soon for new matches!
                </p>
              </div>
            ) : (
              <div className="space-y-4" data-ocid="tournaments.list">
                {filtered.map((t, i) => (
                  <div key={t.id} data-ocid={`tournaments.item.${i + 1}`}>
                    <TournamentCard
                      tournament={t}
                      onJoin={setJoinTarget}
                      onViewRoom={setRoomTarget}
                      onSubmitResult={setResultTarget}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="space-y-3" data-ocid="tournaments.my_matches_list">
            {MY_MATCHES.length === 0 ? (
              <div
                className="text-center py-12"
                data-ocid="tournaments.my_matches.empty_state"
              >
                <Swords className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-foreground font-display font-semibold mb-1">
                  No Joined Matches
                </p>
                <p className="text-muted-foreground text-sm">
                  Register for a tournament to see it here.
                </p>
              </div>
            ) : (
              MY_MATCHES.map((m, i) => (
                <div
                  key={m.tournamentId}
                  data-ocid={`tournaments.my_match.item.${i + 1}`}
                >
                  <MyMatchCard match={m} />
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Join Flow */}
      {joinTarget && (
        <JoinFlow
          tournament={joinTarget}
          walletBalance={12450}
          onClose={() => setJoinTarget(null)}
          onSuccess={() => setJoinTarget(null)}
        />
      )}

      {/* Room Details */}
      {roomTarget && (
        <RoomDetails
          tournament={roomTarget}
          onClose={() => setRoomTarget(null)}
        />
      )}

      {/* Match Result */}
      {resultTarget && (
        <MatchResult
          tournament={resultTarget}
          seatNumber={42}
          onClose={() => setResultTarget(null)}
        />
      )}
    </Layout>
  );
}
