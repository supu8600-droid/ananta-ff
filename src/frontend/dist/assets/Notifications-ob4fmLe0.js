import { c as createLucideIcon, u as useAuth, r as reactExports, j as jsxRuntimeExports, L as Layout, ap as Bell, W as Wallet, T as Trophy } from "./index-BQuUBJvS.js";
import { N as NeonButton } from "./NeonButton-B-xSZbY5.js";
import { S as Shield } from "./shield-D0lRfMpq.js";
import { G as Gift, Z as Zap } from "./zap-DOEnqqA5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode);
const MOCK_NOTIFICATIONS = [
  {
    id: "n1",
    type: "MATCH_RESULT",
    message: "You won ₹500 in Alpha Elite Series! You placed 1st with 8 kills.",
    isRead: false,
    createdAt: new Date(Date.now() - 36e5)
  },
  {
    id: "n2",
    type: "MATCH_REMINDER",
    message: "Midnight Clash starts in 30 minutes. Room details will unlock shortly.",
    isRead: false,
    createdAt: new Date(Date.now() - 72e5)
  },
  {
    id: "n3",
    type: "WALLET_UPDATE",
    message: "₹500 credited to your wallet via UPI successfully.",
    isRead: false,
    createdAt: new Date(Date.now() - 864e5)
  },
  {
    id: "n4",
    type: "REFERRAL",
    message: "Your friend SNIPER_KID joined using your referral. ₹50 bonus added!",
    isRead: true,
    createdAt: new Date(Date.now() - 1728e5)
  },
  {
    id: "n5",
    type: "SYSTEM",
    message: "Your withdrawal of ₹1,000 is being processed. ETA: 24 hours.",
    isRead: true,
    createdAt: new Date(Date.now() - 2592e5)
  },
  {
    id: "n6",
    type: "MATCH_RESULT",
    message: "Steel Cage Duos completed. Your winnings: ₹240 (4 kills + top 3).",
    isRead: true,
    createdAt: new Date(Date.now() - 3456e5)
  }
];
const FILTER_TABS = [
  { label: "All", value: "ALL" },
  { label: "Match", value: "MATCH" },
  { label: "Wallet", value: "WALLET" },
  { label: "Referral", value: "REFERRAL" }
];
const notifIcons = {
  MATCH_RESULT: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-accent" }),
  MATCH_REMINDER: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 text-primary" }),
  WALLET_UPDATE: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4 text-secondary" }),
  REFERRAL: /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-4 h-4 text-primary" }),
  SYSTEM: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-muted-foreground" })
};
const notifIconBg = {
  MATCH_RESULT: "bg-accent/15 border border-accent/30",
  MATCH_REMINDER: "bg-primary/15 border border-primary/30",
  WALLET_UPDATE: "bg-secondary/15 border border-secondary/30",
  REFERRAL: "bg-primary/15 border border-primary/30",
  SYSTEM: "bg-muted/60"
};
function typeMatchesFilter(type, filter) {
  if (filter === "ALL") return true;
  if (filter === "MATCH")
    return type === "MATCH_RESULT" || type === "MATCH_REMINDER";
  if (filter === "WALLET") return type === "WALLET_UPDATE" || type === "SYSTEM";
  if (filter === "REFERRAL") return type === "REFERRAL";
  return true;
}
function groupByDate(items) {
  const groups = {};
  for (const n of items) {
    const diff = Date.now() - n.createdAt.getTime();
    let label = "Older";
    if (diff < 864e5) label = "Today";
    else if (diff < 1728e5) label = "Yesterday";
    else if (diff < 6048e5) label = "This Week";
    if (!groups[label]) groups[label] = [];
    groups[label].push(n);
  }
  return groups;
}
function timeAgo(date) {
  const diff = Date.now() - date.getTime();
  const h = Math.floor(diff / 36e5);
  const d = Math.floor(diff / 864e5);
  if (d > 0) return `${d}d ago`;
  if (h > 0) return `${h}h ago`;
  return "Just now";
}
function NotificationsPage() {
  const { isAuthenticated, login } = useAuth();
  const [filter, setFilter] = reactExports.useState("ALL");
  const [notifications, setNotifications] = reactExports.useState(MOCK_NOTIFICATIONS);
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-10 h-10 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Notifications" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Login to view your notifications" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        NeonButton,
        {
          variant: "primary",
          onClick: login,
          "data-ocid": "notifications.login_button",
          children: "Login to Continue"
        }
      )
    ] }) });
  }
  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  const filtered = notifications.filter(
    (n) => typeMatchesFilter(n.type, filter)
  );
  const grouped = groupByDate(filtered);
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const groupOrder = ["Today", "Yesterday", "This Week", "Older"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-4 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-xl uppercase tracking-wider text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5 text-primary" }),
        "Notifications",
        unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold",
            style: { boxShadow: "0 0 8px oklch(0.58 0.32 300 / 0.6)" },
            children: unreadCount
          }
        )
      ] }),
      unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: markAllRead,
          className: "text-primary text-xs font-semibold flex items-center gap-1 hover:underline transition-smooth",
          "data-ocid": "notifications.mark_all_read_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "w-3.5 h-3.5" }),
            " Mark all read"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-2 overflow-x-auto scrollbar-none",
        "data-ocid": "notifications.filter.tab",
        children: FILTER_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setFilter(tab.value),
            "data-ocid": `notifications.filter.${tab.value.toLowerCase()}`,
            className: `shrink-0 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${filter === tab.value ? "bg-primary text-primary-foreground shadow-lg" : "bg-card border border-border/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"}`,
            style: filter === tab.value ? { boxShadow: "0 0 14px oklch(0.58 0.32 300 / 0.35)" } : {},
            children: tab.label
          },
          tab.value
        ))
      }
    ),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 text-center bg-card border border-border/40 rounded-2xl",
        "data-ocid": "notifications.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-8 h-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground mb-1", children: "No notifications" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "You're all caught up!" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "notifications.list", children: groupOrder.map((group) => {
      const items = grouped[group];
      if (!(items == null ? void 0 : items.length)) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 px-1", children: group }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border/40 rounded-2xl overflow-hidden", children: items.map((notif, i) => {
          const markRead = () => setNotifications(
            (prev) => prev.map(
              (n) => n.id === notif.id ? { ...n, isRead: true } : n
            )
          );
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: `w-full text-left flex items-start gap-3 px-4 py-4 border-b border-border/20 last:border-0 transition-colors hover:bg-muted/20 cursor-pointer ${!notif.isRead ? "bg-primary/5" : ""}`,
              "data-ocid": `notifications.item.${i + 1}`,
              onClick: markRead,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${notifIconBg[notif.type]}`,
                    children: notifIcons[notif.type]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: `text-sm leading-snug ${!notif.isRead ? "text-foreground font-medium" : "text-muted-foreground"}`,
                      children: notif.message
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-1", children: timeAgo(notif.createdAt) })
                ] }),
                !notif.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-2 h-2 rounded-full bg-primary shrink-0 mt-2",
                    style: {
                      boxShadow: "0 0 6px oklch(0.58 0.32 300 / 0.8)"
                    }
                  }
                )
              ]
            },
            notif.id
          );
        }) })
      ] }, group);
    }) })
  ] }) });
}
export {
  NotificationsPage as default
};
