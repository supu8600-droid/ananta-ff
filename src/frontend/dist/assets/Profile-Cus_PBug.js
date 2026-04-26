import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as cn, u as useAuth, L as Layout, T as Trophy } from "./index-BQuUBJvS.js";
import { G as Gift, Z as Zap } from "./zap-DOEnqqA5.js";
import { C as Check, L as Lock, M as Modal } from "./Modal-BVL-x75L.js";
import { C as Copy } from "./copy-BGzRhLqy.js";
import { U as Users } from "./users-2bkKrLJs.js";
import { N as NeonButton } from "./NeonButton-B-xSZbY5.js";
import { S as Shield } from "./shield-D0lRfMpq.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m12.5 17-.5-1-.5 1h1z", key: "3me087" }],
  [
    "path",
    {
      d: "M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",
      key: "1o5pge"
    }
  ],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }]
];
const Skull = createLucideIcon("skull", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Target = createLucideIcon("target", __iconNode);
function ReferralCard({ referralCode, className }) {
  const [copied, setCopied] = reactExports.useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-4",
        "shadow-[0_0_24px_oklch(var(--primary)/0.12)]",
        className
      ),
      "data-ocid": "referral.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-6 -right-6 w-28 h-28 bg-primary/10 rounded-full blur-2xl pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider font-semibold", children: "Referral Code" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Earn ₹50 per friend who joins" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-muted/60 border border-border/60 rounded-xl px-4 py-2.5 font-mono text-base font-bold text-foreground tracking-widest text-center", children: referralCode }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleCopy,
              "data-ocid": "referral.copy_button",
              className: cn(
                "shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200",
                copied ? "bg-accent/20 border border-accent/50 text-accent" : "bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 active:scale-95"
              ),
              "aria-label": "Copy referral code",
              children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Share & earn bonus on every signup + first deposit" })
        ] })
      ]
    }
  );
}
const ALL_BADGES = [
  {
    id: "first_join",
    name: "First Blood",
    description: "Joined your first tournament",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-5 h-5" }),
    color: "text-accent"
  },
  {
    id: "kills_100",
    name: "Century Killer",
    description: "100 total kills",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Skull, { className: "w-5 h-5" }),
    color: "text-destructive"
  },
  {
    id: "matches_10",
    name: "Veteran",
    description: "Played 10 matches",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5" }),
    color: "text-secondary"
  },
  {
    id: "first_place",
    name: "Champion",
    description: "Finished 1st in a tournament",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5" }),
    color: "text-primary"
  },
  {
    id: "kills_500",
    name: "Death Machine",
    description: "500 total kills",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5" }),
    color: "text-accent"
  }
];
function StatCard({
  label,
  value,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border/50 rounded-xl p-3 flex flex-col gap-1 items-center text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: cn(
          "text-xl font-display font-bold",
          accent === "earnings" ? "text-accent drop-shadow-[0_0_8px_oklch(var(--accent)/0.5)]" : "text-foreground"
        ),
        children: value
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-wider font-semibold leading-tight", children: label })
  ] });
}
function EditProfileModal({
  open,
  onClose,
  profile,
  onSave
}) {
  const [uid, setUid] = reactExports.useState(profile.gameUID);
  const [ign, setIgn] = reactExports.useState(profile.inGameName);
  const [saving, setSaving] = reactExports.useState(false);
  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      onSave({ gameUID: uid, inGameName: ign });
      setSaving(false);
      onClose();
    }, 800);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      open,
      onClose,
      title: "Edit Profile",
      description: "Update your in-game details",
      size: "md",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 border-2 border-primary/50 flex items-center justify-center overflow-hidden", children: profile.avatarUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: profile.avatarUrl,
                alt: "avatar",
                className: "w-full h-full object-cover"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-display font-bold text-primary", children: profile.inGameName[0] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "profile.avatar_upload",
                className: "absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-lg",
                "aria-label": "Upload avatar",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3.5 h-3.5 text-primary-foreground" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Tap to upload avatar" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "game-uid",
              className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider",
              children: "Game UID"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "game-uid",
              type: "text",
              value: uid,
              onChange: (e) => setUid(e.target.value),
              "data-ocid": "profile.uid_input",
              className: "w-full bg-muted/60 border border-border/60 rounded-xl px-4 py-2.5 text-sm font-mono text-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all",
              placeholder: "Enter your Game UID"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "ign",
              className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider",
              children: "In-Game Name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "ign",
              type: "text",
              value: ign,
              onChange: (e) => setIgn(e.target.value),
              "data-ocid": "profile.ign_input",
              className: "w-full bg-muted/60 border border-border/60 rounded-xl px-4 py-2.5 text-sm font-display text-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all",
              placeholder: "Enter your In-Game Name"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "primary",
            size: "lg",
            fullWidth: true,
            loading: saving,
            onClick: handleSave,
            "data-ocid": "profile.save_button",
            children: "Save Changes"
          }
        )
      ] })
    }
  );
}
function ProfilePage() {
  const { profile, isAuthenticated, login, updateProfile } = useAuth();
  const [editOpen, setEditOpen] = reactExports.useState(false);
  if (!isAuthenticated || !profile) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center flex-1 gap-5 py-20",
        "data-ocid": "profile.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-9 h-9 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-foreground mb-1", children: "Login to View Profile" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Sign in with Internet Identity to access your profile, stats & badges." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "primary",
              size: "lg",
              onClick: login,
              "data-ocid": "profile.login_button",
              children: "Login Now"
            }
          )
        ]
      }
    ) });
  }
  const xpForNextLevel = 1e4;
  const xpProgress = Math.min(profile.xp / xpForNextLevel * 100, 100);
  const unlockedIds = /* @__PURE__ */ new Set();
  if (profile.matchesPlayed >= 1) unlockedIds.add("first_join");
  if (profile.totalKills >= 100) unlockedIds.add("kills_100");
  if (profile.matchesPlayed >= 10) unlockedIds.add("matches_10");
  if (profile.winRate > 0) unlockedIds.add("first_place");
  if (profile.totalKills >= 500) unlockedIds.add("kills_500");
  const handleSave = (updates) => {
    updateProfile({ ...profile, ...updates });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { contentClassName: "pt-4 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden rounded-2xl border border-border/50 bg-card p-5 mb-4",
        "data-ocid": "profile.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-8 -right-8 w-40 h-40 bg-primary/8 rounded-full blur-3xl pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/8 rounded-full blur-2xl pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-start gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-gradient-to-br from-primary/40 to-secondary/30 border-2 border-primary/60 flex items-center justify-center overflow-hidden shadow-[0_0_20px_oklch(var(--primary)/0.3)]", children: profile.avatarUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: profile.avatarUrl,
                  alt: profile.inGameName,
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-display font-extrabold text-primary", children: profile.inGameName[0] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full shadow-lg whitespace-nowrap", children: [
                "LVL ",
                profile.level
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-display font-extrabold text-foreground truncate leading-tight", children: profile.inGameName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
                    "UID: ",
                    profile.gameUID
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setEditOpen(true),
                    "data-ocid": "profile.edit_button",
                    className: "shrink-0 w-8 h-8 rounded-lg bg-muted/80 border border-border/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all",
                    "aria-label": "Edit profile",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-3.5 h-3.5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-wider font-semibold", children: "XP Progress" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-primary font-mono font-semibold", children: [
                    profile.xp.toLocaleString(),
                    " /",
                    " ",
                    xpForNextLevel.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-full rounded-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_8px_oklch(var(--primary)/0.5)] transition-all duration-700",
                    style: { width: `${xpProgress}%` }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: [
                  (xpForNextLevel - profile.xp).toLocaleString(),
                  " XP to Level",
                  " ",
                  profile.level + 1
                ] })
              ] })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", "data-ocid": "profile.stats.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2 px-1", children: "Player Stats" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Matches Played",
            value: profile.matchesPlayed.toString()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Total Kills",
            value: profile.totalKills.toLocaleString()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Total Earnings",
            value: `₹${profile.totalEarnings.toLocaleString()}`,
            accent: "earnings"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Win Rate", value: `${profile.winRate.toFixed(1)}%` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Avg Kills/Match",
            value: profile.avgKills.toFixed(1)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReferralCard, { referralCode: profile.referralCode, className: "mb-4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "profile.badges.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2 px-1", children: "Achievements" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-2", children: ALL_BADGES.map((badge, idx) => {
        const isUnlocked = unlockedIds.has(badge.id);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `profile.badge.${idx + 1}`,
            className: cn(
              "flex items-center gap-3 bg-card border rounded-xl px-4 py-3 transition-all duration-200",
              isUnlocked ? "border-border/60 hover:border-primary/40" : "border-border/30 opacity-50 grayscale"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    isUnlocked ? "bg-primary/10 border border-primary/30" : "bg-muted/40 border border-border/30"
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: isUnlocked ? badge.color : "text-muted-foreground",
                      children: badge.icon
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: cn(
                      "text-sm font-display font-bold truncate",
                      isUnlocked ? "text-foreground" : "text-muted-foreground"
                    ),
                    children: badge.name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: badge.description })
              ] }),
              isUnlocked ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 w-6 h-6 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 text-accent fill-accent" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-muted-foreground/50 shrink-0" })
            ]
          },
          badge.id
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditProfileModal,
      {
        open: editOpen,
        onClose: () => setEditOpen(false),
        profile,
        onSave: handleSave
      }
    )
  ] });
}
export {
  ProfilePage as default
};
