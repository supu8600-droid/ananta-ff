import { c as createLucideIcon, u as useAuth, r as reactExports, j as jsxRuntimeExports, L as Layout, a as cn, ao as ShimmerCard } from "./index-BQuUBJvS.js";
import { F as Flame } from "./flame-MLTclOYL.js";
import { T as TrendingUp } from "./trending-up-D8N7R58N.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$2);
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
      d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
      key: "143lza"
    }
  ],
  ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
  ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
  ["path", { d: "M8 7h8", key: "i86dvs" }],
  ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
  ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }]
];
const Medal = createLucideIcon("medal", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
const MOCK_LEADERBOARD = [
  {
    rank: 1,
    userId: "u1",
    username: "ZEUS_FF",
    earnings: 48200,
    kills: 1847,
    wins: 23
  },
  {
    rank: 2,
    userId: "u2",
    username: "SHADOW_X",
    earnings: 36750,
    kills: 1521,
    wins: 18
  },
  {
    rank: 3,
    userId: "u3",
    username: "NIGHTCRAWLER",
    earnings: 29100,
    kills: 1398,
    wins: 14
  },
  {
    rank: 4,
    userId: "user-001",
    username: "ANANTA_PRO",
    earnings: 12450,
    kills: 3247,
    wins: 9
  },
  {
    rank: 5,
    userId: "u5",
    username: "PHANTOM_KD",
    earnings: 11800,
    kills: 987,
    wins: 8
  },
  {
    rank: 6,
    userId: "u6",
    username: "ULTRA_BEAST",
    earnings: 10500,
    kills: 934,
    wins: 7
  },
  {
    rank: 7,
    userId: "u7",
    username: "VORTEX_99",
    earnings: 9200,
    kills: 867,
    wins: 6
  },
  {
    rank: 8,
    userId: "u8",
    username: "DARKFIRE_G",
    earnings: 8600,
    kills: 812,
    wins: 6
  },
  {
    rank: 9,
    userId: "u9",
    username: "LEGEND_GK",
    earnings: 7800,
    kills: 756,
    wins: 5
  },
  {
    rank: 10,
    userId: "u10",
    username: "STORM_RUSH",
    earnings: 6900,
    kills: 723,
    wins: 4
  }
];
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
  true
];
function getSorted(type) {
  return [...MOCK_LEADERBOARD].sort((a, b) => {
    if (type === "EARNINGS") return b.earnings - a.earnings;
    if (type === "KILLS") return b.kills - a.kills;
    return b.wins - a.wins;
  }).map((e, i) => ({ ...e, rank: i + 1 }));
}
function formatStat(entry, type) {
  if (type === "EARNINGS") return `₹${entry.earnings.toLocaleString()}`;
  if (type === "KILLS") return `${entry.kills.toLocaleString()} kills`;
  return `${entry.wins} wins`;
}
const PODIUM_STYLES = {
  1: {
    gradientStyle: {
      background: "linear-gradient(to bottom, oklch(0.82 0.18 80 / 0.18), oklch(0.82 0.18 80 / 0.06))",
      borderColor: "oklch(0.82 0.18 80 / 0.45)"
    },
    glow: "shadow-[0_0_18px_oklch(0.82_0.18_80/0.3)]",
    crownStyle: { color: "oklch(0.82 0.18 80)" },
    statStyle: { color: "oklch(0.88 0.14 80)" }
  },
  2: {
    gradientStyle: {
      background: "linear-gradient(to bottom, oklch(0.72 0.05 220 / 0.14), oklch(0.72 0.05 220 / 0.04))",
      borderColor: "oklch(0.72 0.05 220 / 0.35)"
    },
    glow: "shadow-[0_0_10px_oklch(0.72_0.05_220/0.15)]",
    crownStyle: { color: "oklch(0.72 0.05 220)" },
    statStyle: { color: "oklch(0.78 0.04 220)" }
  },
  3: {
    gradientStyle: {
      background: "linear-gradient(to bottom, oklch(0.70 0.14 50 / 0.14), oklch(0.70 0.14 50 / 0.04))",
      borderColor: "oklch(0.70 0.14 50 / 0.35)"
    },
    glow: "shadow-[0_0_12px_oklch(0.70_0.14_50/0.2)]",
    crownStyle: { color: "oklch(0.75 0.14 50)" },
    statStyle: { color: "oklch(0.80 0.12 50)" }
  }
};
function PodiumCard({
  entry,
  pos,
  type
}) {
  const s = PODIUM_STYLES[pos];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `leaderboard.podium.${pos}`,
      className: cn(
        "relative flex-1 rounded-xl border bg-card overflow-hidden",
        "flex flex-col items-center gap-1.5 p-3 transition-all duration-200",
        s.glow,
        pos === 1 && "scale-105 z-10"
      ),
      style: {
        background: s.gradientStyle.background,
        borderColor: s.gradientStyle.borderColor
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-4 h-4", style: s.crownStyle }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-11 h-11 rounded-full flex items-center justify-center font-display font-extrabold text-base border-2",
            style: { borderColor: s.gradientStyle.borderColor },
            children: entry.username[0]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold text-foreground text-center truncate w-full", children: entry.username.slice(0, 11) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-[10px] font-mono font-bold text-center",
            style: s.statStyle,
            children: formatStat(entry, type)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-1 right-1.5 text-[9px] font-bold text-muted-foreground", children: [
          "#",
          pos
        ] })
      ]
    }
  );
}
function RankRow({
  entry,
  type,
  isCurrentUser,
  trendUp,
  idx
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `leaderboard.item.${idx}`,
      className: cn(
        "flex items-center gap-3 px-3 py-3 rounded-xl border transition-all duration-200",
        isCurrentUser ? "bg-primary/10 border-primary/40 shadow-[0_0_14px_oklch(var(--primary)/0.15)]" : "bg-card border-border/40 hover:border-border/60"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-sm font-display font-bold",
              "bg-muted/60 text-muted-foreground"
            ),
            children: entry.rank
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-9 h-9 rounded-full shrink-0 flex items-center justify-center font-display font-bold text-sm border",
              isCurrentUser ? "bg-primary/20 border-primary/50 text-primary" : "bg-muted/40 border-border/40 text-foreground"
            ),
            children: entry.username[0]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: cn(
              "text-sm font-display font-bold truncate",
              isCurrentUser ? "text-primary" : "text-foreground"
            ),
            children: [
              entry.username,
              isCurrentUser && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-[9px] font-mono text-primary/70 uppercase tracking-wider", children: "(You)" })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0 flex flex-col items-end gap-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: cn(
                "text-sm font-mono font-bold",
                type === "EARNINGS" ? "text-accent" : "text-foreground"
              ),
              children: type === "EARNINGS" ? `₹${entry.earnings.toLocaleString()}` : type === "KILLS" ? entry.kills.toLocaleString() : entry.wins
            }
          ),
          trendUp ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3 h-3 text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-3 h-3 text-destructive" })
        ] })
      ]
    }
  );
}
function LeaderboardShimmer() {
  const ids = ["ls1", "ls2", "ls3", "ls4", "ls5"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "leaderboard.loading_state", children: ids.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(ShimmerCard, { showAvatar: true, lines: 1 }, id)) });
}
const TABS = [
  {
    id: "EARNINGS",
    label: "Earnings",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3.5 h-3.5" })
  },
  { id: "KILLS", label: "Kills", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Medal, { className: "w-3.5 h-3.5" }) },
  { id: "WINS", label: "Wins", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-3.5 h-3.5" }) }
];
function LeaderboardPage() {
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = reactExports.useState("EARNINGS");
  const [loading] = reactExports.useState(false);
  const entries = getSorted(activeTab);
  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);
  const currentUserId = (profile == null ? void 0 : profile.id) ?? "";
  const currentUserEntry = entries.find((e) => e.userId === currentUserId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { contentClassName: "pt-4 pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 px-1", "data-ocid": "leaderboard.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-extrabold text-foreground", children: "Leaderboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Top players this season" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1.5 bg-muted/40 border border-border/40 rounded-xl p-1 mb-5",
        "data-ocid": "leaderboard.tab",
        children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.id),
            "data-ocid": `leaderboard.tab.${tab.id.toLowerCase()}`,
            className: cn(
              "flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-display font-semibold transition-all duration-200",
              activeTab === tab.id ? "bg-primary text-primary-foreground shadow-[0_0_12px_oklch(var(--primary)/0.3)]" : "text-muted-foreground hover:text-foreground"
            ),
            children: [
              tab.icon,
              tab.label
            ]
          },
          tab.id
        ))
      }
    ),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LeaderboardShimmer, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2 mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PodiumCard, { entry: top3[1], pos: 2, type: activeTab }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PodiumCard, { entry: top3[0], pos: 1, type: activeTab }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PodiumCard, { entry: top3[2], pos: 3, type: activeTab })
      ] }),
      currentUserEntry && currentUserEntry.rank > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 bg-primary/8 border border-primary/25 rounded-xl px-3 py-2.5 mb-4",
          "data-ocid": "leaderboard.my_rank",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wider", children: "Your Rank" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-display font-extrabold text-xl", children: [
              "#",
              currentUserEntry.rank
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm font-display font-bold text-foreground truncate", children: currentUserEntry.username }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "text-sm font-mono font-bold shrink-0",
                  activeTab === "EARNINGS" ? "text-accent" : "text-foreground"
                ),
                children: formatStat(currentUserEntry, activeTab)
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: rest.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        RankRow,
        {
          entry,
          type: activeTab,
          isCurrentUser: entry.userId === currentUserId,
          trendUp: TRENDING_FLAGS[i % TRENDING_FLAGS.length],
          idx: i + 4
        },
        entry.userId
      )) })
    ] })
  ] });
}
export {
  LeaderboardPage as default
};
