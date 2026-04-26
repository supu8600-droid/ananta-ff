import { cn } from "@/lib/utils";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { BarChart2, Home, Trophy, User, Wallet } from "lucide-react";

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  ocid: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    icon: <Home className="w-5 h-5" />,
    path: "/",
    ocid: "bottom_nav.home_link",
  },
  {
    label: "Tournaments",
    icon: <Trophy className="w-5 h-5" />,
    path: "/tournaments",
    ocid: "bottom_nav.tournaments_link",
  },
  {
    label: "Wallet",
    icon: <Wallet className="w-5 h-5" />,
    path: "/wallet",
    ocid: "bottom_nav.wallet_link",
  },
  {
    label: "Profile",
    icon: <User className="w-5 h-5" />,
    path: "/profile",
    ocid: "bottom_nav.profile_link",
  },
  {
    label: "Leaderboard",
    icon: <BarChart2 className="w-5 h-5" />,
    path: "/leaderboard",
    ocid: "bottom_nav.leaderboard_link",
  },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-md border-t border-border/40 safe-bottom"
      data-ocid="bottom_nav"
    >
      <div className="flex items-center justify-around max-w-lg mx-auto px-2 py-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate({ to: item.path })}
              className={cn(
                "flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 min-w-[52px]",
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
              data-ocid={item.ocid}
            >
              <div
                className={cn(
                  "relative transition-all duration-200",
                  active && "drop-shadow-[0_0_6px_oklch(0.55_0.35_300_/_0.8)]",
                )}
              >
                {item.icon}
                {active && (
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary shadow-neon-glow" />
                )}
              </div>
              <span
                className={cn(
                  "text-[10px] font-semibold leading-none font-display tracking-wide",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
