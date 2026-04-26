import { Layout } from "@/components/Layout";
import { NeonButton } from "@/components/ui/NeonButton";
import { useAuth } from "@/contexts/AuthContext";
import type { Notification, NotificationType } from "@/types";
import {
  Bell,
  CheckCheck,
  Gift,
  Shield,
  Trophy,
  Wallet,
  Zap,
} from "lucide-react";
import { useState } from "react";

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    type: "MATCH_RESULT",
    message: "You won ₹500 in Alpha Elite Series! You placed 1st with 8 kills.",
    isRead: false,
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: "n2",
    type: "MATCH_REMINDER",
    message:
      "Midnight Clash starts in 30 minutes. Room details will unlock shortly.",
    isRead: false,
    createdAt: new Date(Date.now() - 7200000),
  },
  {
    id: "n3",
    type: "WALLET_UPDATE",
    message: "₹500 credited to your wallet via UPI successfully.",
    isRead: false,
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    id: "n4",
    type: "REFERRAL",
    message:
      "Your friend SNIPER_KID joined using your referral. ₹50 bonus added!",
    isRead: true,
    createdAt: new Date(Date.now() - 172800000),
  },
  {
    id: "n5",
    type: "SYSTEM",
    message: "Your withdrawal of ₹1,000 is being processed. ETA: 24 hours.",
    isRead: true,
    createdAt: new Date(Date.now() - 259200000),
  },
  {
    id: "n6",
    type: "MATCH_RESULT",
    message:
      "Steel Cage Duos completed. Your winnings: ₹240 (4 kills + top 3).",
    isRead: true,
    createdAt: new Date(Date.now() - 345600000),
  },
];

type FilterTab = "ALL" | "MATCH" | "WALLET" | "REFERRAL";

const FILTER_TABS: { label: string; value: FilterTab }[] = [
  { label: "All", value: "ALL" },
  { label: "Match", value: "MATCH" },
  { label: "Wallet", value: "WALLET" },
  { label: "Referral", value: "REFERRAL" },
];

const notifIcons: Record<NotificationType, React.ReactNode> = {
  MATCH_RESULT: <Trophy className="w-4 h-4 text-accent" />,
  MATCH_REMINDER: <Zap className="w-4 h-4 text-primary" />,
  WALLET_UPDATE: <Wallet className="w-4 h-4 text-secondary" />,
  REFERRAL: <Gift className="w-4 h-4 text-primary" />,
  SYSTEM: <Shield className="w-4 h-4 text-muted-foreground" />,
};

const notifIconBg: Record<NotificationType, string> = {
  MATCH_RESULT: "bg-accent/15 border border-accent/30",
  MATCH_REMINDER: "bg-primary/15 border border-primary/30",
  WALLET_UPDATE: "bg-secondary/15 border border-secondary/30",
  REFERRAL: "bg-primary/15 border border-primary/30",
  SYSTEM: "bg-muted/60",
};

function typeMatchesFilter(type: NotificationType, filter: FilterTab): boolean {
  if (filter === "ALL") return true;
  if (filter === "MATCH")
    return type === "MATCH_RESULT" || type === "MATCH_REMINDER";
  if (filter === "WALLET") return type === "WALLET_UPDATE" || type === "SYSTEM";
  if (filter === "REFERRAL") return type === "REFERRAL";
  return true;
}

function groupByDate(items: Notification[]): Record<string, Notification[]> {
  const groups: Record<string, Notification[]> = {};
  for (const n of items) {
    const diff = Date.now() - n.createdAt.getTime();
    let label = "Older";
    if (diff < 86400000) label = "Today";
    else if (diff < 172800000) label = "Yesterday";
    else if (diff < 604800000) label = "This Week";
    if (!groups[label]) groups[label] = [];
    groups[label].push(n);
  }
  return groups;
}

function timeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (d > 0) return `${d}d ago`;
  if (h > 0) return `${h}h ago`;
  return "Just now";
}

export default function NotificationsPage() {
  const { isAuthenticated, login } = useAuth();
  const [filter, setFilter] = useState<FilterTab>("ALL");
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-4">
            <Bell className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-display font-bold text-xl text-foreground mb-2">
            Notifications
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Login to view your notifications
          </p>
          <NeonButton
            variant="primary"
            onClick={login}
            data-ocid="notifications.login_button"
          >
            Login to Continue
          </NeonButton>
        </div>
      </Layout>
    );
  }

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  const filtered = notifications.filter((n) =>
    typeMatchesFilter(n.type, filter),
  );
  const grouped = groupByDate(filtered);
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const groupOrder = ["Today", "Yesterday", "This Week", "Older"];

  return (
    <Layout>
      <div className="py-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="font-display font-black text-xl uppercase tracking-wider text-foreground flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            Notifications
            {unreadCount > 0 && (
              <span
                className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold"
                style={{ boxShadow: "0 0 8px oklch(0.58 0.32 300 / 0.6)" }}
              >
                {unreadCount}
              </span>
            )}
          </h1>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllRead}
              className="text-primary text-xs font-semibold flex items-center gap-1 hover:underline transition-smooth"
              data-ocid="notifications.mark_all_read_button"
            >
              <CheckCheck className="w-3.5 h-3.5" /> Mark all read
            </button>
          )}
        </div>

        {/* Filter tabs */}
        <div
          className="flex gap-2 overflow-x-auto scrollbar-none"
          data-ocid="notifications.filter.tab"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              data-ocid={`notifications.filter.${tab.value.toLowerCase()}`}
              className={`shrink-0 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                filter === tab.value
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card border border-border/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
              style={
                filter === tab.value
                  ? { boxShadow: "0 0 14px oklch(0.58 0.32 300 / 0.35)" }
                  : {}
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Notifications list */}
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center bg-card border border-border/40 rounded-2xl"
            data-ocid="notifications.empty_state"
          >
            <div className="w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center mb-4">
              <Bell className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="font-display font-bold text-foreground mb-1">
              No notifications
            </p>
            <p className="text-muted-foreground text-sm">
              You're all caught up!
            </p>
          </div>
        ) : (
          <div className="space-y-4" data-ocid="notifications.list">
            {groupOrder.map((group) => {
              const items = grouped[group];
              if (!items?.length) return null;
              return (
                <div key={group}>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 px-1">
                    {group}
                  </p>
                  <div className="bg-card border border-border/40 rounded-2xl overflow-hidden">
                    {items.map((notif, i) => {
                      const markRead = () =>
                        setNotifications((prev) =>
                          prev.map((n) =>
                            n.id === notif.id ? { ...n, isRead: true } : n,
                          ),
                        );
                      return (
                        <button
                          key={notif.id}
                          type="button"
                          className={`w-full text-left flex items-start gap-3 px-4 py-4 border-b border-border/20 last:border-0 transition-colors hover:bg-muted/20 cursor-pointer ${
                            !notif.isRead ? "bg-primary/5" : ""
                          }`}
                          data-ocid={`notifications.item.${i + 1}`}
                          onClick={markRead}
                        >
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                              notifIconBg[notif.type]
                            }`}
                          >
                            {notifIcons[notif.type]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-sm leading-snug ${
                                !notif.isRead
                                  ? "text-foreground font-medium"
                                  : "text-muted-foreground"
                              }`}
                            >
                              {notif.message}
                            </p>
                            <p className="text-[11px] text-muted-foreground mt-1">
                              {timeAgo(notif.createdAt)}
                            </p>
                          </div>
                          {!notif.isRead && (
                            <div
                              className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2"
                              style={{
                                boxShadow: "0 0 6px oklch(0.58 0.32 300 / 0.8)",
                              }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
