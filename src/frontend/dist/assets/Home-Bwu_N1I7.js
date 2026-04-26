import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as cn, T as Trophy, u as useAuth, b as useNavigate, L as Layout, S as ShimmerTournamentCard } from "./index-BQuUBJvS.js";
import { t as tournamentStatusToVariant, S as StatusBadge, C as ChevronRight } from "./StatusBadge-Su3hIcpR.js";
import { Z as Zap, G as Gift } from "./zap-DOEnqqA5.js";
import { S as Swords } from "./swords-lg4laGZg.js";
import { S as Shield } from "./shield-D0lRfMpq.js";
import { U as Users } from "./users-2bkKrLJs.js";
import { T as TrendingUp } from "./trending-up-D8N7R58N.js";
import { P as Plus } from "./plus-BffIGLF_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
];
const Crosshair = createLucideIcon("crosshair", __iconNode$2);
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
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
  ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
  ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
];
const Timer = createLucideIcon("timer", __iconNode);
const BANNERS = [
  {
    id: "b1",
    title: "MEGA TOURNAMENT",
    subtitle: "₹50,000 Prize Pool • Squad • Bermuda",
    ctaLabel: "Join Now",
    gradient: "from-violet-900/90 via-purple-800/80 to-cyan-900/60",
    accentColor: "text-primary",
    emoji: "🏆"
  },
  {
    id: "b2",
    title: "PLAY & EARN CASH",
    subtitle: "Real Money Every Match • Per Kill Reward",
    ctaLabel: "Start Playing",
    gradient: "from-cyan-900/90 via-blue-800/80 to-purple-900/60",
    accentColor: "text-secondary",
    emoji: "💰"
  },
  {
    id: "b3",
    title: "DAILY REWARDS",
    subtitle: "Login Streak Bonus • Spin & Win ₹500",
    ctaLabel: "Claim Now",
    gradient: "from-emerald-900/90 via-teal-800/80 to-cyan-900/60",
    accentColor: "text-accent",
    emoji: "🎁"
  }
];
function BannerSlider({ className }) {
  const [activeIndex, setActiveIndex] = reactExports.useState(0);
  const intervalRef = reactExports.useRef(null);
  const stopAutoPlay = reactExports.useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);
  const startAutoPlay = reactExports.useCallback(() => {
    stopAutoPlay();
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNERS.length);
    }, 3500);
  }, [stopAutoPlay]);
  reactExports.useEffect(() => {
    startAutoPlay();
    return stopAutoPlay;
  }, [startAutoPlay, stopAutoPlay]);
  const goTo = (index) => {
    setActiveIndex(index);
    stopAutoPlay();
    startAutoPlay();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn("relative overflow-hidden rounded-2xl", className),
      "data-ocid": "banner_slider",
      onMouseEnter: stopAutoPlay,
      onMouseLeave: startAutoPlay,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex transition-transform duration-500 ease-in-out",
            style: { transform: `translateX(-${activeIndex * 100}%)` },
            children: BANNERS.map((banner, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(BannerSlide, { banner, index: i }, banner.id))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10", children: BANNERS.map((banner, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => goTo(i),
            "aria-label": `Go to banner ${i + 1}`,
            "data-ocid": `banner_slider.dot.${i + 1}`,
            className: cn(
              "rounded-full transition-all duration-300",
              i === activeIndex ? "w-6 h-1.5 bg-primary shadow-[0_0_8px_oklch(var(--primary)/0.8)]" : "w-1.5 h-1.5 bg-muted-foreground/50 hover:bg-muted-foreground"
            )
          },
          banner.id
        )) })
      ]
    }
  );
}
function BannerSlide({ banner, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-full shrink-0 h-[160px] overflow-hidden",
      "aria-hidden": false,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn("absolute inset-0 bg-gradient-to-r", banner.gradient)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-10",
            style: {
              backgroundImage: "linear-gradient(oklch(0.9 0.05 270 / 0.2) 1px, transparent 1px), linear-gradient(90deg, oklch(0.9 0.05 270 / 0.2) 1px, transparent 1px)",
              backgroundSize: "24px 24px"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full flex flex-col justify-center px-5 gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl leading-none", children: banner.emoji }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black text-xl text-foreground tracking-wide", children: banner.title })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body ml-9", children: banner.subtitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `banner_slider.cta.${index + 1}`,
              className: cn(
                "mt-2 ml-9 self-start px-4 py-1.5 rounded-lg text-xs font-display font-bold",
                "bg-primary/20 border border-primary/50 text-primary",
                "hover:bg-primary/30 hover:border-primary/80 transition-all duration-200",
                "shadow-[0_0_12px_oklch(var(--primary)/0.3)]"
              ),
              children: [
                banner.ctaLabel,
                " →"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = reactExports.useState("");
  reactExports.useEffect(() => {
    const update = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft("Started");
        return;
      }
      const h = Math.floor(diff / 36e5);
      const m = Math.floor(diff % 36e5 / 6e4);
      const s = Math.floor(diff % 6e4 / 1e3);
      if (h > 0) setTimeLeft(`${h}H ${m}M`);
      else if (m > 0) setTimeLeft(`${m}M ${s}S`);
      else setTimeLeft(`${s}S`);
    };
    update();
    const id = setInterval(update, 1e3);
    return () => clearInterval(id);
  }, [targetDate]);
  return timeLeft;
}
function SlotProgressBar({ joined, total }) {
  const pct = Math.min(joined / total * 100, 100);
  const remaining = total - joined;
  const isAlmostFull = pct >= 80;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-body flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3" }),
        "Slots"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: cn(
            "text-xs font-mono font-bold",
            isAlmostFull ? "text-destructive" : "text-muted-foreground"
          ),
          children: [
            remaining,
            " left"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted/60 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "h-full rounded-full transition-all duration-500",
          isAlmostFull ? "bg-gradient-to-r from-destructive to-orange-500" : "bg-gradient-to-r from-secondary to-primary"
        ),
        style: { width: `${pct}%` }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] text-muted-foreground font-mono", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        joined,
        " joined"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        total,
        " total"
      ] })
    ] })
  ] });
}
const MODE_ICONS = {
  Squad: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3" }),
  Duo: /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-3 h-3" }),
  Solo: /* @__PURE__ */ jsxRuntimeExports.jsx(Crosshair, { className: "w-3 h-3" })
};
function TournamentCard({
  tournament,
  index,
  onJoin
}) {
  const countdown = useCountdown(tournament.matchStartTime);
  const badgeVariant = tournamentStatusToVariant(tournament.status);
  const isLive = tournament.status === "LIVE";
  const isCompleted = tournament.status === "COMPLETED";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `tournament_card.item.${index}`,
      className: cn(
        "relative rounded-2xl overflow-hidden border transition-all duration-300",
        "bg-card hover:scale-[1.01] active:scale-[0.99]",
        isLive ? "border-destructive/40 shadow-[0_0_20px_oklch(var(--destructive)/0.15)]" : "border-border/40 hover:border-primary/30 hover:shadow-[0_0_20px_oklch(var(--primary)/0.1)]"
      ),
      children: [
        isLive && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-destructive to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: badgeVariant }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-secondary/15 text-secondary border border-secondary/30", children: [
                  MODE_ICONS[tournament.gameMode],
                  tournament.gameMode.toUpperCase()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-muted text-muted-foreground border border-border/40", children: tournament.roomType })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black text-base text-foreground leading-tight truncate", children: tournament.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 text-muted-foreground shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate", children: tournament.map })
              ] })
            ] }),
            !isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 justify-end text-muted-foreground mb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Timer, { className: "w-3 h-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px]", children: isLive ? "Ends in" : "Starts in" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "font-mono font-black text-sm",
                    isLive ? "text-destructive" : "text-secondary"
                  ),
                  children: countdown
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatBox,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5" }),
                label: "Prize Pool",
                value: `₹${(tournament.prizePool / 1e3).toFixed(0)}K`,
                valueClass: "text-accent"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatBox,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5" }),
                label: "Entry Fee",
                value: tournament.entryFee === 0 ? "FREE" : `₹${tournament.entryFee}`,
                valueClass: tournament.entryFee === 0 ? "text-accent" : "text-destructive"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatBox,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Crosshair, { className: "w-3.5 h-3.5" }),
                label: "Per Kill",
                value: `₹${tournament.perKillReward}`,
                valueClass: "text-secondary"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SlotProgressBar,
            {
              joined: tournament.joinedCount,
              total: tournament.totalSlots
            }
          ),
          !isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onJoin == null ? void 0 : onJoin(tournament),
              "data-ocid": `tournament_card.join_button.${index}`,
              disabled: tournament.joinedCount >= tournament.totalSlots,
              className: cn(
                "w-full py-3 rounded-xl font-display font-black text-sm tracking-widest",
                "transition-all duration-200 active:scale-[0.98]",
                "disabled:opacity-40 disabled:cursor-not-allowed",
                isLive ? "bg-gradient-to-r from-destructive to-red-700 text-destructive-foreground shadow-[0_0_16px_oklch(var(--destructive)/0.4)] hover:shadow-[0_0_24px_oklch(var(--destructive)/0.6)]" : "bg-gradient-to-r from-primary to-violet-700 text-primary-foreground shadow-[0_0_16px_oklch(var(--primary)/0.4)] hover:shadow-[0_0_24px_oklch(var(--primary)/0.6)]"
              ),
              children: tournament.joinedCount >= tournament.totalSlots ? "FULL" : isLive ? "⚡ JOIN LIVE" : "JOIN TOURNAMENT"
            }
          ),
          isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full py-2.5 rounded-xl bg-muted/40 border border-border/40 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-display font-semibold text-xs tracking-wider", children: "TOURNAMENT ENDED" }) })
        ] })
      ]
    }
  );
}
function StatBox({
  icon,
  label,
  value,
  valueClass
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border/30 rounded-xl p-2.5 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1 text-muted-foreground mb-1", children: [
      icon,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-body uppercase tracking-wide", children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: cn("font-mono font-black text-sm leading-none", valueClass),
        children: value
      }
    )
  ] });
}
const now = Date.now();
const SAMPLE_TOURNAMENTS = [
  {
    id: "t1",
    title: "ALPHA ELITE SERIES",
    gameMode: "Squad",
    map: "Bermuda",
    entryFee: 50,
    prizePool: 5e4,
    perKillReward: 10,
    totalSlots: 100,
    joinedCount: 87,
    matchStartTime: new Date(now - 1e3 * 60 * 12),
    status: "LIVE",
    roomType: "TPP"
  },
  {
    id: "t2",
    title: "BOOYAH SQUAD CUP",
    gameMode: "Squad",
    map: "Purgatory",
    entryFee: 30,
    prizePool: 25e3,
    perKillReward: 8,
    totalSlots: 120,
    joinedCount: 64,
    matchStartTime: new Date(now + 1e3 * 60 * 95),
    status: "UPCOMING",
    roomType: "FPP"
  },
  {
    id: "t3",
    title: "DUO BATTLE ROYALE",
    gameMode: "Duo",
    map: "Kalahari",
    entryFee: 20,
    prizePool: 1e4,
    perKillReward: 5,
    totalSlots: 80,
    joinedCount: 46,
    matchStartTime: new Date(now + 1e3 * 60 * 220),
    status: "UPCOMING",
    roomType: "TPP"
  },
  {
    id: "t4",
    title: "SOLO SNIPER SHOWDOWN",
    gameMode: "Solo",
    map: "Alpine",
    entryFee: 15,
    prizePool: 5e3,
    perKillReward: 12,
    totalSlots: 48,
    joinedCount: 48,
    matchStartTime: new Date(now - 1e3 * 60 * 90),
    status: "COMPLETED",
    roomType: "FPP"
  }
];
const TABS = [
  { id: "LIVE", label: "LIVE" },
  { id: "UPCOMING", label: "UPCOMING" },
  { id: "COMPLETED", label: "COMPLETED" }
];
function QuickStat({
  icon,
  label,
  value,
  valueClass,
  onClick,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": ocid,
      className: "flex-1 flex flex-col items-center gap-1 py-3 px-2 bg-card border border-border/40 rounded-2xl hover:border-primary/30 hover:bg-card/80 transition-all duration-200 active:scale-[0.97]",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `font-mono font-black text-base leading-none ${valueClass ?? "text-foreground"}`,
            children: value
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-body text-center leading-tight", children: label })
      ]
    }
  );
}
function TournamentList({
  tournaments,
  isLoading,
  activeTab,
  onJoin
}) {
  const filtered = tournaments.filter((t) => t.status === activeTab);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "tournament_list.loading_state", children: ["sk1", "sk2"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(ShimmerTournamentCard, {}, k)) });
  }
  if (filtered.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "tournament_list.empty_state",
        className: "flex flex-col items-center justify-center py-14 gap-4 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted/40 border border-border/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-9 h-9 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground font-display font-bold text-lg", children: [
              "No ",
              activeTab.toLowerCase(),
              " tournaments"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body leading-relaxed max-w-[240px]", children: activeTab === "LIVE" ? "No matches are live right now. Check back soon!" : activeTab === "UPCOMING" ? "New tournaments are added daily. Stay tuned!" : "Your completed match history will appear here." })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "tournament_list", children: filtered.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    TournamentCard,
    {
      tournament: t,
      index: i + 1,
      onJoin
    },
    t.id
  )) });
}
function Home() {
  const { isAuthenticated, walletBalance, login } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = reactExports.useState("LIVE");
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [tournaments] = reactExports.useState(SAMPLE_TOURNAMENTS);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);
  const liveCount = tournaments.filter((t) => t.status === "LIVE").length;
  const activeCount = tournaments.filter(
    (t) => t.status !== "COMPLETED"
  ).length;
  const totalEarnings = isAuthenticated ? 12450 : 0;
  const todayRewards = isAuthenticated ? 250 : 0;
  const tabCounts = {
    LIVE: tournaments.filter((t) => t.status === "LIVE").length,
    UPCOMING: tournaments.filter((t) => t.status === "UPCOMING").length,
    COMPLETED: tournaments.filter((t) => t.status === "COMPLETED").length
  };
  const handleJoin = (_t) => navigate({ to: "/tournaments" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4 pb-6 space-y-5", "data-ocid": "home.page", children: [
    !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gradient-to-br from-primary/10 via-card to-secondary/5 border border-primary/20 rounded-2xl p-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-7 h-7 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-xl text-foreground mb-1", children: "ANANTA FF" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-4", children: "India's Ultimate Battle Arena" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: login,
          "data-ocid": "home.login_button",
          className: "bg-primary text-primary-foreground px-8 py-3 rounded-xl font-display font-black text-sm tracking-wider shadow-[0_0_20px_oklch(var(--primary)/0.4)] hover:brightness-110 hover:shadow-[0_0_28px_oklch(var(--primary)/0.5)] transition-all duration-200",
          children: "Login to Play"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BannerSlider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2.5", "data-ocid": "home.stats_strip", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        QuickStat,
        {
          ocid: "home.stat_earnings",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
          label: "Total Earnings",
          value: `₹${(totalEarnings / 1e3).toFixed(1)}K`,
          valueClass: "text-accent",
          onClick: () => navigate({ to: "/wallet" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        QuickStat,
        {
          ocid: "home.stat_active",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-4 h-4" }),
          label: "Active Matches",
          value: String(activeCount),
          valueClass: "text-secondary",
          onClick: () => setActiveTab("UPCOMING")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        QuickStat,
        {
          ocid: "home.stat_rewards",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-4 h-4" }),
          label: "Today Rewards",
          value: `₹${todayRewards}`,
          valueClass: "text-accent",
          onClick: () => navigate({ to: "/wallet" })
        }
      )
    ] }),
    isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-card border border-accent/20 rounded-2xl px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5", children: "Wallet Balance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-accent font-mono font-black text-xl leading-none", children: [
          "₹",
          walletBalance.toLocaleString("en-IN", {
            maximumFractionDigits: 0
          })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/wallet" }),
          "data-ocid": "home.add_money_button",
          className: "flex items-center gap-1.5 bg-accent text-accent-foreground px-4 py-2.5 rounded-xl font-display font-bold text-sm shadow-[0_0_14px_oklch(var(--accent)/0.35)] hover:brightness-110 transition-all duration-200 active:scale-[0.97]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "Add Money"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "home.tournament_panel", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-base text-foreground tracking-wider uppercase", children: "Tournaments" }),
        liveCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-[10px] font-bold text-destructive bg-destructive/10 border border-destructive/30 rounded-full px-2.5 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-1.5 w-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-destructive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex rounded-full h-1.5 w-1.5 bg-destructive" })
          ] }),
          liveCount,
          " LIVE NOW"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-1 bg-muted/40 p-1 rounded-xl mb-4 border border-border/30",
          "data-ocid": "home.tournament_tabs",
          children: TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const activeColor = tab.id === "LIVE" ? "bg-destructive text-destructive-foreground" : tab.id === "UPCOMING" ? "bg-secondary text-secondary-foreground" : "bg-muted text-foreground";
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveTab(tab.id),
                "data-ocid": `home.tournament_tab.${tab.id.toLowerCase()}`,
                className: `flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg font-display font-bold text-[11px] tracking-wider transition-all duration-200 ${isActive ? `${activeColor} shadow-sm` : "text-muted-foreground hover:text-foreground"}`,
                children: [
                  tab.id === "LIVE" && isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-1.5 w-1.5 shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex rounded-full h-1.5 w-1.5 bg-current" })
                  ] }),
                  tab.label,
                  tabCounts[tab.id] > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] rounded-full px-1 py-px bg-black/20 font-mono", children: tabCounts[tab.id] })
                ]
              },
              tab.id
            );
          })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TournamentList,
        {
          tournaments,
          isLoading,
          activeTab,
          onJoin: handleJoin
        }
      )
    ] }),
    !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => navigate({ to: "/tournaments" }),
        "data-ocid": "home.view_all_button",
        className: "w-full py-3 rounded-xl border border-primary/30 text-primary font-display font-bold text-sm tracking-wider hover:bg-primary/10 hover:border-primary/60 hover:shadow-[0_0_16px_oklch(var(--primary)/0.2)] transition-all duration-200 flex items-center justify-center gap-2",
        children: [
          "VIEW ALL TOURNAMENTS",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
        ]
      }
    )
  ] }) });
}
export {
  Home as default
};
