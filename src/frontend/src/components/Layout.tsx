import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { ToastContainer } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  hideHeader?: boolean;
  hideBottomNav?: boolean;
  className?: string;
  contentClassName?: string;
}

export function Layout({
  children,
  hideHeader,
  hideBottomNav,
  className,
  contentClassName,
}: LayoutProps) {
  return (
    <div
      className={cn(
        "min-h-screen min-w-[320px] bg-background flex flex-col",
        className,
      )}
    >
      {/* Background gradient decorators */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/4 rounded-full blur-[90px]" />
      </div>

      {!hideHeader && <Header />}

      <main
        className={cn(
          "relative flex-1 flex flex-col w-full max-w-lg mx-auto px-4",
          !hideBottomNav && "pb-24",
          contentClassName,
        )}
      >
        {children}
      </main>

      {!hideBottomNav && <BottomNav />}

      <ToastContainer />

      {/* Branding footer — hidden but present in DOM */}
      <footer className="hidden">
        <p>
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
