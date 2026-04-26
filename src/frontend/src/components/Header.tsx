import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { Bell, Settings, Wallet } from "lucide-react";

export function Header() {
  const { walletBalance, notificationCount, isAuthenticated, login } =
    useAuth();
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border/40 px-4 py-3"
      data-ocid="header"
    >
      <div className="flex items-center justify-between max-w-lg mx-auto">
        {/* Logo */}
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="flex items-center gap-2 group"
          data-ocid="header.home_link"
        >
          <div className="relative w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center shadow-neon-glow group-hover:shadow-neon-glow transition-all duration-300">
            <span className="text-primary font-display font-black text-base leading-none">
              A
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-foreground font-display font-black text-base leading-none tracking-wider">
              ANANTA
            </span>
            <span className="text-primary/70 font-display font-semibold text-[9px] leading-none tracking-[0.25em] uppercase">
              India's Ultimate Battle
            </span>
          </div>
        </button>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              {/* Wallet balance */}
              <button
                type="button"
                onClick={() => navigate({ to: "/wallet" })}
                className="flex items-center gap-1.5 bg-accent/15 border border-accent/30 rounded-lg px-3 py-1.5 hover:bg-accent/20 hover:border-accent/50 transition-all duration-200"
                data-ocid="header.wallet_button"
              >
                <Wallet className="w-3.5 h-3.5 text-accent" />
                <span className="text-accent font-mono font-bold text-sm">
                  ₹
                  {walletBalance.toLocaleString("en-IN", {
                    maximumFractionDigits: 0,
                  })}
                </span>
              </button>

              {/* Settings */}
              <button
                type="button"
                onClick={() => navigate({ to: "/profile" })}
                className="w-8 h-8 rounded-lg bg-muted/60 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-all"
                aria-label="Settings"
                data-ocid="header.settings_button"
              >
                <Settings className="w-4 h-4" />
              </button>

              {/* Notifications */}
              <button
                type="button"
                onClick={() => navigate({ to: "/notifications" })}
                className="relative w-8 h-8 rounded-lg bg-muted/60 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-all"
                aria-label="Notifications"
                data-ocid="header.notifications_button"
              >
                <Bell className="w-4 h-4" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center text-[9px] font-bold text-primary-foreground shadow-neon-glow">
                    {notificationCount > 9 ? "9+" : notificationCount}
                  </span>
                )}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={login}
              className="bg-primary text-primary-foreground rounded-lg px-4 py-2 text-sm font-display font-semibold hover:shadow-neon-glow hover:brightness-110 transition-all duration-200"
              data-ocid="header.login_button"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
