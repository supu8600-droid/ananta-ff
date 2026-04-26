import { Layout } from "@/components/Layout";
import { ReferralCard } from "@/components/ReferralCard";
import { Modal } from "@/components/ui/Modal";
import { NeonButton } from "@/components/ui/NeonButton";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import type { UserProfile } from "@/types";
import {
  Camera,
  Edit3,
  Lock,
  Shield,
  Skull,
  Star,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { useState } from "react";

// ── Badge definitions ──────────────────────────────────────────────────────────
interface BadgeDef {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const ALL_BADGES: BadgeDef[] = [
  {
    id: "first_join",
    name: "First Blood",
    description: "Joined your first tournament",
    icon: <Trophy className="w-5 h-5" />,
    color: "text-accent",
  },
  {
    id: "kills_100",
    name: "Century Killer",
    description: "100 total kills",
    icon: <Skull className="w-5 h-5" />,
    color: "text-destructive",
  },
  {
    id: "matches_10",
    name: "Veteran",
    description: "Played 10 matches",
    icon: <Shield className="w-5 h-5" />,
    color: "text-secondary",
  },
  {
    id: "first_place",
    name: "Champion",
    description: "Finished 1st in a tournament",
    icon: <Star className="w-5 h-5" />,
    color: "text-primary",
  },
  {
    id: "kills_500",
    name: "Death Machine",
    description: "500 total kills",
    icon: <Zap className="w-5 h-5" />,
    color: "text-accent",
  },
];

// ── Stat card ──────────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "earnings" | "normal";
}) {
  return (
    <div className="bg-card border border-border/50 rounded-xl p-3 flex flex-col gap-1 items-center text-center">
      <span
        className={cn(
          "text-xl font-display font-bold",
          accent === "earnings"
            ? "text-accent drop-shadow-[0_0_8px_oklch(var(--accent)/0.5)]"
            : "text-foreground",
        )}
      >
        {value}
      </span>
      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold leading-tight">
        {label}
      </span>
    </div>
  );
}

// ── Edit Profile Modal ─────────────────────────────────────────────────────────
interface EditProfileModalProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSave: (updates: Partial<UserProfile>) => void;
}

function EditProfileModal({
  open,
  onClose,
  profile,
  onSave,
}: EditProfileModalProps) {
  const [uid, setUid] = useState(profile.gameUID);
  const [ign, setIgn] = useState(profile.inGameName);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      onSave({ gameUID: uid, inGameName: ign });
      setSaving(false);
      onClose();
    }, 800);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit Profile"
      description="Update your in-game details"
      size="md"
    >
      <div className="space-y-4 mt-1">
        {/* Avatar Upload */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 border-2 border-primary/50 flex items-center justify-center overflow-hidden">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl font-display font-bold text-primary">
                  {profile.inGameName[0]}
                </span>
              )}
            </div>
            <button
              type="button"
              data-ocid="profile.avatar_upload"
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-lg"
              aria-label="Upload avatar"
            >
              <Camera className="w-3.5 h-3.5 text-primary-foreground" />
            </button>
          </div>
          <span className="text-xs text-muted-foreground">
            Tap to upload avatar
          </span>
        </div>

        {/* Game UID */}
        <div className="space-y-1.5">
          <label
            htmlFor="game-uid"
            className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
          >
            Game UID
          </label>
          <input
            id="game-uid"
            type="text"
            value={uid}
            onChange={(e) => setUid(e.target.value)}
            data-ocid="profile.uid_input"
            className="w-full bg-muted/60 border border-border/60 rounded-xl px-4 py-2.5 text-sm font-mono text-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all"
            placeholder="Enter your Game UID"
          />
        </div>

        {/* In-Game Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="ign"
            className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
          >
            In-Game Name
          </label>
          <input
            id="ign"
            type="text"
            value={ign}
            onChange={(e) => setIgn(e.target.value)}
            data-ocid="profile.ign_input"
            className="w-full bg-muted/60 border border-border/60 rounded-xl px-4 py-2.5 text-sm font-display text-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all"
            placeholder="Enter your In-Game Name"
          />
        </div>

        <NeonButton
          variant="primary"
          size="lg"
          fullWidth
          loading={saving}
          onClick={handleSave}
          data-ocid="profile.save_button"
        >
          Save Changes
        </NeonButton>
      </div>
    </Modal>
  );
}

// ── Main Profile Page ──────────────────────────────────────────────────────────
export default function ProfilePage() {
  const { profile, isAuthenticated, login, updateProfile } = useAuth();
  const [editOpen, setEditOpen] = useState(false);

  if (!isAuthenticated || !profile) {
    return (
      <Layout>
        <div
          className="flex flex-col items-center justify-center flex-1 gap-5 py-20"
          data-ocid="profile.empty_state"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
            <Target className="w-9 h-9 text-primary" />
          </div>
          <div className="text-center">
            <h2 className="text-xl font-display font-bold text-foreground mb-1">
              Login to View Profile
            </h2>
            <p className="text-sm text-muted-foreground">
              Sign in with Internet Identity to access your profile, stats &amp;
              badges.
            </p>
          </div>
          <NeonButton
            variant="primary"
            size="lg"
            onClick={login}
            data-ocid="profile.login_button"
          >
            Login Now
          </NeonButton>
        </div>
      </Layout>
    );
  }

  const xpForNextLevel = 10000;
  const xpProgress = Math.min((profile.xp / xpForNextLevel) * 100, 100);

  const unlockedIds = new Set<string>();
  if (profile.matchesPlayed >= 1) unlockedIds.add("first_join");
  if (profile.totalKills >= 100) unlockedIds.add("kills_100");
  if (profile.matchesPlayed >= 10) unlockedIds.add("matches_10");
  if (profile.winRate > 0) unlockedIds.add("first_place");
  if (profile.totalKills >= 500) unlockedIds.add("kills_500");

  const handleSave = (updates: Partial<UserProfile>) => {
    updateProfile({ ...profile, ...updates });
  };

  return (
    <Layout contentClassName="pt-4 pb-6">
      {/* ── Hero Section ────────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden rounded-2xl border border-border/50 bg-card p-5 mb-4"
        data-ocid="profile.card"
      >
        <div className="absolute -top-8 -right-8 w-40 h-40 bg-primary/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/8 rounded-full blur-2xl pointer-events-none" />

        <div className="relative flex items-start gap-4">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/40 to-secondary/30 border-2 border-primary/60 flex items-center justify-center overflow-hidden shadow-[0_0_20px_oklch(var(--primary)/0.3)]">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.inGameName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl font-display font-extrabold text-primary">
                  {profile.inGameName[0]}
                </span>
              )}
            </div>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full shadow-lg whitespace-nowrap">
              LVL {profile.level}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h1 className="text-lg font-display font-extrabold text-foreground truncate leading-tight">
                  {profile.inGameName}
                </h1>
                <p className="text-xs text-muted-foreground font-mono">
                  UID: {profile.gameUID}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditOpen(true)}
                data-ocid="profile.edit_button"
                className="shrink-0 w-8 h-8 rounded-lg bg-muted/80 border border-border/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
                aria-label="Edit profile"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* XP progress */}
            <div className="mt-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                  XP Progress
                </span>
                <span className="text-[10px] text-primary font-mono font-semibold">
                  {profile.xp.toLocaleString()} /{" "}
                  {xpForNextLevel.toLocaleString()}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_8px_oklch(var(--primary)/0.5)] transition-all duration-700"
                  style={{ width: `${xpProgress}%` }}
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                {(xpForNextLevel - profile.xp).toLocaleString()} XP to Level{" "}
                {profile.level + 1}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats Grid ──────────────────────────────────────────────────── */}
      <div className="mb-4" data-ocid="profile.stats.section">
        <h2 className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2 px-1">
          Player Stats
        </h2>
        <div className="grid grid-cols-3 gap-2 mb-2">
          <StatCard
            label="Matches Played"
            value={profile.matchesPlayed.toString()}
          />
          <StatCard
            label="Total Kills"
            value={profile.totalKills.toLocaleString()}
          />
          <StatCard
            label="Total Earnings"
            value={`₹${profile.totalEarnings.toLocaleString()}`}
            accent="earnings"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <StatCard label="Win Rate" value={`${profile.winRate.toFixed(1)}%`} />
          <StatCard
            label="Avg Kills/Match"
            value={profile.avgKills.toFixed(1)}
          />
        </div>
      </div>

      {/* ── Referral Card ───────────────────────────────────────────────── */}
      <ReferralCard referralCode={profile.referralCode} className="mb-4" />

      {/* ── Achievement Badges ──────────────────────────────────────────── */}
      <div data-ocid="profile.badges.section">
        <h2 className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2 px-1">
          Achievements
        </h2>
        <div className="grid grid-cols-1 gap-2">
          {ALL_BADGES.map((badge, idx) => {
            const isUnlocked = unlockedIds.has(badge.id);
            return (
              <div
                key={badge.id}
                data-ocid={`profile.badge.${idx + 1}`}
                className={cn(
                  "flex items-center gap-3 bg-card border rounded-xl px-4 py-3 transition-all duration-200",
                  isUnlocked
                    ? "border-border/60 hover:border-primary/40"
                    : "border-border/30 opacity-50 grayscale",
                )}
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    isUnlocked
                      ? "bg-primary/10 border border-primary/30"
                      : "bg-muted/40 border border-border/30",
                  )}
                >
                  <span
                    className={
                      isUnlocked ? badge.color : "text-muted-foreground"
                    }
                  >
                    {badge.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-sm font-display font-bold truncate",
                      isUnlocked ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {badge.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {badge.description}
                  </p>
                </div>
                {isUnlocked ? (
                  <div className="shrink-0 w-6 h-6 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center">
                    <Star className="w-3 h-3 text-accent fill-accent" />
                  </div>
                ) : (
                  <Lock className="w-4 h-4 text-muted-foreground/50 shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Modal */}
      <EditProfileModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        profile={profile}
        onSave={handleSave}
      />
    </Layout>
  );
}
